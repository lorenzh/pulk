const part = (name: string | false) => (name ? ` data-part="${name}"` : "");

const keys = (caps: readonly string[], marked: boolean) =>
	`<span class="hx-keys"${part(marked && "keys")}>${caps
		.map(
			(cap, i) =>
				`<kbd class="hx-kbd"${part(marked && i === 0 && "kbd")}>${cap}</kbd>`,
		)
		.join("")}</span>`;

const shortcut = (action: string, caps: readonly string[], marked: boolean) =>
	`<div class="hx-shortcut"${part(marked && "row")}><span${part(marked && "action")}>${action}</span>${keys(caps, marked)}</div>`;

const group = (
	title: string,
	rows: readonly (readonly [string, readonly string[]])[],
	first: boolean,
) =>
	`<div class="hx-shortcut-group"${part(first && "group")}><h3 class="hx-shortcut-title"${part(first && "group-title")}>${title}</h3>${rows
		.map(([action, caps], i) => shortcut(action, caps, first && i === 0))
		.join("")}</div>`;

/**
 * Reference markup of the KeyboardShortcuts case, from docs/screens/shell.md, "Keyboard
 * shortcuts". Changes against the screen, recorded here: the layer is `hx-overlay` with
 * `position: fixed`, as in the Dialog cases (the component is not bound to the app shell, whose
 * `hx-shell-layer` the page provides); the header has no description, as the example of
 * docs/design-system.md, section KeyboardShortcuts (execution decision E15: the screen adds "On
 * Windows and Linux, use Ctrl instead of ⌘."); the close button shows `×` instead of the icon,
 * as in the Dialog reference (the icon is not a part here).
 */
export const keyboardShortcutsReference: Record<string, string> = {
	default: `<div class="hx-overlay" style="position: fixed" data-part="overlay"><div class="hx-dialog" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts" data-part="dialog"><div class="hx-dialog-header hx-dialog-header--close" data-part="header"><div class="hx-grow" data-part="heading"><h2 class="hx-dialog-title" data-part="title">Keyboard shortcuts</h2></div><button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Close" data-part="close">×</button></div><div class="hx-dialog-body hx-shortcuts" data-part="body">${[
		group(
			"Navigation",
			[
				["Open the command menu", ["⌘", "K"]],
				["Show or hide the navigation", ["⌘", "B"]],
				["Show or hide the side panel", ["⌘", "."]],
				["Close a menu, a dialog or the side panel", ["Esc"]],
			],
			true,
		),
		group(
			"Chat",
			[
				["Send the message", ["Enter"]],
				["Start a new line", ["Shift", "Enter"]],
				["Mention a bot or a person", ["@"]],
			],
			false,
		),
		group("Help", [["Show this list", ["?"]]], false),
	].join("")}</div></div></div>`,
};
