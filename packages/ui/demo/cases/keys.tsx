import { Keys, type KeysProps } from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

// The span is marked through its props; the key caps are rendered by the component.
const parts = {
	"[data-part='keys'] > kbd:nth-child(1)": "kbd",
	"[data-part='keys'] > kbd:nth-child(2)": "kbd-2",
};

const caps = (keys: readonly string[]) => ({
	parts,
	args: {},
	props: (_args: unknown, { mark }: StoryContext): KeysProps => ({
		...mark("keys"),
		keys,
	}),
});

/**
 * The Keys story: the key caps of docs/design-system.md, section KeyboardShortcuts, as its
 * presets. Every preset is fixed.
 */
export const keysStory = story(Keys)<Record<string, never>>({
	slug: "keys",
	title: "Keys",
	hx: ["hx-keys", "hx-kbd"],
	anchor: "keyboardshortcuts",
	components: { Keys },
	controls: {},
	props: () => ({ keys: ["?"] }),
	render: (props) => <Keys {...props} />,
	presets: {
		single: caps(["?"]),
		combo: caps(["⌘", "K"]),
		word: caps(["Esc"]),
	},
});
