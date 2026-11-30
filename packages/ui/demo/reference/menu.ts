// The menu stands in a block as wide as its content (at least 200px), as the open menu of the
// catalog in its floating wrapper.
const float = (menu: string) => `<div style="width: max-content">${menu}</div>`;

const trigger = (text: string) =>
	`<button type="button" class="hx-btn hx-btn--outline" data-part="trigger">${text}</button>`;

const check = `<span class="hx-menu-check" aria-hidden="true" data-part="check">✓</span>`;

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
 */
export const menuReference: Record<string, string> = {
	account: `${trigger("Account")}${float(`<div class="hx-popover hx-menu hx-menu--account" role="menu" data-part="menu"><div class="hx-menu-header" data-part="header"><span class="hx-menu-name" data-part="name">Lena</span><span class="hx-menu-meta" data-part="meta">lena@pulk.dev</span></div><div class="hx-menu-sep" role="separator" data-part="sep"></div><div class="hx-menu-group" role="group" aria-label="Language" data-part="group"><div class="hx-sidebar-item" role="menuitemradio" aria-checked="true" tabindex="-1" data-part="radio-checked"><span class="hx-sidebar-item-name" data-part="radio-name">English</span>${check}</div><div class="hx-sidebar-item" role="menuitemradio" aria-checked="false" tabindex="-1" data-part="radio"><span class="hx-sidebar-item-name">Deutsch</span></div></div><div class="hx-menu-sep" role="separator"></div><div class="hx-sidebar-item" role="menuitem" tabindex="-1" data-part="item"><span class="hx-sidebar-item-name" data-part="item-name">Keyboard shortcuts</span></div><div class="hx-sidebar-item" role="menuitem" tabindex="-1"><span class="hx-sidebar-item-name">Sign out</span></div></div>`)}`,
	compact: `${trigger("Sonnet")}${float(`<div class="hx-popover hx-menu hx-menu--compact" role="menu" data-part="menu"><div class="hx-menu-group" role="group" aria-label="Model" data-part="group"><div class="hx-sidebar-item" role="menuitemradio" aria-checked="true" tabindex="-1" data-part="radio-checked"><span class="hx-sidebar-item-name" data-part="radio-name">Sonnet</span>${check}</div><div class="hx-sidebar-item" role="menuitemradio" aria-checked="false" tabindex="-1" data-part="radio"><span class="hx-sidebar-item-name">Opus</span></div></div></div>`)}`,
	default: `${trigger("Builder")}${float(`<div class="hx-popover hx-menu" role="menu" data-part="menu"><div class="hx-sidebar-label" data-part="label">Bot</div><div class="hx-sidebar-item" role="menuitem" tabindex="-1" data-part="item"><span class="hx-sidebar-item-name" data-part="item-name">Rename</span></div><div class="hx-sidebar-item" role="menuitem" tabindex="-1"><span class="hx-sidebar-item-name">Move to team</span></div><div class="hx-menu-sep" role="separator" data-part="sep"></div><div class="hx-sidebar-item" role="menuitem" tabindex="-1"><span class="hx-sidebar-item-name">Delete bot</span></div></div>`)}`,
	language: `${trigger("English")}${float(`<div class="hx-popover hx-menu" role="menu" data-part="menu"><div class="hx-menu-group" role="group" aria-label="Language" data-part="group"><div class="hx-menu-item" role="menuitemradio" aria-checked="true" tabindex="-1" data-part="radio-checked"><span data-part="radio-name">English</span>${check}</div><div class="hx-menu-item" role="menuitemradio" aria-checked="false" tabindex="-1" data-part="radio"><span>Deutsch</span></div></div></div>`)}`,
};
