import { describe, expect, test } from "bun:test";
import { copyTable, listCopy } from "./copy.ts";

describe("listCopy", () => {
	test("lists text nodes in document order", () => {
		expect(
			listCopy("<main><h1>Sign in</h1><p>With a <b>passkey</b>.</p></main>"),
		).toEqual(["Sign in", "With a", "passkey", "."]);
	});

	test("lists aria-label, placeholder, title and alt in document order", () => {
		const html =
			'<button aria-label="Close" title="Close dialog"></button><input placeholder="Email" name="e"><img alt="Logo" src="x">';
		expect(listCopy(html)).toEqual(["Close", "Close dialog", "Email", "Logo"]);
	});

	test("leaves out duplicates and whitespace-only entries, and collapses whitespace", () => {
		const html =
			'<p>  Save\n  now </p> \n <span title=" ">Save now</span><b aria-label="Save now"></b>';
		expect(listCopy(html)).toEqual(["Save now"]);
	});

	test("decodes entities and skips comments, scripts and styles", () => {
		const html =
			"<!-- penguin --><p>Tom &amp; Jo &lt;3 &#8212; &#x2192;</p><style>p{}</style><script>x</script>";
		expect(listCopy(html)).toEqual(["Tom & Jo <3 — →"]);
	});
});

describe("listCopy numeric entities", () => {
	test("keeps a numeric entity outside Unicode as text", () => {
		expect(listCopy("<p>a &#99999999; b &#x110000; c &#x2192;</p>")).toEqual([
			"a &#99999999; b &#x110000; c →",
		]);
	});
});

describe("copyTable", () => {
	test("writes a Markdown table with English and empty German cells", () => {
		expect(copyTable("<p>Sign in</p><a title='a | b'>Go</a>")).toBe(
			"| English | German |\n| ------- | ------ |\n| Sign in |        |\n| a \\| b  |        |\n| Go      |        |\n",
		);
	});
});
