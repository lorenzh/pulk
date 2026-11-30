import { Checkbox } from "../../src/index.ts";
import type { Case } from "../cases.ts";

const box = { "[role=checkbox] > span:first-child": "box" };

const rows = {
	"[role=checkbox]:first-child": "row-first",
	"[role=checkbox]:first-child > span:first-child": "box-checked",
	"[role=checkbox]:first-child > span:last-child": "hint",
	"[role=checkbox]:last-child": "row-last",
	"[role=checkbox]:last-child > span:first-child": "box",
};

/**
 * Checkbox cases: the example of docs/design-system.md, section Checkbox, with fixed sample
 * text. The rows stand in a frame with the rules of `hx-items` (ItemList, not a component of
 * this package), so that they are as wide as on the reference page.
 */
export const checkboxCases: Record<string, Case> = {
	unchecked: {
		parts: box,
		render: () => (
			<Checkbox data-part="check">
				I agree to the Terms of Service and the Privacy Policy.
			</Checkbox>
		),
	},
	checked: {
		parts: box,
		render: () => (
			<Checkbox data-part="check" defaultChecked>
				I agree to the Terms of Service and the Privacy Policy.
			</Checkbox>
		),
	},
	rows: {
		parts: rows,
		render: () => (
			<div className="flex flex-col rounded-lg border border-solid border-border">
				<Checkbox
					variant="row"
					hint="Skill · reviews a diff and reports findings"
					defaultChecked
				>
					reviewing-changes
				</Checkbox>
				<Checkbox variant="row" hint="MCP server · not connected">
					linear
				</Checkbox>
			</div>
		),
	},
};
