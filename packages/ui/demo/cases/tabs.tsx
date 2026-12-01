import {
	Tabs,
	type TabsItem,
	type TabsProps,
	type TabsVariant,
} from "../../src/index.ts";
import { story } from "../story.ts";

type TabsArgs = { variant: TabsVariant; label: string };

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

// The tabs over the views of the preset; the segment form and a blank label are left out.
const tabs =
	(items: readonly TabsItem[]) =>
	(args: TabsArgs): TabsProps => ({
		...(args.variant !== "segment" && { variant: args.variant }),
		...(args.label !== "" && { label: args.label }),
		items,
	});

/** The Tabs story: the examples of docs/design-system.md, section Tabs, as its presets. */
export const tabsStory = story(Tabs)<TabsArgs>({
	slug: "tabs",
	title: "Tabs",
	hx: ["hx-tabs", "hx-tab"],
	anchor: "tabs",
	components: { Tabs },
	controls: {
		variant: { type: "select", options: ["segment", "line"] },
		label: { type: "text" },
	},
	props: tabs(views),
	render: (props) => <Tabs {...props} />,
	presets: {
		segment: {
			parts,
			args: { variant: "segment", label: "View" },
			props: tabs(views.slice(0, 2)),
		},
		line: { parts, args: { variant: "line", label: "" } },
	},
});
