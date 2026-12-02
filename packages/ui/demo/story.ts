import type { ReactElement, ReactNode } from "react";
import type { Case, CaseRender } from "./cases.ts";
import type { Device } from "./matrix.ts";
import { type ExampleModule, toJsx, toModule } from "./source.ts";

/** The keys of the route: no story uses one as its slug or as a control. */
export const reservedKeys = ["all", "preset", "theme", "device"] as const;
export type ReservedKey = (typeof reservedKeys)[number];

export type ArgValue = string | number | boolean;

/** The editable values of a story, by the prop each one sets. */
export type Args = Readonly<Record<string, ArgValue>>;

/** The keys and the value types of a prop, over every member of a props union. */
export type PropKey<P> = P extends unknown ? Extract<keyof P, string> : never;
export type PropValue<P, K extends PropertyKey> = P extends unknown
	? K extends keyof P
		? P[K]
		: never
	: never;

/**
 * The check on the args of a story: every key is a prop of some member of the component's
 * props, none is reserved for the route, and its values are values of that prop.
 */
export type ArgsFor<P, A> = {
	[K in keyof A]: K extends Exclude<PropKey<P>, ReservedKey>
		? Extract<PropValue<P, K>, ArgValue>
		: never;
};

export type SelectControl<V> = { type: "select"; options: readonly V[] };
export type BooleanControl = { type: "boolean" };
/** `required` rejects a blank text. */
export type TextControl = { type: "text"; required?: boolean };
export type NumberControl = { type: "number"; min: number; max: number };
export type Control =
	| SelectControl<string>
	| BooleanControl
	| TextControl
	| NumberControl;

/** The control of an arg, from its value type. */
export type ControlOf<V> = [V] extends [boolean]
	? BooleanControl
	: [V] extends [number]
		? NumberControl
		: string extends V
			? TextControl
			: SelectControl<V>;

/** `drift`: a case of the drift check; `preview`: the live example; `code`: the copied JSX. */
export type StoryMode = "drift" | "preview" | "code";

export type StoryContext = {
	mode: StoryMode;
	/** The device selected by the catalog route or case matrix. */
	device: Device;
	/** The portal target of an overlay; `null` in code mode. */
	container: HTMLElement | null;
	/** The `data-part` marker of the drift check; empty in the other modes. */
	mark: (part: string) => { "data-part"?: string };
};

/** Builds the complete props of the component from the args. */
export type PropsBuilder<P, A> = (args: A, context: StoryContext) => P;

/** A rule over several args; a link that breaks it gets `fields` back from the preset. */
export type Constraint<A> = {
	fields: readonly (keyof A & string)[];
	message: string;
	valid: (args: A) => boolean;
};

export type Preset<P, A> = {
	args: A;
	/** A CSS selector inside the case wrapper to the `data-part` name the drift check sets. */
	parts?: Record<string, string>;
	/** The controls that apply; without it, all. A composed preset fixes the rest. */
	controls?: readonly (keyof A & string)[];
	/** Devices where the argument can override the preset. */
	controlDevices?: Readonly<
		Partial<Record<keyof A & string, readonly Device[]>>
	>;
	/** Devices that show the editor for an argument that the route can still retain. */
	editorDevices?: Readonly<
		Partial<Record<keyof A & string, readonly Device[]>>
	>;
	/** The props of a composed preset, with its fixed content. */
	props?: PropsBuilder<P, A>;
	/** The layout of a composed preset around the component, or another view of its group. */
	render?: StoryRender<P>;
};

/** Renders the example from its complete props. */
export type StoryRender<P> = (props: P, context: StoryContext) => ReactElement;

