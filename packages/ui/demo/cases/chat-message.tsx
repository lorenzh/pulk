import type { ReactNode } from "react";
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
import type { Case } from "../cases.ts";
import { approvalBodyParts, approvalSample } from "./approval-card.tsx";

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

const bot = (
	avatar: ChatAvatar,
	name: string,
	time: string,
	body: ReactNode,
) => (
	<ChatMessage data-part="msg" avatar={avatar} name={name} time={time}>
		{body}
	</ChatMessage>
);

const para = (content: ReactNode) => <p data-part="para">{content}</p>;

const inline = (text: string) => (
	<InlineCode data-part="inline">{text}</InlineCode>
);

const report = () => {};

/**
 * ChatMessage cases: the history of docs/screens/chat.md ("Bot chat – working", "– needs
 * approval", "– tool calls", "– new bot", "Team chat") and the example of section ChatMessage of
 * docs/design-system.md, with fixed English sample text. See the reference file for each case.
 */
export const chatMessageCases: Record<string, Case> = {
	day: () => <ChatDay data-part="day">Today</ChatDay>,
	list: {
		parts: { ...parts, "[data-part='list'] > [data-slot='chat-col']": "col" },
		render: () => (
			<ChatList data-part="list">
				<ChatDay data-part="day">Today</ChatDay>
				<ChatOwnMessage data-part="mine" aria-label="You, 10:02" time="10:02">
					Review the rate limiting change and fix what you find.
				</ChatOwnMessage>
			</ChatList>
		),
	},
	bot: {
		parts: {
			...parts,
			...stepParts(1, "step"),
			...stepParts(2, "step-2"),
			...stepParts(3, "step-3"),
			...stepParts(4, "step-running"),
		},
		render: () =>
			bot(
				builder,
				"Builder",
				"09:16",
				<>
					{para(
						<>
							Understood. I am working on it; the files are in{" "}
							{inline("data/inbox/")}.
						</>,
					)}
					<ChatSteps
						data-part="steps"
						aria-label="Steps"
						steps={[
							{ state: "done", text: "Read 6 files in src/api" },
							{ state: "done", text: "Wrote src/limits.ts" },
							{ state: "done", text: "Ran npm test · 42 passed" },
							{ state: "working", text: "Editing src/routes/public.ts" },
						]}
					/>
				</>,
			),
	},
	"bot-attachment": {
		parts: { ...parts, ...stepParts(1, "step"), ...stepParts(2, "step-2") },
		render: () =>
			bot(
				reviewer,
				"Reviewer",
				"10:03",
				<>
					{para(
						<>
							Two findings: the limiter counted internal services, and the test
							for the header was missing. I fixed both in{" "}
							{inline("src/limits.ts")}.
						</>,
					)}
					<ChatSteps
						data-part="steps"
						aria-label="Steps"
						steps={[
							{ state: "done", text: "Read the diff of 4 files" },
							{ state: "done", text: "Ran npm test · 44 passed" },
						]}
					/>
					<ChatAttachments data-part="attachments">
						<ChatAttachment
							data-part="attachment"
							name="limits-report.md"
							size="4 KB"
							onClick={report}
						/>
					</ChatAttachments>
				</>,
			),
	},
	"mine-quote": {
		parts,
		render: () => (
			<ChatOwnMessage
				data-part="mine"
				aria-label="You, 09:14"
				quote={
					<ChatQuote
						data-part="quote"
						name="Builder"
						title="Go to the original message"
						onClick={report}
					>
						Two questions before I start: should the limit be configurable per
						key …
					</ChatQuote>
				}
			>
				Configurable per key, default 60. Internal services are exempt.
			</ChatOwnMessage>
		),
	},
	"mine-attachments": {
		parts: {
			...parts,
			"[data-part='mine'] > [data-slot='attachments']": "attachments",
		},
		render: () => (
			<ChatOwnMessage
				data-part="mine"
				aria-label="You, 09:15"
				continued
				time="09:15"
				attachments={
					<>
						<ChatThumb
							data-part="thumb"
							aria-label="Open screenshot support-error.png"
							src={screenshot}
							onClick={report}
						/>
						<ChatAttachment
							data-part="attachment"
							name="limits-draft.md"
							size="4 KB"
							onClick={report}
						/>
					</>
				}
			>
				This is the error our support team keeps getting.
			</ChatOwnMessage>
		),
	},
	"team-mine": {
		parts,
		render: () => (
			<ChatOwnMessage data-part="mine" aria-label="You, 11:20" time="11:20">
				<ChatMention data-part="mention">@builder</ChatMention> the rate
				limiting is merged. Can you prepare the release notes for 2.4?
			</ChatOwnMessage>
		),
	},
	"team-bot": {
		parts,
		render: () =>
			bot(
				builder,
				"Builder",
				"11:23",
				<>
					{para(
						<>
							Draft is ready.{" "}
							<ChatMention data-part="mention">@reviewer</ChatMention> please
							check the wording of the breaking change before it goes out.
						</>,
					)}
					<ChatAttachments data-part="attachments">
						<ChatAttachment
							data-part="attachment"
							name="release-2.4.md"
							size="3 KB"
							onClick={report}
						/>
					</ChatAttachments>
				</>,
			),
	},
	approval: {
		parts: {
			...parts,
			"[data-part='approval'] > [data-slot='approval-head']": "head",
			"[data-part='approval'] > [data-slot='approval-head'] > [data-slot='approval-mark']":
				"head-mark",
			...approvalBodyParts,
		},
		render: () =>
			bot(
				reviewer,
				"Reviewer",
				"10:06",
				<>
					{para("I am ready to push. This needs your approval.")}
					<ApprovalCard
						data-part="approval"
						aria-label="Approval request"
						heading="Approval needed"
						{...approvalSample}
					/>
				</>,
			),
	},
	"tool-calls": {
		parts: {
			...parts,
			"[data-part='code-code'] > [data-slot='code-head']": "code-head",
			"[data-part='code-code'] > [data-slot='code-head'] > [data-slot='code-title']":
				"code-title",
			"[data-part='code-code'] > [data-slot='code-head'] > button": "code-copy",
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
		render: () =>
			bot(
				builder,
				"Builder",
				"09:23",
				<>
					{para(
						<>
							The 429 response had no {inline("Retry-After")} header. This is
							the change:
						</>,
					)}
					<CodeBlock
						data-part="code-code"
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
					</div>
				</>,
			),
	},
	step: {
		parts: {
			...parts,
			"[data-part='step'] > [data-slot='step-mark']": "step-mark",
			"[data-part='step'] > [data-slot='step-text']": "step-text",
		},
		render: () =>
			bot(
				reviewer,
				"Reviewer",
				"10:07",
				<>
					{para("Pushed. The branch is on the remote.")}
					<ChatStep data-part="step" state="done">
						You approved {inline("git push")}
					</ChatStep>
				</>,
			),
	},
	note: {
		parts,
		render: () =>
			bot(
				builder,
				"Builder",
				"09:30",
				<>
					{para("The release notes are ready.")}
					<ChatNote data-part="note">Only you can see this message.</ChatNote>
				</>,
			),
	},
	empty: {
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
		render: () => (
			<ChatEmpty
				data-part="list"
				avatar={{ accessory: "schal", color: "bernstein", state: "idle" }}
				title="Inbox is ready"
				suggestions={[
					"What can you do?",
					"Summarize what the other bots did today",
					"Check my open pull requests",
				]}
				onSuggest={report}
			>
				It sorts incoming requests and hands them to the right bot. It runs on
				studio-mac with Claude Code.
			</ChatEmpty>
		),
	},
};
