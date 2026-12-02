import { describe, expect, test } from "bun:test";
import { frameUrl, leavesPage, pageOf } from "./page.ts";

const dialogCase = "dialog/default/light/desktop";

describe("the page of an address", () => {
	test("the drift addresses keep their pages, before the frame flag", () => {
		expect(pageOf("", "#/all")).toEqual({
			kind: "drift",
			route: { kind: "bulk" },
		});
		expect(pageOf(`?case=${dialogCase}`, "#/all")).toEqual({
			kind: "drift",
			route: { kind: "case", id: dialogCase },
		});
		expect(pageOf(`?case=${dialogCase}`, "")).toEqual({
			kind: "drift",
			route: { kind: "case", id: dialogCase },
		});
		expect(pageOf("?frame=1", "#/all")).toEqual({
			kind: "drift",
			route: { kind: "bulk" },
		});
	});

	test("?frame=1 is the preview document, every other address the shell", () => {
		expect(pageOf("?frame=1", "#/dialog?theme=dark")).toEqual({
			kind: "frame",
		});
		expect(pageOf("", "#/dialog")).toEqual({ kind: "shell" });
		expect(pageOf("", "")).toEqual({ kind: "shell" });
		expect(pageOf("?frame=0", "#/dialog")).toEqual({ kind: "shell" });
	});

	test("a hash change between shell and drift page loads the page again, in both directions", () => {
		const shell = pageOf("", "#/button");
		const bulk = pageOf("", "#/all");
		const single = pageOf(`?case=${dialogCase}`, "#/all");
		expect(leavesPage(shell, "", "#/all")).toBe(true);
		expect(leavesPage(bulk, "", "#/button")).toBe(true);
		expect(leavesPage(bulk, "", "")).toBe(true);
		expect(leavesPage(single, `?case=${dialogCase}`, "#/dialog")).toBe(true);
	});

	test("a hash change within the same page keeps the page", () => {
		const shell = pageOf("", "#/button");
		expect(leavesPage(shell, "", "#/dialog?theme=dark")).toBe(false);
		expect(leavesPage(shell, "", "")).toBe(false);
		expect(leavesPage(pageOf("", "#/all"), "", "#/all")).toBe(false);
		expect(
			leavesPage(
				pageOf(`?case=${dialogCase}`, ""),
				`?case=${dialogCase}`,
				"#/all",
			),
		).toBe(false);
	});

	test("the frame address keeps the fragment of the selection", () => {
		const url = new URL(
			frameUrl("#/button?size=sm&theme=dark"),
			"http://localhost:3000/",
		);
		expect(pageOf(url.search, url.hash)).toEqual({ kind: "frame" });
		expect(url.hash).toBe("#/button?size=sm&theme=dark");
		expect(url.pathname).toBe("/");
	});
});
