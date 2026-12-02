import { Page } from "../../src/index.ts";
import { toJsx } from "../source.ts";
import { compositionStory, type StoryContext } from "../story.ts";
import { navigationSource } from "./navigation-source.ts" with {
	type: "macro",
};
import { PageExample, type PageExampleProps } from "./page-example.tsx";

type PageArgs = { sectionTitle: string; note: string };
const withFooter = {
	controls: ["sectionTitle", "note"],
	controlDevices: { note: ["desktop", "tablet"] },
} as const;
const onlyTitle = ["sectionTitle"] as const;
const selectors = {
	'[data-slot="head"]': "head",
	h1: "title",
	'[data-slot="page-scroll"]': "scroll",
	'[data-slot="page-column"]': "column",
	'[data-slot="page-section"]': "section",
	'[data-slot="page-fields"]:not([data-tight])': "fields",
	'[data-slot="page-fields"][data-tight]': "tight-fields",
	'[data-slot="page-footer"]': "footer",
	'[data-device="desktop"] [data-slot="page-note"], [data-device="tablet"] [data-slot="page-note"]':
		"note",
	'[data-slot="page-footer"] button[type="button"]': "cancel",
	'[data-slot="page-footer"] button[type="submit"]': "submit",
	'a[href="#bots"]': "breadcrumb",
	'a[href="#hilfe"]': "page-link",
	'input[name="name"]': "input",
	'a[href="#profil"]': "index-row",
	'[data-slot="page-skeleton"]': "skeleton",
	'[data-slot="page-skeleton"] span': "skeleton-bar",
};
const args: PageArgs = {
	sectionTitle: "Identität",
	note: "Der Bot startet direkt nach dem Erstellen.",
};
const presets = {
	default: { parts: selectors, args, ...withFooter },
	"wide-list": {
		parts: selectors,
		args: { ...args, sectionTitle: "Verbundene Maschinen" },
		controls: onlyTitle,
	},
	needs: {
		parts: selectors,
		args: { ...args, sectionTitle: "Blockierte Bots" },
		controls: onlyTitle,
	},
	index: {
		parts: selectors,
		args: { ...args, sectionTitle: "Übersicht" },
		controls: onlyTitle,
	},
	loading: { parts: selectors, args, ...withFooter },
};
const props = (
	{ sectionTitle, note }: PageArgs,
	{ device }: StoryContext,
): PageExampleProps => ({
	device,
	sectionTitle,
	footerNote: note,
	content: "form",
});
const source = navigationSource("page");
const names = new Map([[PageExample, "PageExample"]]);

export const pageStory = compositionStory<PageExampleProps>(Page)<PageArgs>({
	slug: "page",
	title: "Page",
	anchor: "page",
	hx: [
		"hx-page-scroll",
		"hx-page-col",
		"hx-page-col--wide",
		"hx-page-col--list",
		"hx-page-col--needs",
		"hx-page-col--index",
		"hx-page-section",
		"hx-fields",
		"hx-fields--tight",
		"hx-page-foot",
		"hx-skel-section",
	],
	components: { Page },
	controls: {
		sectionTitle: { type: "text", required: true },
		note: { type: "text" },
	},
	props,
	render: (p) => <PageExample {...p} />,
	source: (selection, preset, context): string => {
		const jsx = toJsx(pageStory.render(preset, selection, context), names);
		return `${source.replace("export function PageExample", "function PageExample")}
function Example() {
	return (
${jsx}
	);
}`;
	},
	presets: {
		default: presets.default,
		"wide-list": {
			...presets["wide-list"],
			props: ({ sectionTitle }, { device }) => ({
				device,
				sectionTitle,
				content: "machines",
				width: "wide",
				spacing: "list",
			}),
		},
		needs: {
			...presets.needs,
			props: ({ sectionTitle }, { device }) => ({
				device,
				sectionTitle,
				content: "needs",
				width: "wide",
				spacing: "needs",
			}),
		},
		index: {
			...presets.index,
			props: ({ sectionTitle }, { device }) => ({
				device,
				sectionTitle,
				content: "index",
				spacing: "index",
			}),
		},
		loading: {
			...presets.loading,
			props: (a, c) => ({
				...props(a, c),
				loading: { label: `${a.sectionTitle} wird geladen` },
			}),
		},
	},
});
