import { describe, expect, test } from "bun:test";
import { findQuery, insertChoice, resolveKey } from "./composer-query.ts";

describe("findQuery", () => {
	test("a sign at the start of the text opens its list with the text after it", () => {
		expect(findQuery("/re", 3, "bot")).toEqual({
			trigger: "/",
			start: 0,
			query: "re",
		});
	});

	test("a sign alone opens its list with an empty query", () => {
		expect(findQuery("/", 1, "bot")).toEqual({
			trigger: "/",
			start: 0,
			query: "",
		});
	});

	test("a sign after a space opens its list", () => {
		expect(findQuery("Thanks. @re", 11, "team")).toEqual({
			trigger: "@",
			start: 8,
			query: "re",
		});
	});

	test("a sign after a line break opens its list (E1)", () => {
		expect(findQuery("Hello\n/comp", 11, "bot")).toEqual({
			trigger: "/",
			start: 6,
			query: "comp",
		});
	});

	test("a sign inside a word opens nothing", () => {
		expect(findQuery("src/routes", 10, "bot")).toBeNull();
		expect(findQuery("mail@example", 12, "team")).toBeNull();
	});

	test("with several signs, the one before the caret counts", () => {
		expect(findQuery("/review @builder /co", 20, "team")).toEqual({
			trigger: "/",
			start: 17,
			query: "co",
		});
		expect(findQuery("/review @bu", 11, "team")).toEqual({
			trigger: "@",
			start: 8,
			query: "bu",
		});
	});

	test("a caret before the sign opens nothing", () => {
		expect(findQuery("/re", 0, "bot")).toBeNull();
		expect(findQuery("Hi /re", 3, "bot")).toBeNull();
	});

	test("the query ends at the caret", () => {
		expect(findQuery("/review", 3, "bot")).toEqual({
			trigger: "/",
			start: 0,
			query: "re",
		});
	});

	test("a space after the query closes the list (E1)", () => {
		expect(findQuery("/re ", 4, "bot")).toBeNull();
		expect(findQuery("@re\n", 4, "team")).toBeNull();
	});

	test("@ counts only in a team", () => {
		expect(findQuery("@re", 3, "bot")).toBeNull();
		expect(findQuery("@re", 3, "team")).toEqual({
			trigger: "@",
			start: 0,
			query: "re",
		});
	});
});

describe("insertChoice", () => {
	test("replaces the typed /… with the choice plus one space, the caret after it", () => {
		const query = { trigger: "/", start: 0, query: "re" } as const;
		expect(insertChoice("/re", query, "/review")).toEqual({
			text: "/review ",
			caret: 8,
		});
	});

	test("in the middle of the text, a space that follows already is the one space", () => {
		const query = { trigger: "@", start: 8, query: "re" } as const;
		expect(insertChoice("Thanks. @re and more", query, "@reviewer")).toEqual({
			text: "Thanks. @reviewer and more",
			caret: 18,
		});
		expect(insertChoice("Thanks. @re\nmore", query, "@reviewer")).toEqual({
			text: "Thanks. @reviewer \nmore",
			caret: 18,
		});
	});
});

describe("resolveKey", () => {
	const closed = { shift: false, composing: false, open: false };
	const open = { ...closed, open: true };

	test("Enter sends and Shift+Enter breaks the line while no list is open", () => {
		expect(resolveKey({ ...closed, key: "Enter" })).toBe("send");
		expect(resolveKey({ ...closed, key: "Enter", shift: true })).toBe(
			"newline",
		);
		expect(resolveKey({ ...closed, key: "Tab" })).toBe("none");
		expect(resolveKey({ ...closed, key: "ArrowDown" })).toBe("none");
		expect(resolveKey({ ...closed, key: "Escape" })).toBe("none");
	});

	test("with a list open, the arrows move, Enter and Tab choose and Escape closes", () => {
		expect(resolveKey({ ...open, key: "ArrowUp" })).toBe("up");
		expect(resolveKey({ ...open, key: "ArrowDown" })).toBe("down");
		expect(resolveKey({ ...open, key: "Enter" })).toBe("choose");
		expect(resolveKey({ ...open, key: "Tab" })).toBe("choose");
		expect(resolveKey({ ...open, key: "Escape" })).toBe("close");
		expect(resolveKey({ ...open, key: "Enter", shift: true })).toBe("newline");
		expect(resolveKey({ ...open, key: "Tab", shift: true })).toBe("none");
		expect(resolveKey({ ...open, key: "a" })).toBe("none");
	});

	test("during an IME composition no key sends, chooses or closes", () => {
		for (const state of [closed, open]) {
			for (const key of ["Enter", "Tab", "Escape", "ArrowDown"]) {
				expect(resolveKey({ ...state, key, composing: true })).toBe("none");
			}
		}
	});
});
