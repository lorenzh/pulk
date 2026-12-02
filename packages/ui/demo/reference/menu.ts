import { icon } from "./icon.ts";

// The menu stands in a block as wide as its content (at least 200px), as the open menu of the
// catalog in its floating wrapper.
const float = (menu: string) => `<div style="width: max-content">${menu}</div>`;

const trigger = (text: string) =>
	`<button type="button" class="hx-btn hx-btn--outline" data-part="trigger">${text}</button>`;

const check = `<span class="hx-menu-check" aria-hidden="true" data-part="check">✓</span>`;

const header = `<div class="hx-menu-header" data-part="header"><span class="hx-menu-name" data-part="name">Sam Example</span><span class="hx-menu-meta" data-part="meta">sam@example.com</span></div>`;

const sep = (part = "") =>
	`<div class="hx-menu-sep" role="separator"${part && ` data-part="${part}"`}></div>`;

const item = (text: string, extra = "", marked = false) =>
	`<div class="hx-sidebar-item" role="menuitem" tabindex="-1"${marked ? ` data-part="item"` : ""}><span class="hx-sidebar-item-name"${marked ? ` data-part="item-name"` : ""}>${text}</span>${extra}</div>`;

// The theme field of the account menu: the label names the control (`aria-label` here instead of
// `aria-labelledby`, as the ids would repeat in every theme and device); one tab stop, as
// SegmentedControl renders it.
const field = `<div class="hx-menu-field" data-part="field"><span class="hx-menu-label" data-part="field-label">Theme</span><div class="hx-seg hx-seg--fill" role="group" aria-label="Theme" data-part="seg"><button type="button" class="hx-btn hx-btn--sm hx-btn--secondary" aria-pressed="true" data-part="segment-selected">Light</button><button type="button" class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false" tabindex="-1" data-part="segment">Dark</button><button type="button" class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false" tabindex="-1">System</button></div></div>`;

const language = `<div class="hx-sidebar-item" role="menuitem" aria-haspopup="menu" tabindex="-1" data-part="subtrigger"><span class="hx-sidebar-item-name" data-part="subtrigger-name">Language</span><span class="hx-sidebar-item-sub" data-part="subtrigger-sub">English</span>${icon("chevron-right", 12, "chevron")}</div>`;

const shortcuts = item(
	"Keyboard shortcuts",
	`<span class="hx-keys" data-part="keys"><kbd class="hx-kbd" data-part="kbd">?</kbd></span>`,
);

const accountFull = `<div class="hx-popover hx-menu hx-menu--account" role="menu" data-part="menu">${header}${sep("sep")}${item("Settings", "", true)}${item("Machines")}${sep()}${field}${language}${shortcuts}${sep()}${item("Sign out")}</div>`;

const languageMenu = `<div class="hx-popover hx-menu hx-menu--compact" role="menu" aria-label="Language" data-part="submenu"><div class="hx-menu-group" role="group" aria-label="Language" data-part="group"><div class="hx-sidebar-item" role="menuitemradio" aria-checked="true" lang="en" tabindex="-1" data-part="radio-checked"><span class="hx-sidebar-item-name" data-part="radio-name">English</span>${check}</div><div class="hx-sidebar-item" role="menuitemradio" aria-checked="false" lang="de" tabindex="-1" data-part="radio"><span class="hx-sidebar-item-name">Deutsch</span></div></div></div>`;

const option = (
	selected: boolean,
	id: string,
	content: string,
	marked: boolean,
) =>
	`<button type="button" class="hx-sidebar-item" role="option" id="${id}" aria-selected="${selected}" tabindex="-1"${marked ? ` data-part="${selected ? "option-selected" : "option"}"` : ""}>${content}</button>`;

const mention = (name: string, handle: string, marked: boolean) =>
	`<span class="hx-sidebar-item-name"${marked ? ` data-part="option-name"` : ""}>${name}</span><span class="hx-sidebar-item-sub" style="display: inline-flex; align-items: center; gap: 10px"${marked ? ` data-part="option-sub"` : ""}><span class="hx-mono"${marked ? ` data-part="option-handle"` : ""}>${handle}</span><span class="hx-badge hx-badge--outline"${marked ? ` data-part="option-badge"` : ""}>Bot</span></span>`;

