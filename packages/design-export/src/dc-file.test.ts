import { describe, expect, test } from "bun:test";
import { readDcFile } from "./dc-file.ts";

const file = `<!doctype html>
<html><head><script src="./support.js"></script></head><body>
<x-dc><helmet><style>.a > b {}</style></helmet><div class="a">{{x}}</div></x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440}}'>
class Component extends DCLogic { renderVals() { return { x: 1 < 2 }; } }
</script></body></html>`;

describe("readDcFile", () => {
	test("splits the template, the props and the logic script", () => {
		const dc = readDcFile(file, "a.dc.html");
		expect(dc.props).toEqual({ $preview: { width: 1440 } });
		expect(dc.script).toContain("class Component extends DCLogic");
		expect(dc.script).toContain("x: 1 < 2");
		const names = dc.template.flatMap((n) =>
			n.type === "element" ? [n.name] : [],
		);
		expect(names).toEqual(["helmet", "div"]);
	});

	test("names the file when the template is missing", () => {
		expect(() => readDcFile("<p></p>", "b.dc.html")).toThrow(
			/b\.dc\.html: no <x-dc> element/,
		);
	});

	test("names the file when the logic script is missing", () => {
		expect(() => readDcFile("<x-dc></x-dc>", "c.dc.html")).toThrow(
			/c\.dc\.html: no logic <script data-dc-script>/,
		);
	});

	test("names the file when data-props is not a JSON object", () => {
		const bad =
			"<x-dc></x-dc><script data-dc-script data-props='[1]'>class Component {}</script>";
		expect(() => readDcFile(bad, "d.dc.html")).toThrow(
			/d\.dc\.html: invalid data-props/,
		);
		const broken =
			"<x-dc></x-dc><script data-dc-script data-props='{'>class Component {}</script>";
		expect(() => readDcFile(broken, "e.dc.html")).toThrow(
			/e\.dc\.html: invalid data-props/,
		);
	});
});
