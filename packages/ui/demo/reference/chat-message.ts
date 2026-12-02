import { screenshot } from "../cases/chat-message.tsx";
import { approvalCardReference } from "./approval-card.ts";
import { figure } from "./bot-avatar.ts";
import { codeBlockReference } from "./code-block.ts";
import { icon } from "./icon.ts";
import { toolCallReference } from "./tool-call.ts";

// The avatar of a bot message: 28px, `data-state="static"`, without its mark.
const avatar = (accessory: string, color: string) =>
	figure(accessory, color, { tileState: "static", bare: true });

const inline = (text: string, part = "inline") =>
	`<code class="hx-code-inline" data-part="${part}">${text}</code>`;

const mention = (text: string, part = "mention") =>
	`<span class="hx-mention" data-part="${part}">${text}</span>`;

const bot = (
	accessory: string,
	color: string,
	name: string,
	time: string,
	body: string,
) =>
	`<article class="hx-msg" data-part="msg">${avatar(accessory, color)}<div class="hx-msg-body" data-part="msg-body"><div class="hx-msg-meta" data-part="msg-meta"><span data-part="msg-name">${name}</span><time data-part="msg-time">${time}</time></div>${body}</div></article>`;

const para = (text: string) => `<p data-part="para">${text}</p>`;

const mine = (label: string, content: string, time?: string, modifier = "") =>
	`<article class="hx-msg--me${modifier}" aria-label="${label}" data-part="mine">${content}${
		time === undefined ? "" : `<time data-part="mine-time">${time}</time>`
	}</article>`;

const bubble = (text: string) =>
	`<div class="hx-bubble" data-part="bubble">${text}</div>`;

// A done step: the check-small icon of section Icons, in the colour of the `done` state.
const done = (text: string, part: string) =>
	`<li data-part="${part}">${icon("check-small", 12, `${part}-icon`).replace(
		"<svg ",
		'<svg style="color: var(--state-done)" ',
	)}<span data-part="${part}-text">${text}</span></li>`;

const running = (text: string) =>
	`<li data-part="step-running"><span class="hx-mark" data-state="working" aria-hidden="true" data-part="step-running-mark"></span><span data-part="step-running-text">${text}</span></li>`;

const steps = (lines: string) =>
	`<ul class="hx-steps" aria-label="Steps" data-part="steps">${lines}</ul>`;

const attachment = (name: string, size: string) =>
	`<button type="button" class="hx-attachment" data-part="attachment">${icon("file", 14, "attachment-icon")}<span data-part="attachment-name">${name}</span><small data-part="attachment-size">${size}</small></button>`;

const attachments = (content: string) =>
	`<div class="hx-row" data-part="attachments">${content}</div>`;

const thumb = `<button type="button" class="hx-thumb" aria-label="Open screenshot support-error.png" style="font: inherit; color: inherit" data-part="thumb"><img src="${screenshot}" alt="" style="display: block; width: 100%; height: 100%; object-fit: cover" data-part="thumb-image"></button>`;

const quote = `<button type="button" class="hx-quote" title="Go to the original message" data-part="quote"><b data-part="quote-name">Builder</b><span data-part="quote-text">Two questions before I start: should the limit be configurable per key …</span></button>`;

const day = `<div class="hx-day" role="separator" data-part="day">Today</div>`;

// The code block of "Bot chat – tool calls" with its parts renamed, so that they do not meet the
// parts of the tool line in the same case.
const codeBlock = (codeBlockReference.head ?? "").replace(
	/data-part="(code|head|title|copy|pre)"/g,
	'data-part="code-$1"',
);

/**
 * Reference markup of the ChatMessage cases, from the history of docs/screens/chat.md and the
 * example of section ChatMessage of docs/design-system.md: `day` the day separator, `list` the
 * history (`hx-chat-list` > `hx-chat-col`) with the day and your first message of "Bot chat –
 * needs approval", `bot` the working Builder message of "Bot chat – working" (text with inline
 * code, three done steps and the running one), `bot-attachment` the Reviewer message of the
 * section example (steps and a file), `mine-quote` your reply with a quote and without a time
 * ("Bot chat – working", 09:14), `mine-attachments` the following message with a screenshot, a
 * file, the bubble and the time (`hx-msg--me-cont`), `team-mine` your message with a mention
 * ("Team chat"), `team-bot` the Builder message with a mention and a file ("Team chat"),
 * `approval` the Reviewer message with the approval card ("Bot chat – needs approval"),
 * `tool-calls` a Builder message with text, the file of "Bot chat – tool calls" and its failed
 * call, `step` a completed approval as `hx-step`, `note` an `hx-note` line, `empty` the empty chat
 * of "Bot chat – new bot".
 *
 * Deviations: the screens' line breaks and indentation between the elements are left out (they
 * stand in flex columns and rows). The avatars carry a figure colour (`--pg`); the screens show the
 * figure without one. The done steps use the `check-small` frame of section Icons (1.5px stroke in
 * `currentColor`) with the colour `--state-done` on the icon; the screens draw it with
 * `stroke="var(--state-done)"` and a 1.75px stroke (stroke width is not compared; reported to the
 * Spec approver). The screenshot is an `<img alt="">` that covers the 132×96 tile
 * (`display: block`, full size, `object-fit: cover`); the screen draws the placeholder as an inline
 * SVG of 132×96 with `preserveAspectRatio="xMidYMid slice"`, the same picture. The thumbnail
 * holds no text: its font and colour follow the page (`font: inherit; color: inherit`, as
 * Tailwind's preflight sets on every button) instead of the browser's button defaults. The attachments
 * stand in `div.hx-row` (a wrapping row with an 8px gap) as in the section example; the screens
 * wrap them in a plain `<div>` (the design system wins, execution decision E15).
 * `tool-calls` combines the code block of the second message and the failed call of the first
 * message of "Bot chat – tool calls" in one body; the parts of the code block are renamed
 * (`code-…`). No screen shows `hx-step` and `hx-note`: `step` is the line of section ToolCall
 * ("A completed approval uses the same line as `div.hx-step`") with the `done` mark and the text
 * in a `span`, `note` a `p.hx-note` below a paragraph; their sample text is English sample text.
 * `empty` shows the avatar as the BotAvatar reference draws it (`hx-avatar--xl`, `static`,
 * without its mark).
 */
