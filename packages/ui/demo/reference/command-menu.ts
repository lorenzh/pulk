import type { Device } from "../matrix.ts";
import { icon } from "./icon.ts";

// Marks a part only on the first element of its kind, as the catalog marks the first match of
// each selector (demo/cases/command-menu.tsx).
const part = (name: string | false) => (name ? ` data-part="${name}"` : "");

const keys = (
	caps: readonly string[],
	name: string | false,
	kbd: string | false,
) =>
	`<span class="hx-keys"${part(name)}>${caps
		.map((cap, i) => `<kbd class="hx-kbd"${part(i === 0 && kbd)}>${cap}</kbd>`)
		.join("")}</span>`;

const avatar = (pg: string, marked: boolean) =>
	`<span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true" style="--pg: ${pg}"${part(marked && "row-avatar")}><svg class="pg" viewBox="8 0 48 48" aria-hidden="true"></svg></span>`;

const name = (text: string, marked: boolean) =>
	`<span class="hx-sidebar-item-name"${part(marked && "row-name")}>${text}</span>`;

const state = (value: string, word: string, marked: boolean) =>
	`<span class="hx-state" data-state="${value}"${part(marked && "row-state")}>${word}<span class="hx-mark" data-state="${value}" aria-hidden="true"${part(marked && "row-state-mark")}></span></span>`;

const glyph = (content: string, marked: boolean) =>
	`<span class="hx-sidebar-glyph" aria-hidden="true"${part(marked && "row-glyph")}>${content}</span>`;

const tile = (letters: string, marked: boolean) =>
	`<span class="hx-team-tile" aria-hidden="true"${part(marked && "row-team")}>${letters}</span>`;

const sub = (text: string, marked: boolean) =>
	`<span class="hx-sidebar-item-sub"${part(marked && "row-sub")}>${text}</span>`;

const row = (selected: boolean, content: string, marked: string | false) =>
	`<button type="button" class="hx-sidebar-item" role="option" aria-selected="${selected}" tabindex="-1"${part(marked)}>${content}</button>`;

// cmdk renders a group as its name followed by the `role="group"` element with the hits, both
// in the list's flex column (see the deviation below); the first of each is marked.
const group = (label: string, rows: string, first: boolean) =>
	`<div class="hx-cmd-group"${part(first && "group-label")}>${label}</div><div class="hx-menu-group" role="group" aria-label="${label}"${part(first && "group")}>${rows}</div>`;

const bot = (
	pg: string,
	label: string,
	value: string,
	word: string,
	marked: "selected" | "row" | false,
) =>
	row(
		marked === "selected",
		`${avatar(pg, marked === "selected")}${name(label, marked === "selected")}${state(value, word, marked === "selected")}`,
		marked === "selected" ? "row-selected" : marked,
	);

const plus = (label: string, first: boolean) =>
	row(false, `${glyph("+", first)}${name(label, false)}`, false);

// A 14px icon of section Icons in a glyph; only the first one is marked.
const glyphIcon = (iconName: string, marked: boolean) => {
	const svg = icon(iconName, 14, "row-glyph-icon");
	return marked ? svg : svg.replace(' data-part="row-glyph-icon"', "");
};

const page = (label: string, first: boolean) =>
	row(
		false,
		`${glyph(glyphIcon("chevron-right", first), false)}${name(label, false)}`,
		false,
	);

const extension = (
	iconName: string,
	label: string,
	detail: string,
	first: boolean,
) =>
	row(
		false,
		`${glyph(glyphIcon(iconName, first), false)}${name(label, false)}${sub(detail, first)}`,
		false,
	);

const head = (query: string) =>
	`<div class="hx-cmd-head" data-part="head"><span class="hx-icon" aria-hidden="true" data-part="search-icon">${icon("search", 16, "search-svg")}</span><input class="hx-cmd-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-label="Search bots, teams, settings, MCP servers, skills, plugins, pages and actions" placeholder="Search or run a command …" value="${query}" data-part="input">${keys(["Esc"], "esc", "esc-kbd")}</div>`;

// The footer is on the desktop only; on tablet and phone it stays in the markup, hidden, as the
// component hides it there (see the deviation below).
const foot = (device: Device) =>
	`<div class="hx-cmd-foot"${device === "desktop" ? "" : ` style="display: none"`} data-part="foot"><span class="hx-cmd-hint" data-part="hint">${keys(["↑", "↓"], "hint-keys", "hint-kbd")}Move</span><span class="hx-cmd-hint">${keys(["Enter"], false, false)}Open</span><span class="hx-cmd-hint">${keys(["Esc"], false, false)}Close</span></div>`;

