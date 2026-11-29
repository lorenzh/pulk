import { describe, expect, test } from "bun:test";
import { parseHtml } from "./html.ts";
import { type RenderOptions, renderTemplate } from "./render.ts";
import type { JsonValue } from "./serialize-values.ts";

const options: RenderOptions = {
	classMap: {
		"sh-main": "hx-shell-main",
		"ch-kv": "hx-dl hx-dl--end",
		"sh-slot": "",
	},
	defined: new Set(["hx-shell-main", "hx-dl", "hx-dl--end", "hx-btn"]),
};

const render = (markup: string, values: JsonValue = {}, select?: string) =>
	renderTemplate(
		parseHtml(markup),
		values,
		select === undefined ? options : { ...options, select },
	);

describe("renderTemplate: holes", () => {
	test("fills a dotted hole in text and in an attribute", () => {
		const { html } = render('<p title="{{user.name}}">Hi {{ user.name }}</p>', {
			user: { name: "Sam" },
		});
		expect(html).toBe('<p title="Sam">Hi Sam</p>\n');
	});

	test("escapes filled values", () => {
		const { html } = render('<p title="{{v}}">{{v}}</p>', { v: 'a < "b" & c' });
		expect(html).toBe(
			'<p title="a &lt; &quot;b&quot; &amp; c">a &lt; "b" &amp; c</p>\n',
		);
	});

	test("repeats sc-for children and looks up the item first", () => {
		const { html } = render(
			'<ul><sc-for list="{{rows}}" as="r"><li data-id="{{r.id}}">{{r.label}}</li></sc-for></ul>',
			{
				rows: [
					{ id: 1, label: "One" },
					{ id: 2, label: "Two" },
				],
			},
		);
		expect(html).toBe(
			'<ul>\n  <li data-id="1">One</li>\n  <li data-id="2">Two</li>\n</ul>\n',
		);
	});

	test("resolves nested sc-for innermost first and falls through to the values", () => {
		const { html } = render(
			'<div><sc-for list="{{groups}}" as="g"><sc-for list="{{g.items}}" as="g"><i>{{g.label}} {{g.title}} {{unit}}</i></sc-for><b>{{g.title}}</b></sc-for></div>',
			{
				unit: "px",
				groups: [{ title: "A", items: [{ label: "a1" }, { label: "a2" }] }],
			},
		);
		expect(html).toBe(
			"<div>\n  <i>a1 A px</i>\n  <i>a2 A px</i>\n  <b>A</b>\n</div>\n",
		);
	});

	test("keeps sc-if children when the value is truthy and drops them otherwise", () => {
		const { html } = render(
			'<div><sc-if value="{{on}}"><b>yes</b></sc-if><sc-if value="{{off}}"><i>no</i></sc-if></div>',
			{ on: true, off: false },
		);
		expect(html).toBe("<div>\n  <b>yes</b>\n</div>\n");
	});

	test("writes an unresolved hole as {{?path}} and reports it", () => {
		const { html, warnings } = render("<p>{{missing.name}}</p>", {});
		expect(html).toBe("<p>{{?missing.name}}</p>\n");
		expect(warnings).toContain("unresolved hole: {{missing.name}}");
	});

	test("reports an unresolved sc-for list and sc-if value", () => {
		const { html, warnings } = render(
			'<div><sc-for list="{{nope}}" as="x"><i>x</i></sc-for><sc-if value="{{gone}}"><b>b</b></sc-if></div>',
		);
		expect(html).toBe("<div></div>\n");
		expect(warnings).toEqual([
			"unresolved hole: {{nope}}",
			"unresolved hole: {{gone}}",
		]);
	});
});

