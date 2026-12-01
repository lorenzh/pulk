import { ToolCall } from "../../src/index.ts";
import type { Case } from "../cases.ts";

// The root is marked through its props; the head, its parts and the output lines are rendered by
// the component.
const parts = {
	"[data-part='tool'] > button": "head",
	"[data-part='tool'] > button > [data-slot='tool-mark']": "mark",
	"[data-part='tool'] > button > [data-slot='tool-name']": "name",
	"[data-part='tool'] > button > [data-slot='tool-arg']": "arg",
	"[data-part='tool'] > button > [data-slot='tool-meta']": "meta",
	"[data-part='tool'] > button > [data-slot='tool-chevron']": "chevron",
	"[data-part='tool'] > pre": "terminal",
	"[data-part='tool'] > pre > [data-slot='t-prompt']": "prompt",
	"[data-part='tool'] > pre > [data-slot='t-muted']": "muted",
	"[data-part='tool'] > pre > [data-slot='t-ok']": "ok",
	"[data-part='tool'] > pre > [data-slot='t-err']": "err",
};

/** ToolCall cases: the tool lines of docs/screens/chat.md, "Bot chat – tool calls". */
export const toolCallCases: Record<string, Case> = {
	collapsed: {
		parts,
		render: () => (
			<ToolCall
				data-part="tool"
				state="done"
				name="Read"
				arg="src/limits.ts"
				meta="done"
				lines={[{ type: "muted", text: "86 lines" }]}
			/>
		),
	},
	"open-failed": {
		parts,
		render: () => (
			<ToolCall
				data-part="tool"
				state="blocked"
				defaultOpen
				name="Terminal"
				arg="npm test"
				meta="failed · 8.4 s"
				lines={[
					{ type: "prompt", text: "npm test" },
					{ type: "muted", text: "RUN v2.1.4 ~/bots/builder" },
					{ type: "ok", text: "limits.test.ts (12 tests)" },
					{
						type: "err",
						text: "limits.header.test.ts > sends Retry-After when over the limit",
					},
					{ type: "muted", text: "Tests 1 failed | 12 passed (13)" },
				]}
			/>
		),
	},
	running: {
		parts,
		render: () => (
			<ToolCall
				data-part="tool"
				state="working"
				name="Edit"
				arg="src/routes/public.ts"
				meta="running"
				lines={[{ type: "muted", text: "Waiting for the edit …" }]}
			/>
		),
	},
};