const menu = (device: Device, query: string, list: string) => {
	const html = `<div class="hx-cmd" style="position: fixed" data-part="overlay"><div class="hx-cmd-box" role="dialog" aria-modal="true" aria-label="Command menu" data-part="box">${head(query)}<div class="hx-cmd-list" id="cmd-list" role="listbox" aria-label="Results" data-part="list">${list}</div>${foot(device)}</div></div>`;
	return device === "mobile"
		? `<div class="hx-shell" data-device="mobile">${html}</div>`
		: html;
};

const defaultList = [
	group(
		"Bots",
		[
			bot("#8B6FD6", "Reviewer", "waiting", "needs approval", "selected"),
			bot("#3E8FC2", "Builder", "working", "working", "row"),
			bot("#3FA66B", "Researcher", "waiting", "has a question", false),
			bot("#F2A91E", "Inbox", "idle", "ready", false),
			bot("#E5604D", "Deploy", "blocked", "blocked", false),
		].join(""),
		true,
	),
	group(
		"Teams",
		[
			row(false, `${tile("Re", true)}${name("release", false)}`, false),
			row(false, `${tile("Do", false)}${name("docs", false)}`, false),
		].join(""),
		false,
	),
	group(
		"Actions",
		[
			plus("New bot", true),
			plus("New team", false),
			plus("Connect a machine", false),
		].join(""),
		false,
	),
	group(
		"Pages",
		[
			"Needs you",
			"Settings",
			"Machines",
			"Harnesses",
			"MCP servers",
			"Skills",
			"Plugins",
		]
			.map((label, i) => page(label, i === 0))
			.join(""),
		false,
	),
].join("");

const typedList = [
	group(
		"Bots",
		[
			bot("#8B6FD6", "Reviewer", "waiting", "needs approval", "selected"),
			bot("#3FA66B", "Researcher", "waiting", "has a question", "row"),
		].join(""),
		true,
	),
	group(
		"Teams",
		row(false, `${tile("Re", true)}${name("release", false)}`, false),
		false,
	),
	group(
		"Actions",
		[
			plus("New bot", true),
			plus("New team", false),
			plus("Create an API key", false),
		].join(""),
		false,
	),
	group(
		"MCP servers",
		extension("mcp", "azure-devops", "not connected", true),
		false,
	),
	group(
		"Skills",
		extension("skill", "reviewing-changes", "on for 2 bots", false),
		false,
	),
].join("");

const empty = `<div class="hx-cmd-empty" role="status" data-part="empty">Nothing found for “xyz”. Try a bot, a team, a setting, or words like “add” or “mcp”.</div>`;

/**
 * Reference markup of the CommandMenu cases, from docs/screens/shell.md, "Command menu",
 * "Command menu – typed "re"" and "Command menu – nothing found", per device. Changes against the
 * screens, recorded here: `hx-cmd` is `position: fixed` (the catalog's menu covers the viewport,
 * as the Dialog cases); on the phone the menu stands in `div.hx-shell[data-device="mobile"]`,
 * because bundle.css scopes the full-screen rules of the phone to `.hx-shell`; the footer is hidden
 * with `display: none` on tablet and phone instead of left out (section CommandMenu: "Tablet and
 * phone show no footer"; the component hides it there); a group is its name `div.hx-cmd-group`
 * followed by `div.hx-menu-group[role=group]` with the hits, instead of the name inside the group,
 * because cmdk renders the name before the group's element (the list's 1px gap stands between
 * them, as the group's 1px gap does in the screens); the hits are `tabindex="-1"` (the focus stays
 * in the search field); the hint text follows its keys without a space (the space collapses in the
 * flex row); avatars set `--pg` and leave the figure empty (BotAvatar has its own cases); the
 * pages' chevron is the 14px `chevron-right` of section Icons, as every icon of a command menu row
 * (execution decision E15; the screens draw it at 12px).
 */
export const commandMenuReference: Record<string, (device: Device) => string> =
	{
		default: (device) => menu(device, "", defaultList),
		typed: (device) => menu(device, "re", typedList),
		empty: (device) => menu(device, "xyz", empty),
	};
