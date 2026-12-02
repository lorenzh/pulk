import {
	Callout,
	CodeBlock,
	type CodeBlockLine,
	type CodeBlockProps,
	type CodeBlockVariant,
	InlineCode,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type CodeBlockArgs = { variant: CodeBlockVariant; title: string };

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

// The lines of the preset; a blank title leaves out the head and its copy button.
const block =
	(lines: readonly CodeBlockLine[]) =>
	(args: CodeBlockArgs, { mark }: StoryContext): CodeBlockProps => {
		const head =
			args.title === ""
				? {}
				: { title: args.title, copyLabel: "Copy", copiedLabel: "Copied" };
		return {
			...mark("code"),
			...(args.variant !== "default" && { variant: args.variant }),
			...head,
			lines,
		};
	};

const untitled = (variant: CodeBlockVariant = "default") => ({
	variant,
	title: "",
});

/**
 * The CodeBlock story with InlineCode: section CodeBlock of docs/design-system.md and the code
 * blocks of docs/screens/machines.md and docs/screens/chat.md, as its presets.
 */
export const codeBlockStory = story(CodeBlock)<CodeBlockArgs>({
	slug: "code-block",
	title: "CodeBlock",
	hx: ["hx-code", "hx-code-inline"],
	anchor: "codeblock",
	components: { CodeBlock, Callout, InlineCode },
	controls: {
		variant: { type: "select", options: ["default", "terminal", "callout"] },
		title: { type: "text" },
	},
	props: block([{ text: "git push origin review/rate-limit", command: true }]),
	render: (props) => <CodeBlock {...props} />,
	presets: {
		// The command of an approval, without a head (section ApprovalCard).
		default: { parts, args: untitled() },
		// A file with its name in the head ("Bot chat – tool calls").
		head: {
			parts,
			args: { ...untitled(), title: "src/limits.ts" },
			props: block([
				{ text: "if (count > limit) {" },
				{ text: '  res.setHeader("Retry-After", String(resetIn));' },
				{ text: '  return res.status(429).json({ error: "rate_limited" });' },
				{ text: "}" },
			]),
		},
		// Two commands under "Terminal" ("Connect – waiting").
		command: {
			parts,
			args: { ...untitled(), title: "Terminal" },
			props: block([
				{ text: "curl -fsSL https://get.pulk.example | sh", command: true },
				{
					text: "pulkd pair --hub https://hub.example --code 7KQ2-M9XD",
					command: true,
				},
			]),
		},
		// The dark option for an installation guide (section CodeBlock, example).
		terminal: {
			parts,
			args: { ...untitled("terminal"), title: "Terminal" },
			props: block([{ text: "pulk pair 7KQ2-M9XD", command: true }]),
		},
		// A command in a warning ("Machine – offline"). Callout renders its children in its text
		// block, so the page sets the block below the sentence with the callout's 10px gap, in a
		// flex column like the column of `hx-callout` (spec, execution decision E9).
		callout: {
			parts,
			args: { ...untitled("callout"), title: "On laptop" },
			props: block([{ text: "pulkd status", command: true }]),
			render: (props) => (
				<Callout variant="warn" title="laptop is offline since 09:40.">
					pulk has not heard from it since then. Bots on it cannot work until it
					is back. To check, run this on the machine:
					<div className="mt-2.5 flex flex-col">
						<CodeBlock {...props} />
					</div>
				</Callout>
			),
		},
		inline: {
			args: untitled(),
			controls: [],
			render: (_props, { mark }) => (
				<InlineCode {...mark("inline")}>Retry-After</InlineCode>
			),
		},
	},
});
