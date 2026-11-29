import { type HtmlNode, parseHtml } from "./html.ts";

const copyAttrs = new Set(["aria-label", "placeholder", "title", "alt"]);
const named: Record<string, string> = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: '"',
	apos: "'",
	nbsp: " ",
};

const maxCodePoint = 0x10ffff;

// A numeric entity above the Unicode range stays as text, like an unknown named entity.
const fromCode = (code: number, entity: string): string =>
	code > maxCodePoint ? entity : String.fromCodePoint(code);

const decode = (text: string): string =>
	text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, body: string) => {
		if (body.startsWith("#x") || body.startsWith("#X"))
			return fromCode(Number.parseInt(body.slice(2), 16), entity);
		if (body.startsWith("#"))
			return fromCode(Number.parseInt(body.slice(1), 10), entity);
		return named[body.toLowerCase()] ?? entity;
	});

const clean = (text: string): string =>
	decode(text).replace(/\s+/g, " ").trim();

function collect(nodes: HtmlNode[], out: string[]): void {
	for (const node of nodes) {
		if (node.type === "text") out.push(clean(node.value));
		if (
			node.type !== "element" ||
			node.name === "script" ||
			node.name === "style"
		)
			continue;
		for (const attr of node.attrs) {
			if (copyAttrs.has(attr.name) && attr.value !== null)
				out.push(clean(attr.value));
		}
		collect(node.children, out);
	}
}

// Every visible text of rendered markup in document order, without duplicates.
export function listCopy(html: string): string[] {
	const out: string[] = [];
	collect(parseHtml(html), out);
	return [...new Set(out.filter((text) => text !== ""))];
}

// The copy as a Markdown table with the columns English and German; the German cells stay empty.
export function copyTable(html: string): string {
	const cells = listCopy(html).map((text) => text.replaceAll("|", "\\|"));
	const width = Math.max("English".length, ...cells.map((cell) => cell.length));
	const row = (english: string, german: string): string =>
		`| ${english.padEnd(width)} | ${german.padEnd(6)} |`;
	const lines = [
		row("English", "German"),
		row("-".repeat(width), "------"),
		...cells.map((cell) => row(cell, "")),
	];
	return `${lines.join("\n")}\n`;
}
