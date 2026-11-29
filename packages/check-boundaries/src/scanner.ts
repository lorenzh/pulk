/**
 * A small lexer for the static `import` and `export … from` forms. Bun.Transpiler drops the
 * type-only forms, so this scanner finds them. It skips comments, string contents, template
 * literals and regular expressions, so import-like text inside them never counts.
 */

export type Token = {
	kind: "word" | "string" | "template" | "punct";
	value: string;
};

const wordChar = /[\p{L}\p{N}_$]/u;
const regexAfterWord = new Set([
	"return",
	"typeof",
	"instanceof",
	"in",
	"of",
	"new",
	"delete",
	"void",
	"throw",
	"case",
	"do",
	"else",
	"yield",
	"await",
]);

class Lexer {
	readonly tokens: Token[] = [];
	private pos = 0;
	/** `{` of a block or object, or `${` of a template substitution. */
	private readonly braces: ("brace" | "template")[] = [];

	constructor(private readonly source: string) {}

	run(): Token[] {
		while (this.pos < this.source.length) this.step();
		return this.tokens;
	}

	private step(): void {
		const char = this.source[this.pos] ?? "";
		const next = this.source[this.pos + 1];
		if (/\s/.test(char)) this.pos++;
		else if (char === "/" && next === "/") this.skipTo("\n", 2);
		else if (char === "/" && next === "*") this.skipTo("*/", 2);
		else if (char === '"' || char === "'") this.readString(char);
		else if (char === "`") this.readTemplate(this.pos + 1, true);
		else if (char === "/" && this.regexAllowed()) this.readRegex();
		else if (wordChar.test(char)) this.readWord();
		else this.readPunct(char);
	}

	private skipTo(end: string, offset: number): void {
		const index = this.source.indexOf(end, this.pos + offset);
		this.pos = index < 0 ? this.source.length : index + end.length;
	}

	private readString(quote: string): void {
		let value = "";
		let i = this.pos + 1;
		while (i < this.source.length) {
			const char = this.source[i] ?? "";
			if (char === quote || char === "\n") break;
			if (char === "\\") {
				value += this.source[i + 1] ?? "";
				i += 2;
			} else {
				value += char;
				i++;
			}
		}
		this.pos = i + 1;
		this.tokens.push({ kind: "string", value });
	}

	/** Reads a template chunk from `start`; `whole` is false after a substitution. */
	private readTemplate(start: number, whole: boolean): void {
		let i = start;
		while (i < this.source.length) {
			const char = this.source[i];
			if (char === "\\") i += 2;
			else if (char === "`") break;
			else if (char === "$" && this.source[i + 1] === "{") {
				this.braces.push("template");
				this.pos = i + 2;
				this.tokens.push({ kind: "template", value: "" });
				return;
			} else i++;
		}
		const value = whole ? this.source.slice(start, i) : "";
		this.tokens.push({ kind: whole ? "string" : "template", value });
		this.pos = i + 1;
	}

	private regexAllowed(): boolean {
		const last = this.tokens.at(-1);
		if (!last) return true;
		if (last.kind === "word") return regexAfterWord.has(last.value);
		if (last.kind !== "punct") return false;
		return !(last.value === ")" || last.value === "]" || last.value === "}");
	}

	private readRegex(): void {
		let i = this.pos + 1;
		let inClass = false;
		while (i < this.source.length) {
			const char = this.source[i];
			if (char === "\n") break;
			if (char === "\\") i++;
			else if (char === "[") inClass = true;
			else if (char === "]") inClass = false;
			else if (char === "/" && !inClass) break;
			i++;
		}
		this.pos = i + 1;
		while (wordChar.test(this.source[this.pos] ?? "")) this.pos++;
		this.tokens.push({ kind: "template", value: "" });
	}

	private readWord(): void {
		const start = this.pos;
		while (wordChar.test(this.source[this.pos] ?? "")) this.pos++;
		this.tokens.push({
			kind: "word",
			value: this.source.slice(start, this.pos),
		});
	}

	private readPunct(char: string): void {
		this.pos++;
		if (char === "{") this.braces.push("brace");
		if (char === "}" && this.braces.pop() === "template") {
			this.readTemplate(this.pos, false);
			return;
		}
		this.tokens.push({ kind: "punct", value: char });
	}
}

export function tokenize(source: string): Token[] {
	return new Lexer(source).run();
}

function isPunct(token: Token | undefined, value: string): boolean {
	return token?.kind === "punct" && token.value === value;
}

function isWord(token: Token | undefined, value: string): boolean {
	return token?.kind === "word" && token.value === value;
}

/** The index after the `}` that closes the `{` at `open`. */
function skipBraces(tokens: Token[], open: number): number {
	let depth = 0;
	for (let i = open; i < tokens.length; i++) {
		if (isPunct(tokens[i], "{")) depth++;
		if (isPunct(tokens[i], "}")) depth--;
		if (depth === 0) return i + 1;
	}
	return tokens.length;
}

function fromClause(tokens: Token[], index: number): string | undefined {
	const specifier = tokens[index + 1];
	if (isWord(tokens[index], "from") && specifier?.kind === "string")
		return specifier.value;
	return undefined;
}

/** `import "x"`, `import a, { b } from "x"`, `import type * as N from "x"` and the like. */
function importSpecifier(tokens: Token[], start: number): string | undefined {
	const first = tokens[start];
	if (first?.kind === "string") return first.value;
	let i = start;
	while (i < tokens.length) {
		const found = fromClause(tokens, i);
		if (found !== undefined) return found;
		const token = tokens[i];
		if (isPunct(token, "{")) i = skipBraces(tokens, i);
		else if (
			token?.kind === "word" ||
			isPunct(token, ",") ||
			isPunct(token, "*")
		)
			i++;
		else return undefined;
	}
	return undefined;
}

/** `export { a } from "x"`, `export type * from "x"`, `export * as N from "x"`. */
function exportSpecifier(tokens: Token[], start: number): string | undefined {
	let i = isWord(tokens[start], "type") ? start + 1 : start;
	if (isPunct(tokens[i], "{")) return fromClause(tokens, skipBraces(tokens, i));
	if (!isPunct(tokens[i], "*")) return undefined;
	i++;
	if (isWord(tokens[i], "as")) i += 2;
	return fromClause(tokens, i);
}

/** Every specifier of a static `import` or `export … from`, type-only forms included. */
export function staticSpecifiers(source: string): string[] {
	const tokens = tokenize(source);
	const found: string[] = [];
	tokens.forEach((token, index) => {
		if (token.kind !== "word" || isPunct(tokens[index - 1], ".")) return;
		let specifier: string | undefined;
		if (token.value === "import")
			specifier = importSpecifier(tokens, index + 1);
		if (token.value === "export")
			specifier = exportSpecifier(tokens, index + 1);
		if (specifier !== undefined) found.push(specifier);
	});
	return found;
}
