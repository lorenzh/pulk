import { useEffect, useId, useRef, useState } from "react";
import {
	CodeBlock,
	EmptyState,
	Field,
	InlineCode,
	Input,
	SegmentedControl,
	Select,
	SidebarItem,
	Switch,
	Tabs,
} from "../src/index.ts";
import type { Address } from "./address.ts";
import {
	type Connect,
	type FrameMessage,
	isF6,
	type Port,
	type ShellMessage,
} from "./bridge.ts";
import { choices, type Draft, edit, fieldValue } from "./edit.ts";
import { type Theme, themes } from "./matrix.ts";
import {
	deviceMarker,
	formatRoute,
	type PublicDevice,
	parseRoute,
	publicDevices,
	type Route,
} from "./route.ts";
import {
	type Args,
	type Control,
	controlsFor,
	docsUrl,
	presetOf,
	resolve,
	type Story,
	type StoryPreset,
} from "./story.ts";
import { frameWidth } from "./viewport.ts";

export type CatalogProps = {
	stories: readonly Story[];
	/** The browser's address, or a stand-in in the tests. */
	address: Address;
	/** Opens the preview frame and returns the shell's side of its connection. */
	connect: Connect;
};

/** The inputs the fields show instead of their committed value, by control key (edit.ts). */
type Drafts = Readonly<Record<string, Draft>>;

const themeOptions = themes.map((theme) => ({
	value: theme,
	label: theme === "dark" ? "Dark" : "Light",
}));

const deviceLabels: Record<PublicDevice, string> = {
	desktop: "Desktop",
	tablet: "Tablet",
	phone: "Phone",
};

const deviceOptions = publicDevices.map((device) => ({
	value: device,
	label: deviceLabels[device],
}));

const byTitle = (stories: readonly Story[]) =>
	[...stories].sort((a, b) => a.title.localeCompare(b.title));

/**
 * The canonical form of an address: an empty slug opens the first group in alphabetical order,
 * and every value the selected story rejects falls back (route.ts).
 */