describe("renderTemplate: attributes", () => {
	test("removes a function-marked attribute, a null attribute and hint-* attributes", () => {
		const { html } = render(
			'<button onClick="{{go}}" title="{{none}}" hint-placeholder-val="{{ true }}" type="button">Go</button>',
			{ go: { $fn: true }, none: null },
		);
		expect(html).toBe('<button type="button">Go</button>\n');
	});

	test("keeps false and true as strings on aria-* and data-* attributes", () => {
		const { html } = render(
			'<button aria-expanded="{{open}}" data-on="{{on}}" hidden="{{open}}" disabled="{{on}}">x</button>',
			{ open: false, on: true },
		);
		expect(html).toBe(
			'<button aria-expanded="false" data-on="true" disabled>x</button>\n',
		);
	});

	test("removes an attribute whose hole is missing and reports it", () => {
		const { html, warnings } = render('<a href="{{nowhere}}">x</a>');
		expect(html).toBe("<a>x</a>\n");
		expect(warnings).toEqual(["unresolved hole: {{nowhere}}"]);
	});

	test("fills a hole inside a longer attribute value", () => {
		const { html } = render('<div style-x="a" data-w="w-{{n}}px"></div>', {
			n: 3,
		});
		expect(html).toBe('<div style-x="a" data-w="w-3px"></div>\n');
	});

	test("keeps a void element without an end tag and a boolean attribute without a value", () => {
		const { html } = render(
			'<label><input class="hx-btn" type="checkbox" checked><select><option selected>A</option></select></label>',
		);
		expect(html).toBe(
			'<label>\n  <input class="hx-btn" type="checkbox" checked>\n  <select>\n    <option selected>A</option>\n  </select>\n</label>\n',
		);
	});
});

describe("renderTemplate: cleaning", () => {
	test("removes helmet, the logic script and the support.js script and link", () => {
		const { html } = render(
			'<helmet><style>.a{}</style></helmet><script src="./support.js"></script><link rel="stylesheet" href="ds/tokens.css"><script type="text/x-dc" data-dc-script>class Component {}</script><p>kept</p>',
		);
		expect(html).toBe("<p>kept</p>\n");
	});

	test("removes every style attribute", () => {
		const { html } = render('<div style="color: red"><p style="">t</p></div>');
		expect(html).toBe("<div>\n  <p>t</p>\n</div>\n");
	});

	test("replaces a penguin svg with a comment and keeps icon svgs", () => {
		const { html } = render(
			'<div><svg viewBox="0 0 64 64"><path d="M1" fill="#0e1a2b"></path></svg><svg viewBox="0 0 16 16"><path d="M2"></path></svg></div>',
		);
		expect(html).toBe(
			'<div>\n  <!-- penguin -->\n  <svg viewBox="0 0 16 16">\n    <path d="M2"></path>\n  </svg>\n</div>\n',
		);
	});
});

describe("renderTemplate: classes", () => {
	test("maps a local class, drops an empty target and reports an unknown class", () => {
		const { html, warnings } = render(
			'<main class="sh-main sh-slot"><dl class="ch-kv"></dl><b class="pg pg-eyes num t-muted hx-btn zz-local hx-nope"></b></main>',
		);
		expect(html).toBe(
			'<main class="hx-shell-main">\n  <dl class="hx-dl hx-dl--end"></dl>\n  <b class="pg pg-eyes num t-muted hx-btn zz-local hx-nope"></b>\n</main>\n',
		);
		expect(warnings).toEqual([
			"unknown class: zz-local",
			"unknown class: hx-nope",
		]);
	});

	test("writes each class once when a local class stands next to its own target", () => {
		const { html, warnings } = render(
			'<dl class="ch-kv hx-dl"></dl><dl class="hx-dl--end ch-kv hx-btn hx-dl"></dl>',
		);
		expect(html).toBe(
			'<dl class="hx-dl hx-dl--end"></dl>\n<dl class="hx-dl--end hx-dl hx-btn"></dl>\n',
		);
		expect(warnings).toEqual([]);
	});

	test("removes a class attribute that the map empties", () => {
		const { html } = render('<div class="sh-slot"></div>');
		expect(html).toBe("<div></div>\n");
	});
});

describe("renderTemplate: select", () => {
	const page =
		'<div><nav class="x"></nav><div class="sh-main"><p id="a" role="note">one</p></div><main data-k="v">m</main></div>';

	test("selects by a class after mapping", () => {
		const { html } = render(page, {}, ".hx-shell-main");
		expect(html).toBe(
			'<div class="hx-shell-main">\n  <p id="a" role="note">one</p>\n</div>\n',
		);
	});

	test("selects by an attribute, an id and a tag", () => {
		expect(render(page, {}, "[role=note]").html).toBe(
			'<p id="a" role="note">one</p>\n',
		);
		expect(render(page, {}, '[data-k="v"]').html).toBe(
			'<main data-k="v">m</main>\n',
		);
		expect(render(page, {}, "#a").html).toBe('<p id="a" role="note">one</p>\n');
		expect(render(page, {}, "main").html).toBe('<main data-k="v">m</main>\n');
	});

	test("fails when nothing matches", () => {
		expect(() => render(page, {}, ".hx-missing")).toThrow(
			/no element matches \.hx-missing/,
		);
	});
});
