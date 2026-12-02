import { Settings } from "../../src/index.ts";
import { toJsx } from "../source.ts";
import { compositionStory, type StoryContext } from "../story.ts";
import { navigationSource } from "./navigation-source.ts" with {
	type: "macro",
};
import {
	SettingsExample,
	type SettingsExampleProps,
} from "./settings-example.tsx";

type SettingsArgs = {
	navigationLabel: string;
	view: SettingsExampleProps["initialView"];
};

const parts = {
	'[data-slot="settings"]': "layout",
	'[data-slot="head"]': "head",
	h1: "title",
	'[data-slot="page-scroll"]': "scroll",
	'[data-slot="settings-nav"]': "nav",
	'[data-slot="settings-nav"] a:not([aria-current])': "section-link",
	'[data-slot="settings-nav"] [aria-current="page"]': "current-link",
	'[data-slot="settings-overview"]': "overview",
	'[data-slot="settings-overview"] a': "overview-row",
	'[data-slot="settings-overview"] [data-slot="item-subline"]': "summary",
	'[data-slot="settings-body"]': "body",
	'[data-slot="page-section"]': "section",
	'[data-slot="page-fields"]': "fields",
	'[data-slot="settings-back"]': "back",
	'[data-slot="settings-notice"]': "notice",
	'[data-slot="settings-notice"] [data-state="done"]': "notice-mark",
	'[data-slot="page-footer"]': "footer",
	'[data-slot="page-footer"] button[type="submit"]': "save",
	'input[name="name"]': "name",
	'button[role="checkbox"]': "compact-row",
	'[data-slot="page-fields"] button:not([role])': "point-action",
};

const preset = (view: SettingsArgs["view"]) => ({
	args: { navigationLabel: "Settings", view },
	controlDevices: { view: ["mobile"] } as const,
	editorDevices: { navigationLabel: ["desktop", "tablet"] } as const,
	parts,
});
const source = navigationSource("settings");
const names = new Map([[SettingsExample, "SettingsExample"]]);

export const settingsStory = compositionStory(Settings)<
	SettingsArgs,
	SettingsExampleProps
>({
	slug: "settings",
	title: "Settings",
	anchor: "settings",
	hx: [
		"hx-settings",
		"hx-settings-nav",
		"hx-settings-body",
		"hx-settings-now",
		"hx-page-col--index",
		"hx-page-foot--settings",
	],
	components: { Settings },
	controls: {
		navigationLabel: { type: "text", required: true },
		view: {
			type: "select",
			options: ["overview", "profile", "appearance", "security"],
		},
	},
	props: ({ navigationLabel, view }, { device }: StoryContext) => ({
		device,
		navigationLabel,
		initialView: view === "overview" && device !== "mobile" ? "profile" : view,
	}),
	render: (props) => <SettingsExample {...props} />,
	source: (selection, name, context): string => {
		const jsx = toJsx(settingsStory.render(name, selection, context), names);
		return `${source.replace("export function SettingsExample", "function SettingsExample")}
function Example() {
	return (
${jsx}
	);
}`;
	},
	presets: {
		profile: preset("profile"),
		appearance: preset("appearance"),
		security: preset("security"),
		overview: preset("overview"),
	},
});