const command = (name: string, sub: string, marked: boolean) =>
	`<span class="hx-sidebar-item-name"${marked ? ` data-part="option-name"` : ""}>${name}</span><span class="hx-sidebar-item-sub"${marked ? ` data-part="option-sub"` : ""}>${sub}</span>`;

const group = (label: string, rows: string, marked: boolean) =>
	`<div class="hx-menu-group" role="group" aria-label="${label}"${marked ? ` data-part="group"` : ""}><span class="hx-sidebar-label"${marked ? ` data-part="label"` : ""}>${label}</span>${rows}</div>`;

// The small avatar of a mention row (`BotAvatar` `sm`, `static`, without its mark); the figure is
// not a part here.
const avatar = (pg: string, marked: boolean) =>
	`<span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true" style="--pg: ${pg}"${marked ? ` data-part="option-avatar"` : ""}><svg class="pg" viewBox="8 0 48 48" aria-hidden="true"></svg></span>`;

/**
 * Reference markup of the Menu cases, from the examples of docs/design-system.md, section Menu.
 * Each case shows the trigger and the open menu. Changes against the examples, recorded here:
 * rows are `div` with `tabindex="-1"` as Radix renders them (a `button` row would be a tab stop
 * of the reference page); `account` leaves out the theme field (`hx-menu-field` with a
 * `SegmentedControl`) and the `hx-keys` of a row, which are not parts of this component;
 * `compact` puts its radio rows into `hx-menu-group[role=group]`, as every radio row of the
 * component is in a named group; `default` (no example) is a plain menu with a group label
 * (`hx-sidebar-label`), items and a separator; `language` follows the language menu of the
 * sign-in (`hx-menu-item[role=menuitemradio]`, check at the end, selected on `accent`), without
 * the context rules of `hx-auth-tools` and X1, which belong to the sign-in page.
 *
 * The cases of the new parts, from docs/screens/shell.md ("Account menu", "Account menu –
 * language") and docs/screens/chat.md ("Bot chat – commands and skills", "Team chat –
 * mentioning"), with these changes: `account-theme` and `account-language` shorten the account
 * menu to two rows above the field; the submenu of `account-language` stands in its own block
 * after the account menu, not in a `div` with its row inside the menu (Radix renders it in a
 * portal next to the menu, and a row in a block computes another `min-height` than in the flex
 * column of the menu), and its radio rows stand in `hx-menu-group[role=group]` as in `compact`;
 * `compact-foot` is the compact example with its phone-only foot (`hx-menu-foot` with an outline
 * "Done", `tabindex="-1"` as a row of the menu); the listbox rows of `list` show the command as
 * `hx-sidebar-item-name` and its description as `hx-sidebar-item-sub`, as the `hx-menu--list`
 * example of the section (the screen's export has lost these classes), with `tabindex="-1"`
 * (the field of the composer keeps the focus); the rows of `mention` show the handle in mono
 * (`hx-mono`) and the outline badge "Bot" of the screen inside the side text
 * (`hx-sidebar-item-sub`, set to an inline flex row with the 10px gap of the row), as the
 * component puts both into the side slot of its `SidebarItem` (the screen's export has lost the
 * classes of the handle).
 */
