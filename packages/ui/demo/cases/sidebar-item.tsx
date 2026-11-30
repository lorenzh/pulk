import type { ReactNode } from "react";
import { SidebarItem } from "../../src/index.ts";
import type { Case } from "../cases.ts";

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

// The navigation rows stand in a flex column as wide as the navigation (`.hx-shell-side`): 280px
// open, 56px as a rail. The frame carries `data-nav`, which AppShell (#61) sets.
function Nav({ rail, children }: { rail: boolean; children: ReactNode }) {
	return (
		<div
			data-nav={rail ? "rail" : "open"}
			className={rail ? "flex w-14 flex-col" : "flex w-[280px] flex-col"}
		>
			{children}
		</div>
	);
}

// The rows of the navigation in docs/screens/shell.md, "Default".
const navRows: Record<string, () => ReactNode> = {
	"bot-current": () => (
		<SidebarItem
			data-part="row"
			current
			media={{
				type: "avatar",
				accessory: "brille",
				color: "violett",
				state: "waiting",
			}}
			state={{ state: "waiting", word: "needs approval" }}
		>
			Reviewer
		</SidebarItem>
	),
	bot: () => (
		<SidebarItem
			data-part="row"
			media={{
				type: "avatar",
				accessory: "schal",
				color: "gletscher",
				state: "working",
			}}
			state={{ state: "working", word: "working" }}
		>
			Builder
		</SidebarItem>
	),
	search: () => (
		<SidebarItem
			data-part="row"
			muted
			media={{ type: "icon", icon: "search" }}
			keys={["⌘", "K"]}
		>
			Search
		</SidebarItem>
	),
	needs: () => (
		<SidebarItem
			data-part="row"
			media={{ type: "mark", state: "waiting" }}
			count={{ value: 4, label: "Needs you, 4 waiting" }}
		>
			Needs you
		</SidebarItem>
	),
	new: () => (
		<SidebarItem data-part="row" muted media={{ type: "plus" }}>
			New bot
		</SidebarItem>
	),
	team: () => (
		<SidebarItem data-part="row" media={{ type: "team", letters: "Re" }}>
			release
		</SidebarItem>
	),
	"team-color": () => (
		<SidebarItem
			data-part="row"
			media={{ type: "team", letters: "Do", color: "koralle" }}
		>
			docs
		</SidebarItem>
	),
};

const nav = (rail: boolean): Record<string, Case> =>
	Object.fromEntries(
		Object.entries(navRows).map(([name, row]) => [
			`nav-${rail ? "rail" : "open"}-${name}`,
			{ parts, render: () => <Nav rail={rail}>{row()}</Nav> },
		]),
	);

// A row outside the navigation stands in a flex column 320px wide, as in its menu or list.
function Frame({ children }: { children: ReactNode }) {
	return <div className="flex w-[320px] flex-col">{children}</div>;
}

/**
 * SidebarItem cases: the rows of docs/design-system.md, sections SidebarItem, Menu and
 * CommandMenu, and of docs/screens/shell.md ("Default", "Navigation collapsed"): every leading
 * media, muted, side text, state, counter and keys, in the navigation (open and rail), in a menu
 * and in a listbox, in each size context.
 */
export const sidebarItemCases: Record<string, Case> = {
	...nav(false),
	...nav(true),
	menu: {
		parts,
		render: () => (
			<Frame>
				<SidebarItem data-part="row" place="menu" keys={["?"]}>
					Keyboard shortcuts
				</SidebarItem>
			</Frame>
		),
	},
	compact: {
		parts,
		render: () => (
			<Frame>
				<SidebarItem data-part="row" place="menu" size="compact">
					Sonnet
				</SidebarItem>
			</Frame>
		),
	},
	"list-selected": {
		parts,
		render: () => (
			<Frame>
				<SidebarItem
					data-part="row"
					place="option"
					size="list"
					selected
					sub="Reviews a diff and reports findings"
				>
					/review
				</SidebarItem>
			</Frame>
		),
	},
	list: {
		parts,
		render: () => (
			<Frame>
				<SidebarItem
					data-part="row"
					place="option"
					size="list"
					selected={false}
					sub="Writes a plan before the work"
				>
					/plan
				</SidebarItem>
			</Frame>
		),
	},
	mention: {
		parts,
		render: () => (
			<Frame>
				<SidebarItem
					data-part="row"
					place="option"
					size="mention"
					selected
					media={{
						type: "avatar",
						accessory: "schal",
						color: "gletscher",
						state: "working",
						bare: true,
					}}
				>
					Builder
				</SidebarItem>
			</Frame>
		),
	},
	"cmd-bot": {
		parts,
		render: () => (
			<Frame>
				<SidebarItem
					data-part="row"
					place="option"
					size="cmd"
					selected
					media={{
						type: "avatar",
						accessory: "brille",
						color: "violett",
						state: "waiting",
						bare: true,
					}}
					state={{ state: "waiting", word: "needs approval" }}
				>
					Reviewer
				</SidebarItem>
			</Frame>
		),
	},
	"cmd-extension": {
		parts,
		render: () => (
			<Frame>
				<SidebarItem
					data-part="row"
					place="option"
					size="cmd"
					selected={false}
					media={{ type: "icon", icon: "mcp" }}
					sub="on for 3 bots"
				>
					github
				</SidebarItem>
			</Frame>
		),
	},
};