function canonicalHash(raw: string, stories: readonly Story[]): string {
	const body = raw.replace(/^#\/?/, "");
	const [first] = byTitle(stories);
	const address =
		first && (body === "" || body.startsWith("?"))
			? `#/${first.slug}${body}`
			: raw;
	return formatRoute(parseRoute(address, stories));
}

const darkScheme = "(prefers-color-scheme: dark)";

// The theme of the system; the shell follows it, the canvas shows the selected one.
function useSystemTheme(): Theme {
	const supported = typeof window.matchMedia === "function";
	const [dark, setDark] = useState(
		() => supported && window.matchMedia(darkScheme).matches,
	);
	useEffect(() => {
		if (!supported) return;
		const query = window.matchMedia(darkScheme);
		const update = () => setDark(query.matches);
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, [supported]);
	return dark ? "dark" : "light";
}

type ShellEvents = {
	focusin: (event: FocusEvent) => void;
	keydown: (event: KeyboardEvent) => void;
};

// The element of a control that takes the focus.
const focusable = "[role=combobox], [role=switch], input";

type ControlProps = {
	name: string;
	control: Control;
	value: string;
	error: string | undefined;
	container: HTMLElement | null;
	onChange: (raw: string) => void;
};

// One typed control, named by its arg key: Select, Switch, or Field with Input for text and
// numbers. A number is typed as text, so that a partial entry stays in the field.
function ControlField({
	name,
	control,
	value,
	error,
	container,
	onChange,
}: ControlProps) {
	switch (control.type) {
		case "select":
			return (
				<div className="flex flex-col gap-1.5">
					<Select
						label={name}
						placeholder="Choose"
						container={container}
						options={control.options.map((option, index) => ({
							value: String(index),
							label: option === "" ? "(empty)" : option,
						}))}
						value={String(control.options.indexOf(value))}
						onValueChange={(index) =>
							onChange(control.options[Number(index)] ?? "")
						}
					/>
					{error && (
						<p role="alert" className="m-0 text-destructive text-xs">
							{error}
						</p>
					)}
				</div>
			);
		case "boolean":
			return (
				<div className="flex flex-col gap-1.5">
					<Switch
						label={name}
						aria-keyshortcuts="F6"
						checked={value === "true"}
						onCheckedChange={(on) => onChange(String(on))}
					/>
					{error && (
						<p role="alert" className="m-0 text-destructive text-xs">
							{error}
						</p>
					)}
				</div>
			);
		default:
			return (
				<Field label={name} error={error}>
					<Input
						value={value}
						aria-keyshortcuts="F6"
						inputMode={control.type === "number" ? "decimal" : "text"}
						onChange={(event) => onChange(event.target.value)}
					/>
				</Field>
			);
	}
}

type PanelProps = {
	device: PublicDevice;
	story: Story;
	preset: StoryPreset;
	args: Args;
	drafts: Drafts;
	container: HTMLElement | null;
	onEdit: (key: string, raw: string) => void;
};

// The controls of the selected preset and the JSX of its example, in the preset's tab panel.
function Panel({
	story,
	preset,
	args,
	drafts,
	container,
	device,
	onEdit,
}: PanelProps) {
	const state = { preset: preset.name, args, drafts };
	const marker = deviceMarker(device);
	const controls = controlsFor(preset, marker);
	const code = story.code(preset.name, args, marker);
	return (
		<div className="grid gap-6 pt-4 xl:grid-cols-2">
			<section aria-label="Props" className="flex flex-col gap-4">
				{controls.length === 0 && (
					<p className="m-0 text-muted-foreground text-sm">
						This preset has fixed content and no editable props.
					</p>
				)}
				{controls.map((key) => {
					const declared = story.controls[key];
					if (!declared || args[key] === undefined) return null;
					// A select offers only the values an edit of this selection accepts.
					const control: Control =
						declared.type === "select"
							? { ...declared, options: choices(story, state, key, marker) }
							: declared;
					return (
						<div key={key} data-control={key}>
							<ControlField
								name={key}
								control={control}
								value={fieldValue(state, key)}
								error={drafts[key]?.error || undefined}
								container={container}
								onChange={(raw) => onEdit(key, raw)}
							/>
						</div>
					);
				})}
			</section>
			<CodeBlock
				title="JSX"
				copyLabel="Copy"
				copiedLabel="Copied"
				lines={code.split("\n").map((text) => ({ text }))}
				className="min-w-0 self-start"
			/>
		</div>
	);
}

/**
 * The interactive component catalog: a filterable sidebar of the stories, and per component its
 * hx classes, design-system link, presets, typed controls, the JSX to copy and an isolated
 * preview. The address holds the selection; an edit replaces it, opening a component adds a
 * history entry. The preview is one iframe for the whole session; the shell sends it every
 * committed selection. F6 moves the focus between the preview and the controls.
 */
export function Catalog({ stories, address, connect }: CatalogProps) {
	const [hash, setHash] = useState(() =>
		canonicalHash(address.hash(), stories),
	);
	const [drafts, setDrafts] = useState<Drafts>({});
	const [query, setQuery] = useState("");
	const [ready, setReady] = useState(0);
	const [root, setRoot] = useState<HTMLDivElement | null>(null);
	const iframe = useRef<HTMLIFrameElement>(null);
	const presets = useRef<HTMLDivElement>(null);
	const port = useRef<Port<FrameMessage, ShellMessage> | undefined>(undefined);
	const firstHash = useRef(hash);
	const lastFocus = useRef<HTMLElement | null>(null);
	const lastControl = useRef<string | undefined>(undefined);
	// The user went into the frame: with F6, with the pointer (`entered`) or with Tab, until the
	// focus is in the shell again.
	const inFrame = useRef(false);
	const hintId = useId();
	const system = useSystemTheme();

	const route = parseRoute(hash, stories);
	const { story, selection } = route;
	const preset = story && selection && presetOf(story, selection.preset);
	const shown = story !== undefined;
	const needle = query.trim().toLowerCase();
	const listed = byTitle(stories).filter(
		(entry) =>
			entry.title.toLowerCase().includes(needle) || entry.slug.includes(needle),
	);

	// The address follows the selection: a stale or empty address is replaced in place.
	useEffect(() => {
		if (address.hash() !== hash) address.replace(hash);
	}, [address, hash]);

	useEffect(
		() =>
			address.listen(() => {
				setDrafts({});
				lastControl.current = undefined;
				setHash(canonicalHash(address.hash(), stories));
			}),
		[address, stories],
	);

	// The last shell element the user was in gets the focus back after the frame showed an
	// example, unless the user has gone into the frame.
	const restoreFocus = () => {
		const target = lastFocus.current;
		const active = document.activeElement;
		if (inFrame.current || !target?.isConnected || active === target) return;
		if (active && active !== document.body && active !== iframe.current) return;
		target.focus();
	};

	// F6 from the frame: the story's own target, else the last used control, else the first
	// one; a preset without controls has its tab.
	const focusControl = () => {
		if (!story || !preset) return;
		const keys = controlsFor(preset, deviceMarker(route.device));
		const key =
			[story.focus, lastControl.current].find(
				(candidate): candidate is string =>
					candidate !== undefined && keys.includes(candidate),
			) ?? keys[0];
		const target =
			key === undefined
				? presets.current?.querySelector<HTMLElement>(
						"[role=tab][aria-selected=true]",
					)
				: [...(root?.querySelectorAll<HTMLElement>("[data-control]") ?? [])]
						.find((element) => element.dataset.control === key)
						?.querySelector<HTMLElement>(focusable);
		target?.focus();
	};

	const toFrame = () => {
		inFrame.current = true;
		iframe.current?.focus();
		port.current?.send({ kind: "focus" });
	};

	const onMessage = useRef<(message: FrameMessage) => void>(() => undefined);
	onMessage.current = (message) => {
		if (message.kind === "f6") {
			focusControl();
			return;
		}
		if (message.kind === "entered") {
			inFrame.current = true;
			return;
		}
		if (message.kind === "ready") setReady((count) => count + 1);
		restoreFocus();
	};

	// One frame for the whole session, opened at the first selection.
	useEffect(() => {
		const element = iframe.current;
		if (!element) return;
		const connection = connect(element, firstHash.current);
		port.current = connection;
		const stop = connection.listen((message) => onMessage.current(message));
		return () => {
			stop();
			port.current = undefined;
		};
	}, [connect]);

	// The frame gets the latest selection when it is ready and after every commit.
	useEffect(() => {
		if (ready > 0 && shown) port.current?.send({ kind: "select", hash });
	}, [hash, ready, shown]);

	// A commit writes the address at once, so that a reload right after an edit keeps it.
	const commit = (next: Route) => {
		const target = formatRoute(next);
		if (address.hash() !== target) address.replace(target);
		setHash(target);
	};

	const openStory = (target: Story) => {
		const next = formatRoute({
			...route,
			slug: target.slug,
			story: target,
			selection: resolve(target, undefined, {}, deviceMarker(route.device)),
		});
		if (next === hash) return;
		address.push(next);
		setDrafts({});
		lastControl.current = undefined;
		setHash(next);
	};

	const choosePreset = (name: string) => {
		if (!story) return;
		setDrafts({});
		commit({
			...route,
			selection: resolve(story, name, {}, deviceMarker(route.device)),
		});
	};

	// A valid input commits on its own, whatever the other fields hold; an invalid one stays a
	// draft with its error, and preview, code and link keep the last valid example (edit.ts).
	const editField = (key: string, raw: string) => {
		if (!story || !selection) return;
		const next = edit(
			story,
			{ ...selection, drafts },
			key,
			raw,
			deviceMarker(route.device),
		);
		setDrafts(next.drafts);
		if (next.args !== selection.args) {
			commit({
				...route,
				selection: { preset: next.preset, args: next.args },
			});
		}
	};

	// The focus in the shell: the element to return to and the last used control. The iframe
	// itself does not count; F6 anywhere in the shell goes to the frame. Tab may leave the shell
	// for the frame; if it stays in the shell, the next focus there says so.
	const keyboard = useRef<ShellEvents | undefined>(undefined);
	keyboard.current = {
		focusin: (event) => {
			const { target } = event;
			if (!(target instanceof HTMLElement) || target === iframe.current) return;
			inFrame.current = false;
			lastFocus.current = target;
			const key =
				target.closest<HTMLElement>("[data-control]")?.dataset.control;
			if (key !== undefined) lastControl.current = key;
		},
		keydown: (event) => {
			if (event.key === "Tab") inFrame.current = true;
			if (!isF6(event) || !shown) return;
			event.preventDefault();
			toFrame();
		},
	};

	useEffect(() => {
		if (!root) return;
		const focusin = (event: FocusEvent) => keyboard.current?.focusin(event);
		const keydown = (event: KeyboardEvent) => keyboard.current?.keydown(event);
		root.addEventListener("focusin", focusin);
		root.addEventListener("keydown", keydown);
		return () => {
			root.removeEventListener("focusin", focusin);
			root.removeEventListener("keydown", keydown);
		};
	}, [root]);

	return (
		<div
			ref={setRoot}
			data-shell=""
			data-theme={system}
			className="flex h-screen overflow-hidden bg-background text-foreground"
		>
			<aside className="flex w-64 flex-none flex-col gap-3 overflow-y-auto border-sidebar-border border-r bg-sidebar p-3 text-sidebar-foreground">
				<p className="m-0 px-2 pt-1 font-medium text-sm">pulk UI catalog</p>
				<Input
					type="search"
					aria-label="Filter components"
					placeholder="Filter components"
					value={query}
					onChange={(event) => setQuery(event.target.value)}
				/>
				<nav aria-label="Components" className="flex flex-col gap-px">
					{listed.map((entry) => (
						<SidebarItem
							key={entry.slug}
							current={entry.slug === route.slug}
							onClick={() => openStory(entry)}
						>
							{entry.title}
						</SidebarItem>
					))}
					{listed.length === 0 && (
						<EmptyState title="No matching component" className="px-2 py-6">
							No component name contains “{query.trim()}”. Change or clear the
							filter.
						</EmptyState>
					)}
				</nav>
			</aside>
			<main className="flex min-w-0 flex-1 flex-col gap-6 overflow-y-auto p-6">
				{story ? (
					<header className="flex flex-col gap-2">
						<h1 className="m-0 font-semibold text-2xl">{story.title}</h1>
						<div className="flex flex-wrap items-center gap-2 text-muted-foreground text-sm">
							{story.hx.map((name) => (
								<InlineCode key={name}>{name}</InlineCode>
							))}
							{story.anchor !== "" && (
								<a
									href={docsUrl(story.anchor)}
									className="text-primary underline-offset-4 hover:underline"
								>
									Design system
								</a>
							)}
						</div>
					</header>
				) : (
					<EmptyState title="Component not found">
						No component is registered as <InlineCode>{route.slug}</InlineCode>.
						Choose one in the list or filter it by name.
					</EmptyState>
				)}
				<section
					aria-label="Canvas"
					hidden={!shown}
					className="flex flex-col gap-3"
				>
					<div className="flex flex-wrap items-center gap-3">
						<SegmentedControl
							aria-label="Theme"
							options={themeOptions}
							value={route.theme}
							onValueChange={(value) => {
								const theme = themes.find((name) => name === value);
								if (theme) commit({ ...route, theme });
							}}
						/>
						<SegmentedControl
							aria-label="Device"
							options={deviceOptions}
							value={route.device}
							onValueChange={(value) => {
								const device = publicDevices.find((name) => name === value);
								if (device) commit({ ...route, device });
							}}
						/>
						<p id={hintId} className="m-0 text-muted-foreground text-xs">
							F6 moves the focus between the preview and its controls.
						</p>
					</div>
					<div className="overflow-x-auto rounded-lg border border-border bg-muted">
						<iframe
							ref={iframe}
							title="Preview"
							aria-describedby={hintId}
							aria-keyshortcuts="F6"
							style={{ width: frameWidth(route.device) }}
							className="mx-auto block h-120 border-none bg-background"
						/>
					</div>
				</section>
				{story && selection && preset && (
					<div ref={presets} className="min-w-0 overflow-x-auto">
						<Tabs
							label="Presets"
							variant="line"
							value={selection.preset}
							onValueChange={choosePreset}
							items={story.presets.map((entry) => ({
								value: entry.name,
								label: entry.name,
								content:
									entry.name === selection.preset ? (
										<Panel
											story={story}
											preset={preset}
											args={selection.args}
											drafts={drafts}
											device={route.device}
											container={root}
											onEdit={editField}
										/>
									) : null,
							}))}
						/>
					</div>
				)}
			</main>
		</div>
	);
}
