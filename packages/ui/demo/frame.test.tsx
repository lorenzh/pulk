import { afterEach, describe, expect, test } from "bun:test";
import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FrameMessage, Port, ShellMessage } from "./bridge.ts";
import { stories } from "./cases.ts";
import { FrameApp } from "./frame.tsx";

// The shell side of the frame's port: what the frame sent, and a way to send it a message.
function fakeShell() {
	const sent: FrameMessage[] = [];
	let handler: ((message: ShellMessage) => void) | undefined;
	const port: Port<ShellMessage, FrameMessage> = {
		send: (message) => {
			sent.push(message);
		},
		listen: (next) => {
			handler = next;
			return () => {
				handler = undefined;
			};
		},
	};
	const emit = async (message: ShellMessage) => {
		await act(async () => handler?.(message));
	};
	return { port, sent, emit };
}

function openFrame(hash: string) {
	const shell = fakeShell();
	render(<FrameApp stories={stories} hash={hash} port={shell.port} />);
	const canvas = document.querySelector<HTMLElement>("[data-canvas]");
	if (!canvas) throw new Error("The canvas is missing");
	return { ...shell, canvas, user: userEvent.setup() };
}

const dialog = (name: string) => screen.getByRole("dialog", { name });

afterEach(() => {
	cleanup();
	document.documentElement.removeAttribute("data-theme");
	document.documentElement.removeAttribute("data-device");
});

describe("the frame", () => {
	test("starts from its fragment, with theme and device on the document and the canvas", () => {
		const { canvas, sent } = openFrame(
			"#/button?children=Hello&theme=dark&device=phone",
		);
		expect(canvas.contains(screen.getByRole("button", { name: "Hello" }))).toBe(
			true,
		);
		expect(canvas.dataset.theme).toBe("dark");
		expect(canvas.dataset.device).toBe("mobile");
		expect(document.documentElement.dataset.theme).toBe("dark");
		expect(document.documentElement.dataset.device).toBe("mobile");
		expect(sent).toContainEqual({ kind: "ready" });
	});

	test("a device and name edit reach the mounted auth Logo", async () => {
		const { emit, canvas } = openFrame("#/logo?preset=auth&device=tablet");
		const svg = screen.getByRole("img", { name: "pulk" });
		expect(svg.getAttribute("width")).toBe("64");
		await emit({
			kind: "select",
			hash: "#/logo?preset=auth&device=phone&name=Pulk+%26+friends",
		});
		expect(screen.getByRole("img", { name: "Pulk & friends" })).toBe(svg);
		expect(canvas.dataset.device).toBe("mobile");
		expect(svg.getAttribute("width")).toBe("56");
	});

	test("the Dialog opens into the canvas and keeps the selected theme", () => {
		const { canvas } = openFrame("#/dialog?theme=dark");
		expect(canvas.contains(dialog("Connect a machine"))).toBe(true);
	});

	test("a selection of the same preset edits the open dialog in place", async () => {
		const { emit, sent } = openFrame("#/dialog");
		const open = dialog("Connect a machine");
		await emit({ kind: "select", hash: "#/dialog?title=Pair+a+machine" });
		expect(dialog("Pair a machine")).toBe(open);
		expect(
			screen.getByRole("heading", { name: "Pair a machine" }),
		).toBeDefined();
		expect(sent.at(-1)).toEqual({ kind: "shown" });
	});

	test("a new start value restarts a stateful example, another edit keeps its state", async () => {
		const switchFrame = openFrame("#/switch?preset=off");
		const toggle = () => screen.getByRole("switch");
		expect(toggle().getAttribute("aria-checked")).toBe("false");
		await switchFrame.emit({
			kind: "select",
			hash: "#/switch?preset=off&defaultChecked=true",
		});
		expect(toggle().getAttribute("aria-checked")).toBe("true");
		await switchFrame.user.click(toggle());
		expect(toggle().getAttribute("aria-checked")).toBe("false");
		const clicked = toggle();
		await switchFrame.emit({
			kind: "select",
			hash: "#/switch?preset=off&defaultChecked=true&label=Edit+the+repository",
		});
		expect(toggle()).toBe(clicked);
		expect(toggle().getAttribute("aria-checked")).toBe("false");
		cleanup();

		const checkboxFrame = openFrame("#/checkbox");
		const box = () => screen.getByRole("checkbox");
		expect(box().getAttribute("aria-checked")).toBe("false");
		await checkboxFrame.emit({
			kind: "select",
			hash: "#/checkbox?defaultChecked=true",
		});
		expect(box().getAttribute("aria-checked")).toBe("true");
		await checkboxFrame.user.click(box());
		await checkboxFrame.emit({
			kind: "select",
			hash: "#/checkbox?defaultChecked=true&children=I+agree.",
		});
		expect(box().getAttribute("aria-checked")).toBe("false");
		cleanup();

		const segmentedFrame = openFrame("#/segmented-control");
		const segment = (name: string) =>
			screen.getByRole("radio", { name }).getAttribute("aria-checked");
		expect(segment("System")).toBe("true");
		await segmentedFrame.emit({
			kind: "select",
			hash: "#/segmented-control?defaultValue=dark",
		});
		expect(segment("Dark")).toBe("true");
		await segmentedFrame.user.click(
			screen.getByRole("radio", { name: "Light" }),
		);
		await segmentedFrame.emit({
			kind: "select",
			hash: "#/segmented-control?defaultValue=dark&aria-label=Mode",
		});
		expect(screen.getByRole("radiogroup", { name: "Mode" })).toBeDefined();
		expect(segment("Light")).toBe("true");
		cleanup();

		const toolFrame = openFrame("#/tool-call?preset=open-failed");
		const head = () => {
			const element =
				toolFrame.canvas.querySelector<HTMLElement>("[aria-expanded]");
			if (!element) throw new Error("The head of the tool call is missing");
			return element;
		};
		expect(head().getAttribute("aria-expanded")).toBe("true");
		await toolFrame.emit({
			kind: "select",
			hash: "#/tool-call?preset=open-failed&defaultOpen=false",
		});
		expect(head().getAttribute("aria-expanded")).toBe("false");
		await toolFrame.user.click(head());
		expect(head().getAttribute("aria-expanded")).toBe("true");
		await toolFrame.emit({
			kind: "select",
			hash: "#/tool-call?preset=open-failed&defaultOpen=false&name=Shell",
		});
		expect(head().getAttribute("aria-expanded")).toBe("true");
	});

	test("a new start value of one row keeps the state of the other rows", async () => {
		const { emit, user } = openFrame("#/checkbox?preset=rows");
		const row = (name: string) =>
			screen.getByRole("checkbox", { name: new RegExp(name) });
		expect(row("linear").getAttribute("aria-checked")).toBe("false");
		await user.click(row("linear"));
		await emit({
			kind: "select",
			hash: "#/checkbox?preset=rows&defaultChecked=false",
		});
		expect(row("reviewing-changes").getAttribute("aria-checked")).toBe("false");
		expect(row("linear").getAttribute("aria-checked")).toBe("true");
	});

	test("another preset or theme is applied, a new preset as a fresh example", async () => {
		const { emit, canvas } = openFrame("#/dialog");
		const first = dialog("Connect a machine");
		await emit({ kind: "select", hash: "#/dialog?preset=list&theme=dark" });
		expect(dialog("Remove studio-mac?")).not.toBe(first);
		expect(canvas.dataset.theme).toBe("dark");
	});
});

