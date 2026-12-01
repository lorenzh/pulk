import { icon } from "./icon.ts";

const mark = (state: string, part: string, hidden = true) =>
	`<span class="hx-mark" data-state="${state}"${hidden ? ` aria-hidden="true"` : ""} data-part="${part}"></span>`;

// The small avatar of a row (`BotAvatar` `sm`, `static`); `bare` leaves the mark out, as the
// avatars of the menu and command menu examples have none. The figure is not a part here.
const avatar = (pg: string, state: string, bare = false) =>
	`<span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true" style="--pg: ${pg}" data-part="avatar"><svg class="pg" viewBox="8 0 48 48" aria-hidden="true"></svg>${bare ? "" : mark(state, "avatar-mark")}</span>`;

const keys = (x: string, ...caps: string[]) =>
	`<span class="hx-keys${x}" data-part="keys">${caps
		.map(
			(cap, i) =>
				`<kbd class="hx-kbd" data-part="${i === 0 ? "kbd" : `kbd-${i + 1}`}">${cap}</kbd>`,
		)
		.join("")}</span>`;

const name = (x: string, text: string) =>
	`<span class="hx-sidebar-item-name${x}" data-part="name">${text}</span>`;

const sub = (x: string, text: string) =>
	`<span class="hx-sidebar-item-sub${x}" data-part="sub">${text}</span>`;

const state = (x: string, value: string, word: string) =>
	`<span class="hx-state${x}" data-state="${value}" data-part="state">${word}${mark(value, "state-mark")}</span>`;

const row = (attrs: string, content: string, muted = false) =>
	`<button type="button" class="hx-sidebar-item${muted ? " hx-sidebar-item--muted" : ""}"${attrs} data-part="row">${content}</button>`;

// The navigation rows of docs/screens/shell.md, "Default"; `x` is ` hx-shell-x` on the parts that
// drop out in the rail.
const x = " hx-shell-x";
const navRows: Record<string, string> = {
	"bot-current": row(
		` aria-current="page"`,
		`${avatar("#8B6FD6", "waiting")}${name(x, "Reviewer")}${state(x, "waiting", "needs approval")}`,
	),
	bot: row(
		"",
		`${avatar("#3E8FC2", "working")}${name(x, "Builder")}${state(x, "working", "working")}`,
	),
	search: row(
		"",
		`<span class="hx-sidebar-glyph" aria-hidden="true" data-part="glyph">${icon("search", 14, "glyph-icon")}</span>${name(x, "Search")}${keys(x, "⌘", "K")}`,
		true,
	),
	needs: row(
		` aria-label="Needs you, 4 waiting"`,
		`<span class="hx-sidebar-glyph" aria-hidden="true" data-part="glyph">${mark("waiting", "glyph-mark", false)}</span>${name(x, "Needs you")}<span class="hx-count" aria-hidden="true" data-part="count">4</span>`,
	),
	new: row(
		"",
		`<span class="hx-sidebar-glyph" aria-hidden="true" data-part="glyph">+</span>${name(x, "New bot")}`,
		true,
	),
	team: row(
		"",
		`<span class="hx-team-tile" aria-hidden="true" data-part="team">Re</span>${name(x, "release")}`,
	),
	"team-color": row(
		"",
		`<span class="hx-team-tile" style="--pg: #E5604D" aria-hidden="true" data-part="team">Do</span>${name(x, "docs")}`,
	),
};

// The navigation frame: the rows stand in `.hx-shell-side` of a `.hx-shell` with `data-nav`, as
// in docs/screens/shell.md, which makes them 280px wide (open) or 56px (rail).
const nav = (rail: boolean): Record<string, string> =>
	Object.fromEntries(
		Object.entries(navRows).map(([key, html]) => [
			`nav-${rail ? "rail" : "open"}-${key}`,
			`<div class="hx-shell" data-nav="${rail ? "rail" : "open"}"><div class="hx-shell-side" style="display: flex; flex-direction: column">${html}</div></div>`,
		]),
	);

// A row outside the navigation stands in its menu or list, set to a flex column 320px wide
// without padding.
const frame = (classes: string, role: string, html: string) =>
	`<div class="${classes}" role="${role}" style="display: flex; flex-direction: column; width: 320px; padding: 0">${html}</div>`;

/**
 * Reference markup of the SidebarItem cases, from the examples of docs/design-system.md, sections
 * SidebarItem, Menu and CommandMenu, and the navigation of docs/screens/shell.md ("Default",
 * "Navigation collapsed"). Changes against the examples, recorded here: every row is a `button
 * type="button"`; the navigation rows stand alone in `div.hx-shell[data-nav] > div.hx-shell-side`,
 * the side set to a flex column as `hx-sidebar` makes it (the frame of the catalog: a flex column
 * 280px or 56px wide with `data-nav`), without `hx-sidebar`, `hx-sidebar-group` and the `title`
 * tooltips of the screen; the avatar's figure is left empty (it is no part of these cases;
 * BotAvatar has its own); the `nav-*-team-color` row sets `--pg` on its tile (the screen's tiles
 * use the default colour); rows outside the navigation stand in their context class (`hx-menu`,
 * `hx-menu--compact`, `hx-menu--list`, `hx-menu--mention`, `hx-cmd-list`) set to a flex column
 * 320px wide without padding, not in a full menu or command menu; the `menu` row shows its keys as
 * in the account menu example; the avatars of `mention` and `cmd-bot` have no mark, as in the
 * examples (`bare` in the catalog).
 */
export const sidebarItemReference: Record<string, string> = {
	...nav(false),
	...nav(true),
	menu: frame(
		"hx-menu",
		"menu",
		row(
			` role="menuitem"`,
			`${name("", "Keyboard shortcuts")}${keys("", "?")}`,
		),
	),
	compact: frame(
		"hx-menu hx-menu--compact",
		"menu",
		row(` role="menuitem"`, name("", "Sonnet")),
	),
	"list-selected": frame(
		"hx-menu--list",
		"listbox",
		row(
			` role="option" aria-selected="true"`,
			`${name("", "/review")}${sub("", "Reviews a diff and reports findings")}`,
		),
	),
	list: frame(
		"hx-menu--list",
		"listbox",
		row(
			` role="option" aria-selected="false"`,
			`${name("", "/plan")}${sub("", "Writes a plan before the work")}`,
		),
	),
	mention: frame(
		"hx-menu--mention",
		"listbox",
		row(
			` role="option" aria-selected="true"`,
			`${avatar("#3E8FC2", "working", true)}${name("", "Builder")}`,
		),
	),
	"cmd-bot": frame(
		"hx-cmd-list",
		"listbox",
		row(
			` role="option" aria-selected="true"`,
			`${avatar("#8B6FD6", "waiting", true)}${name("", "Reviewer")}${state("", "waiting", "needs approval")}`,
		),
	),
	"cmd-extension": frame(
		"hx-cmd-list",
		"listbox",
		row(
			` role="option" aria-selected="false"`,
			`<span class="hx-sidebar-glyph" aria-hidden="true" data-part="glyph">${icon("mcp", 14, "glyph-icon")}</span>${name("", "github")}${sub("", "on for 3 bots")}`,
		),
	),
};
