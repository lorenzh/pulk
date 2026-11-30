import { type BotState, StateMark } from "../../src/index.ts";
import type { Case } from "../cases.ts";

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

/**
 * StateMark cases: the example of docs/design-system.md, section Badge (`hx-state`), for each of
 * the seven states of section Bot states and the display state `loading`, with the English words.
 */
export const stateMarkCases: Record<string, Case> = {
	...Object.fromEntries(
		Object.entries(words).map(([state, word]) => [
			state,
			{
				parts,
				render: () => (
					<StateMark data-part="state" state={state as BotState}>
						{word}
					</StateMark>
				),
			},
		]),
	),
	loading: {
		parts,
		render: () => (
			<StateMark data-part="state" state="idle" loading>
				loading
			</StateMark>
		),
	},
};
