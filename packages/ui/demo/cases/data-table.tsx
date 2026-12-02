import { DataTable } from "../../src/index.ts";
import { toJsx } from "../source.ts";
import { compositionStory } from "../story.ts";
import {
	DataTableExample,
	type DataTableExampleProps,
} from "./data-table-example.tsx";
import { navigationSource } from "./navigation-source.ts" with {
	type: "macro",
};

type Args = { headerLabel: string; selectedKey: "falke" | "uhu" | "none" };
const args = { headerLabel: "Machine", selectedKey: "falke" } as const;
const parts = {
	table: "table",
	th: "header",
	"tbody tr:last-child": "row",
	"tbody td:first-child": "ordinary",
	"tbody td:nth-child(4)": "numeric",
	"tbody td:nth-child(2)": "status",
	"tbody td [data-state]": "state",
	"tbody tr[aria-selected=true]": "selected-row",
};
const source = navigationSource("data-table");
export const dataTableStory = compositionStory(DataTable)<
	Args,
	DataTableExampleProps
>({
	slug: "data-table",
	title: "DataTable",
	anchor: "datatable",
	hx: ["hx-table", "hx-state"],
	components: { DataTable },
	controls: {
		headerLabel: { type: "text", required: true },
		selectedKey: { type: "select", options: ["falke", "uhu", "none"] },
	},
	props: ({ headerLabel }, { device }) => ({
		headerLabel,
		device,
		preset: "static",
	}),
	render: (props) => <DataTableExample {...props} />,
	source: (args, preset, ctx): string => `${source}
function Example() {
	return (
${toJsx(dataTableStory.render(preset, args, ctx), new Map([[DataTableExample, "DataTableExample"]]))}
	);
}`,
	presets: {
		static: { args, controls: ["headerLabel"], parts },
		interactive: {
			args,
			parts,
			props: ({ headerLabel, selectedKey }, { device }) => ({
				headerLabel,
				device,
				preset: "interactive",
				...(selectedKey !== "none" && { selectedKey }),
			}),
		},
		empty: {
			args,
			controls: ["headerLabel"],
			parts,
			props: ({ headerLabel }, { device }) => ({
				headerLabel,
				device,
				preset: "empty",
			}),
		},
	},
});
