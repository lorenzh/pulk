import {
	Select,
	type SelectOption,
	type SelectProps,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type SelectArgs = {
	label: string;
	placeholder: string;
	hint: string;
	disabled: boolean;
};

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

// A select with the fixed value, width and open state of its preset; a blank hint is left out.
const select =
	({
		defaultValue,
		width,
		defaultOpen,
	}: Pick<SelectProps, "defaultValue" | "width" | "defaultOpen">) =>
	(args: SelectArgs, { container }: StoryContext): SelectProps => ({
		label: args.label,
		placeholder: args.placeholder,
		...(args.hint !== "" && { hint: args.hint }),
		options: models,
		...(defaultValue !== undefined && { defaultValue }),
		...(width !== undefined && { width }),
		...(args.disabled && { disabled: true }),
		...(defaultOpen === true && { defaultOpen }),
		...(container && { container }),
	});

const chosen = "claude-sonnet-4-5";

const base: SelectArgs = {
	label: "Model",
	placeholder: "Choose a model",
	hint: "",
	disabled: false,
};

/**
 * The Select story: the example of docs/design-system.md, section Select, as its presets. `open`
 * is an overlay case (demo/matrix.ts): its listbox opens into the case wrapper.
 */
export const selectStory = story(Select)<SelectArgs>({
	slug: "select",
	title: "Select",
	hx: ["hx-select"],
	anchor: "select",
	components: { Select },
	controls: {
		label: { type: "text", required: true },
		placeholder: { type: "text", required: true },
		hint: { type: "text" },
		disabled: { type: "boolean" },
	},
	props: select({ defaultValue: chosen }),
	render: (props) => <Select {...props} />,
	presets: {
		default: {
			parts: withHint,
			args: { ...base, hint: "Depends on the harness." },
		},
		placeholder: { parts: field, args: base, props: select({}) },
		narrow: {
			parts: field,
			args: base,
			props: select({ defaultValue: chosen, width: "narrow" }),
		},
		disabled: { parts: field, args: { ...base, disabled: true } },
		open: {
			parts: {
				...field,
				"[role=listbox]": "menu",
				"[role=option][data-state=checked]": "option-selected",
				"[role=option][data-state=unchecked]": "option",
			},
			args: base,
			props: select({
				defaultValue: chosen,
				width: "narrow",
				defaultOpen: true,
			}),
		},
	},
});
