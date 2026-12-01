// The check of the catalog's authored UI: its look comes from the design tokens, so its source
// holds no hard-coded colour, size or font. Each rule finds a kind of literal; the tokens of the
// theme (`bg-sidebar`, `text-muted-foreground`, `font-mono`) and Tailwind's scale (`p-4`,
// `text-sm`) pass.

// A value that is a colour or a size: a hex colour, a number with a unit, a colour function.
const styleValue =
	/#[0-9a-f]{3}|\d(?:px|rem|em|vh|vw|%)|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color-mix)\(/i;

const palette =
	"(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\\d{2,3}|white|black";

const colourUtilities =
	"bg|text|border(?:-[trblxy])?|ring|ring-offset|outline|fill|stroke|divide|from|via|to|accent|caret|decoration|shadow|placeholder";

// The style properties and attributes that read a unitless number as pixels.
const sizeProperties =
	"(?:min|max)(?:Width|Height)|width|height|top|right|bottom|left|inset|gap|rowGap|columnGap|(?:margin|padding)(?:Top|Right|Bottom|Left|Inline|Block)?|fontSize|letterSpacing|border(?:Top|Right|Bottom|Left)?(?:Width|Radius)|outline(?:Width|Offset)|flexBasis";

type Rule = { pattern: RegExp; flags?: (match: RegExpMatchArray) => boolean };

const rules: readonly Rule[] = [
	// An arbitrary value with a colour or a size, or any arbitrary font: `bg-[…]`, `font-[…]`.
	{
		pattern: /(?<![\w-])(?:[\w-]+:)*(-?[a-z][\w-]*)-\[([^\]\s]+)\]/g,
		flags: ([, name = "", value = ""]) =>
			name === "font" || styleValue.test(value),
	},
	// An arbitrary property with a colour or a size: `[color:…]`.
	{
		pattern: /(?<![\w\]-])\[[a-z-]+:([^\]\s]+)\]/g,
		flags: ([, value = ""]) => styleValue.test(value),
	},
	// A colour of Tailwind's palette instead of a token: `text-red-500`, `hover:bg-white`.
	{
		pattern: new RegExp(
			`(?<![\\w-])(?:[\\w-]+:)*(?:${colourUtilities})-(?:${palette})(?:/\\d+)?(?![\\w-])`,
			"g",
		),
	},
	// A font outside the two token fonts.
	{ pattern: /(?<![\w-])(?:[\w-]+:)*font-serif(?![\w-])/g },
	{ pattern: /\bfont(?:Family|-family)\b/g },
	// A colour or a size written as a CSS value.
	{
		pattern:
			/(?<![\w&])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g,
	},
	{ pattern: /\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color-mix)\([^\s)]*/g },
	{
		pattern:
			/(?<![\w.$}-])\d+(?:\.\d+)?(?:px|rem|em|vh|vw|vmin|vmax)(?![\w-])/g,
	},
	// A pixel size as a bare number, other than 0: `width: 820`, `width={820}`, `height="480"`.
	{
		pattern: new RegExp(
			`(?<![\\w$.-])(?:${sizeProperties})(?:\\s*:\\s*["']?|=\\{\\s*|=["'])-?(?!0(?![.\\d]))\\d+(?:\\.\\d+)?(?![\\w.%])`,
			"g",
		),
	},
];

type Found = { start: number; end: number; text: string };

/**
 * The literals in `source` that bypass the design tokens: hard-coded colours, arbitrary sizes and
 * fonts, in the order they occur. A literal inside another one is reported once, as the outer one.
 */
export function styleViolations(source: string): string[] {
	const found: Found[] = [];
	for (const { pattern, flags } of rules) {
		for (const match of source.matchAll(pattern)) {
			if (flags && !flags(match)) continue;
			const start = match.index ?? 0;
			found.push({ start, end: start + match[0].length, text: match[0] });
		}
	}
	found.sort((a, b) => a.start - b.start || b.end - a.end);
	const kept: Found[] = [];
	for (const entry of found) {
		const outer = kept.at(-1);
		if (outer && entry.start >= outer.start && entry.end <= outer.end) continue;
		kept.push(entry);
	}
	return kept.map((entry) => entry.text);
}
