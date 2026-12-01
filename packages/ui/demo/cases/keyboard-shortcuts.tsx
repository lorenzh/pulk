import { KeyboardShortcuts } from "../../src/index.ts";
import type { Case } from "../cases.ts";

// The parts the overview renders itself; the first group and its first row are marked, as in
// the reference (demo/reference/keyboard-shortcuts.ts).
const parts = {
	":has(> [role=dialog])": "overlay",
	"[role=dialog]": "dialog",
	"[role=dialog] > :first-child": "header",
	"[role=dialog] > :first-child > :first-child": "heading",
	"[role=dialog] h2": "title",
	"[role=dialog] > :first-child > button": "close",
	"[role=dialog] > :nth-child(2)": "body",
	"[role=dialog] > :nth-child(2) > :first-child": "group",
	"[role=dialog] h3": "group-title",
	"[role=dialog] h3 + *": "row",
	"[role=dialog] h3 + * > span:first-child": "action",
	"[role=dialog] h3 + * > span:last-child": "keys",
	"[role=dialog] kbd": "kbd",
};

/**
 * KeyboardShortcuts case: docs/screens/shell.md, "Keyboard shortcuts", without the screen's
 * description (section KeyboardShortcuts of docs/design-system.md has none; execution decision
 * E15). An overlay case (demo/matrix.ts).
 */
export const keyboardShortcutsCases: Record<string, Case> = {
	default: {
		parts,
		render: ({ container }) => (
			<KeyboardShortcuts
				title="Keyboard shortcuts"
				closeLabel="Close"
				groups={[
					{
						title: "Navigation",
						shortcuts: [
							{ action: "Open the command menu", keys: ["⌘", "K"] },
							{ action: "Show or hide the navigation", keys: ["⌘", "B"] },
							{ action: "Show or hide the side panel", keys: ["⌘", "."] },
							{
								action: "Close a menu, a dialog or the side panel",
								keys: ["Esc"],
							},
						],
					},
					{
						title: "Chat",
						shortcuts: [
							{ action: "Send the message", keys: ["Enter"] },
							{ action: "Start a new line", keys: ["Shift", "Enter"] },
							{ action: "Mention a bot or a person", keys: ["@"] },
						],
					},
					{
						title: "Help",
						shortcuts: [{ action: "Show this list", keys: ["?"] }],
					},
				]}
				defaultOpen
				container={container}
			/>
		),
	},
};
