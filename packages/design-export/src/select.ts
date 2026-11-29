import type { ElementNode, HtmlNode } from "./html.ts";

const attrValue = (el: ElementNode, name: string): string | null | undefined =>
	el.attrs.find((a) => a.name === name)?.value;

export function findFirst(
	nodes: HtmlNode[],
	match: (el: ElementNode) => boolean,
): ElementNode | undefined {
	for (const node of nodes) {
		if (node.type !== "element") continue;
		if (match(node)) return node;
		const inner = findFirst(node.children, match);
		if (inner) return inner;
	}
	return undefined;
}

// Supports one simple selector: a tag, .class, #id, [attr] or [attr=value].
export function selectorMatcher(
	selector: string,
): (el: ElementNode) => boolean {
	const s = selector.trim();
	if (s.startsWith(".")) {
		const name = s.slice(1);
		return (el) => (attrValue(el, "class") ?? "").split(/\s+/).includes(name);
	}
	if (s.startsWith("#")) return (el) => attrValue(el, "id") === s.slice(1);
	const attr =
		/^\[([^\]=\s]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\]]*)))?\]$/.exec(s);
	if (attr) {
		const name = attr[1] ?? "";
		const value = attr[2] ?? attr[3] ?? attr[4];
		return (el) => {
			const actual = attrValue(el, name);
			return value === undefined
				? actual !== undefined
				: actual === value.trim();
		};
	}
	return (el) => el.name === s;
}

export function selectFirst(
	nodes: HtmlNode[],
	selector: string,
): ElementNode | undefined {
	return findFirst(nodes, selectorMatcher(selector));
}
