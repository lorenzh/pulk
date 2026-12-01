import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
	ChatDay,
	ChatEmpty,
	ChatList,
	ChatMessage,
	ChatOwnMessage,
} from "../index.ts";

afterEach(cleanup);

const avatar = {
	accessory: "brille",
	color: "violett",
	state: "working",
} as const;

describe("ChatList and ChatDay", () => {
	test("the history holds its column, and a day change is a separator with the page's text", () => {
		const { container } = render(
			<ChatList aria-label="Verlauf">
				<ChatDay>Heute</ChatDay>
			</ChatList>,
		);
		const list = container.firstElementChild;
		expect(list?.getAttribute("aria-label")).toBe("Verlauf");
		const column = list?.firstElementChild;
		expect(column?.getAttribute("data-slot")).toBe("chat-col");
		const day = screen.getByRole("separator");
		expect(day.textContent).toBe("Heute");
		expect(column?.contains(day)).toBe(true);
	});
});

describe("ChatMessage", () => {
	test("a bot message is an article with the avatar without its mark, the name and the time, then its body", () => {
		render(
			<ChatMessage avatar={avatar} name="Prüfer" time="10:03">
				<p>Zwei Befunde.</p>
			</ChatMessage>,
		);
		const article = screen.getByRole("article");
		const avatarTile = article.querySelector("[data-slot='msg-avatar']");
		expect(avatarTile?.getAttribute("aria-hidden")).toBe("true");
		expect(avatarTile?.getAttribute("data-state")).toBe("static");
		// Without its mark: the tile has no state mark inside.
		expect(avatarTile?.querySelector("[data-state='working']")).toBeNull();
		const meta = article.querySelector("[data-slot='msg-meta']");
		expect(meta?.textContent).toBe("Prüfer10:03");
		expect(meta?.querySelector("time")?.textContent).toBe("10:03");
		expect(within(article).getByText("Zwei Befunde.").tagName).toBe("P");
	});
});

describe("ChatOwnMessage", () => {
	test("your message is an article named by its props, with the bubble and the time", () => {
		render(
			<ChatOwnMessage aria-label="Du, 10:02" time="10:02">
				Prüfe die Änderung.
			</ChatOwnMessage>,
		);
		const article = screen.getByRole("article", { name: "Du, 10:02" });
		const bubble = within(article).getByText("Prüfe die Änderung.");
		expect(bubble.getAttribute("data-slot")).toBe("bubble");
		expect(article.querySelector("time")?.textContent).toBe("10:02");
		expect(article.getAttribute("data-continued")).toBeNull();
	});

	test("a following message is marked as continued, and quote and attachments stand above the bubble", () => {
		render(
			<ChatOwnMessage
				aria-label="Du, 09:15"
				continued
				quote={<span>Zitat</span>}
				attachments={<span>Anhang</span>}
			>
				Fehlerbild
			</ChatOwnMessage>,
		);
		const article = screen.getByRole("article", { name: "Du, 09:15" });
		expect(article.getAttribute("data-continued")).toBe("true");
		const order = [...article.children].map((child) => child.textContent);
		expect(order).toEqual(["Zitat", "Anhang", "Fehlerbild"]);
		expect(article.querySelector("time")).toBeNull();
	});
});

describe("ChatEmpty", () => {
	test("an empty chat shows the large avatar, the name, one sentence and the suggestions, which report their text", async () => {
		const onSuggest = mock((_: string) => {});
		const { container } = render(
			<ChatEmpty
				avatar={{ ...avatar, state: "idle" }}
				title="Inbox ist bereit"
				suggestions={["Was kannst du?", "Prüfe meine offenen Pull Requests"]}
				onSuggest={onSuggest}
			>
				Es sortiert eingehende Anfragen.
			</ChatEmpty>,
		);
		expect(
			screen.getByRole("heading", { level: 2, name: "Inbox ist bereit" }),
		).toBeTruthy();
		expect(screen.getByText("Es sortiert eingehende Anfragen.")).toBeTruthy();
		const tile = container.querySelector("[data-slot='empty-avatar']");
		expect(tile?.getAttribute("aria-hidden")).toBe("true");
		expect(tile?.className).toContain("size-14");
		await userEvent.setup().click(
			screen.getByRole("button", {
				name: "Prüfe meine offenen Pull Requests",
			}),
		);
		expect(onSuggest).toHaveBeenCalledWith("Prüfe meine offenen Pull Requests");
		expect(screen.getAllByRole("button")).toHaveLength(2);
	});
});