type Definition<P, A extends Args> = {
	slug: string;
	title: string;
	/** The `hx-` classes of docs/design/bundle.css that the component implements. */
	hx?: readonly string[];
	/** The anchor of the component's heading in docs/design-system.md. */
	anchor?: string;
	/** The public components of the example by export name, for the copied JSX. */
	components: Readonly<Record<string, (props: never) => ReactNode>>;
	controls: { readonly [K in keyof A]: ControlOf<A[K]> };
	props: PropsBuilder<P, A>;
	render: StoryRender<P>;
	/** The presets in the order of their tabs. */
	presets: Readonly<Record<string, Preset<P, A>>>;
	constraints?: readonly Constraint<A>[];
	/**
	 * The control that F6 in the preview focuses in the shell, whatever control was used last:
	 * the title of an open Dialog.
	 */
	focus?: keyof A & string;
	/** Completes the args after the edit of `changed`, before they are validated. */
	seed?: (args: A, changed: string, presets: Readonly<Record<string, A>>) => A;
	/**
	 * A stateful example: the copied code is a module with `function Example`, its state and the
	 * handlers the page passes, printed from the same tree as the preview (source.ts).
	 */
	example?: (
		args: A,
		preset: string,
		context: StoryContext,
	) => ExampleModule | undefined;
	/** The JSX of an example the printer cannot reproduce (state, handlers). */
	source?: (args: A, preset: string, context: StoryContext) => string;
};

export type StoryDefinition<P, A extends Args & ArgsFor<P, A>> = Definition<
	P,
	A
>;

/** Scalar controls for a composition can describe nested content or a choice of props. */
type CompositionArgs = Args & { [K in ReservedKey]?: never };
export type CompositionDefinition<P, A extends CompositionArgs> = Definition<
	P,
	A
>;

export type StoryPreset = {
	name: string;
	args: Args;
	parts: Record<string, string> | undefined;
	/** The applicable controls in declaration order. */
	controls: readonly string[];
	controlDevices?: Readonly<Partial<Record<string, readonly Device[]>>>;
	editorDevices?: Readonly<Partial<Record<string, readonly Device[]>>>;
};

export type StoryConstraint = {
	fields: readonly string[];
	message: string;
	valid: (args: Args) => boolean;
};

/** A registered story: what the route, the controls, the preview and the drift cases use. */
export type Story = {
	slug: string;
	title: string;
	/** The `hx-` classes of bundle.css; empty for a story outside the catalog. */
	hx: readonly string[];
	/** The heading anchor in docs/design-system.md; empty for a story outside the catalog. */
	anchor: string;
	controls: Readonly<Record<string, Control>>;
	presets: readonly StoryPreset[];
	/** The preset of a link without a valid one: `default`, else the first declared. */
	fallback: StoryPreset;
	constraints: readonly StoryConstraint[];
	/** The control F6 from the preview goes to when it applies; else the last used or first. */
	focus?: string | undefined;
	seed: (args: Args, changed: string) => Args;
	render: (preset: string, args: Args, context: StoryContext) => ReactElement;
	code: (preset: string, args: Args, device?: Device) => string;
};

export type Selection = { preset: string; args: Args };

const decimal = /^-?(?:\d+(?:\.\d+)?|\.\d+)$/;

/**
 * The raw input of a value, as a field shows it and a link writes it: a number as a plain
 * decimal, never with an exponent, so that `decode` accepts it again.
 */
