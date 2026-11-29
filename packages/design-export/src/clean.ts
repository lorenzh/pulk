import type { ElementNode, HtmlNode } from "./html.ts";

const removed = new Set(["helmet", "script", "link"]);

const hasPenguinFill = (el: ElementNode): boolean =>
	el.attrs.some(
		(a) => a.name === "fill" && a.value?.toLowerCase() === "#0e1a2b",
	) ||
	el.children.some(
		(child) => child.type === "element" && hasPenguinFill(child),
	);

function cleanNode(node: HtmlNode): HtmlNode[] {
	if (node.type !== "element") return [node];
	if (removed.has(node.name)) return [];
	if (node.name === "svg" && hasPenguinFill(node))
		return [{ type: "comment", value: " penguin " }];
	return [
		{
			...node,
			attrs: node.attrs.filter((a) => a.name !== "style"),
			children: cleanMarkup(node.children),
		},
	];
}

// Removes the helmet, every script and link, every style attribute, and replaces the penguin
// figure, which only the design needs, by a comment. Icon svgs stay as they are.
export function cleanMarkup(nodes: HtmlNode[]): HtmlNode[] {
	return nodes.flatMap(cleanNode);
}
