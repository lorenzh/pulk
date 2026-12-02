import { Fragment, isValidElement, type ReactElement } from "react";

const width = 80;

const indent = (lines: readonly string[]) => lines.map((line) => `\t${line}`);

/**
 * A value the copied code names instead of writing it out: a prop of one component (`component`,
 * `prop`), or a value wherever it occurs (`value`, a handler or a render function by identity).
 * `code` is the expression the example defines, never text from the user.
 */
export type Binding =
	| { component: unknown; prop: string; code: string }
	| { value: unknown; code: string };

type Context = {
	names: ReadonlyMap<unknown, string>;
	bindings: readonly Binding[];
};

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

function bound(
	context: Context,
	value: unknown,
	owner?: { component: unknown; prop: string },
): string | undefined {
	return context.bindings.find((binding) =>
		"value" in binding
			? binding.value === value
			: owner !== undefined &&
				binding.component === owner.component &&
				binding.prop === owner.prop,
	)?.code;
}

const isPlain = (value: object) => {
	const prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || prototype === null;
};

const key = (name: string) =>
	/^[A-Za-z_$][\w$]*$/.test(name) ? name : JSON.stringify(name);

// A list of items on one line when it is short, else one item per line with a trailing comma.
function list(open: string, close: string, items: string[][]): string[] {
	const joined = items.map((lines) => lines.join("")).join(", ");
	const inline =
		open === "{" && items.length > 0
			? `{ ${joined} }`
			: `${open}${joined}${close}`;
	if (items.every((lines) => lines.length === 1) && inline.length <= width) {
		return [inline];
	}
	const body = items.flatMap((lines) => {
		const last = lines.length - 1;
		return lines.map((line, index) => (index === last ? `${line},` : line));
	});
	return [open, ...indent(body), close];
}

// The lines of a JavaScript value: strings as escaped literals, plain arrays and objects, JSX.
function expression(value: unknown, context: Context): string[] {
	const code = bound(context, value);
	if (code !== undefined) return [code];
	if (typeof value === "string") return [JSON.stringify(value)];
	if (
		typeof value === "number" ||
		typeof value === "boolean" ||
		value === null
	) {
		return [String(value)];
	}
	if (isValidElement(value)) return element(value, context);
	if (Array.isArray(value)) {
		return list(
			"[",
			"]",
			value.map((item) => expression(item, context)),
		);
	}
	if (typeof value === "object" && value !== null && isPlain(value)) {
		const entries = Object.entries(value).filter(
			([, item]) => item !== undefined,
		);
		return list(
			"{",
			"}",
			entries.map(([name, item]) => {
				const lines = expression(item, context);
				return [`${key(name)}: ${lines[0]}`, ...lines.slice(1)];
			}),
		);
	}
	throw new Error("A value of the example needs an explicit story source");
}

// The lines of one attribute; none for a prop that is not set.
function attribute(
	owner: unknown,
	name: string,
	value: unknown,
	context: Context,
): string[] {
	const code = bound(context, value, { component: owner, prop: name });
	if (code !== undefined) return [`${name}={${code}}`];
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
		const lines = element(value, context);
		return lines.length === 1
			? [`${name}={${lines.join("")}}`]
			: [`${name}={`, ...indent(lines), "}"];
	}
	if (typeof value === "function") {
		throw new Error(`The prop ${name} needs an explicit story source`);
	}
	const lines = expression(value, context);
	const last = lines.length - 1;
	return lines.map(
		(line, index) =>
			`${index === 0 ? `${name}={` : ""}${line}${index === last ? "}" : ""}`,
	);
}

// A text child is a string, an element child its lines.
function children(node: unknown, context: Context): (string | string[])[] {
	if (Array.isArray(node)) {
		return node.flatMap((child) => children(child, context));
	}
	if (node === undefined || node === null || typeof node === "boolean") {
		return [];
	}
	if (typeof node === "string") return node === "" ? [] : [node];
	if (typeof node === "number") return [String(node)];
	if (isValidElement(node)) return [element(node, context)];
	throw new Error("A child of the example needs an explicit story source");
}

function opening(name: string, attributes: string[][], close: string) {
	const head = `<${name}${attributes.map((lines) => ` ${lines.join("")}`).join("")}`;
	const inline = attributes.every((lines) => lines.length === 1);
	return inline && head.length + close.length <= width
		? [`${head}${close}`]
		: [`<${name}`, ...indent(attributes.flat()), close.trim()];
}

