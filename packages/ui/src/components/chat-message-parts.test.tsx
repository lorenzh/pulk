import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
	ChatAttachment,
	ChatAttachments,
	ChatMention,
	ChatNote,
	ChatQuote,
	ChatStep,
	ChatSteps,
	ChatThumb,
} from "../index.ts";

afterEach(cleanup);

describe("ChatQuote, ChatAttachment and ChatThumb", () => {
	test("the quote is a button named by the quoted name and line that reports its click", async () => {
		const onClick = mock(() => {});
		render(
			<ChatQuote name="Bauer" title="Zur Originalnachricht" onClick={onClick}>
				Zwei Fragen, bevor ich anfange …
			</ChatQuote>,
		);
		const quote = screen.getByRole("button", {
			name: "Bauer Zwei Fragen, bevor ich anfange …",
		});
		expect(quote.querySelector("b")?.textContent).toBe("Bauer");
		expect(quote.getAttribute("title")).toBe("Zur Originalnachricht");
		await userEvent.setup().click(quote);
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	test("an attachment is a button with the file icon, named by its name and size, that reports its click", async () => {
		const onClick = mock(() => {});
		render(
			<ChatAttachments>
				<ChatAttachment name="grenzen.md" size="4 KB" onClick={onClick} />
			</ChatAttachments>,
		);
		const button = screen.getByRole("button", { name: "grenzen.md 4 KB" });
		expect(button.querySelector("svg")?.getAttribute("aria-hidden")).toBe(
			"true",
		);
		expect(button.querySelector("small")?.textContent).toBe("4 KB");
		await userEvent.setup().click(button);
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	test("a thumbnail is a button named by its props with the image, and Enter reports it", async () => {
		const onClick = mock(() => {});
		render(
			<ChatThumb
				aria-label="Bildschirmfoto öffnen"
				src="data:image/png;base64,AA=="
				onClick={onClick}
			/>,
		);
		const thumb = screen.getByRole("button", {
			name: "Bildschirmfoto öffnen",
		});
		expect(thumb.querySelector("img")?.getAttribute("alt")).toBe("");
		thumb.focus();
		await userEvent.setup().keyboard("{Enter}");
		expect(onClick).toHaveBeenCalledTimes(1);
	});
});

describe("ChatSteps and ChatStep", () => {
	test("the steps are a named list: done lines carry the check icon, the running line the working mark", () => {
		render(
			<ChatSteps
				aria-label="Schritte"
				steps={[
					{ state: "done", text: "6 Dateien gelesen" },
					{ state: "working", text: "Bearbeite public.ts" },
				]}
			/>,
		);
		const list = screen.getByRole("list", { name: "Schritte" });
		const [done, running] = within(list).getAllByRole("listitem");
		expect(done?.textContent).toBe("6 Dateien gelesen");
		expect(done?.querySelector("svg path")?.getAttribute("d")).toBe(
			"M2.5 6.5l2.3 2.3 4.7-5.3",
		);
		expect(done?.querySelector("[data-state]")).toBeNull();
		expect(running?.textContent).toBe("Bearbeite public.ts");
		expect(running?.querySelector("svg")).toBeNull();
		expect(
			running?.querySelector("[data-state='working'][aria-hidden='true']"),
		).toBeTruthy();
	});

	test("a completed approval is a line with its state mark and the page's text, not a button", () => {
		const { container } = render(
			<ChatStep state="done">git push freigegeben</ChatStep>,
		);
		const step = container.firstElementChild;
		expect(step?.textContent).toBe("git push freigegeben");
		expect(
			step?.querySelector("[data-state='done'][aria-hidden='true']"),
		).toBeTruthy();
		expect(screen.queryByRole("button")).toBeNull();
	});
});

describe("ChatMention and ChatNote", () => {
	test("a mention and a note show the page's text", () => {
		render(
			<div>
				<ChatMention>@bauer</ChatMention>
				<ChatNote>Nur sichtbar für dich</ChatNote>
			</div>,
		);
		expect(screen.getByText("@bauer").tagName).toBe("SPAN");
		expect(screen.getByText("Nur sichtbar für dich")).toBeTruthy();
	});
});
