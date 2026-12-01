import { Callout, CodeBlock, InlineCode } from "../../src/index.ts";
import type { Case } from "../cases.ts";

// The root is marked through its props; head, title, copy button, pre and prompts are rendered by
// the component.
const parts = {
	"[data-part='code'] > [data-slot='code-head']": "head",
	"[data-part='code'] > [data-slot='code-head'] > [data-slot='code-title']":
		"title",
	"[data-part='code'] > [data-slot='code-head'] > button": "copy",
	"[data-part='code'] > pre": "pre",
	"[data-part='code'] > pre > span:nth-of-type(1)": "prompt",
	"[data-part='code'] > pre > span:nth-of-type(2)": "prompt-2",
};

const copy = { copyLabel: "Copy", copiedLabel: "Copied" } as const;

/**
 * CodeBlock cases: section CodeBlock of docs/design-system.md and the code blocks of
 * docs/screens/machines.md and docs/screens/chat.md, with fixed English sample text.
 */
export const codeBlockCases: Record<string, Case> = {
	// The command of an approval, without a head (section ApprovalCard).
	default: {
		parts,
		render: () => (
			<CodeBlock
				data-part="code"
				lines={[{ text: "git push origin review/rate-limit", command: true }]}
			/>
		),
	},
	// A file with its name in the head ("Bot chat – tool calls").
	head: {
		parts,
		render: () => (
			<CodeBlock
				data-part="code"
				title="src/limits.ts"
				{...copy}
				lines={[
					{ text: "if (count > limit) {" },
					{ text: '  res.setHeader("Retry-After", String(resetIn));' },
					{ text: '  return res.status(429).json({ error: "rate_limited" });' },
					{ text: "}" },
				]}
			/>
		),
	},
	// Two commands under "Terminal" ("Connect – waiting").
	command: {
		parts,
		render: () => (
			<CodeBlock
				data-part="code"
				title="Terminal"
				{...copy}
				lines={[
					{ text: "curl -fsSL https://get.pulk.example | sh", command: true },
					{
						text: "pulkd pair --hub https://hub.example --code 7KQ2-M9XD",
						command: true,
					},
				]}
			/>
		),
	},
	// The dark option for an installation guide (section CodeBlock, example).
	terminal: {
		parts,
		render: () => (
			<CodeBlock
				data-part="code"
				variant="terminal"
				title="Terminal"
				{...copy}
				lines={[{ text: "pulk pair 7KQ2-M9XD", command: true }]}
			/>
		),
	},
	// A command in a warning ("Machine – offline"). Callout renders its children in its text
	// block, so the page sets the block below the sentence with the callout's 10px gap, in a flex
	// column like the column of `hx-callout` (spec, execution decision E9).
	callout: {
		parts,
		render: () => (
			<Callout variant="warn" title="laptop is offline since 09:40.">
				pulk has not heard from it since then. Bots on it cannot work until it
				is back. To check, run this on the machine:
				<div className="mt-2.5 flex flex-col">
					<CodeBlock
						data-part="code"
						variant="callout"
						title="On laptop"
						{...copy}
						lines={[{ text: "pulkd status", command: true }]}
					/>
				</div>
			</Callout>
		),
	},
	inline: () => <InlineCode data-part="inline">Retry-After</InlineCode>,
};
