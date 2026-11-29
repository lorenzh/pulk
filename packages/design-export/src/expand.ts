import {
	type Attr,
	type ElementNode,
	escapeAttr,
	escapeText,
	type HtmlNode,
} from "./html.ts";
import type { JsonValue } from "./serialize-values.ts";

type Scope = { name: string; item: JsonValue };
type Context = {
	scopes: Scope[];
	values: JsonValue;
	report: (warning: string) => void;
};
type Lookup = { found: false } | { found: true; value: JsonValue };

const holePattern = /\{\{\s*([^{}]*?)\s*\}\}/g;
const wholeHole = /^\s*\{\{\s*([^{}]*?)\s*\}\}\s*$/;

function resolve(root: JsonValue, path: string[]): Lookup {
	let value: JsonValue = root;
	for (const key of path) {
		if (
			value === null ||
			typeof value !== "object" ||
			!Object.hasOwn(value, key)
		)
			return { found: false };
		value = (value as Record<string, JsonValue>)[key] as JsonValue;
	}
	return { found: true, value };
}

// Looks a dotted path up in the enclosing sc-for items, innermost first, then in the values.
function lookup(path: string, ctx: Context): Lookup {
	const [head = "", ...rest] = path.split(".");
	for (const scope of ctx.scopes.toReversed()) {
		if (scope.name !== head) continue;
		const hit = resolve(scope.item, rest);
		if (hit.found) return hit;
	}
	return resolve(ctx.values, [head, ...rest]);
}

const isFn = (v: JsonValue): boolean =>
	v !== null && typeof v === "object" && !Array.isArray(v) && v.$fn === true;

const isScalar = (v: JsonValue): v is string | number | boolean =>
	typeof v === "string" || typeof v === "number" || typeof v === "boolean";

function fill(
	text: string,
	ctx: Context,
	encode: (s: string) => string,
): string {
	return text.replace(holePattern, (_, path: string) => {
		const hit = lookup(path, ctx);
		if (hit.found && isScalar(hit.value)) return encode(String(hit.value));
		ctx.report(`unresolved hole: {{${path}}}`);
		return `{{?${path}}}`;
	});
}

function wholeValue(attr: Attr, value: JsonValue): Attr[] {
	const flag = attr.name.startsWith("aria-") || attr.name.startsWith("data-");
	if (value === null || isFn(value)) return [];
	if (typeof value === "boolean") {
		if (flag) return [{ name: attr.name, value: String(value) }];
		return value ? [{ name: attr.name, value: null }] : [];
	}
	return [{ name: attr.name, value: escapeAttr(String(value)) }];
}

function expandAttr(attr: Attr, ctx: Context): Attr[] {
	if (attr.name.startsWith("hint-")) return [];
	if (attr.value === null) return [attr];
	const whole = wholeHole.exec(attr.value);
	if (!whole)
		return [{ name: attr.name, value: fill(attr.value, ctx, escapeAttr) }];
	const path = whole[1] ?? "";
	const hit = lookup(path, ctx);
	if (!hit.found) {
		ctx.report(`unresolved hole: {{${path}}}`);
		return [];
	}
	if (hit.value !== null && typeof hit.value === "object" && !isFn(hit.value)) {
		ctx.report(`unresolved hole: {{${path}}}`);
		return [{ name: attr.name, value: `{{?${path}}}` }];
	}
	return wholeValue(attr, hit.value);
}

function attrLookup(
	el: ElementNode,
	name: string,
	ctx: Context,
): JsonValue | undefined {
	const raw = el.attrs.find((a) => a.name === name)?.value ?? "";
	const whole = wholeHole.exec(raw);
	if (!whole) return raw;
	const path = whole[1] ?? "";
	const hit = lookup(path, ctx);
	if (hit.found) return hit.value;
	ctx.report(`unresolved hole: {{${path}}}`);
	return undefined;
}

function expandFor(el: ElementNode, ctx: Context): HtmlNode[] {
	const list = attrLookup(el, "list", ctx);
	if (!Array.isArray(list)) return [];
	const name = el.attrs.find((a) => a.name === "as")?.value ?? "";
	return list.flatMap((item) =>
		expandNodes(el.children, {
			...ctx,
			scopes: [...ctx.scopes, { name, item }],
		}),
	);
}

function expandNode(node: HtmlNode, ctx: Context): HtmlNode[] {
	if (node.type === "comment") return [node];
	if (node.type === "text")
		return [{ type: "text", value: fill(node.value, ctx, escapeText) }];
	if (node.name === "sc-if")
		return attrLookup(node, "value", ctx)
			? expandNodes(node.children, ctx)
			: [];
	if (node.name === "sc-for") return expandFor(node, ctx);
	return [
		{
			...node,
			attrs: node.attrs.flatMap((attr) => expandAttr(attr, ctx)),
			children: expandNodes(node.children, ctx),
		},
	];
}

function expandNodes(nodes: HtmlNode[], ctx: Context): HtmlNode[] {
	return nodes.flatMap((node) => expandNode(node, ctx));
}

// Fills the template holes, keeps or drops sc-if, repeats sc-for and resolves attributes.
export function expandTemplate(
	nodes: HtmlNode[],
	values: JsonValue,
	report: (warning: string) => void,
): HtmlNode[] {
	return expandNodes(nodes, { scopes: [], values, report });
}
