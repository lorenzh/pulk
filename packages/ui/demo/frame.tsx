import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import {
	type FrameMessage,
	isF6,
	type Port,
	type ShellMessage,
} from "./bridge.ts";
import { deviceMarker, parseRoute } from "./route.ts";
import type { Story, StoryContext } from "./story.ts";

// The preview carries no drift markers.
const unmarked: StoryContext["mark"] = () => ({});

const tabbable =
	"a[href], button, input, select, textarea, [tabindex]:not([tabindex='-1'])";

// The first enabled control the keyboard reaches in the canvas, inside an open dialog if there
// is one, outside what a modal hides.
function firstControl(canvas: HTMLElement): HTMLElement | undefined {
	const dialogs = canvas.querySelectorAll<HTMLElement>(
		"[role=dialog], [role=alertdialog]",
	);
	const scope = [...dialogs].at(-1) ?? canvas;
	return [...scope.querySelectorAll<HTMLElement>(tabbable)].find(
		(element) =>
			!element.hasAttribute("disabled") &&
			element.getAttribute("aria-disabled") !== "true" &&
			!element.closest("[aria-hidden=true], [inert]"),
	);
}

export type FrameAppProps = {
	stories: readonly Story[];
	/** The selection the frame starts from: the fragment of its own address. */
	hash: string;
	/** The connection to the shell. */
	port: Port<ShellMessage, FrameMessage>;
};

/**
 * The preview document in the shell's iframe. It runs its own React root, so Radix binds its
 * focus trap and portals to this document. It starts from its fragment and then shows each
 * selection the shell sends, answering `shown`; the address of the frame never changes. Theme
 * and device go on the document and on the canvas, which is also the portal target of overlays.
 * The example is rendered fresh only when component or preset change, so an edit keeps an open
 * Dialog open and the same element. F6 asks the shell for the focus; a focus request from the
 * shell returns to the element the user left, else to the first enabled control, else to the
 * canvas. A pointer down tells the shell that the user went into the frame (`entered`).
 */
export function FrameApp({ stories, hash, port }: FrameAppProps) {
	const [selection, setSelection] = useState({ hash, serial: 0 });
	const [canvas, setCanvas] = useState<HTMLElement | null>(null);
	const canvasRef = useRef<HTMLElement | null>(null);
	const last = useRef<HTMLElement | null>(null);
	const route = parseRoute(selection.hash, stories);
	const { story, theme } = route;
	const device = deviceMarker(route.device);

	const attach = useCallback((element: HTMLElement | null) => {
		canvasRef.current = element;
		setCanvas(element);
	}, []);

	useEffect(() => {
		const { dataset } = document.documentElement;
		dataset.theme = theme;
		dataset.device = device;
	}, [theme, device]);

	useEffect(
		() =>
			port.listen((message) => {
				if (message.kind === "select") {
					setSelection((current) => ({
						hash: message.hash,
						serial: current.serial + 1,
					}));
					return;
				}
				// The shell has focused the iframe; the frame's window takes the focus itself too,
				// where a browser leaves it with the parent.
				if (typeof window.focus === "function") window.focus();
				const area = canvasRef.current;
				const target = last.current?.isConnected
					? last.current
					: area && (firstControl(area) ?? area);
				target?.focus();
			}),
		[port],
	);

	// Ready once the first example is in the canvas, so that its own focus (the open Dialog's)
	// has moved before the shell decides where the focus belongs.
	const mounted = canvas !== null;
	useEffect(() => {
		if (mounted) port.send({ kind: "ready" });
	}, [mounted, port]);

	useEffect(() => {
		if (selection.serial > 0) port.send({ kind: "shown" });
	}, [selection.serial, port]);

	useEffect(() => {
		const inside = (target: EventTarget | null): target is HTMLElement =>
			target instanceof HTMLElement &&
			canvasRef.current?.contains(target) === true;
		const track = (event: FocusEvent) => {
			const { target } = event;
			if (inside(target)) last.current = target;
		};
		const keydown = (event: KeyboardEvent) => {
			if (!isF6(event)) return;
			event.preventDefault();
			const active = document.activeElement;
			if (inside(active)) last.current = active;
			port.send({ kind: "f6" });
		};
		const pointerdown = () => port.send({ kind: "entered" });
		document.addEventListener("focusin", track);
		document.addEventListener("keydown", keydown, true);
		document.addEventListener("pointerdown", pointerdown, true);
		return () => {
			document.removeEventListener("focusin", track);
			document.removeEventListener("keydown", keydown, true);
			document.removeEventListener("pointerdown", pointerdown, true);
		};
	}, [port]);

	const context: StoryContext | undefined = canvas
		? { mode: "preview", device, container: canvas, mark: unmarked }
		: undefined;

	return (
		<main
			ref={attach}
			data-canvas=""
			data-theme={theme}
			data-device={device}
			tabIndex={-1}
			className="min-h-screen bg-background p-4 text-foreground"
		>
			{context && story && route.selection && (
				<Fragment key={`${story.slug}/${route.selection.preset}`}>
					{story.render(route.selection.preset, route.selection.args, context)}
				</Fragment>
			)}
			{!story && (
				<p className="text-muted-foreground text-sm">
					No component to preview.
				</p>
			)}
		</main>
	);
}
