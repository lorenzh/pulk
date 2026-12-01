import {
	CommandMenu,
	type CommandMenuGroup,
	type CommandMenuHit,
	type CommandMenuProps,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type CommandMenuArgs = { "aria-label": string };

// The parts the menu renders itself; the first match of each selector is marked, as the
// reference marks the first element of each kind (demo/reference/command-menu.ts).
const selected = "[role=option][aria-selected=true]";
const parts = {
	":has(> [role=dialog])": "overlay",
	"[role=dialog]": "box",
	"[data-slot=head]": "head",
	"[data-slot=head] > [data-slot=icon]": "search-icon",
	"[data-slot=head] svg": "search-svg",
	"[role=combobox]": "input",
	"[data-slot=head] > [data-slot=keys]": "esc",
	"[data-slot=head] kbd": "esc-kbd",
	"[role=listbox]": "list",
	"[data-slot=group-label]": "group-label",
	"[role=group]": "group",
	[selected]: "row-selected",
	[`${selected} [data-slot=avatar]`]: "row-avatar",
	[`${selected} [data-slot=name]`]: "row-name",
	[`${selected} [data-slot=state]`]: "row-state",
	[`${selected} [data-slot=state] > [data-state]`]: "row-state-mark",
	"[role=option][aria-selected=false]": "row",
	"[data-slot=team]": "row-team",
	"[data-slot=glyph]": "row-glyph",
	"[data-slot=glyph] svg": "row-glyph-icon",
	"[data-slot=sub]": "row-sub",
	"[role=status]": "empty",
	"[data-slot=foot]": "foot",
	"[data-slot=hint]": "hint",
	"[data-slot=hint] > [data-slot=keys]": "hint-keys",
	"[data-slot=hint] kbd": "hint-kbd",
};

const bot = (
	id: string,
	name: string,
	color: "violett" | "gletscher" | "gruen" | "bernstein" | "koralle",
	state: "waiting" | "working" | "idle" | "blocked",
	word: string,
): CommandMenuHit => ({
	id,
	name,
	media: { type: "avatar", accessory: "brille", color, state, bare: true },
	state: { state, word },
});

const reviewer = bot(
	"bot-reviewer",
	"Reviewer",
	"violett",
	"waiting",
	"needs approval",
);
const researcher = bot(
	"bot-researcher",
	"Researcher",
	"gruen",
	"waiting",
	"has a question",
);
const release: CommandMenuHit = {
	id: "team-release",
	name: "release",
	media: { type: "team", letters: "Re" },
};
const action = (id: string, name: string): CommandMenuHit => ({
	id,
	name,
	media: { type: "plus" },
});

// docs/screens/shell.md, "Command menu": the empty field.
const all: CommandMenuGroup[] = [
	{
		label: "Bots",
		hits: [
			reviewer,
			bot("bot-builder", "Builder", "gletscher", "working", "working"),
			researcher,
			bot("bot-inbox", "Inbox", "bernstein", "idle", "ready"),
			bot("bot-deploy", "Deploy", "koralle", "blocked", "blocked"),
		],
	},
	{
		label: "Teams",
		hits: [
			release,
			{ id: "team-docs", name: "docs", media: { type: "team", letters: "Do" } },
		],
	},
	{
		label: "Actions",
		hits: [
			action("action-new-bot", "New bot"),
			action("action-new-team", "New team"),
			action("action-connect", "Connect a machine"),
		],
	},
	{
		label: "Pages",
		hits: [
			"Needs you",
			"Settings",
			"Machines",
			"Harnesses",
			"MCP servers",
			"Skills",
			"Plugins",
		].map((name) => ({
			id: `page-${name}`,
			name,
			media: { type: "icon", icon: "chevron-right" },
		})),
	},
];

// docs/screens/shell.md, "Command menu – typed "re"": the page's hits for "re".
const typed: CommandMenuGroup[] = [
	{ label: "Bots", hits: [reviewer, researcher] },
	{ label: "Teams", hits: [release] },
	{
		label: "Actions",
		hits: [
			action("action-new-bot", "New bot"),
			action("action-new-team", "New team"),
			action("action-api-key", "Create an API key"),
		],
	},
	{
		label: "MCP servers",
		hits: [
			{
				id: "mcp-azure-devops",
				name: "azure-devops",
				media: { type: "icon", icon: "mcp" },
				sub: "not connected",
			},
		],
	},
	{
		label: "Skills",
		hits: [
			{
				id: "skill-reviewing-changes",
				name: "reviewing-changes",
				media: { type: "icon", icon: "skill" },
				sub: "on for 2 bots",
			},
		],
	},
];

// The page runs the chosen hit; the catalog runs nothing.
const run = () => undefined;

const menu =
	(query: string, groups: readonly CommandMenuGroup[]) =>
	(args: CommandMenuArgs, { container }: StoryContext): CommandMenuProps => ({
		"aria-label": args["aria-label"],
		search: {
			label:
				"Search bots, teams, settings, MCP servers, skills, plugins, pages and actions",
			placeholder: "Search or run a command …",
			keys: ["Esc"],
			query,
		},
		results: {
			label: "Results",
			groups,
			empty:
				"Nothing found for “xyz”. Try a bot, a team, a setting, or words like “add” or “mcp”.",
		},
		hints: [
			{ keys: ["↑", "↓"], label: "Move" },
			{ keys: ["Enter"], label: "Open" },
			{ keys: ["Esc"], label: "Close" },
		],
		onRun: run,
		defaultOpen: true,
		...(container && { container }),
	});

const named = { "aria-label": "Command menu" };

/**
 * The CommandMenu story: the states of docs/screens/shell.md, "Command menu" (empty field),
 * "Command menu – typed "re"" and "Command menu – nothing found", as its presets. All are overlay
 * cases (demo/matrix.ts); on the mobile device each is the full-screen menu of the phone.
 */
export const commandMenuStory = story(CommandMenu)<CommandMenuArgs>({
	slug: "command-menu",
	title: "CommandMenu",
	hx: ["hx-cmd"],
	anchor: "commandmenu",
	components: { CommandMenu },
	controls: { "aria-label": { type: "text", required: true } },
	props: menu("", all),
	render: (props) => <CommandMenu {...props} />,
	example: () => ({
		params: [{ name: "onRun", type: 'CommandMenuProps["onRun"]' }],
		bindings: [{ value: run, code: "onRun" }],
	}),
	presets: {
		default: { parts, args: named },
		typed: { parts, args: named, props: menu("re", typed) },
		empty: { parts, args: named, props: menu("xyz", []) },
	},
});
