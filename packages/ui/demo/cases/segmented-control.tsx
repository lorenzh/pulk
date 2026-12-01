import {
	SegmentedControl,
	type SegmentedControlOption,
	type SegmentedControlProps,
	type SegmentedControlWidth,
} from "../../src/index.ts";
import { story } from "../story.ts";

type SegmentedControlArgs = {
	"aria-label": string;
	defaultValue: "light" | "dark" | "system";
	width: SegmentedControlWidth;
};

const parts = {
	"[role=radiogroup]": "seg",
	"[role=radio][aria-checked=true]": "segment-selected",
	"[role=radio][aria-checked=false]": "segment",
};

const themes: SegmentedControlOption[] = [
	{ value: "light", label: "Light" },
	{ value: "dark", label: "Dark" },
	{ value: "system", label: "System" },
];

const segmented = (args: SegmentedControlArgs): SegmentedControlProps => ({
	"aria-label": args["aria-label"],
	options: themes,
	defaultValue: args.defaultValue,
	...(args.width !== "auto" && { width: args.width }),
});

const theme = { "aria-label": "Theme", defaultValue: "system" } as const;

/**
 * The SegmentedControl story: the example of docs/design-system.md, section SegmentedControl,
 * and the `hx-seg--fill` form of section Menu, as its presets.
 */
export const segmentedControlStory = story(
	SegmentedControl,
)<SegmentedControlArgs>({
	slug: "segmented-control",
	title: "SegmentedControl",
	hx: ["hx-seg"],
	anchor: "segmentedcontrol",
	components: { SegmentedControl },
	controls: {
		"aria-label": { type: "text", required: true },
		defaultValue: { type: "select", options: ["light", "dark", "system"] },
		width: { type: "select", options: ["auto", "fill"] },
	},
	props: segmented,
	// A new start value starts the control again in the preview; other edits keep its state.
	render: (props) => <SegmentedControl key={props.defaultValue} {...props} />,
	presets: {
		default: { parts, args: { ...theme, width: "auto" } },
		fill: { parts, args: { ...theme, width: "fill" } },
	},
});
