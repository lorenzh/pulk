import type { ReactElement } from "react";
import {
	ApprovalCard,
	ChatAttachment,
	ChatAttachments,
	type ChatAvatar,
	ChatDay,
	ChatEmpty,
	ChatList,
	ChatMention,
	ChatMessage,
	type ChatMessageProps,
	ChatNote,
	ChatOwnMessage,
	ChatQuote,
	ChatStep,
	ChatSteps,
	ChatThumb,
	CodeBlock,
	InlineCode,
	ToolCall,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";
import { approvalBodyParts, approvalSample } from "./approval-card.tsx";

type ChatMessageArgs = { name: string; time: string };

/** The placeholder screenshot of docs/screens/chat.md as an image (the reference uses the same). */
export const screenshot = `data:image/svg+xml,${encodeURIComponent(
	`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 132 96' preserveAspectRatio='xMidYMid slice' width='132' height='96'><rect width='132' height='96' fill='#E7ECF2'/><rect x='10' y='10' width='112' height='12' rx='3' fill='#C9D3DE'/><rect x='10' y='30' width='70' height='8' rx='2' fill='#AEBBC9'/><rect x='10' y='44' width='96' height='8' rx='2' fill='#C9D3DE'/><rect x='10' y='58' width='52' height='8' rx='2' fill='#E5604D'/><rect x='10' y='72' width='84' height='8' rx='2' fill='#C9D3DE'/></svg>`,
)}`;

// The messages are marked through their props; the parts they render themselves (avatar, body,
// meta, bubble, time, step lines, attachment parts) are marked here.
const message = {
	"[data-slot='msg-avatar']": "avatar",
	"[data-slot='msg-avatar'] > svg": "figure",
	"[data-slot='msg-avatar'] > svg g g": "eyes",
	"[data-slot='msg-body']": "msg-body",
	"[data-slot='msg-meta']": "msg-meta",
	"[data-slot='msg-meta'] > span": "msg-name",
	"[data-slot='msg-meta'] > time": "msg-time",
	"[data-slot='bubble']": "bubble",
	"[data-part='mine'] > time": "mine-time",
};

const stepParts = (index: number, part: string) => ({
	[`[data-part='steps'] > li:nth-child(${index})`]: part,
	[`[data-part='steps'] > li:nth-child(${index}) > svg`]: `${part}-icon`,
	[`[data-part='steps'] > li:nth-child(${index}) > [data-slot='step-mark']`]: `${part}-mark`,
	[`[data-part='steps'] > li:nth-child(${index}) > [data-slot='step-text']`]: `${part}-text`,
});

const attachmentParts = {
	"[data-part='attachment'] > svg": "attachment-icon",
	"[data-part='attachment'] > span": "attachment-name",
	"[data-part='attachment'] > small": "attachment-size",
	"[data-part='thumb'] > img": "thumb-image",
	"[data-part='quote'] > b": "quote-name",
	"[data-part='quote'] > span": "quote-text",
};

const parts = { ...message, ...attachmentParts };

const builder: ChatAvatar = {
	accessory: "helm",
	color: "gletscher",
	state: "working",
};
const reviewer: ChatAvatar = {
	accessory: "brille",
	color: "violett",
	state: "waiting",
};

// What the page does when an attachment, a quote or a suggestion is chosen; the catalog does
// nothing, the copied code takes them as props of the example.
const openAttachment = () => {};
const openQuote = () => {};
const openThumb = () => {};
const suggest = () => {};

type Body = (context: StoryContext) => ReactElement;

// A bot message: the avatar of the preset, its edited name and time and the body of the preset.
const bot =
	(avatar: ChatAvatar, body: Body) =>
	(args: ChatMessageArgs, context: StoryContext): ChatMessageProps => ({
		...context.mark("msg"),
		avatar,
		name: args.name,
		time: args.time,
		children: body(context),
	});

const para = ({ mark }: StoryContext, content: ReactElement | string) => (
	<p {...mark("para")}>{content}</p>
);

const inline = ({ mark }: StoryContext, text: string) => (
	<InlineCode {...mark("inline")}>{text}</InlineCode>
);

const preset = (
	name: string,
	time: string,
	avatar: ChatAvatar,
	body: Body,
	extra: Record<string, string> = {},
) => ({
	parts: { ...parts, ...extra },
	args: { name, time },
	props: bot(avatar, body),
});

// A view of the group that is no bot message: its content is fixed.
const fixed = (render: (context: StoryContext) => ReactElement) => ({
	args: { name: "Builder", time: "09:16" },
	controls: [],
	render: (_props: unknown, context: StoryContext) => render(context),
});

/**
 * The ChatMessage story with ChatList, ChatDay, ChatOwnMessage, ChatEmpty and the parts of a
 * message: the history of docs/screens/chat.md ("Bot chat – working", "– needs approval", "– tool
 * calls", "– new bot", "Team chat") and the example of section ChatMessage of
 * docs/design-system.md, as its presets. See the reference file for each case.
 */
export const chatMessageStory = story(ChatMessage)<ChatMessageArgs>({
	slug: "chat-message",
	title: "ChatMessage",
	hx: ["hx-msg", "hx-bubble", "hx-chat-list"],
	anchor: "chatmessage",
	components: {
		ChatMessage,
		ChatList,
		ChatDay,
		ChatOwnMessage,
		ChatEmpty,
		ChatSteps,
		ChatStep,
		ChatAttachments,
		ChatAttachment,
		ChatThumb,
		ChatQuote,
		ChatMention,
		ChatNote,
		ApprovalCard,
		CodeBlock,
		ToolCall,
		InlineCode,
	},
	controls: {
		name: { type: "text", required: true },
		time: { type: "text", required: true },
	},
	props: bot(builder, (context) => para(context, "")),
	render: (props) => <ChatMessage {...props} />,
	example: () => ({
		params: [
			{ name: "onOpenAttachment", type: 'ChatAttachmentProps["onClick"]' },
			{ name: "onOpenQuote", type: 'ChatQuoteProps["onClick"]' },
			{ name: "onOpenThumb", type: 'ChatThumbProps["onClick"]' },
			{ name: "onSuggest", type: 'ChatEmptyProps["onSuggest"]' },
		],
		bindings: [
			{ value: openAttachment, code: "onOpenAttachment" },
			{ value: openQuote, code: "onOpenQuote" },
			{ value: openThumb, code: "onOpenThumb" },
			{ value: suggest, code: "onSuggest" },
		],
	}),
	presets: {
		day: fixed(({ mark }) => <ChatDay {...mark("day")}>Today</ChatDay>),
		list: {
			...fixed(({ mark }) => (
				<ChatList {...mark("list")}>
					<ChatDay {...mark("day")}>Today</ChatDay>
					<ChatOwnMessage
						{...mark("mine")}
						aria-label="You, 10:02"
						time="10:02"
					>
						Review the rate limiting change and fix what you find.
					</ChatOwnMessage>
				</ChatList>
			)),
			parts: { ...parts, "[data-part='list'] > [data-slot='chat-col']": "col" },
		},
		bot: preset(
			"Builder",
			"09:16",
			builder,
			(context) => (
				<>
					{para(
						context,
						<>
							Understood. I am working on it; the files are in{" "}
							{inline(context, "data/inbox/")}.
						</>,
					)}
					<ChatSteps
						{...context.mark("steps")}
						aria-label="Steps"
						steps={[
							{ state: "done", text: "Read 6 files in src/api" },
							{ state: "done", text: "Wrote src/limits.ts" },
							{ state: "done", text: "Ran npm test · 42 passed" },
							{ state: "working", text: "Editing src/routes/public.ts" },
						]}
					/>
				</>
			),
			{
				...stepParts(1, "step"),
				...stepParts(2, "step-2"),
				...stepParts(3, "step-3"),
				...stepParts(4, "step-running"),
			},
		),
		"bot-attachment": preset(
			"Reviewer",
			"10:03",
			reviewer,
			(context) => (
				<>
					{para(
						context,
						<>
							Two findings: the limiter counted internal services, and the test
							for the header was missing. I fixed both in{" "}
							{inline(context, "src/limits.ts")}.
						</>,
					)}
					<ChatSteps
						{...context.mark("steps")}
						aria-label="Steps"
						steps={[
							{ state: "done", text: "Read the diff of 4 files" },
							{ state: "done", text: "Ran npm test · 44 passed" },
						]}
					/>
					<ChatAttachments {...context.mark("attachments")}>
						<ChatAttachment
							{...context.mark("attachment")}
							name="limits-report.md"
							size="4 KB"
							onClick={openAttachment}
						/>
					</ChatAttachments>
				</>
			),
			{ ...stepParts(1, "step"), ...stepParts(2, "step-2") },
		),
		"mine-quote": {
			...fixed(({ mark }) => (
				<ChatOwnMessage
					{...mark("mine")}
					aria-label="You, 09:14"
					quote={
						<ChatQuote
							{...mark("quote")}
							name="Builder"
							title="Go to the original message"
							onClick={openQuote}
						>
							Two questions before I start: should the limit be configurable per
							key …
						</ChatQuote>
					}
				>
					Configurable per key, default 60. Internal services are exempt.
				</ChatOwnMessage>
			)),
			parts,
		},
		"mine-attachments": {
			...fixed(({ mark }) => (
				<ChatOwnMessage
					{...mark("mine")}
					aria-label="You, 09:15"
					continued
					time="09:15"
					attachments={
						<>
							<ChatThumb
								{...mark("thumb")}
								aria-label="Open screenshot support-error.png"
								src={screenshot}
								onClick={openThumb}
							/>
							<ChatAttachment
								{...mark("attachment")}
								name="limits-draft.md"
								size="4 KB"
								onClick={openAttachment}
							/>
						</>
					}
				>
					This is the error our support team keeps getting.
				</ChatOwnMessage>
			)),
			parts: {
				...parts,
				"[data-part='mine'] > [data-slot='attachments']": "attachments",
			},
		},
		"team-mine": {
			...fixed(({ mark }) => (
				<ChatOwnMessage {...mark("mine")} aria-label="You, 11:20" time="11:20">
					<ChatMention {...mark("mention")}>@builder</ChatMention> the rate
					limiting is merged. Can you prepare the release notes for 2.4?
				</ChatOwnMessage>
			)),
			parts,
		},
		"team-bot": preset("Builder", "11:23", builder, (context) => (
			<>
				{para(
					context,
					<>
						Draft is ready.{" "}
						<ChatMention {...context.mark("mention")}>@reviewer</ChatMention>{" "}
						please check the wording of the breaking change before it goes out.
					</>,
				)}
				<ChatAttachments {...context.mark("attachments")}>
					<ChatAttachment
						{...context.mark("attachment")}
						name="release-2.4.md"
						size="3 KB"
						onClick={openAttachment}
					/>
				</ChatAttachments>
			</>
		)),
		approval: preset(
			"Reviewer",
			"10:06",
			reviewer,
			(context) => (
				<>
					{para(context, "I am ready to push. This needs your approval.")}
					<ApprovalCard
						{...context.mark("approval")}
						aria-label="Approval request"
						heading="Approval needed"
						{...approvalSample}
					/>
				</>
			),
			{
				"[data-part='approval'] > [data-slot='approval-head']": "head",
				"[data-part='approval'] > [data-slot='approval-head'] > [data-slot='approval-mark']":
					"head-mark",
				...approvalBodyParts,
			},
		),
		"tool-calls": preset(
			"Builder",
			"09:23",
			builder,
			(context) => (
				<>
					{para(
						context,
						<>
							The 429 response had no {inline(context, "Retry-After")} header.
							This is the change:
						</>,
					)}
					<CodeBlock
						{...context.mark("code-code")}
						title="src/limits.ts"
						copyLabel="Copy"
						copiedLabel="Copied"
						lines={[
							{ text: "if (count > limit) {" },
							{ text: '  res.setHeader("Retry-After", String(resetIn));' },
							{
								text: '  return res.status(429).json({ error: "rate_limited" });',
							},
							{ text: "}" },
						]}
					/>
					<div>
						<ToolCall
							{...context.mark("tool")}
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
					</div>
				</>
			),
			{
				"[data-part='code-code'] > [data-slot='code-head']": "code-head",
				"[data-part='code-code'] > [data-slot='code-head'] > [data-slot='code-title']":
					"code-title",
				"[data-part='code-code'] > [data-slot='code-head'] > button":
					"code-copy",
				"[data-part='code-code'] > pre": "code-pre",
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
			},
		),
		step: preset(
			"Reviewer",
			"10:07",
			reviewer,
			(context) => (
				<>
					{para(context, "Pushed. The branch is on the remote.")}
					<ChatStep {...context.mark("step")} state="done">
						You approved {inline(context, "git push")}
					</ChatStep>
				</>
			),
			{
				"[data-part='step'] > [data-slot='step-mark']": "step-mark",
				"[data-part='step'] > [data-slot='step-text']": "step-text",
			},
		),
		note: preset("Builder", "09:30", builder, (context) => (
			<>
				{para(context, "The release notes are ready.")}
				<ChatNote {...context.mark("note")}>
					Only you can see this message.
				</ChatNote>
			</>
		)),
		empty: {
			...fixed(({ mark }) => (
				<ChatEmpty
					{...mark("list")}
					avatar={{ accessory: "schal", color: "bernstein", state: "idle" }}
					title="Inbox is ready"
					suggestions={[
						"What can you do?",
						"Summarize what the other bots did today",
						"Check my open pull requests",
					]}
					onSuggest={suggest}
				>
					It sorts incoming requests and hands them to the right bot. It runs on
					studio-mac with Claude Code.
				</ChatEmpty>
			)),
			parts: {
				"[data-part='list'] > div": "empty",
				"[data-part='list'] > div > div:has(> [data-slot='empty-avatar'])":
					"media",
				"[data-slot='empty-avatar']": "avatar",
				"[data-slot='empty-avatar'] > svg": "figure",
				"[data-slot='empty-avatar'] > svg g g": "eyes",
				"[data-part='list'] > div > div:has(> h2)": "body",
				h2: "title",
				"h2 + p": "text",
				"[data-part='list'] > div > div:last-child": "actions",
				"[data-part='list'] button:nth-child(1)": "action",
				"[data-part='list'] button:nth-child(2)": "action-2",
				"[data-part='list'] button:nth-child(3)": "action-3",
			},
		},
	},
});