function element(node: ReactElement, context: Context): string[] {
	const fragment = node.type === Fragment;
	const name = fragment
		? ""
		: typeof node.type === "string"
			? node.type
			: context.names.get(node.type);
	if (name === undefined) {
		throw new Error("An element of the example has no public component name");
	}
	const { children: content, ...props } = propsOf(node);
	const attributes = Object.entries(props)
		.map(([prop, value]) => attribute(node.type, prop, value, context))
		.filter((lines) => lines.length > 0);
	const kids = children(content, context);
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
 * of `names`, the props in their order, nested children, fragments, JSX-valued props and plain
 * data (arrays, objects, strings, numbers). Strings are written as escaped data; nothing is
 * evaluated and no HTML is produced. A `binding` names a value the example defines. A function
 * or any other value the printer cannot reproduce faithfully throws: such a story declares its
 * own `source` or binds the value.
 */
export function toJsx(
	node: ReactElement,
	names: ReadonlyMap<unknown, string>,
	bindings: readonly Binding[] = [],
): string {
	return element(node, { names, bindings }).join("\n");
}

/**
 * A prop of the example component: the page passes it, typed with a public prop type. A handler
 * for an optional prop wraps it in `NonNullable`, so that it holds no `undefined`.
 */
export type ExampleParam = { name: string; type: string };

/**
 * A stateful example: its copied code is a module that declares `function Example`, with the
 * state it keeps (`statements`), the handlers the page passes (`params`) and the values of the
 * tree that name them (`bindings`).
 */
export type ExampleModule = {
	statements?: readonly string[];
	params?: readonly ExampleParam[];
	bindings: readonly Binding[];
};

const hooks = ["useId", "useState"];

// The utility types of TypeScript a param type may wrap a public type in; they are global.
const globalTypes = ["NonNullable", "Parameters", "Partial", "Required"];

// The public types a param type names: its capitalized identifiers outside string literals.
const typeNames = (type: string) =>
	(type.replace(/"[^"]*"|'[^']*'/g, "").match(/\b[A-Z][\w$]*/g) ?? []).filter(
		(name) => !globalTypes.includes(name),
	);

/**
 * The module of a stateful example: its imports, then `function Example` with its params, its
 * statements and the JSX of the tree. A param that the JSX does not use is left out, and only
 * the components, prop types and hooks it uses are imported. Without params and statements the
 * example is its JSX alone.
 */
export function toModule(
	node: ReactElement,
	names: ReadonlyMap<unknown, string>,
	module: ExampleModule,
): string {
	const jsx = toJsx(node, names, module.bindings).split("\n");
	const statements = (module.statements ?? []).flatMap((statement) =>
		statement.split("\n"),
	);
	const uses = (name: string, text: string) =>
		new RegExp(`(^|[^\\w$])${name}(?![\\w$])`).test(text);
	const lines = [...statements, ...jsx];
	const body = lines.join("\n");
	const params = (module.params ?? []).filter((param) =>
		uses(param.name, body),
	);
	// An example that declares nothing is its JSX alone.
	if (params.length === 0 && statements.length === 0) return jsx.join("\n");
	const components = [...new Set(names.values())].filter((name) =>
		lines.some((line) =>
			new RegExp(`</?${name}[\\s>/]|</?${name}$`).test(line.trim()),
		),
	);
	const types = [...new Set(params.flatMap((param) => typeNames(param.type)))];
	const react = hooks.filter((hook) => uses(hook, statements.join("\n")));
	const ui = [...components, ...types.map((type) => `type ${type}`)];
	const signature =
		params.length === 0
			? ""
			: `{ ${params.map((param) => param.name).join(", ")} }: { ${params
					.map((param) => `${param.name}: ${param.type}`)
					.join("; ")} }`;
	return [
		...(react.length > 0
			? [`import { ${react.join(", ")} } from "react";`]
			: []),
		`import { ${ui.join(", ")} } from "@pulk/ui";`,
		"",
		`function Example(${signature}) {`,
		...indent(statements),
		"\treturn (",
		...indent(indent(jsx)),
		"\t);",
		"}",
	].join("\n");
}