export function formatArg(value: ArgValue): string {
	const text = String(value);
	const exponent = /^(-?)(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(text);
	if (typeof value !== "number" || !exponent) return text;
	const [, sign = "", lead = "", rest = "", power = "0"] = exponent;
	const digits = `${lead}${rest}`;
	const point = 1 + Number(power);
	return point <= 0
		? `${sign}0.${"0".repeat(-point)}${digits}`
		: `${sign}${digits.padEnd(point, "0")}`;
}

/** The link of a heading anchor in the versioned design system on GitHub. */
export function docsUrl(anchor: string): string {
	return `https://github.com/lorenzh/pulk/blob/main/docs/design-system.md#${anchor}`;
}

/** The value of a raw input under its control, or `undefined` when the control rejects it. */
export function decode(control: Control, raw: string): ArgValue | undefined {
	switch (control.type) {
		case "select":
			return control.options.includes(raw) ? raw : undefined;
		case "boolean":
			if (raw === "true") return true;
			return raw === "false" ? false : undefined;
		case "number": {
			const value = decimal.test(raw) ? Number(raw) : Number.NaN;
			return value >= control.min && value <= control.max ? value : undefined;
		}
		case "text":
			return control.required && raw.trim() === "" ? undefined : raw;
	}
}

// A value fits its control when its raw input decodes to it again, as in a field and a link.
const accepts = (control: Control, value: ArgValue) =>
	decode(control, formatArg(value)) === value;

export function presetOf(story: Story, name: string | undefined): StoryPreset {
	return story.presets.find((preset) => preset.name === name) ?? story.fallback;
}

/** Arguments that a route may store for this preset and device. */
export function routeControlsFor(
	preset: StoryPreset,
	device: Device,
): readonly string[] {
	const { controls, controlDevices } = preset;
	if (!controlDevices) return controls;
	return controls.filter(
		(key) => controlDevices[key]?.includes(device) ?? true,
	);
}

/** Editors available on this device. A hidden editor can still have a saved value. */
export function controlsFor(
	preset: StoryPreset,
	device: Device,
): readonly string[] {
	const keys = routeControlsFor(preset, device);
	const { editorDevices } = preset;
	return editorDevices
		? keys.filter((key) => editorDevices[key]?.includes(device) ?? true)
		: keys;
}

// Puts the fields of every failed constraint back to the preset, pass by pass, until the args
// are valid. A registered preset is valid, so each pass removes at least one override.
function restore(story: Story, base: Args, args: Args): Args {
	const failed = story.constraints.filter(
		(constraint) => !constraint.valid(args),
	);
	if (failed.length === 0) return args;
	const fields = failed
		.flatMap((constraint) => constraint.fields)
		.filter((field) => args[field] !== base[field]);
	if (fields.length === 0) return base;
	const next: Record<string, ArgValue> = { ...args };
	for (const field of fields) {
		const value = base[field];
		if (value !== undefined) next[field] = value;
	}
	return restore(story, base, next);
}

/**
 * The valid selection for a requested preset and raw overrides: an unknown preset falls back,
 * an override that is missing, inapplicable or rejected by its control falls back alone, and
 * overrides that break a constraint fall back together.
 */
export function resolve(
	story: Story,
	preset: string | undefined,
	overrides: Readonly<Record<string, string | undefined>>,
	device: Device = "desktop",
): Selection {
	const base = presetOf(story, preset);
	const args: Record<string, ArgValue> = { ...base.args };
	for (const key of routeControlsFor(base, device)) {
		const control = story.controls[key];
		const raw = overrides[key];
		const value =
			control && raw !== undefined ? decode(control, raw) : undefined;
		if (value !== undefined) args[key] = value;
	}
	return { preset: base.name, args: restore(story, base.args, args) };
}

const problem = (slug: string, reason: string) =>
	new Error(`Story ${slug}: ${reason}`);

const isReserved = (key: string) =>
	reservedKeys.some((reserved) => reserved === key);

const validHx = (hx: readonly string[]) =>
	hx.length > 0 && hx.every((name) => /^hx-[a-z0-9-]+$/.test(name));

const controlTypes: readonly string[] = ["select", "boolean", "text", "number"];

function isControl(value: unknown): value is Control {
	return (
		typeof value === "object" &&
		value !== null &&
		"type" in value &&
		typeof value.type === "string" &&
		controlTypes.includes(value.type)
	);
}

const codeContext: Omit<StoryContext, "device"> = {
	mode: "code",
	container: null,
	mark: () => ({}),
};

// The export names of the public components; the component of the story is one of them.
function publicNames(
	slug: string,
	component: unknown,
	components: Readonly<Record<string, unknown>>,
): Map<unknown, string> {
	const names = new Map<unknown, string>();
	for (const [name, value] of Object.entries(components)) {
		names.set(value, name);
	}
	if (!names.has(component)) {
		throw problem(slug, "its component has no public name");
	}
	return names;
}

// The declared controls: no key is reserved for the route and every control is well formed.
function checkedControls(
	slug: string,
	declared: readonly [string, unknown][],
): Record<string, Control> {
	const controls: Record<string, Control> = {};
	for (const [key, control] of declared) {
		if (isReserved(key) || !isControl(control)) {
			throw problem(slug, `the control ${key} is reserved or malformed`);
		}
		controls[key] = control;
	}
	return controls;
}

// Whether the args give every control, and nothing else, a value the control accepts.
function fits(
	controls: Readonly<Record<string, Control>>,
	args: Args,
): boolean {
	const keys = Object.keys(controls);
	return (
		Object.keys(args).length === keys.length &&
		keys.every((key) => {
			const control = controls[key];
			const value = args[key];
			return (
				control !== undefined && value !== undefined && accepts(control, value)
			);
		})
	);
}

// The typed callbacks of a definition get args only through this check.
function typedArgs<A extends Args>(
	slug: string,
	controls: Readonly<Record<string, Control>>,
) {
	const conforms = (args: Args): args is A => fits(controls, args);
	return (args: Args): A => {
		if (!conforms(args)) {
			throw problem(slug, "the args do not fit the controls");
		}
		return args;
	};
}

// A declared preset: its args fit the controls and satisfy the constraints.
function checkedPreset(
	slug: string,
	name: string,
	preset: Pick<
		Preset<unknown, Args>,
		"args" | "parts" | "controls" | "controlDevices" | "editorDevices"
	>,
	controls: Readonly<Record<string, Control>>,
	constraints: readonly StoryConstraint[],
): StoryPreset {
	if (!fits(controls, preset.args)) {
		throw problem(slug, `the preset ${name} does not fit the controls`);
	}
	if (!constraints.every((constraint) => constraint.valid(preset.args))) {
		throw problem(slug, `the preset ${name} violates a constraint`);
	}
	const keys = Object.keys(controls);
	const applicable = preset.controls ?? keys;
	return {
		name,
		args: preset.args,
		parts: preset.parts,
		controls: keys.filter((key) => applicable.includes(key)),
		...(preset.controlDevices && { controlDevices: preset.controlDevices }),
		...(preset.editorDevices && { editorDevices: preset.editorDevices }),
	};
}

// The preset of a link without a valid one: `default`, else the first declared.
function fallbackOf(
	slug: string,
	presets: readonly StoryPreset[],
): StoryPreset {
	const fallback =
		presets.find((preset) => preset.name === "default") ?? presets[0];
	if (!fallback) throw problem(slug, "it has no preset");
	return fallback;
}

// The slug and the metadata of a definition: the slug is not blank or reserved, and declared
// `hx-` classes and a declared docs anchor are well formed. Absent metadata stays empty.
function checkedMetadata(definition: {
	slug: string;
	hx?: readonly string[];
	anchor?: string;
}): { hx: readonly string[]; anchor: string } {
	const { slug, hx, anchor } = definition;
	if (slug.trim() === "" || isReserved(slug)) {
		throw problem(slug, "the slug is blank or reserved");
	}
	if ((hx !== undefined && !validHx(hx)) || anchor?.trim() === "") {
		throw problem(slug, "its metadata needs hx- classes and a docs anchor");
	}
	return { hx: hx ?? [], anchor: anchor ?? "" };
}

/**
 * Defines the story of a component: `story(Button)<ButtonArgs>({ ... })`. The component binds
 * the props, the args name the editable ones, and `props` builds a complete member of the
 * props union from them. The definition is checked here: the slug and the control keys are not
 * reserved, the component has a public name, and every preset fits its controls and satisfies
 * the constraints.
 */
export function story<P>(component: (props: P) => ReactNode) {
	return function define<A extends Args & ArgsFor<P, A>>(
		definition: StoryDefinition<P, A>,
	): Story {
		return defineStory(component, definition);
	};
}

/** Defines a story whose scalar controls belong to the example composition. */
export function compositionStory<P>(component: (props: P) => ReactNode) {
	return function define<A extends CompositionArgs, ExampleProps = P>(
		definition: CompositionDefinition<ExampleProps, A>,
	): Story {
		return defineStory(component, definition);
	};
}

function defineStory<P, A extends Args>(
	component: (props: never) => ReactNode,
	definition: Definition<P, A>,
): Story {
	const { slug } = definition;
	const { hx, anchor } = checkedMetadata(definition);
	const names = publicNames(slug, component, definition.components);

	const declared: [string, unknown][] = Object.entries(definition.controls);
	const controls = checkedControls(slug, declared);

	const typed = typedArgs<A>(slug, controls);

	const constraints: StoryConstraint[] = (definition.constraints ?? []).map(
		(constraint) => ({
			fields: constraint.fields,
			message: constraint.message,
			valid: (args) => constraint.valid(typed(args)),
		}),
	);

	const declaredPresets = new Map(Object.entries(definition.presets));
	const presets: StoryPreset[] = [];
	const presetArgs: Record<string, A> = {};
	for (const [name, preset] of declaredPresets) {
		presets.push(checkedPreset(slug, name, preset, controls, constraints));
		presetArgs[name] = preset.args;
	}
	const fallback = fallbackOf(slug, presets);

	const render: Story["render"] = (preset, args, context) => {
		const declared = declaredPresets.get(preset);
		const build = declared?.props ?? definition.props;
		const view = declared?.render ?? definition.render;
		return view(build(typed(args), context), context);
	};

	const code: Story["code"] = (preset, args, device = "desktop") => {
		const context: StoryContext = { ...codeContext, device };
		if (definition.source)
			return definition.source(typed(args), preset, context);
		const element = render(preset, args, context);
		const module = definition.example?.(typed(args), preset, context);
		return module ? toModule(element, names, module) : toJsx(element, names);
	};

	return {
		slug,
		title: definition.title,
		hx,
		anchor,
		controls,
		presets,
		fallback,
		constraints,
		focus: definition.focus,
		seed: (args, changed) =>
			definition.seed
				? definition.seed(typed(args), changed, presetArgs)
				: args,
		render,
		code,
	};
}

/**
 * The stories of the catalog: a slug is registered once, and every story has its metadata, the
 * `hx-` classes and the docs anchor of its component.
 */
export function registerStories(stories: readonly Story[]): readonly Story[] {
	const seen = new Set<string>();
	for (const { slug } of stories) {
		if (seen.has(slug)) throw problem(slug, "the slug is registered twice");
		seen.add(slug);
	}
	for (const { slug, hx, anchor } of stories) {
		if (!validHx(hx) || anchor.trim() === "") {
			throw problem(slug, "its metadata needs hx- classes and a docs anchor");
		}
	}
	return stories;
}

const driftMark: StoryContext["mark"] = (part) => ({ "data-part": part });

/**
 * The legacy adapter: the presets of a story as the cases of the drift check, each with its
 * preset args, its `data-part` markers and the case wrapper as the portal target.
 */
export function storyCases(story: Story): Record<string, Case> {
	return Object.fromEntries(
		story.presets.map((preset): [string, Case] => {
			const render: CaseRender = ({ container, device }) =>
				story.render(preset.name, preset.args, {
					mode: "drift",
					device,
					container,
					mark: driftMark,
				});
			return [
				preset.name,
				preset.parts ? { render, parts: preset.parts } : render,
			];
		}),
	);
}
