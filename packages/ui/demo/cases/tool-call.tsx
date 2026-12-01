import {
	ToolCall,
	type ToolCallLine,
	type ToolCallProps,
	type ToolCallState,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type ToolCallArgs = {
	state: ToolCallState;
	defaultOpen: boolean;
	name: string;
	arg: string;
	meta: string;
};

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

// The state is narrowed before the props are built: only a failed call may start open.
const call =
	(lines: readonly ToolCallLine[]) =>
	(args: ToolCallArgs, { mark }: StoryContext): ToolCallProps => {
		const text = { name: args.name, arg: args.arg, meta: args.meta, lines };
		if (args.state === "blocked") {
			return {
				...mark("tool"),
				state: args.state,
				...(args.defaultOpen && { defaultOpen: true }),
				...text,
			};
		}
		return { ...mark("tool"), state: args.state, ...text };
	};

const closed = { defaultOpen: false };

/** The ToolCall story: the tool lines of docs/screens/chat.md, "Bot chat – tool calls". */
export const toolCallStory = story(ToolCall)<ToolCallArgs>({
	slug: "tool-call",
	title: "ToolCall",
	hx: ["hx-tool"],
	anchor: "toolcall",
	components: { ToolCall },
	controls: {
		state: { type: "select", options: ["working", "done", "blocked"] },
		defaultOpen: { type: "boolean" },
		name: { type: "text", required: true },
		arg: { type: "text", required: true },
		meta: { type: "text", required: true },
	},
	props: call([{ type: "muted", text: "86 lines" }]),
	// A new start value starts the call again in the preview; other edits keep it open or closed.
	render: (props) => (
		<ToolCall key={String(props.defaultOpen === true)} {...props} />
	),
	constraints: [
		{
			fields: ["state", "defaultOpen"],
			message: "Only a failed call may start open.",
			valid: (args) => !args.defaultOpen || args.state === "blocked",
		},
	],
	// A call that is no longer failed starts collapsed.
	seed: (args, changed) =>
		changed === "state" && args.state !== "blocked"
			? { ...args, defaultOpen: false }
			: args,
	presets: {
		collapsed: {
			parts,
			args: {
				...closed,
				state: "done",
				name: "Read",
				arg: "src/limits.ts",
				meta: "done",
			},
			controls: ["state", "name", "arg", "meta"],
		},
		"open-failed": {
			parts,
			args: {
				state: "blocked",
				defaultOpen: true,
				name: "Terminal",
				arg: "npm test",
				meta: "failed · 8.4 s",
			},
			props: call([
				{ type: "prompt", text: "npm test" },
				{ type: "muted", text: "RUN v2.1.4 ~/bots/builder" },
				{ type: "ok", text: "limits.test.ts (12 tests)" },
				{
					type: "err",
					text: "limits.header.test.ts > sends Retry-After when over the limit",
				},
				{ type: "muted", text: "Tests 1 failed | 12 passed (13)" },
			]),
		},
		running: {
			parts,
			args: {
				...closed,
				state: "working",
				name: "Edit",
				arg: "src/routes/public.ts",
				meta: "running",
			},
			props: call([{ type: "muted", text: "Waiting for the edit …" }]),
			controls: ["state", "name", "arg", "meta"],
		},
	},
});
