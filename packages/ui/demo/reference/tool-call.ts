const tool = (
	open: boolean,
	state: string,
	name: string,
	arg: string,
	meta: string,
	output: string,
) =>
	`<div class="hx-tool" data-open="${open}" data-part="tool"><button type="button" class="hx-tool-head" aria-expanded="${open}" data-part="head"><span class="hx-mark" data-state="${state}" aria-hidden="true" data-part="mark"></span><span class="hx-tool-name" data-part="name">${name}</span><span class="hx-tool-arg" data-part="arg">${arg}</span><span class="hx-tool-meta" data-part="meta">${meta}</span><span class="hx-tool-chevron" aria-hidden="true" data-part="chevron">›</span></button><pre class="hx-terminal" data-part="terminal">${output}</pre></div>`;

/**
 * Reference markup of the ToolCall cases, from the tool lines of docs/screens/chat.md, "Bot chat –
 * tool calls" (the structure of the example in section ToolCall of docs/design-system.md):
 * `collapsed` the done "Read" line, `open-failed` the failed "Terminal" call that starts open,
 * `running` the "Edit" line with the `working` mark.
 *
 * Deviations: the screen was exported with the line breaks of the `pre` collapsed into spaces
 * and with the whitespace around a single output line kept; the output lines stand here on lines
 * of their own without surrounding whitespace, as in the section example. Only the first line of
 * each kind is a marked part.
 */
export const toolCallReference: Record<string, string> = {
	collapsed: tool(
		false,
		"done",
		"Read",
		"src/limits.ts",
		"done",
		`<span class="t-muted" data-part="muted">86 lines</span>`,
	),
	"open-failed": tool(
		true,
		"blocked",
		"Terminal",
		"npm test",
		"failed · 8.4 s",
		`<span class="t-prompt" data-part="prompt">$</span> npm test
<span class="t-muted" data-part="muted">RUN v2.1.4 ~/bots/builder</span>
<span class="t-ok" data-part="ok">✓ limits.test.ts (12 tests)</span>
<span class="t-err" data-part="err">✗ limits.header.test.ts &gt; sends Retry-After when over the limit</span>
<span class="t-muted">Tests 1 failed | 12 passed (13)</span>`,
	),
	running: tool(
		false,
		"working",
		"Edit",
		"src/routes/public.ts",
		"running",
		`<span class="t-muted" data-part="muted">Waiting for the edit …</span>`,
	),
};
