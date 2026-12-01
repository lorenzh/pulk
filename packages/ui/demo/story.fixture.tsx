import { story } from "./story.ts";

type MeterProps = {
	unit: "px" | "rem";
	value: number;
	compact?: boolean;
	label: string;
};

export function Meter({ unit, value, compact = false, label }: MeterProps) {
	return <output data-compact={compact}>{`${label} ${value}${unit}`}</output>;
}

type MeterArgs = {
	unit: "px" | "rem";
	value: number;
	compact: boolean;
	label: string;
};

/**
 * A synthetic story for the tests: no `default` preset, a number control, three overlapping
 * constraints and a preset whose only applicable control is the label.
 */
export const meterStory = story(Meter)<MeterArgs>({
	slug: "meter",
	title: "Meter",
	components: { Meter },
	controls: {
		unit: { type: "select", options: ["px", "rem"] },
		value: { type: "number", min: 0, max: 100 },
		compact: { type: "boolean" },
		label: { type: "text", required: true },
	},
	props: (args) => args,
	render: (props) => <Meter {...props} />,
	constraints: [
		{
			fields: ["unit", "value"],
			message: "A rem value is at most 10.",
			valid: (args) => args.unit === "px" || args.value <= 10,
		},
		{
			fields: ["value", "compact"],
			message: "A compact meter starts at 8.",
			valid: (args) => !args.compact || args.value >= 8,
		},
		{
			fields: ["compact", "label"],
			message: "A compact meter has a label of at most 12 characters.",
			valid: (args) => !args.compact || args.label.length <= 12,
		},
	],
	presets: {
		wide: { args: { unit: "px", value: 4, compact: false, label: "Width" } },
		fixed: {
			args: { unit: "rem", value: 8, compact: true, label: "Gap" },
			controls: ["label"],
		},
	},
});
