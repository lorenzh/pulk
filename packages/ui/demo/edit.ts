import {
	decode,
	formatArg,
	presetOf,
	type Selection,
	type Story,
} from "./story.ts";

/** An input that is not valid yet: what the field shows, and why it is not applied. */
export type Draft = { value: string; error: string };

/**
 * The state of the controls: the last valid selection, which preview, code and link show, and
 * the drafts of the fields whose current input is invalid.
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

/**
 * Applies the input of one control. A valid input is committed with the args the story seeds
 * for it; the drafts of the other fields are tried again, because the commit may have made
 * them valid. An input its control or a constraint rejects becomes a draft, and the selection
 * stays as it was.
 */
export function edit(
	story: Story,
	state: EditState,
	key: string,
	raw: string,
): EditState {
	const control = story.controls[key];
	if (!control || !presetOf(story, state.preset).controls.includes(key)) {
		return state;
	}
	const reject = (error: string): EditState => ({
		...state,
		drafts: { ...state.drafts, [key]: { value: raw, error } },
	});
	const value = decode(control, raw);
	if (value === undefined) return reject(`Enter a valid value for ${key}.`);
	const args = story.seed({ ...state.args, [key]: value }, key);
	const failed = story.constraints.find(
		(constraint) => !constraint.valid(args),
	);
	if (failed) return reject(failed.message);
	return Object.entries(state.drafts)
		.filter(([name]) => name !== key)
		.reduce<EditState>(
			(next, [name, draft]) => edit(story, next, name, draft.value),
			{ preset: state.preset, args, drafts: {} },
		);
}
