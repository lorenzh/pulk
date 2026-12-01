import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InlineCode, MemoryEntry, type MemoryEntryProps } from "../index.ts";

afterEach(cleanup);

const history = {
	label: "History",
	lines: [
		{ date: "28.11. 14:02", who: "Builder", what: "created" },
		{ date: "28.11. 14:10", who: "Sam Example", what: "approved" },
	],
} as const;

function entry(props: Partial<MemoryEntryProps> = {}) {
	return render(
		<MemoryEntry entryKey="api/rate-limit" history={history} {...props}>
			Over the limit it answers <InlineCode>429</InlineCode>.
		</MemoryEntry>,
	);
}

describe("MemoryEntry", () => {
	test("an approved entry shows its key, its text with inline code and only the history button", () => {
		entry();
		const article = screen.getByRole("article");
		expect(within(article).getByText("api/rate-limit")).toBeTruthy();
		expect(article.querySelector("p")?.textContent).toBe(
			"Over the limit it answers 429.",
		);
		expect(article.querySelector("p code")?.textContent).toBe("429");
		expect(article.querySelector("[data-state]")).toBeNull();
		expect(
			within(article)
				.getAllByRole("button")
				.map((button) => button.textContent),
		).toEqual(["History"]);
	});

	test("a pending entry shows the waiting state, and Approve and Discard report their action", async () => {
		const user = userEvent.setup();
		const onDecide = mock();
		entry({
			pending: {
				word: "wartet auf Freigabe",
				labels: { approve: "Erlauben", discard: "Verwerfen" },
				onDecide,
			},
			history: { ...history, label: "Verlauf" },
		});
		const state = screen.getByText("wartet auf Freigabe");
		expect(state.getAttribute("data-state")).toBe("waiting");
		expect(
			state.querySelector("[data-state='waiting'][aria-hidden='true']"),
		).toBeTruthy();
		expect(
			screen.getAllByRole("button").map((button) => button.textContent),
		).toEqual(["Erlauben", "Verwerfen", "Verlauf"]);
		await user.click(screen.getByRole("button", { name: "Erlauben" }));
		await user.click(screen.getByRole("button", { name: "Verwerfen" }));
		expect(onDecide.mock.calls).toEqual([["approve"], ["discard"]]);
	});

	test("the history button expands and collapses the history lines by click, Enter and Space", async () => {
		const user = userEvent.setup();
		entry();
		const button = screen.getByRole("button", { name: "History" });
		expect(button.getAttribute("aria-expanded")).toBe("false");
		expect(screen.queryByRole("list")).toBeNull();
		await user.click(button);
		expect(button.getAttribute("aria-expanded")).toBe("true");
		const list = screen.getByRole("list");
		expect(button.getAttribute("aria-controls")).toBe(list.id);
		expect(
			within(list)
				.getAllByRole("listitem")
				.map((line) => line.textContent),
		).toEqual([
			"28.11. 14:02 · Builder · created",
			"28.11. 14:10 · Sam Example · approved",
		]);
		await user.keyboard("{Enter}");
		expect(button.getAttribute("aria-expanded")).toBe("false");
		expect(screen.queryByRole("list")).toBeNull();
		await user.keyboard(" ");
		expect(button.getAttribute("aria-expanded")).toBe("true");
	});

	test("the history may start expanded", () => {
		entry({ history: { ...history, defaultOpen: true } });
		expect(
			screen
				.getByRole("button", { name: "History" })
				.getAttribute("aria-expanded"),
		).toBe("true");
		expect(screen.getAllByRole("listitem")).toHaveLength(2);
	});
});
