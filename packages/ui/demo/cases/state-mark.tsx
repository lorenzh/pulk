import {
	type BotState,
	StateMark,
	type StateMarkProps,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type StateMarkArgs = { state: BotState; loading: boolean; children: string };

const parts = { "[data-part='state'] > span": "mark" };

const words: Record<BotState, string> = {
	idle: "ready",
	thinking: "thinking",
	working: "working",
	waiting: "needs approval",
	blocked: "blocked",
	done: "done",
	offline: "offline",
};

const mark = (args: StateMarkArgs, context: StoryContext): StateMarkProps => ({
	...context.mark("state"),
	state: args.state,
	...(args.loading && { loading: true }),
	children: args.children,
});

const preset = (state: BotState, word: string, loading = false) => ({
	parts,
	args: { state, loading, children: word },
});

/**
 * The StateMark story: the example of docs/design-system.md, section Badge (`hx-state`), for
 * each of the seven states of section Bot states and the display state `loading`, with the
 * English words, as its presets.
 */
export const stateMarkStory = story(StateMark)<StateMarkArgs>({
	slug: "state-mark",
	title: "StateMark",
	hx: ["hx-state", "hx-mark"],
	anchor: "badge",
	components: { StateMark },
	controls: {
		state: {
			type: "select",
			options: [
				"idle",
				"thinking",
				"working",
				"waiting",
				"blocked",
				"done",
				"offline",
			],
		},
		loading: { type: "boolean" },
		children: { type: "text", required: true },
	},
	props: mark,
	render: (props) => <StateMark {...props} />,
	presets: {
		idle: preset("idle", words.idle),
		thinking: preset("thinking", words.thinking),
		working: preset("working", words.working),
		waiting: preset("waiting", words.waiting),
		blocked: preset("blocked", words.blocked),
		done: preset("done", words.done),
		offline: preset("offline", words.offline),
		loading: preset("idle", "loading", true),
	},
});
