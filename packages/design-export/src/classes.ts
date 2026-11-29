import type { ElementNode, HtmlNode } from "./html.ts";

export type ClassMap = Readonly<Record<string, string>>;

// The hx- classes that a stylesheet defines, read from its class selectors.
export function definedClasses(css: string): Set<string> {
	return new Set(Array.from(css.matchAll(/\.(hx-[\w-]+)/g), (m) => m[1] ?? ""));
}

const isAllowed = (name: string, defined: ReadonlySet<string>): boolean =>
	defined.has(name) ||
	name === "pg" ||
	name === "pg-eyes" ||
	name === "num" ||
	name.startsWith("t-");

function mapClassList(
	value: string,
	map: ClassMap,
	defined: ReadonlySet<string>,
	report: (w: string) => void,
): string {
	// A Set keeps the order of first appearance and writes a class that the element carries next
	// to its own target only once.
	const out = new Set<string>();
	for (const name of value.split(/\s+/).filter(Boolean)) {
		const target = Object.hasOwn(map, name) ? map[name] : undefined;
		if (target !== undefined) {
			for (const mapped of target.split(" ").filter(Boolean)) out.add(mapped);
			continue;
		}
		if (!isAllowed(name, defined)) report(`unknown class: ${name}`);
		out.add(name);
	}
	return [...out].join(" ");
}

function mapElement(
	el: ElementNode,
	map: ClassMap,
	defined: ReadonlySet<string>,
	report: (w: string) => void,
): ElementNode {
	const attrs = el.attrs.flatMap((attr) => {
		if (attr.name !== "class" || attr.value === null) return [attr];
		const value = mapClassList(attr.value, map, defined, report);
		return value === "" ? [] : [{ name: "class", value }];
	});
	return {
		...el,
		attrs,
		children: mapClasses(el.children, map, defined, report),
	};
}

// Replaces local classes by their hx- targets, writes each class once, and reports every class
// that is neither mapped, nor defined, nor one of the figure and text helpers.
export function mapClasses(
	nodes: HtmlNode[],
	map: ClassMap,
	defined: ReadonlySet<string>,
	report: (warning: string) => void,
): HtmlNode[] {
	return nodes.map((node) =>
		node.type === "element" ? mapElement(node, map, defined, report) : node,
	);
}
