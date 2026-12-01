import {
	CommandMenu,
	type CommandMenuGroup,
	type CommandMenuHit,
} from "../../src/index.ts";
import type { Case, CaseContext } from "../cases.ts";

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

const menu =
	(query: string, groups: readonly CommandMenuGroup[]) =>
	({ container }: CaseContext) => (
		<CommandMenu
			aria-label="Command menu"
			search={{
				label:
					"Search bots, teams, settings, MCP servers, skills, plugins, pages and actions",
				placeholder: "Search or run a command …",
				keys: ["Esc"],
				query,
			}}
			results={{
				label: "Results",
				groups,
				empty:
					"Nothing found for “xyz”. Try a bot, a team, a setting, or words like “add” or “mcp”.",
			}}
			hints={[
				{ keys: ["↑", "↓"], label: "Move" },
				{ keys: ["Enter"], label: "Open" },
				{ keys: ["Esc"], label: "Close" },
			]}
			onRun={() => undefined}
			defaultOpen
			container={container}
		/>
	);

/**
 * CommandMenu cases: the states of docs/screens/shell.md, "Command menu" (empty field), "Command
 * menu – typed "re"" and "Command menu – nothing found". All are overlay cases
 * (demo/matrix.ts); on the mobile device each is the full-screen menu of the phone.
 */
export const commandMenuCases: Record<string, Case> = {
	default: { parts, render: menu("", all) },
	typed: { parts, render: menu("re", typed) },
	empty: { parts, render: menu("xyz", []) },
};
