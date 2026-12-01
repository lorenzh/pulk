import type { ReactElement } from "react";
import { SidebarItem, type SidebarItemProps } from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type SidebarItemArgs = { children: string; sub: string };

// The props of a row besides its name and side text, for each place of the row.
type Fixed = SidebarItemProps extends infer P
	? P extends unknown
		? Omit<P, "children" | "sub">
		: never
	: never;

// The row is marked through its props; its parts are rendered by the component.
const parts = {
	"[data-part='row'] > [data-slot='avatar']": "avatar",
	"[data-part='row'] > [data-slot='avatar'] > span": "avatar-mark",
	"[data-part='row'] > [data-slot='glyph']": "glyph",
	"[data-part='row'] > [data-slot='glyph'] > svg": "glyph-icon",
	"[data-part='row'] > [data-slot='glyph'] > span": "glyph-mark",
	"[data-part='row'] > [data-slot='team']": "team",
	"[data-part='row'] > [data-slot='name']": "name",
	"[data-part='row'] > [data-slot='sub']": "sub",
	"[data-part='row'] > [data-slot='state']": "state",
	"[data-part='row'] > [data-slot='state'] > span": "state-mark",
	"[data-part='row'] > [data-slot='keys']": "keys",
	"[data-part='row'] > [data-slot='keys'] > kbd:nth-child(1)": "kbd",
	"[data-part='row'] > [data-slot='keys'] > kbd:nth-child(2)": "kbd-2",
	"[data-part='row'] > [data-slot='count']": "count",
};

// A row with the fixed props of its preset; a blank side text is left out.
const row =
	(fixed: Fixed) =>
	(args: SidebarItemArgs, { mark }: StoryContext): SidebarItemProps => ({
		...mark("row"),
		...fixed,
		...(args.sub !== "" && { sub: args.sub }),
		children: args.children,
	});

// The navigation rows stand in a flex column as wide as the navigation (`.hx-shell-side`): 280px
// open, 56px as a rail. The frame carries `data-nav`, which AppShell (#61) sets.
const nav = (rail: boolean) => (props: SidebarItemProps) => (
	<div
		data-nav={rail ? "rail" : "open"}
		className={rail ? "flex w-14 flex-col" : "flex w-[280px] flex-col"}
	>
		<SidebarItem {...props} />
	</div>
);

// A row outside the navigation stands in a flex column 320px wide, as in its menu or list.
const frame = (props: SidebarItemProps): ReactElement => (
	<div className="flex w-[320px] flex-col">
		<SidebarItem {...props} />
	</div>
);

const preset = (children: string, fixed: Fixed, sub = "") => ({
	parts,
	args: { children, sub },
	props: row(fixed),
});

// The rows of the navigation in docs/screens/shell.md, "Default".
const navRows = {
	"bot-current": preset("Reviewer", {
		current: true,
		media: {
			type: "avatar",
			accessory: "brille",
			color: "violett",
			state: "waiting",
		},
		state: { state: "waiting", word: "needs approval" },
	}),
	bot: preset("Builder", {
		media: {
			type: "avatar",
			accessory: "schal",
			color: "gletscher",
			state: "working",
		},
		state: { state: "working", word: "working" },
	}),
	search: preset("Search", {
		muted: true,
		media: { type: "icon", icon: "search" },
		keys: ["⌘", "K"],
	}),
	needs: preset("Needs you", {
		media: { type: "mark", state: "waiting" },
		count: { value: 4, label: "Needs you, 4 waiting" },
	}),
	new: preset("New bot", { muted: true, media: { type: "plus" } }),
	team: preset("release", { media: { type: "team", letters: "Re" } }),
	"team-color": preset("docs", {
		media: { type: "team", letters: "Do", color: "koralle" },
	}),
};

const inNav = (rail: boolean) =>
	Object.fromEntries(
		Object.entries(navRows).map(([name, entry]) => [
			`nav-${rail ? "rail" : "open"}-${name}`,
			{ ...entry, render: nav(rail) },
		]),
	);

const framed = (children: string, fixed: Fixed, sub = "") => ({
	...preset(children, fixed, sub),
	render: frame,
});

/**
 * The SidebarItem story: the rows of docs/design-system.md, sections SidebarItem, Menu and
 * CommandMenu, and of docs/screens/shell.md ("Default", "Navigation collapsed"), as its presets:
 * every leading media, muted, side text, state, counter and keys, in the navigation (open and
 * rail), in a menu and in a listbox, in each size context.
 */
export const sidebarItemStory = story(SidebarItem)<SidebarItemArgs>({
	slug: "sidebar-item",
	title: "SidebarItem",
	hx: ["hx-sidebar-item"],
	anchor: "sidebaritem",
	components: { SidebarItem },
	controls: {
		children: { type: "text", required: true },
		sub: { type: "text" },
	},
	props: row({}),
	render: (props) => <SidebarItem {...props} />,
	presets: {
		...inNav(false),
		...inNav(true),
		menu: framed("Keyboard shortcuts", { place: "menu", keys: ["?"] }),
		compact: framed("Sonnet", { place: "menu", size: "compact" }),
		"list-selected": framed(
			"/review",
			{ place: "option", size: "list", selected: true },
			"Reviews a diff and reports findings",
		),
		list: framed(
			"/plan",
			{ place: "option", size: "list", selected: false },
			"Writes a plan before the work",
		),
		mention: framed("Builder", {
			place: "option",
			size: "mention",
			selected: true,
			media: {
				type: "avatar",
				accessory: "schal",
				color: "gletscher",
				state: "working",
				bare: true,
			},
		}),
		"cmd-bot": framed("Reviewer", {
			place: "option",
			size: "cmd",
			selected: true,
			media: {
				type: "avatar",
				accessory: "brille",
				color: "violett",
				state: "waiting",
				bare: true,
			},
			state: { state: "waiting", word: "needs approval" },
		}),
		"cmd-extension": framed(
			"github",
			{
				place: "option",
				size: "cmd",
				selected: false,
				media: { type: "icon", icon: "mcp" },
			},
			"on for 3 bots",
		),
	},
});
