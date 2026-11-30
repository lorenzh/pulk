import { Switch } from "../../src/index.ts";
import type { Case } from "../cases.ts";

// The row is the case's only child; the state word stands between label and switch. The knob
// (Radix `Switch.Thumb`) stands in for `.hx-switch::after` of the reference (drift/run.ts).
const row = {
	":scope > div": "row",
	"[role=switch] > span": "switch::after",
};
const withState = { ...row, ":scope > div > span:nth-child(2)": "state" };

const onOff = { on: "on", off: "off" };

/** Switch cases: the example of docs/design-system.md, section Switch, with fixed sample text. */
export const switchCases: Record<string, Case> = {
	on: {
		parts: row,
		render: () => (
			<Switch
				data-part="switch"
				label="Edit files in the workspace"
				defaultChecked
			/>
		),
	},
	off: {
		parts: row,
		render: () => (
			<Switch data-part="switch" label="Edit files in the workspace" />
		),
	},
	"off-state": {
		parts: withState,
		render: () => (
			<Switch
				data-part="switch"
				label="Run shell commands without asking"
				stateLabels={onOff}
			/>
		),
	},
	"on-state": {
		parts: withState,
		render: () => (
			<Switch
				data-part="switch"
				label="Run shell commands without asking"
				stateLabels={onOff}
				defaultChecked
			/>
		),
	},
	disabled: {
		parts: row,
		render: () => (
			<Switch data-part="switch" label="Edit files in the workspace" disabled />
		),
	},
	"disabled-on": {
		parts: row,
		render: () => (
			<Switch
				data-part="switch"
				label="Edit files in the workspace"
				defaultChecked
				disabled
			/>
		),
	},
};
