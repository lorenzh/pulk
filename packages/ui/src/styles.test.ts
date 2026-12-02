import { beforeAll, describe, expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { compile } from "tailwindcss";

const srcDir = import.meta.dir;
const stylesPath = resolve(srcDir, "styles.css");
// The design tokens. `docs/design/tokens.css` is generated from `tokens.json`; where the two
// differ, `tokens.json` wins, so the tokens are read from it.
const tokensPath = resolve(srcDir, "../../../docs/design/tokens.json");

type Theme = "light" | "dark";
type Block = { selector: string; body: string };

// Top-level rule blocks of a stylesheet, comments removed. Nested blocks stay in the body.
function topLevelBlocks(css: string): Block[] {
	const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
	const blocks: Block[] = [];
	let depth = 0;
	let start = 0;
	let selector = "";
	for (let i = 0; i < text.length; i++) {
		const char = text[i];
		if (char === "{") {
			if (depth === 0) {
				selector = text.slice(start, i).trim();
				start = i + 1;
			}
			depth++;
		} else if (char === "}") {
			depth--;
			if (depth === 0) {
				blocks.push({ selector, body: text.slice(start, i) });
				start = i + 1;
			}
		} else if (char === ";" && depth === 0) {
			start = i + 1;
		}
	}
	return blocks;
}

function themeOf(selector: string): Theme | undefined {
	const parts = selector.split(",").map((part) => part.trim());
	if (parts.includes('[data-theme="dark"]')) return "dark";
	if (parts.includes(":root")) return "light";
	return undefined;
}

// The custom properties per theme: `:root` blocks are the light theme, `[data-theme="dark"]`
// blocks the dark theme.
function variablesByTheme(css: string): Record<Theme, Map<string, string>> {
	const result = {
		light: new Map<string, string>(),
		dark: new Map<string, string>(),
	};
	for (const block of topLevelBlocks(css)) {
		const theme = themeOf(block.selector);
		if (theme === undefined) continue;
		for (const match of block.body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
			const [, name = "", value = ""] = match;
			result[theme].set(name, value.replace(/\s+/g, " ").trim());
		}
	}
	return result;
}

type TokenValue = string | Record<Theme, string>;
type TokensJson = {
	color: { tokens: { name: string; value: TokenValue }[] };
	spacing: { tokens: { name: string; value: TokenValue }[] };
	radius: { tokens: { name: string; value: TokenValue }[] };
	shadow: { tokens: { name: string; value: TokenValue }[] };
	type: { families: Record<string, string> };
};

// The custom properties per theme that tokens.json defines: a token with a light and a dark
// value belongs to both themes; a token with one value (spacing, radius, the font families
// `--font-<family>`) is defined once on `:root`, which this file counts as the light theme.
// These single-value tokens are the same in both themes, so they are expected in `:root` only;
// the dark side expects just the tokens that have a dark value.
function variablesOfTokens(
	json: TokensJson,
): Record<Theme, Map<string, string>> {
	const result = {
		light: new Map<string, string>(),
		dark: new Map<string, string>(),
	};
	// These are the top-level groups of tokens.json that the test reads: colours, shadows, spacing,
	// radius and the font families. A new top-level group is not covered until it is added to
	// this list.
	const tokens = [
		...json.color.tokens,
		...json.shadow.tokens,
		...json.spacing.tokens,
		...json.radius.tokens,
		...Object.entries(json.type.families).map(([family, value]) => ({
			name: `font-${family}`,
			value,
		})),
	];
	for (const { name, value } of tokens) {
		if (typeof value === "string") {
			result.light.set(`--${name}`, value);
		} else {
			result.light.set(`--${name}`, value.light);
			result.dark.set(`--${name}`, value.dark);
		}
	}
	return result;
}

async function loadStylesheet(id: string, base: string) {
	const path = id.startsWith(".")
		? resolve(base, id)
		: Bun.resolveSync(
				id === "tailwindcss" ? "tailwindcss/index.css" : id,
				base,
			);
	return { path, base: dirname(path), content: await readFile(path, "utf8") };
}

let styles = "";
let tokens: Record<Theme, Map<string, string>>;

beforeAll(async () => {
	styles = await readFile(stylesPath, "utf8");
	tokens = variablesOfTokens(JSON.parse(await readFile(tokensPath, "utf8")));
});

async function build(candidates: string[]) {
	const compiler = await compile(styles, { base: srcDir, loadStylesheet });
	return { sources: compiler.sources, css: compiler.build(candidates) };
}

describe("styles.css tokens", () => {
	test("tokens.json yields variables for both themes", () => {
		expect(tokens.light.size).toBeGreaterThan(0);
		expect(tokens.dark.size).toBeGreaterThan(0);
	});

	for (const theme of ["light", "dark"] as const) {
		test(`defines every ${theme} token of docs/design/tokens.json with its value`, () => {
			const defined = variablesByTheme(styles)[theme];
			const missing = [...tokens[theme]]
				.filter(([name, value]) => defined.get(name) !== value)
				.map(
					([name, value]) => `${name}: ${value} (found: ${defined.get(name)})`,
				);
			// `missing` lists every token of this theme that styles.css lacks or defines with another
			// value; it must be empty, so styles.css and tokens.json agree.
			expect(missing).toEqual([]);
		});
	}
});

describe("styles.css for Tailwind", () => {
	test("starts with the Tailwind import", () => {
		expect(styles.trimStart().startsWith('@import "tailwindcss"')).toBe(true);
	});

	test("scans src and demo for classes", async () => {
		const { sources } = await build([]);
		const scanned = sources.map((source) =>
			resolve(source.base, source.pattern),
		);
		expect(scanned).toContain(srcDir);
		expect(scanned).toContain(resolve(srcDir, "../demo"));
	});

	test("maps every colour token to a theme utility", async () => {
		const colours = [...tokens.light]
			.filter(([, value]) => value.startsWith("oklch("))
			.map(([name]) => name.slice(2));
		for (const required of [
			"primary",
			"brand",
			"state-idle",
			"code",
			"terminal",
		]) {
			expect(colours).toContain(required);
		}
		const { css } = await build(colours.map((colour) => `bg-${colour}`));
		const unmapped = colours.filter(
			(colour) =>
				!css.includes(
					`.bg-${colour} {\n    background-color: var(--${colour});`,
				),
		);
		expect(unmapped).toEqual([]);
	});

	test("has a base layer for box sizing, body text and the focus ring", async () => {
		const { css } = await build([]);
		const base = css.slice(css.indexOf("@layer base"));
		expect(base).toMatch(
			/\*,\s*\*::before,\s*\*::after \{\s*box-sizing: border-box;/,
		);
		expect(base).toMatch(
			/body \{[^}]*background: var\(--background\);[^}]*color: var\(--foreground\);[^}]*font-family: var\(--font-sans\);[^}]*font-size: 14px;[^}]*line-height: 20px;[^}]*-webkit-font-smoothing: antialiased;/,
		);
		expect(base).toMatch(
			/:where\(body\) :focus-visible \{\s*outline: 2px solid var\(--ring\);\s*outline-offset: 2px;/,
		);
	});

	test("ships the screen metadata and identifier rules from the design bundle", async () => {
		const reference = await readFile(
			resolve(srcDir, "../../../docs/design/bundle.css"),
			"utf8",
		);
		const { css } = await build([]);
		const published = topLevelBlocks(css);
		const expected = topLevelBlocks(reference).filter(({ selector }) =>
			/^\.hx-(meta|identifier)\b/.test(selector),
		);
		expect(expected.length).toBeGreaterThan(0);
		for (const { selector, body } of expected) {
			const shipped = published.find((rule) => rule.selector === selector);
			expect(shipped?.body.replace(/\s+/g, "")).toEqual(
				body.replace(/\s+/g, ""),
			);
		}
	});

	test("has theme and device variants on data attributes", async () => {
		const { css } = await build([
			"dark:p-1",
			"light:p-1",
			"desktop:p-2",
			"tablet:p-3",
			"mobile:p-4",
		]);
		expect(css).toContain(
			'.dark\\:p-1:where([data-theme="dark"], [data-theme="dark"] *)',
		);
		expect(css).toContain(
			'.light\\:p-1:where([data-theme="light"], [data-theme="light"] *)',
		);
		for (const device of ["desktop", "tablet", "mobile"]) {
			expect(css).toContain(
				`:where([data-device="${device}"], [data-device="${device}"] *)`,
			);
		}
	});
});
