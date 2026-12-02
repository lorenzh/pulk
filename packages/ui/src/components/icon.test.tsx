import { afterEach, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, render } from "@testing-library/react";
import { Icon, type IconName, type IconSize } from "../index.ts";

afterEach(cleanup);

type Row = { name: string; viewBox: string; markup: string };

// The table of the 28 icons in docs/design-system.md, section Icons: name, viewBox and the
// content of the <svg>. The test reads it from the design system, so the icons stay in step.
function iconTable(): Row[] {
	const doc = readFileSync(
		resolve(import.meta.dir, "../../../../docs/design-system.md"),
		"utf8",
	);
	const section = doc.slice(
		doc.indexOf("The 28 icons"),
		doc.indexOf("## Motion"),
	);
	const rows: Row[] = [];
	for (const line of section.split("\n")) {
		const match = line.match(
			/^\|\s*`([a-z-]+)`\s*\|\s*`([\d ]+)`\s*\|[^|]*\|\s*`(.+)`\s*\|$/,
		);
		if (match) {
			const [, name = "", viewBox = "", markup = ""] = match;
			rows.push({ name, viewBox, markup });
		}
	}
	return rows;
}

// An element as tag name, sorted attributes and children, so that markup compares independent
// of attribute order and of `<x/>` against `<x></x>`.
function shape(el: Element): string {
	const attributes = [...el.attributes]
		.map((a) => `${a.name}=${a.value}`)
		.sort()
		.join(" ");
	const children = [...el.children].map(shape).join("");
	return `<${el.tagName.toLowerCase()} ${attributes}>${children}</>`;
}

function expected(markup: string): string {
	const holder = document.createElement("div");
	holder.innerHTML = `<svg>${markup}</svg>`;
	const svg = holder.querySelector("svg");
	return [...(svg?.children ?? [])].map(shape).join("");
}

function rendered(name: IconName, size?: IconSize): SVGSVGElement {
	const { container } = render(
		size === undefined ? (
			<Icon name={name} />
		) : (
			<Icon name={name} size={size} />
		),
	);
	const svg = container.querySelector("svg");
	if (!svg) throw new Error(`no svg for ${name}`);
	return svg;
}

describe("Icon", () => {
	const table = iconTable();

	test("the design system lists 28 icons", () => {
		expect(table.length).toBe(28);
	});

	test("draws each of the 28 icons with its viewBox and path data, 1.5px round strokes in currentColor and no fill", () => {
		for (const row of table) {
			const svg = rendered(row.name as IconName);
			expect(svg.getAttribute("viewBox")).toBe(row.viewBox);
			expect(svg.getAttribute("fill")).toBe("none");
			expect(svg.getAttribute("stroke")).toBe("currentColor");
			expect(svg.getAttribute("stroke-width")).toBe("1.5");
			expect(svg.getAttribute("stroke-linecap")).toBe("round");
			expect(svg.getAttribute("stroke-linejoin")).toBe("round");
			expect([...svg.children].map(shape).join("")).toBe(expected(row.markup));
			cleanup();
		}
	});

	test("is always hidden from assistive technology", () => {
		for (const row of table) {
			expect(rendered(row.name as IconName).getAttribute("aria-hidden")).toBe(
				"true",
			);
			cleanup();
		}
	});

	test("is 16px by default and 14, 12 or 10px when asked", () => {
		const sizes: [IconSize | undefined, string][] = [
			[undefined, "16"],
			[16, "16"],
			[14, "14"],
			[12, "12"],
			[10, "10"],
		];
		for (const [size, px] of sizes) {
			const svg = rendered("search", size);
			expect(svg.getAttribute("width")).toBe(px);
			expect(svg.getAttribute("height")).toBe(px);
			cleanup();
		}
	});
});

// AC6: the names and sizes are closed sets (`bun run typecheck`).
export function rejectedIcons() {
	return [
		// @ts-expect-error: not one of the 28 icons
		<Icon key="a" name="trash" />,
		// @ts-expect-error: not one of the sizes 16, 14, 12, 10
		<Icon key="b" name="search" size={18} />,
	];
}
