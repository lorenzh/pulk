import { Tabs, type TabsItem } from "../../src/index.ts";
import type { Case } from "../cases.ts";

const parts = {
	"[role=tablist]": "tabs",
	"[role=tab][aria-selected=true]": "tab-selected",
	"[role=tab][aria-selected=false]": "tab",
	"[role=tabpanel]": "panel",
};

const views: TabsItem[] = [
	{ value: "overview", label: "Overview", content: "Overview panel" },
	{ value: "workspace", label: "Workspace", content: "Workspace panel" },
	{ value: "memory", label: "Memory", content: "Memory panel" },
];

/** Tabs cases: the examples of docs/design-system.md, section Tabs, with fixed sample text. */
export const tabsCases: Record<string, Case> = {
	segment: {
		parts,
		render: () => <Tabs label="View" items={views.slice(0, 2)} />,
	},
	line: {
		parts,
		render: () => <Tabs variant="line" items={views} />,
	},
};