export const chatMessageReference: Record<string, string> = {
	day,
	list: `<div class="hx-chat-list" data-part="list"><div class="hx-chat-col" data-part="col">${day}${mine(
		"You, 10:02",
		bubble("Review the rate limiting change and fix what you find."),
		"10:02",
	)}</div></div>`,
	bot: bot(
		"helm",
		"gletscher",
		"Builder",
		"09:16",
		`${para(`Understood. I am working on it; the files are in ${inline("data/inbox/")}.`)}${steps(
			`${done("Read 6 files in src/api", "step")}${done("Wrote src/limits.ts", "step-2")}${done(
				"Ran npm test · 42 passed",
				"step-3",
			)}${running("Editing src/routes/public.ts")}`,
		)}`,
	),
	"bot-attachment": bot(
		"brille",
		"violett",
		"Reviewer",
		"10:03",
		`${para(
			`Two findings: the limiter counted internal services, and the test for the header was missing. I fixed both in ${inline("src/limits.ts")}.`,
		)}${steps(
			`${done("Read the diff of 4 files", "step")}${done("Ran npm test · 44 passed", "step-2")}`,
		)}${attachments(attachment("limits-report.md", "4 KB"))}`,
	),
	"mine-quote": mine(
		"You, 09:14",
		`${quote}${bubble("Configurable per key, default 60. Internal services are exempt.")}`,
	),
	"mine-attachments": mine(
		"You, 09:15",
		`${attachments(`${thumb}${attachment("limits-draft.md", "4 KB")}`)}${bubble(
			"This is the error our support team keeps getting.",
		)}`,
		"09:15",
		" hx-msg--me-cont",
	),
	"team-mine": mine(
		"You, 11:20",
		bubble(
			`${mention("@builder")} the rate limiting is merged. Can you prepare the release notes for 2.4?`,
		),
		"11:20",
	),
	"team-bot": bot(
		"helm",
		"gletscher",
		"Builder",
		"11:23",
		`${para(
			`Draft is ready. ${mention("@reviewer")} please check the wording of the breaking change before it goes out.`,
		)}${attachments(attachment("release-2.4.md", "3 KB"))}`,
	),
	approval: bot(
		"brille",
		"violett",
		"Reviewer",
		"10:06",
		`${para("I am ready to push. This needs your approval.")}${approvalCardReference.default}`,
	),
	"tool-calls": bot(
		"helm",
		"gletscher",
		"Builder",
		"09:23",
		`${para(`The 429 response had no ${inline("Retry-After")} header. This is the change:`)}${codeBlock}<div>${toolCallReference["open-failed"]}</div>`,
	),
	step: bot(
		"brille",
		"violett",
		"Reviewer",
		"10:07",
		`${para("Pushed. The branch is on the remote.")}<div class="hx-step" data-part="step"><span class="hx-mark" data-state="done" aria-hidden="true" data-part="step-mark"></span><span data-part="step-text">You approved ${inline("git push")}</span></div>`,
	),
	note: bot(
		"helm",
		"gletscher",
		"Builder",
		"09:30",
		`${para("The release notes are ready.")}<p class="hx-note" data-part="note">Only you can see this message.</p>`,
	),
	empty: `<div class="hx-chat-list hx-chat-list--empty" data-part="list"><div class="hx-empty" data-part="empty"><div class="hx-empty-media" data-part="media">${figure(
		"schal",
		"bernstein",
		{ modifiers: " hx-avatar--xl", tileState: "static", bare: true },
	)}</div><div class="hx-empty-body" data-part="body"><h2 class="hx-empty-title" data-part="title">Inbox is ready</h2><p class="hx-empty-text" data-part="text">It sorts incoming requests and hands them to the right bot. It runs on studio-mac with Claude Code.</p></div><div class="hx-empty-actions hx-empty-actions--stack" data-part="actions"><button type="button" class="hx-btn hx-btn--outline" data-part="action">What can you do?</button><button type="button" class="hx-btn hx-btn--outline" data-part="action-2">Summarize what the other bots did today</button><button type="button" class="hx-btn hx-btn--outline" data-part="action-3">Check my open pull requests</button></div></div></div>`,
};
