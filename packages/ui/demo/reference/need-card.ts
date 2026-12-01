import { approvalBody, approvalError } from "./approval-card.ts";
import { icon } from "./icon.ts";

// The small avatar of the top row (`BotAvatar` `sm`, `static`, `bare`: the state stands next to
// it). The figure is not a part here.
const avatar = (pg: string) =>
	`<span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true" style="--pg: ${pg}" data-part="avatar"><svg class="pg" viewBox="8 0 48 48" aria-hidden="true"></svg></span>`;

const team = `<span class="hx-team-tile" aria-hidden="true" data-part="team">Re</span>`;

const top = (
	media: string,
	who: string,
	state: string,
	word: string,
	time: string,
	open: string,
) =>
	`<div class="hx-need-top" data-part="top">${media}<span class="hx-need-who" data-part="who">${who}</span><span class="hx-state" data-state="${state}" data-part="state"><span class="hx-mark" data-state="${state}" aria-hidden="true" data-part="state-mark"></span>${word}</span><time class="hx-need-time" data-part="time">${time}</time><button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="${open}" title="${open}" data-part="open">${icon("chevron-right", 12, "open-icon")}</button></div>`;

const need = (label: string, head: string, content: string) =>
	`<article class="hx-need" aria-label="${label}" data-part="need">${head}${content}</article>`;

const deployTop = top(
	avatar("#E5604D"),
	"Deploy",
	"blocked",
	"blocked",
	"08:12",
	"Open chat with Deploy",
);

const blocked = need(
	"Deploy is blocked",
	deployTop,
	`<p class="hx-need-text" data-part="text">The deploy key for production expired yesterday. I cannot continue the release until it is replaced.</p>`,
);

const reviewerTop = top(
	avatar("#8B6FD6"),
	"Reviewer",
	"waiting",
	"needs approval",
	"10:06",
	"Open chat with Reviewer",
);

const question = (value: string) =>
	need(
		"Researcher asks a question",
		top(
			avatar("#3FA66B"),
			"Researcher",
			"waiting",
			"has a question",
			"10:31",
			"Open chat with Researcher",
		),
		`<p class="hx-need-text" data-part="text">Should the comparison cover only open-source harnesses, or the paid ones too?</p><div class="hx-chips" role="group" aria-label="Suggested answers" data-part="chips"><button type="button" class="hx-btn hx-btn--outline hx-btn--sm" data-part="chip">Only open-source</button><button type="button" class="hx-btn hx-btn--outline hx-btn--sm" data-part="chip-2">Include the paid ones</button></div><div class="hx-need-reply" data-part="reply"><input class="hx-input" aria-label="Answer Researcher" placeholder="Answer Researcher …" value="${value}" data-part="input"><button type="button" class="hx-btn" data-part="send">Send</button></div>`,
	);

const releaseTop = top(
	team,
	"release",
	"idle",
	"paused",
	"11:40",
	"Open team release",
);

const done = `<div class="hx-need-done" role="status" data-part="done"><span class="hx-mark" data-state="done" aria-hidden="true" data-part="done-mark"></span><span data-part="done-text">You approved <code class="hx-code-inline" data-part="inline">git push</code> for Reviewer. It continues.</span></div>`;

/**
 * Reference markup of the NeedCard cases, from the cards of docs/screens/needs.md ("Needs you –
 * all", "– answering a question", "– just approved", "– approval could not be sent") and section
 * NeedCard of docs/design-system.md: `blocked` Deploy, `approval` Reviewer, `approval-error`
 * Reviewer after a failed send, `question` Researcher with suggested answers and the reply row,
 * `question-answering` the same with a typed answer, `team-paused` the team release with
 * "Continue", `team-mention` a team mention (`hx-need-sub` and `hx-need-actions` with "Reply" and
 * `hx-need-open` on the right), `done` the done line, `list` a card and the done line in
 * `hx-need-list`, as after "Approve".
 *
 * Deviations: the screens' line breaks and indentation between the elements are left out (they
 * stand in flex columns and rows). The avatars carry a figure colour (`--pg`); the screens show the
 * figure without one. The group of suggested answers has `role="group"`, so that its
 * `aria-label` names it. The done line shows the `done` mark (`hx-mark`) and the command as
 * `code.hx-code-inline`, as section NeedCard's example and the screen's description ("a dashed
 * box with a `done` mark … the command in inline code") say; the screen's markup has a
 * `check-small` icon and a plain `span` there. The error line of `approval-error` stands below the
 * actions (see the reference of ApprovalCard; execution decision E11). No screen has the markup of
 * a team mention: `team-mention` builds it from the section's structure, with an outline "Reply"
 * and a ghost "Open team chat" as `hx-need-open`; its sample text is English sample text.
 */
export const needCardReference: Record<string, string> = {
	blocked,
	approval: need(
		"Reviewer asks for approval",
		reviewerTop,
		approvalBody("Approve"),
	),
	"approval-error": need(
		"Reviewer asks for approval",
		reviewerTop,
		approvalBody("Try again", approvalError),
	),
	question: question(""),
	"question-answering": question("Include the paid ones, but mark them."),
	"team-paused": need(
		"Team release is paused",
		releaseTop,
		`<p class="hx-need-text" data-part="text">10 bot messages in a row without you. Builder and Reviewer wait until you answer or continue.</p><div class="hx-need-actions" data-part="actions"><button type="button" class="hx-btn hx-btn--outline" data-part="action">Continue</button></div>`,
	),
	"team-mention": need(
		"Builder mentions you in release",
		top(
			team,
			"release",
			"waiting",
			"mentions you",
			"11:52",
			"Open team release",
		),
		`<p class="hx-need-sub" data-part="sub">release · Builder: “@sam can you check the changelog before the release?”</p><div class="hx-need-actions" data-part="actions"><button type="button" class="hx-btn hx-btn--outline" data-part="action">Reply</button><button type="button" class="hx-btn hx-btn--ghost hx-need-open" data-part="action-open">Open team chat</button></div>`,
	),
	done,
	list: `<div class="hx-need-list" data-part="list">${blocked}${done}</div>`,
};
