import { GridList } from "../../src/index.ts";
import { toJsx } from "../source.ts";
import { compositionStory } from "../story.ts";
import {
	GridListExample,
	type GridListExampleProps,
} from "./grid-list-example.tsx";
import { navigationSource } from "./navigation-source.ts" with {
	type: "macro",
};

type Args = { entryName: string; phoneSummary: string; loadingLabel: string };
const args = {
	entryName: "studio-mac",
	phoneSummary: "Online · 3 bots",
	loadingLabel: "Loading machines",
};
const parts = {
	'[data-slot="grid-list"]': "frame",
	'[data-slot="grid-header"]': "header",
	'[data-slot="grid-row"]': "row",
	'[data-slot="grid-name"]': "name",
	'[data-slot="grid-subline"]': "subline",
	'[data-column="harnesses"]': "harnesses",
	'[data-column="bots"]': "bots",
	'[data-column="version"]': "version",
	'[data-slot="grid-chevron"]': "chevron",
	'[data-slot="grid-skeleton"]': "skeleton",
	'[data-slot="grid-skeleton"] > span:nth-child(2) > span': "skeleton-bar",
};
const source = navigationSource("grid-list");
export const gridListStory = compositionStory(GridList)<
	Args,
	GridListExampleProps
>({
	slug: "grid-list",
	title: "GridList",
	anchor: "gridlist",
	hx: [
		"hx-grid-list",
		"hx-grid-row",
		"hx-grid-row--head",
		"hx-grid-row--loading",
	],
	components: { GridList },
	controls: {
		entryName: { type: "text", required: true },
		phoneSummary: { type: "text", required: true },
		loadingLabel: { type: "text", required: true },
	},
	props: ({ entryName, phoneSummary }, { device }) => ({
		entryName,
		phoneSummary,
		device,
	}),
	render: (props) => <GridListExample {...props} />,
	source: (args, preset, ctx): string => `${source}
function Example() {
	return (
${toJsx(gridListStory.render(preset, args, ctx), new Map([[GridListExample, "GridListExample"]]))}
	);
}`,
	presets: {
		machines: {
			args,
			controls: ["entryName", "phoneSummary"],
			controlDevices: { phoneSummary: ["mobile"] },
			parts,
		},
		loading: {
			args,
			controls: ["loadingLabel"],
			props: (args, { device }) => ({ ...args, device }),
			parts,
		},
	},
});