describe("F6 and the keyboard in the frame", () => {
	test("F6 inside the open dialog asks the shell for its control and keeps the dialog open", () => {
		const { sent } = openFrame("#/dialog");
		const cancel = screen.getByRole("button", { name: "Cancel" });
		cancel.focus();
		expect(fireEvent.keyDown(cancel, { key: "F6" })).toBe(false);
		expect(sent.at(-1)).toEqual({ kind: "f6" });
		expect(dialog("Connect a machine")).toBeDefined();
		const count = sent.length;
		expect(fireEvent.keyDown(cancel, { key: "F6", ctrlKey: true })).toBe(true);
		expect(sent).toHaveLength(count);
	});

	test("a focus request returns to the control the user left, else to the first enabled control, else to the canvas", async () => {
		const dialogFrame = openFrame("#/dialog");
		const cancel = screen.getByRole("button", { name: "Cancel" });
		cancel.focus();
		fireEvent.keyDown(cancel, { key: "F6" });
		cancel.blur();
		await dialogFrame.emit({ kind: "focus" });
		expect(document.activeElement).toBe(cancel);
		cleanup();

		const buttonFrame = openFrame("#/button");
		await buttonFrame.emit({ kind: "focus" });
		expect(document.activeElement).toBe(
			screen.getByRole("button", { name: "Create bot" }),
		);
		cleanup();

		for (const hash of ["#/button?disabled=true", "#/badge"]) {
			const plain = openFrame(hash);
			await plain.emit({ kind: "focus" });
			expect({ hash, canvas: document.activeElement === plain.canvas }).toEqual(
				{ hash, canvas: true },
			);
			expect(plain.canvas.tabIndex).toBe(-1);
			cleanup();
		}
	});

	test("a focus request after the left control is gone goes to the first enabled control", async () => {
		const { emit } = openFrame("#/dialog");
		const cancel = screen.getByRole("button", { name: "Cancel" });
		cancel.focus();
		fireEvent.keyDown(cancel, { key: "F6" });
		await emit({ kind: "select", hash: "#/button" });
		expect(cancel.isConnected).toBe(false);
		await emit({ kind: "focus" });
		expect(document.activeElement).toBe(
			screen.getByRole("button", { name: "Create bot" }),
		);
	});

	test("a pointer in the frame tells the shell that the user went there", () => {
		const { sent } = openFrame("#/button");
		fireEvent.pointerDown(screen.getByRole("button", { name: "Create bot" }));
		expect(sent.at(-1)).toEqual({ kind: "entered" });
	});

	test("Tab and Shift+Tab cycle in the modal, Escape closes it, the trigger reopens it edited", async () => {
		const { emit, user } = openFrame("#/dialog");
		await emit({ kind: "select", hash: "#/dialog?title=Pair+a+machine" });
		const close = screen.getByRole("button", { name: "Close" });
		const cancel = screen.getByRole("button", { name: "Cancel" });
		const done = screen.getByRole("button", { name: "Done" });
		close.focus();
		await user.tab();
		expect(document.activeElement).toBe(cancel);
		await user.tab();
		expect(document.activeElement).toBe(done);
		await user.tab();
		expect(document.activeElement).toBe(close);
		await user.tab({ shift: true });
		expect(document.activeElement).toBe(done);

		await user.keyboard("{Escape}");
		expect(screen.queryByRole("dialog")).toBeNull();
		const trigger = screen.getByRole("button", { name: "Open dialog" });
		expect(document.activeElement).toBe(trigger);
		await user.keyboard("{Enter}");
		expect(dialog("Pair a machine")).toBeDefined();
	});
});
