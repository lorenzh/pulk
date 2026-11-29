import { describe, expect, test } from "bun:test";
import { formatHtml, parseHtml } from "./html.ts";

describe("parseHtml", () => {
	test("reads elements, quoted and boolean attributes, text and comments", () => {
		const nodes = parseHtml(`<a href='x"y' b-c="1" hidden>t<!-- c --></a>`);
		expect(nodes).toEqual([
			{
				type: "element",
				name: "a",
				attrs: [
					{ name: "href", value: 'x"y' },
					{ name: "b-c", value: "1" },
					{ name: "hidden", value: null },
				],
				children: [
					{ type: "text", value: "t" },
					{ type: "comment", value: " c " },
				],
			},
		]);
	});

	test("keeps void elements, self-closing tags and raw script text", () => {
		const nodes = parseHtml(
			'<meta charset="utf-8"><br/><script>if (a < b) x("</p>");</script><p>z</p>',
		);
		expect(nodes.map((n) => (n.type === "element" ? n.name : n.type))).toEqual([
			"meta",
			"br",
			"script",
			"p",
		]);
		const script = nodes[2];
		expect(script?.type === "element" && script.children[0]).toEqual({
			type: "text",
			value: 'if (a < b) x("</p>");',
		});
	});

	test("closes open elements at a matching end tag and ignores a stray one", () => {
		expect(formatHtml(parseHtml("<div><p>a</div></span><i>b</i>"))).toBe(
			"<div>\n  <p>a</p>\n</div>\n<i>b</i>\n",
		);
	});

	test("skips the doctype", () => {
		expect(formatHtml(parseHtml("<!doctype html><p>a</p>"))).toBe("<p>a</p>\n");
	});
});
