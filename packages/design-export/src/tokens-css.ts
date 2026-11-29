import { z } from "zod";

export class TokensError extends Error {
	override name = "TokensError";
}

const themed = z.object({
	name: z.string(),
	value: z.object({ light: z.string(), dark: z.string() }),
});
const plain = z.object({ name: z.string(), value: z.string() });

const tokensSchema = z.object({
	color: z.object({
		themes: z.array(z.object({ id: z.string() })),
		tokens: z.array(themed),
	}),
	shadow: z.object({ tokens: z.array(themed) }),
	spacing: z.object({ tokens: z.array(plain) }),
	radius: z.object({ tokens: z.array(plain) }),
	type: z.object({
		families: z.object({ sans: z.string(), mono: z.string() }),
	}),
});

type Tokens = z.infer<typeof tokensSchema>;

export function parseTokens(input: unknown): Tokens {
	const result = tokensSchema.safeParse(input);
	if (result.success) return result.data;
	const issue = result.error.issues[0];
	const path = issue?.path.join(".") || "(root)";
	throw new TokensError(
		`invalid tokens.json at ${path}: ${issue?.message ?? "unknown error"}`,
	);
}

// The format of docs/design/tokens.css, defined in proposal P1 of change 026.
export function tokensCss(input: unknown): string {
	const tokens = parseTokens(input);
	const themedTokens = [...tokens.color.tokens, ...tokens.shadow.tokens];
	const lines = ["/* pulk Design System — generated from tokens.json */", ""];
	const blocks = [
		[':root, [data-theme="light"] {', "light"],
		['[data-theme="dark"], .dark {', "dark"],
	] as const;
	for (const [opener, theme] of blocks) {
		lines.push(
			opener,
			...themedTokens.map((t) => `  --${t.name}: ${t.value[theme]};`),
			"}",
			"",
		);
	}
	lines.push(
		":root {",
		...[...tokens.spacing.tokens, ...tokens.radius.tokens].map(
			(t) => `  --${t.name}: ${t.value};`,
		),
		`  --font-sans: ${tokens.type.families.sans};`,
		`  --font-mono: ${tokens.type.families.mono};`,
		"}",
	);
	return `${lines.join("\n")}\n`;
}
