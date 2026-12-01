import { useId, useState } from "react";
import {
	OptionCard,
	type OptionCardColumns,
	type OptionCardOption,
} from "../../src/index.ts";
import type { Case } from "../cases.ts";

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

// The page: a label (`hx-field` with `hx-label`, not part of the component) and the group, whose
// value it keeps.
function Group({
	label,
	options,
	initial,
	columns = 1,
}: {
	label: string;
	options: OptionCardOption[];
	initial: string;
	columns?: OptionCardColumns;
}) {
	const id = useId();
	const [value, setValue] = useState(initial);
	return (
		<div className="flex flex-col gap-1.5">
			<span id={id} className="font-medium text-[13px] leading-5">
				{label}
			</span>
			<OptionCard
				aria-labelledby={id}
				options={options}
				value={value}
				onValueChange={setValue}
				columns={columns}
			/>
		</div>
	);
}

/**
 * OptionCard cases: the machine and harness cards of docs/screens/bots.md ("New bot", "New bot –
 * machine offline") and section OptionCard of docs/design-system.md.
 */
export const optionCardCases: Record<string, Case> = {
	machine: {
		parts,
		render: () => (
			<Group label="Machine" options={machines} initial="studio-mac" />
		),
	},
	"machine-offline": {
		parts,
		render: () => <Group label="Machine" options={machines} initial="laptop" />,
	},
	harness: {
		parts,
		render: () => (
			<Group label="Harness" options={harnesses} initial="claude" columns={3} />
		),
	},
	"harness-disabled": {
		parts,
		render: () => (
			<Group
				label="Harness"
				options={harnessesOffline}
				initial="claude"
				columns={3}
			/>
		),
	},
};
