import {
	Button,
	type KeyboardShortcutGroup,
	KeyboardShortcuts,
	type KeyboardShortcutsProps,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type KeyboardShortcutsArgs = { title: string; closeLabel: string };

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

const groups: KeyboardShortcutGroup[] = [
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
];

// The open overview. The drift case opens into the case wrapper without a trigger; the preview
// and the code get a trigger that opens it again.
const overview = (
	args: KeyboardShortcutsArgs,
	{ mode, container }: StoryContext,
): KeyboardShortcutsProps => ({
	...(mode !== "drift" && {
		trigger: <Button variant="outline">Show shortcuts</Button>,
	}),
	title: args.title,
	closeLabel: args.closeLabel,
	groups,
	defaultOpen: true,
	...(container && { container }),
});

/**
 * The KeyboardShortcuts story: docs/screens/shell.md, "Keyboard shortcuts", without the screen's
 * description (section KeyboardShortcuts of docs/design-system.md has none; execution decision
 * E15). An overlay case (demo/matrix.ts).
 */
export const keyboardShortcutsStory = story(
	KeyboardShortcuts,
)<KeyboardShortcutsArgs>({
	slug: "keyboard-shortcuts",
	title: "KeyboardShortcuts",
	hx: ["hx-shortcuts", "hx-shortcut"],
	anchor: "keyboardshortcuts",
	components: { KeyboardShortcuts, Button },
	controls: {
		title: { type: "text", required: true },
		closeLabel: { type: "text", required: true },
	},
	props: overview,
	render: (props) => <KeyboardShortcuts {...props} />,
	presets: {
		default: {
			parts,
			args: { title: "Keyboard shortcuts", closeLabel: "Close" },
		},
	},
});
