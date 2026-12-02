const copy = `<button type="button" class="hx-btn hx-btn--ghost hx-btn--sm" aria-live="polite" data-part="copy">Copy</button>`;

const head = (title: string) =>
	`<div class="hx-code-head" data-part="head"><span data-part="title">${title}</span>${copy}</div>`;

const prompt = (part: string) =>
	`<span class="t-prompt" data-part="${part}">$</span>`;

const code = (modifier: string, content: string) =>
	`<div class="hx-code${modifier}" data-part="code">${content}</div>`;

const pre = (text: string) => `<pre data-part="pre">${text}</pre>`;

/**
 * Reference markup of the CodeBlock cases, from the example of docs/design-system.md, section
 * CodeBlock, and the screens: `default` the command of an approval without a head (section
 * ApprovalCard), `head` the file of docs/screens/chat.md "Bot chat – tool calls", `command` the
 * two commands of docs/screens/machines.md "Connect – waiting", `terminal` the section example
 * with `hx-code--terminal`, `callout` the command in the warning of "Machine – offline", `inline`
 * `code.hx-code-inline`.
 *
 * Deviations: the screens were exported with the line breaks of a `pre` collapsed into spaces;
 * the lines stand here on lines of their own (as in the section example), and the file of `head`
 * keeps its indentation. The copy button shows "Copy", its resting state; "Copied" in the chat
 * screen is the moment after a click, the same button with another text. The button carries
 * `aria-live="polite"` as in the chat screen, so the change to "Copied" is announced. In the
 * catalog, `callout` places the block in the text block of `Callout` (its children), in a flex
 * column 10px below the sentence; the reference keeps the screen's markup, the block as a flex
 * item of `hx-callout` (spec, execution decision E9).
 */
export const codeBlockReference: Record<string, string> = {
	default: code(
		"",
		pre(`${prompt("prompt")} git push origin review/rate-limit`),
	),
	head: code(
		"",
		`${head("src/limits.ts")}${pre(`if (count &gt; limit) {
  res.setHeader("Retry-After", String(resetIn));
  return res.status(429).json({ error: "rate_limited" });
}`)}`,
	),
	command: code(
		"",
		`${head("Terminal")}${pre(`${prompt("prompt")} curl -fsSL https://get.pulk.example | sh
${prompt("prompt-2")} pulkd pair --hub https://hub.example --code 7KQ2-M9XD`)}`,
	),
	terminal: code(
		" hx-code--terminal",
		`${head("Terminal")}${pre(`${prompt("prompt")} pulk pair 7KQ2-M9XD`)}`,
	),
	callout: `<div class="hx-callout hx-callout--warn" role="status"><div><b>laptop is offline since 09:40.</b> pulk has not heard from it since then. Bots on it cannot work until it is back. To check, run this on the machine:</div>${code(
		"",
		`${head("On laptop")}${pre(`${prompt("prompt")} pulkd status`)}`,
	)}</div>`,
	inline: `<code class="hx-code-inline" data-part="inline">Retry-After</code>`,
};