export const menuReference: Record<string, string> = {
	account: `${trigger("Account")}${float(`<div class="hx-popover hx-menu hx-menu--account" role="menu" data-part="menu"><div class="hx-menu-header" data-part="header"><span class="hx-menu-name" data-part="name">Lena</span><span class="hx-menu-meta" data-part="meta">lena@pulk.dev</span></div><div class="hx-menu-sep" role="separator" data-part="sep"></div><div class="hx-menu-group" role="group" aria-label="Language" data-part="group"><div class="hx-sidebar-item" role="menuitemradio" aria-checked="true" tabindex="-1" data-part="radio-checked"><span class="hx-sidebar-item-name" data-part="radio-name">English</span>${check}</div><div class="hx-sidebar-item" role="menuitemradio" aria-checked="false" tabindex="-1" data-part="radio"><span class="hx-sidebar-item-name">Deutsch</span></div></div><div class="hx-menu-sep" role="separator"></div><div class="hx-sidebar-item" role="menuitem" tabindex="-1" data-part="item"><span class="hx-sidebar-item-name" data-part="item-name">Keyboard shortcuts</span></div><div class="hx-sidebar-item" role="menuitem" tabindex="-1"><span class="hx-sidebar-item-name">Sign out</span></div></div>`)}`,
	compact: `${trigger("Sonnet")}${float(`<div class="hx-popover hx-menu hx-menu--compact" role="menu" data-part="menu"><div class="hx-menu-group" role="group" aria-label="Model" data-part="group"><div class="hx-sidebar-item" role="menuitemradio" aria-checked="true" tabindex="-1" data-part="radio-checked"><span class="hx-sidebar-item-name" data-part="radio-name">Sonnet</span>${check}</div><div class="hx-sidebar-item" role="menuitemradio" aria-checked="false" tabindex="-1" data-part="radio"><span class="hx-sidebar-item-name">Opus</span></div></div></div>`)}`,
	default: `${trigger("Builder")}${float(`<div class="hx-popover hx-menu" role="menu" data-part="menu"><div class="hx-sidebar-label" data-part="label">Bot</div><div class="hx-sidebar-item" role="menuitem" tabindex="-1" data-part="item"><span class="hx-sidebar-item-name" data-part="item-name">Rename</span></div><div class="hx-sidebar-item" role="menuitem" tabindex="-1"><span class="hx-sidebar-item-name">Move to team</span></div><div class="hx-menu-sep" role="separator" data-part="sep"></div><div class="hx-sidebar-item" role="menuitem" tabindex="-1"><span class="hx-sidebar-item-name">Delete bot</span></div></div>`)}`,
	language: `${trigger("English")}${float(`<div class="hx-popover hx-menu" role="menu" data-part="menu"><div class="hx-menu-group" role="group" aria-label="Language" data-part="group"><div class="hx-menu-item" role="menuitemradio" aria-checked="true" tabindex="-1" data-part="radio-checked"><span data-part="radio-name">English</span>${check}</div><div class="hx-menu-item" role="menuitemradio" aria-checked="false" tabindex="-1" data-part="radio"><span>Deutsch</span></div></div></div>`)}`,
	"account-theme": `${trigger("Account")}${float(accountFull)}`,
	"account-language": `${trigger("Account")}${float(accountFull)}${float(languageMenu)}`,
	"compact-foot": `${trigger("Sonnet")}${float(`<div class="hx-popover hx-menu hx-menu--compact" role="menu" data-part="menu"><div class="hx-menu-group" role="group" aria-label="Model" data-part="group"><div class="hx-sidebar-item" role="menuitemradio" aria-checked="true" tabindex="-1" data-part="radio-checked"><span class="hx-sidebar-item-name" data-part="radio-name">Sonnet</span>${check}</div><div class="hx-sidebar-item" role="menuitemradio" aria-checked="false" tabindex="-1" data-part="radio"><span class="hx-sidebar-item-name">Opus</span></div></div><div class="hx-menu-foot" data-part="foot"><button type="button" class="hx-btn hx-btn--outline" tabindex="-1" data-part="foot-button">Done</button></div></div>`)}`,
	list: `<div class="hx-popover hx-menu hx-menu--list" role="listbox" aria-label="Commands and skills" data-part="listbox">${group(
		"pulk",
		option(
			true,
			"ref-list-handoff",
			command("/handoff", "Write a handover and restart the session", true),
			true,
		) +
			option(
				false,
				"ref-list-memory",
				command("/memory", "Show what this bot remembers", false),
				true,
			),
		true,
	)}${group(
		"Claude Code commands",
		option(
			false,
			"ref-list-compact",
			command("/compact", "Summarize the conversation to free context", false),
			false,
		) +
			option(
				false,
				"ref-list-review",
				command("/review", "Review the current changes", false),
				false,
			),
		false,
	)}</div>`,
	mention: `<div class="hx-popover hx-menu hx-menu--mention" role="listbox" aria-label="Mention" data-part="listbox">${option(
		true,
		"ref-mention-reviewer",
		`${avatar("#8B6FD6", true)}${mention("Reviewer", "@reviewer", true)}`,
		true,
	)}${option(
		false,
		"ref-mention-researcher",
		`${avatar("#3E8FC2", false)}${mention("Researcher", "@researcher", false)}`,
		true,
	)}</div>`,
};
