// A small tokenizer for the markup of the Screens artifact. The .dc.html files close every
// non-void element and quote every attribute value, so a full HTML parser is not needed.

export type Attr = { name: string; value: string | null };
export type ElementNode = {
	type: "element";
	name: string;
	attrs: Attr[];
	children: HtmlNode[];
};
export type TextNode = { type: "text"; value: string };
export type CommentNode = { type: "comment"; value: string };
export type HtmlNode = ElementNode | TextNode | CommentNode;

const voidElements = new Set([
	"area",
	"base",
	"br",
	"col",
	"embed",
	"hr",
	"img",
	"input",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr",
]);
const rawTextElements = new Set(["script", "style"]);

export const isVoid = (name: string): boolean =>
	voidElements.has(name.toLowerCase());

const attrPattern =
	/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

function parseAttrs(source: string): Attr[] {
	const attrs: Attr[] = [];
	for (const match of source.matchAll(attrPattern)) {
		const name = match[1] ?? "";
		const value = match[2] ?? match[3] ?? match[4] ?? null;
		attrs.push({ name, value });
	}
	return attrs;
}

type Builder = { root: HtmlNode[]; stack: ElementNode[] };

const current = (b: Builder): HtmlNode[] => b.stack.at(-1)?.children ?? b.root;

function closeElement(b: Builder, name: string): void {
	const index = b.stack.findLastIndex((el) => el.name === name);
	if (index >= 0) b.stack.length = index;
}

// Returns the index after the raw text and its end tag.
function readRawText(src: string, from: number, el: ElementNode): number {
	const end = src.indexOf(`</${el.name}`, from);
	const stop = end < 0 ? src.length : end;
	if (stop > from)
		el.children.push({ type: "text", value: src.slice(from, stop) });
	const close = src.indexOf(">", stop);
	return close < 0 ? src.length : close + 1;
}

function readStartTag(src: string, at: number, b: Builder): number {
	const match = /^<([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/.exec(
		src.slice(at),
	);
	if (!match) {
		current(b).push({ type: "text", value: "<" });
		return at + 1;
	}
	const name = match[1] ?? "";
	const rest = match[2] ?? "";
	const selfClosing = rest.endsWith("/");
	const el: ElementNode = {
		type: "element",
		name,
		attrs: parseAttrs(selfClosing ? rest.slice(0, -1) : rest),
		children: [],
	};
	current(b).push(el);
	const next = at + match[0].length;
	if (selfClosing || isVoid(name)) return next;
	if (rawTextElements.has(name.toLowerCase()))
		return readRawText(src, next, el);
	b.stack.push(el);
	return next;
}

function readMarkup(src: string, at: number, b: Builder): number {
	if (src.startsWith("<!--", at)) {
		const end = src.indexOf("-->", at + 4);
		const stop = end < 0 ? src.length : end;
		current(b).push({ type: "comment", value: src.slice(at + 4, stop) });
		return end < 0 ? src.length : end + 3;
	}
	if (src.startsWith("<!", at)) {
		const end = src.indexOf(">", at);
		return end < 0 ? src.length : end + 1;
	}
	if (src.startsWith("</", at)) {
		const end = src.indexOf(">", at);
		closeElement(b, src.slice(at + 2, end < 0 ? src.length : end).trim());
		return end < 0 ? src.length : end + 1;
	}
	return readStartTag(src, at, b);
}

export function parseHtml(src: string): HtmlNode[] {
	const b: Builder = { root: [], stack: [] };
	let at = 0;
	while (at < src.length) {
		const lt = src.indexOf("<", at);
		const stop = lt < 0 ? src.length : lt;
		if (stop > at)
			current(b).push({ type: "text", value: src.slice(at, stop) });
		at = lt < 0 ? src.length : readMarkup(src, lt, b);
	}
	return b.root;
}

export const escapeText = (value: string): string =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;");

export const escapeAttr = (value: string): string =>
	escapeText(value).replaceAll('"', "&quot;");

const isBlank = (node: HtmlNode): boolean =>
	node.type === "text" && node.value.trim() === "";

const openTag = (el: ElementNode): string => {
	const attrs = el.attrs.map((a) =>
		a.value === null
			? ` ${a.name}`
			: ` ${a.name}="${a.value.replaceAll('"', "&quot;")}"`,
	);
	return `<${el.name}${attrs.join("")}>`;
};

function inline(node: HtmlNode): string {
	if (node.type === "text") return node.value.replace(/\s+/g, " ");
	if (node.type === "comment") return `<!--${node.value}-->`;
	if (isVoid(node.name)) return openTag(node);
	return `${openTag(node)}${node.children.map(inline).join("").trim()}</${node.name}>`;
}

function block(node: HtmlNode, depth: number): string[] {
	const pad = "  ".repeat(depth);
	if (node.type !== "element") return [pad + inline(node).trim()];
	const children = node.children.filter((child) => !isBlank(child));
	const hasText = children.some((child) => child.type === "text");
	if (children.length === 0 || hasText || rawTextElements.has(node.name)) {
		return [pad + inline(node)];
	}
	const inner = children.flatMap((child) => block(child, depth + 1));
	return [pad + openTag(node), ...inner, `${pad}</${node.name}>`];
}

// One element per line where an element's children are all elements; text stays inline.
export function formatHtml(nodes: HtmlNode[]): string {
	const lines = nodes
		.filter((node) => !isBlank(node))
		.flatMap((node) => block(node, 0));
	return `${lines.join("\n")}\n`;
}
