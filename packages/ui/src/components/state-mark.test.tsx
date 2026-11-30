import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { type BotState, StateMark } from "../index.ts";

afterEach(cleanup);

const words: Record<BotState, string> = {
	idle: "ready",
	thinking: "thinking",
	working: "working",
	waiting: "needs approval",
	blocked: "blocked",
	done: "done",
	offline: "offline",
};

describe("StateMark", () => {
	test("shows the word it is given next to a hidden mark for each of the seven states", () => {
		for (const [state, word] of Object.entries(words)) {
			const { unmount } = render(
				<StateMark state={state as BotState}>{word}</StateMark>,
			);
			const shown = screen.getByText(word);
			expect(shown.dataset.state).toBe(state);
			const mark = shown.querySelector("[aria-hidden='true']");
			expect(mark?.getAttribute("data-state")).toBe(state);
			expect(mark?.textContent).toBe("");
			unmount();
		}
	});

	test("each state draws its own mark, so the state is not shown by colour alone", () => {
		const looks = Object.entries(words).map(([state, word]) => {
			const { unmount } = render(
				<StateMark state={state as BotState}>{word}</StateMark>,
			);
			const mark = screen.getByText(word).querySelector("[aria-hidden='true']");
			const look = mark?.className ?? "";
			unmount();
			return look;
		});
		expect(new Set(looks).size).toBe(7);
	});

	test("loading sets the display state loading on the mark and keeps the word", () => {
		render(
			<StateMark state="working" loading>
				loading
			</StateMark>,
		);
		const shown = screen.getByText("loading");
		expect(shown.dataset.state).toBe("loading");
		expect(
			shown.querySelector("[aria-hidden='true']")?.getAttribute("data-state"),
		).toBe("loading");
	});
});

// AC6: loading is a display state, not a bot state; the word is required (`bun run typecheck`).
export function rejectedStates() {
	return [
		// @ts-expect-error loading is not one of the seven states
		<StateMark key="loading" state="loading">
			loading
		</StateMark>,
		// @ts-expect-error a state outside the seven
		<StateMark key="busy" state="busy">
			busy
		</StateMark>,
		// @ts-expect-error the fixed word is required
		<StateMark key="word" state="idle" />,
	];
}
