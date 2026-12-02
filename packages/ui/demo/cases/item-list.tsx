import {
	Icon,
	InlineCode,
	ItemList,
	type ItemListProps,
	StateMark,
} from "../../src/index.ts";
import type { Device } from "../matrix.ts";
import { toJsx } from "../source.ts";
import { compositionStory } from "../story.ts";
import { ItemListExample } from "./item-list-example.tsx";
import { navigationSource } from "./navigation-source.ts" with {
	type: "macro",
};

type ListArgs = {
	rowTitle: string;
	selected: "deploy" | "builder" | "none";
	checked: boolean;
};
type ExampleProps = ItemListProps & { device: Device };
const base = { selected: "builder", checked: true } as const;
const titleOnly = ["rowTitle"] as const;
const parts = {
	'[data-slot="item-list"]': "list",
	'[data-slot="item-row"]:first-child': "row",
	'[data-slot="item-row"]:first-child [data-slot="item-title"]': "row-title",
	'[data-slot="item-mark"]': "mark",
	'[data-slot="item-subline"]': "subline",
	'[data-slot="item-meta"]': "meta",
	'[aria-pressed="true"]': "selected-row",
	'[data-slot="item-row"] ~ [data-slot="item-row"][aria-checked="true"]':
		"checked-row",
	'[role="checkbox"] > span[aria-hidden="true"]': "checkbox",
	'[data-slot="item-row"] > button': "action",
	'[data-slot="item-row"]:last-child [data-slot="item-subline"]': "offline",
	'[data-slot="item-row"] > code': "detail",
	'a[data-slot="item-row"]:last-child': "link",
};
const source = navigationSource("item-list");
const names = new Map<unknown, string>([
	[ItemListExample, "ItemListExample"],
	[Icon, "Icon"],
	[InlineCode, "InlineCode"],
	[StateMark, "StateMark"],
]);
const arrow = (
	<Icon name="chevron-right" size={14} className="text-muted-foreground" />
);

export const itemListStory = compositionStory<ExampleProps>(ItemList)<ListArgs>(
	{
		slug: "item-list",
		title: "ItemList",
		anchor: "itemlist",
		hx: [
			"hx-list",
			"hx-list-item",
			"hx-items",
			"hx-item",
			"hx-item--wrap",
			"hx-item--compact",
			"hx-item--link",
		],
		components: { ItemList, Icon, InlineCode, StateMark },
		controls: {
			rowTitle: { type: "text", required: true },
			selected: { type: "select", options: ["deploy", "builder", "none"] },
			checked: { type: "boolean" },
		},
		props: ({ rowTitle, selected }, { device }) => ({
			device,
			variant: "plain",
			...(selected !== "none" && { openKey: selected }),
			rows: [
				{
					key: "deploy",
					title: rowTitle,
					mark: <StateMark state="blocked">blockiert</StateMark>,
					subline: "Deploy wartet auf Freigabe",
					meta: "12:04",
				},
				{ key: "builder", title: "Builder", subline: "Builds prüfen" },
			],
		}),
		render: (p) => <ItemListExample {...p} />,
		source: (selection, preset, context): string => {
			const jsx = toJsx(
				itemListStory.render(preset, selection, context),
				names,
			);
			return `import { Icon, InlineCode, StateMark } from "@pulk/ui";
${source.replace("export function ItemListExample", "function ItemListExample")}
function Example() {
	return (
${jsx}
	);
}`;
		},
		presets: {
			plain: {
				args: { ...base, rowTitle: "Deploy" },
				controls: ["rowTitle", "selected"],
				parts: {
					...parts,
					'[data-slot="item-row"]:last-child [data-slot="item-subline"]':
						"builder-subline",
				},
			},
			bordered: {
				args: { ...base, rowTitle: "studio-mac" },
				controls: titleOnly,
				parts,
				props: ({ rowTitle }, { device }) => ({
					device,
					variant: "bordered",
					rows: [
						{
							key: "studio",
							title: rowTitle,
							mark: (
								<span
									aria-hidden="true"
									className="block size-2 shrink-0 rounded-full bg-[var(--state-done)]"
								/>
							),
							subline: "Online · macOS",
						},
						{
							key: "laptop",
							title: "laptop",
							mark: (
								<span
									aria-hidden="true"
									className="block size-2 shrink-0 rounded-full [box-shadow:inset_0_0_0_1.5px_var(--muted-foreground)]"
								/>
							),
							subline: "Offline seit 09:40 · macOS",
						},
					],
				}),
			},
			wrap: {
				args: { ...base, rowTitle: "GitHub token" },
				controls: titleOnly,
				parts,
				props: ({ rowTitle }, { device }) => ({
					device,
					variant: "wrap",
					rows: [
						{
							key: "github",
							title: rowTitle,
							mark: <StateMark state="done">gültig</StateMark>,
							children: (
								<InlineCode className="w-full">gh auth status</InlineCode>
							),
						},
					],
				}),
			},
			compact: {
				args: { ...base, rowTitle: "reviewing-changes" },
				controls: ["rowTitle", "checked"],
				parts,
				props: ({ rowTitle, checked }, { device }) => ({
					device,
					variant: "compact",
					rows: [
						{ key: "review", title: rowTitle, checked },
						{ key: "linear", title: "linear", checked: true },
					],
				}),
			},
			link: {
				args: { ...base, rowTitle: "Profil" },
				controls: titleOnly,
				parts: {
					...parts,
					'[data-slot="item-row"]:last-child [data-slot="item-subline"]':
						"appearance-subline",
				},
				props: ({ rowTitle }, { device }) => ({
					device,
					variant: "link",
					rows: [
						{
							key: "profile",
							title: rowTitle,
							href: "#profil",
							subline: "Name, Handle, Avatar, E-Mail",
							mark: arrow,
						},
						{
							key: "appearance",
							title: "Darstellung",
							href: "#darstellung",
							subline: "Theme und Sprache",
							mark: arrow,
						},
					],
				}),
			},
		},
	},
);
