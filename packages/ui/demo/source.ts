import { Fragment, isValidElement, type ReactElement } from "react";

const width = 80;

const indent = (lines: readonly string[]) => lines.map((line) => `\t${line}`);

// Whether JSX would read the text differently than it is written: then it is printed as a
// string literal in braces, so that text from the user stays data.
function needsLiteral(text: string, special: string): boolean {
	return (
		text.trim() !== text ||
		[...text].some((char) => char < " " || special.includes(char))
	);
}

const literal = (text: string) => `{${JSON.stringify(text)}}`;

function propsOf(element: ReactElement): Record<string, unknown> {
	const { props } = element;
	return typeof props === "object" && props !== null ? { ...props } : {};
}

// The lines of one attribute; none for a prop that is not set.
function attribute(
	name: string,
	value: unknown,
	names: ReadonlyMap<unknown, string>,
): string[] {
	if (value === undefined || value === null) return [];
	if (value === true) return [name];
	if (typeof value === "string") {
		return [
			needsLiteral(value, '"&\\{}<>')
				? `${name}=${literal(value)}`
				: `${name}="${value}"`,
		];
	}
	if (typeof value === "number" || value === false) {
		return [`${name}={${value}}`];
	}
	if (isValidElement(value)) {
		const lines = element(value, names);
		return lines.length === 1
			? [`${name}={${lines.join("")}}`]
			: [`${name}={`, ...indent(lines), "}"];
	}
	throw new Error(`The prop ${name} needs an explicit story source`);
}

// A text child is a string, an element child its lines.
function children(
	node: unknown,
	names: ReadonlyMap<unknown, string>,
): (string | string[])[] {
	if (Array.isArray(node)) {
		return node.flatMap((child) => children(child, names));
	}
	if (node === undefined || node === null || typeof node === "boolean") {
		return [];
	}
	if (typeof node === "string") return node === "" ? [] : [node];
	if (typeof node === "number") return [String(node)];
	if (isValidElement(node)) return [element(node, names)];
	throw new Error("A child of the example needs an explicit story source");
}

function opening(name: string, attributes: string[][], close: string) {
	const head = `<${name}${attributes.map((lines) => ` ${lines.join("")}`).join("")}`;
	const inline = attributes.every((lines) => lines.length === 1);
	return inline && head.length + close.length <= width
		? [`${head}${close}`]
		: [`<${name}`, ...indent(attributes.flat()), close.trim()];
}

function element(
	node: ReactElement,
	names: ReadonlyMap<unknown, string>,
): string[] {
	const fragment = node.type === Fragment;
	const name = fragment
		? ""
		: typeof node.type === "string"
			? node.type
			: names.get(node.type);
	if (name === undefined) {
		throw new Error("An element of the example has no public component name");
	}
	const { children: content, ...props } = propsOf(node);
	const attributes = Object.entries(props)
		.map(([key, value]) => attribute(key, value, names))
		.filter((lines) => lines.length > 0);
	const kids = children(content, names);
	if (kids.length === 0) {
		return fragment ? ["<></>"] : opening(name, attributes, " />");
	}
	const start = opening(name, attributes, ">");
	const end = `</${name}>`;
	const [only] = kids;
	if (kids.length === 1 && typeof only === "string") {
		const text = needsLiteral(only, "&\\{}<>") ? literal(only) : only;
		const line = `${start.join("")}${text}${end}`;
		return start.length === 1 && line.length <= width
			? [line]
			: [...start, `\t${text}`, end];
	}
	// Between siblings a text is always a literal, so that its spaces survive the line breaks.
	const lines = kids.flatMap((kid) =>
		typeof kid === "string" ? [literal(kid)] : kid,
	);
	return [...start, ...indent(lines), end];
}

/**
 * The JSX of an unmounted element tree, as it is shown and copied: the public component names
 * of `names`, the props in their order, nested children, fragments and JSX-valued props.
 * Strings are written as escaped data; nothing is evaluated and no HTML is produced. A function
 * or any other value the printer cannot reproduce faithfully throws: such a story declares its
 * own `source`.
 */
export function toJsx(
	node: ReactElement,
	names: ReadonlyMap<unknown, string>,
): string {
	return element(node, names).join("\n");
}
