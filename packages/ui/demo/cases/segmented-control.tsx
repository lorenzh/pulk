import {
	SegmentedControl,
	type SegmentedControlOption,
} from "../../src/index.ts";
import type { Case } from "../cases.ts";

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

/**
 * SegmentedControl cases: the example of docs/design-system.md, section SegmentedControl, and
 * the `hx-seg--fill` form of section Menu, with fixed sample text.
 */
export const segmentedControlCases: Record<string, Case> = {
	default: {
		parts,
		render: () => (
			<SegmentedControl
				aria-label="Theme"
				options={themes}
				defaultValue="system"
			/>
		),
	},
	fill: {
		parts,
		render: () => (
			<SegmentedControl
				aria-label="Theme"
				options={themes}
				defaultValue="system"
				width="fill"
			/>
		),
	},
};
