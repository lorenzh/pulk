import { type ReactElement, useId, useState } from "react";
import {
	OptionCard,
	type OptionCardColumns,
	type OptionCardOption,
	type OptionCardProps,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

const machineValues = ["studio-mac", "build-box", "laptop"] as const;
const harnessValues = ["claude", "codex", "cursor"] as const;

type OptionCardArgs = {
	value: (typeof machineValues)[number] | (typeof harnessValues)[number];
	columns: OptionCardColumns;
};

// The group is rendered by the component and marked here, with the parts of the first checked,
// the first unchecked selectable, the first offline and the first disabled card. Only the checked
// card is a tab stop.
const card = (selector: string, name: string) => ({
	[selector]: name,
	[`${selector} > [data-on]`]: `${name}-dot`,
	[`${selector} > [data-slot='option-text']`]: `${name}-text`,
	[`${selector} > [data-slot='option-text'] > b`]: `${name}-name`,
	[`${selector} > [data-slot='option-text'] > span`]: `${name}-info`,
	[`${selector} > [data-slot='option-radio']`]: `${name}-radio`,
});

const radio = "[role=radiogroup] > [role=radio]";

const parts = {
	"[role=radiogroup]": "options",
	...card(`${radio}[aria-checked=true]`, "checked"),
	...card(
		`${radio}[aria-checked=false]:not([aria-disabled=true]):is(:has([data-on=true]), :not(:has([data-on])))`,
		"option",
	),
	...card(`${radio}[aria-checked=false]:has([data-on=false])`, "offline"),
	...card(`${radio}[aria-disabled=true]`, "disabled"),
};

const machines: OptionCardOption[] = [
	{
		value: "studio-mac",
		name: "studio-mac",
		info: "macOS · 3 bots",
		dot: "online",
	},
	{
		value: "build-box",
		name: "build-box",
		info: "Linux · 2 bots",
		dot: "online",
	},
	{
		value: "laptop",
		name: "laptop",
		info: "macOS · offline since 09:40",
		dot: "offline",
	},
];

const harnesses: OptionCardOption[] = [
	{ value: "claude", name: "Claude Code", info: "Signed in" },
	{ value: "codex", name: "Codex", info: "Signed in" },
	{ value: "cursor", name: "Cursor", info: "Not installed", disabled: true },
];

const harnessesOffline: OptionCardOption[] = [
	{ value: "claude", name: "Claude Code", info: "Signed in" },
	{ value: "codex", name: "Codex", info: "Not installed", disabled: true },
	{ value: "cursor", name: "Cursor", info: "Not installed", disabled: true },
];

// The page that the example is: a label (`hx-field` with `hx-label`, not part of the component)
// and the group, named by the label. The same tree is the preview and, with its state named, the
// copied code.
const labelled = (label: string, labelId: string, group: ReactElement) => (
	<div className="flex flex-col gap-1.5">
		<span id={labelId} className="font-medium text-[13px] leading-5">
			{label}
		</span>
		{group}
	</div>
);

// The page keeps the value, starting with the value of the preset.
function Group({
	label,
	initial,
	...props
}: Omit<OptionCardProps, "value" | "onValueChange" | "aria-labelledby"> & {
	label: string;
	initial: string;
}) {
	const id = useId();
	const [value, setValue] = useState(initial);
	return labelled(
		label,
		id,
		<OptionCard
			aria-labelledby={id}
			{...props}
			value={value}
			onValueChange={setValue}
		/>,
	);
}

// The setter of the state in the copied code; the preview keeps its own state.
const setValue = (_value: string) => {};

const group =
	(options: readonly OptionCardOption[]) =>
	(args: OptionCardArgs): OptionCardProps => ({
		"aria-labelledby": "",
		options,
		value: args.value,
		onValueChange: setValue,
		columns: args.columns,
	});

// The label of the group: the preview keeps the value in a page component; the code names the
// state the example declares.
const page =
	(label: string) =>
	(props: OptionCardProps, { mode }: StoryContext): ReactElement => {
		const { options, value, columns } = props;
		if (mode === "code") {
			return labelled(
				label,
				"labelId",
				<OptionCard
					aria-labelledby="labelId"
					options={options}
					value={value}
					onValueChange={setValue}
					{...(columns !== 1 && { columns })}
				/>,
			);
		}
		// A new value from the controls starts the page again with that value.
		return (
			<Group
				key={value}
				label={label}
				options={options}
				initial={value}
				{...(columns !== undefined && { columns })}
			/>
		);
	};

// A machine is chosen in one column, a harness in three.
const valid = (args: OptionCardArgs) =>
	args.columns === 1
		? machineValues.some((value) => value === args.value)
		: harnessValues.some((value) => value === args.value);

/**
 * The OptionCard story: the machine and harness cards of docs/screens/bots.md ("New bot", "New
 * bot – machine offline") and section OptionCard of docs/design-system.md, as its presets. The
 * page keeps the selected value: the copied code is a stateful example.
 */
export const optionCardStory = story(OptionCard)<OptionCardArgs>({
	slug: "option-card",
	title: "OptionCard",
	hx: ["hx-options", "hx-option"],
	anchor: "optioncard",
	components: { OptionCard },
	controls: {
		value: {
			type: "select",
			options: [...machineValues, ...harnessValues],
		},
		columns: { type: "number", min: 1, max: 3 },
	},
	props: group(machines),
	render: page("Machine"),
	constraints: [
		{
			fields: ["value"],
			message: "Choose one of the cards of the example.",
			valid,
		},
	],
	example: (args) => ({
		statements: [
			"const labelId = useId();",
			`const [value, setValue] = useState(${JSON.stringify(args.value)});`,
		],
		bindings: [
			{ component: "span", prop: "id", code: "labelId" },
			{ component: OptionCard, prop: "aria-labelledby", code: "labelId" },
			{ component: OptionCard, prop: "value", code: "value" },
			{ value: setValue, code: "setValue" },
		],
	}),
	presets: {
		machine: {
			parts,
			args: { value: "studio-mac", columns: 1 },
			controls: ["value"],
		},
		"machine-offline": {
			parts,
			args: { value: "laptop", columns: 1 },
			controls: ["value"],
		},
		harness: {
			parts,
			args: { value: "claude", columns: 3 },
			props: group(harnesses),
			render: page("Harness"),
			controls: ["value"],
		},
		"harness-disabled": {
			parts,
			args: { value: "claude", columns: 3 },
			props: group(harnessesOffline),
			render: page("Harness"),
			controls: ["value"],
		},
	},
});
