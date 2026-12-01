import { Switch, type SwitchProps } from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type SwitchArgs = { label: string; defaultChecked: boolean; disabled: boolean };

// The row is the case's only child; the state word stands between label and switch. The knob
// (Radix `Switch.Thumb`) stands in for `.hx-switch::after` of the reference (drift/run.ts).
const row = {
	":scope > div": "row",
	"[role=switch] > span": "switch::after",
};
const withState = { ...row, ":scope > div > span:nth-child(2)": "state" };

const onOff = { on: "on", off: "off" };

// A switch with or without its state words before it.
const toggle =
	(words: boolean) =>
	(args: SwitchArgs, { mark }: StoryContext): SwitchProps => ({
		...mark("switch"),
		label: args.label,
		...(words && { stateLabels: onOff }),
		...(args.defaultChecked && { defaultChecked: true }),
		...(args.disabled && { disabled: true }),
	});

const edit = "Edit files in the workspace";
const shell = "Run shell commands without asking";
const off = { defaultChecked: false, disabled: false };

/** The Switch story: the example of docs/design-system.md, section Switch, as its presets. */
export const switchStory = story(Switch)<SwitchArgs>({
	slug: "switch",
	title: "Switch",
	hx: ["hx-switch", "hx-switch-row", "hx-switch-state"],
	anchor: "switch",
	components: { Switch },
	controls: {
		label: { type: "text", required: true },
		defaultChecked: { type: "boolean" },
		disabled: { type: "boolean" },
	},
	props: toggle(false),
	// A new start value starts the switch again in the preview; other edits keep its state.
	render: (props) => (
		<Switch key={String(props.defaultChecked === true)} {...props} />
	),
	presets: {
		on: { parts: row, args: { ...off, label: edit, defaultChecked: true } },
		off: { parts: row, args: { ...off, label: edit } },
		"off-state": {
			parts: withState,
			args: { ...off, label: shell },
			props: toggle(true),
		},
		"on-state": {
			parts: withState,
			args: { ...off, label: shell, defaultChecked: true },
			props: toggle(true),
		},
		disabled: { parts: row, args: { ...off, label: edit, disabled: true } },
		"disabled-on": {
			parts: row,
			args: { label: edit, defaultChecked: true, disabled: true },
		},
	},
});
