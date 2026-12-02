import type { Device } from "./matrix.ts";
import {
	type ArgValue,
	type Control,
	controlsFor,
	decode,
	formatArg,
	presetOf,
	type Selection,
	type Story,
} from "./story.ts";

/**
 * The options of a select control that an edit of the selection accepts, in their declared
 * order: those its preset and the constraints allow with the other args as they are. Empty for
 * a control that is no select.
 */
export function choices(
	story: Story,
	selection: Selection,
	key: string,
	device: Device = "desktop",
): readonly string[] {
	const control = story.controls[key];
	if (
		control?.type !== "select" ||
		!controlsFor(presetOf(story, selection.preset), device).includes(key)
	) {
		return [];
	}
	const state = startEdit(selection);
	return control.options.filter(
		(option) =>
			edit(story, state, key, option, device).drafts[key] === undefined,
	);
}

/**
 * An input the field shows as typed: why it is not applied, or no error when it is valid and
 * only spelled differently from its value (`0.0` or `4.` while the next digit is typed).
 */
export type Draft = { value: string; error: string };

/**
 * The state of the controls: the last valid selection, which preview, code and link show, and
 * the drafts of the fields whose input is invalid or spelled differently from its value.
 */
export type EditState = Selection & { drafts: Readonly<Record<string, Draft>> };

export function startEdit(selection: Selection): EditState {
	return { ...selection, drafts: {} };
}

/** What the field of a control shows: its draft, else the valid value. */
export function fieldValue(state: EditState, key: string): string {
	const draft = state.drafts[key];
	if (draft) return draft.value;
	const value = state.args[key];
	return value === undefined ? "" : formatArg(value);
}

function rejection(key: string, control: Control): string {
	switch (control.type) {
		case "number":
			return `Enter a number from ${control.min} to ${control.max}.`;
		case "text":
			return `Enter a value for ${key}.`;
		default:
			return `Choose a value for ${key}.`;
	}
}

// The value of an input: what its control decodes, and for a number with a trailing point the
// number before it, which the next digit completes.
function decodeFieldInput(control: Control, raw: string): ArgValue | undefined {
	const value = decode(control, raw);
	if (value !== undefined || control.type !== "number") return value;
	return raw.endsWith(".") ? decode(control, raw.slice(0, -1)) : undefined;
}

// A valid spelling stays while its field still has the value it spells.
function keepSpelling(
	story: Story,
	state: EditState,
	key: string,
	draft: Draft,
): EditState {
	const control = story.controls[key];
	if (!control || decodeFieldInput(control, draft.value) !== state.args[key]) {
		return state;
	}
	return { ...state, drafts: { ...state.drafts, [key]: draft } };
}

/**
 * Applies the input of one control. A valid input is committed with the args the story seeds
 * for it, and keeps its text when it spells the value differently; the invalid drafts of the
 * other fields are tried again, because the commit may have made them valid. An input its
 * control or a constraint rejects becomes a draft, and the selection stays as it was.
 */
export function edit(
	story: Story,
	state: EditState,
	key: string,
	raw: string,
	device: Device = "desktop",
): EditState {
	const control = story.controls[key];
	if (
		!control ||
		!controlsFor(presetOf(story, state.preset), device).includes(key)
	) {
		return state;
	}
	const reject = (error: string): EditState => ({
		...state,
		drafts: { ...state.drafts, [key]: { value: raw, error } },
	});
	const value = decodeFieldInput(control, raw);
	if (value === undefined) return reject(rejection(key, control));
	const args = story.seed({ ...state.args, [key]: value }, key);
	const failed = story.constraints.find(
		(constraint) => !constraint.valid(args),
	);
	if (failed) return reject(failed.message);
	const spelled: Record<string, Draft> =
		args[key] === value && formatArg(value) !== raw
			? { [key]: { value: raw, error: "" } }
			: {};
	return Object.entries(state.drafts)
		.filter(([name]) => name !== key)
		.reduce<EditState>(
			(next, [name, draft]) =>
				draft.error === ""
					? keepSpelling(story, next, name, draft)
					: edit(story, next, name, draft.value, device),
			{ preset: state.preset, args, drafts: spelled },
		);
}
