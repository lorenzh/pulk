import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { TokensError, tokensCss } from "./tokens-css.ts";

const read = (path: string): string =>
	readFileSync(
		new URL(`../../../docs/design/${path}`, import.meta.url),
		"utf8",
	);

const small = {
	color: {
		themes: [
			{ id: "light", name: "Light" },
			{ id: "dark", name: "Dark" },
		],
		tokens: [{ name: "background", value: { light: "white", dark: "black" } }],
	},
	shadow: {
		tokens: [{ name: "shadow-x", value: { light: "0 1px red", dark: "none" } }],
	},
	spacing: { tokens: [{ name: "space-1", value: "4px" }] },
	radius: { tokens: [{ name: "radius", value: "0.5rem" }] },
	type: {
		families: { sans: "Geist, sans-serif", mono: '"Geist Mono", monospace' },
	},
};

describe("tokensCss", () => {
	test("reproduces docs/design/tokens.css byte for byte", () => {
		expect(tokensCss(JSON.parse(read("tokens.json")))).toBe(read("tokens.css"));
	});

	test("writes the header, the light, dark and root blocks with raw values", () => {
		expect(tokensCss(small)).toBe(
			[
				"/* pulk Design System — generated from tokens.json */",
				"",
				':root, [data-theme="light"] {',
				"  --background: white;",
				"  --shadow-x: 0 1px red;",
				"}",
				"",
				'[data-theme="dark"], .dark {',
				"  --background: black;",
				"  --shadow-x: none;",
				"}",
				"",
				":root {",
				"  --space-1: 4px;",
				"  --radius: 0.5rem;",
				"  --font-sans: Geist, sans-serif;",
				'  --font-mono: "Geist Mono", monospace;',
				"}",
				"",
			].join("\n"),
		);
	});

	test("fails with the Zod path when color.tokens is missing", () => {
		const broken = { ...small, color: { themes: small.color.themes } };
		expect(() => tokensCss(broken)).toThrow(TokensError);
		expect(() => tokensCss(broken)).toThrow(/color\.tokens/);
	});

	test("fails with the Zod path of a token without a dark value", () => {
		const broken = {
			...small,
			color: { ...small.color, tokens: [{ name: "x", value: { light: "a" } }] },
		};
		expect(() => tokensCss(broken)).toThrow(/color\.tokens\.0\.value\.dark/);
	});
});
