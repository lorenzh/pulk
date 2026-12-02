import {
	AppShell,
	type AppShellProps,
	type ShellNav,
} from "../../src/index.ts";
import { toJsx } from "../source.ts";
import { compositionStory, type StoryContext } from "../story.ts";
import { LoadingPage, ShellExample } from "./shell-example.tsx";
import { shellSource } from "./shell-source.ts" with { type: "macro" };

type ShellArgs = { title: string; nav: "default" | ShellNav; width: number };
const parts = {
	"[data-nav]": "shell",
	'[data-slot="main"]': "main",
	'[data-slot="head"]': "head",
	h1: "title",
	'[data-slot="navigation"]': "navigation",
	'[data-slot="navigation-head"]': "navigation-head",
	'[data-slot="brand"]': "brand",
	'button[aria-label="Search"]': "search",
	'[data-slot="account-foot"]': "account-foot",
	'button[aria-label="Account"]': "account",
	'[data-slot="scrim"]': "scrim",
	'[data-slot="panel"]': "panel",
	'[data-slot="panel-head"]': "panel-head",
	'[role="separator"]': "grip",
	'[role="status"]:not([aria-label])': "status",
	'[aria-label="Loading page"] > span': "skeleton",
};
const props = (
	{ title, nav, width }: ShellArgs,
	{ device }: StoryContext,
): AppShellProps => ({
	device,
	title,
	...(nav !== "default" && { nav }),
	panelWidth: width,
	navigationLabel: "Navigation",
	children: "Page content",
});
const german =
	"Übersicht über alle verbundenen Maschinen und ausstehenden Genehmigungen im gemeinsamen Arbeitsbereich";
const args = (
	nav: ShellArgs["nav"] = "default",
	title = "Page title",
): ShellArgs => ({ nav, title, width: 360 });
const common = { parts, controls: ["title", "nav"] as const };
const caller = shellSource();
const exampleNames = new Map<unknown, string>([
	[ShellExample, "ShellExample"],
	[LoadingPage, "LoadingPage"],
]);

export const appShellStory = compositionStory(AppShell)<ShellArgs>({
	slug: "app-shell",
	title: "AppShell",
	anchor: "appshell",
	hx: [
		"hx-shell",
		"hx-shell-side",
		"hx-shell-main",
		"hx-shell-head",
		"hx-shell-panel",
		"hx-sidebar-header",
		"hx-sidebar-foot",
		"hx-scrim",
		"hx-grip",
	],
	components: { AppShell },
	controls: {
		title: { type: "text", required: true },
		nav: { type: "select", options: ["default", "open", "rail", "closed"] },
		width: { type: "number", min: 320, max: 560 },
	},
	props,
	render: (p) => <ShellExample {...p} />,
	source: (args, preset, context): string => {
		const jsx = toJsx(
			appShellStory.render(preset, args, context),
			exampleNames,
		);
		return `${caller.replaceAll("export function ", "function ")}
function Example() {
	return (
${jsx}
	);
}`;
	},
	presets: {
		default: { ...common, args: args("default", german) },
		open: { ...common, args: args("open") },
		rail: { ...common, args: args("rail") },
		panel: {
			parts,
			controlDevices: { width: ["desktop", "tablet"] },
			args: args(),
			render: (p) => <ShellExample {...p} startPanel />,
		},
		loading: {
			...common,
			args: args(),
			props: (a, c) => ({ ...props(a, c), children: <LoadingPage /> }),
		},
		offline: {
			...common,
			args: args(),
			render: (p) => <ShellExample {...p} offline />,
		},
	},
});
