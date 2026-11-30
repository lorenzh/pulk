import { Select, type SelectOption } from "../../src/index.ts";
import type { Case } from "../cases.ts";

const models: SelectOption[] = [
	{ value: "claude-sonnet-4-5", label: "claude-sonnet-4-5" },
	{ value: "claude-opus-4-5", label: "claude-opus-4-5" },
	{ value: "claude-haiku-4-5", label: "claude-haiku-4-5" },
];

// The field's own parts; the trigger is the combobox.
const field = {
	label: "field",
	"label > span:first-child": "label",
	"[role=combobox]": "select",
};
const withHint = { ...field, "label > span:last-child": "hint" };

/**
 * Select cases: the example of docs/design-system.md, section Select, with fixed sample text.
 * `open` is an overlay case (demo/matrix.ts): its listbox opens into the case wrapper.
 */
export const selectCases: Record<string, Case> = {
	default: {
		parts: withHint,
		render: () => (
			<Select
				label="Model"
				placeholder="Choose a model"
				hint="Depends on the harness."
				options={models}
				defaultValue="claude-sonnet-4-5"
			/>
		),
	},
	placeholder: {
		parts: field,
		render: () => (
			<Select label="Model" placeholder="Choose a model" options={models} />
		),
	},
	narrow: {
		parts: field,
		render: () => (
			<Select
				label="Model"
				placeholder="Choose a model"
				options={models}
				defaultValue="claude-sonnet-4-5"
				width="narrow"
			/>
		),
	},
	disabled: {
		parts: field,
		render: () => (
			<Select
				label="Model"
				placeholder="Choose a model"
				options={models}
				defaultValue="claude-sonnet-4-5"
				disabled
			/>
		),
	},
	open: {
		parts: {
			...field,
			"[role=listbox]": "menu",
			"[role=option][data-state=checked]": "option-selected",
			"[role=option][data-state=unchecked]": "option",
		},
		render: ({ container }) => (
			<Select
				label="Model"
				placeholder="Choose a model"
				options={models}
				defaultValue="claude-sonnet-4-5"
				width="narrow"
				defaultOpen
				container={container}
			/>
		),
	},
};
