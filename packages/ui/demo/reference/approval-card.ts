/** The parts of an approval below its head, shared with the approval of a NeedCard. */
export const approvalBody = (approve: string, error?: string) =>
	`<p class="hx-approval-text" data-part="text">Push the branch with the review fixes to the remote.</p><div class="hx-code" data-part="code"><pre data-part="pre"><span class="t-prompt" data-part="prompt">$</span> git push origin review/rate-limit</pre></div><div class="hx-approval-actions" data-part="actions"><button type="button" class="hx-btn" data-part="approve">${approve}</button><button type="button" class="hx-btn hx-btn--outline" data-part="deny">Deny</button><button type="button" class="hx-btn hx-btn--ghost hx-approval-always" data-part="always">Always allow git push</button></div>${
		error === undefined
			? ""
			: `<p class="hx-approval-error" role="alert" data-part="error">${error}</p>`
	}`;

const card = (approve: string, error?: string) =>
	`<div class="hx-approval" role="group" aria-label="Approval request" data-part="approval"><div class="hx-approval-head" data-part="head"><span class="hx-mark" data-state="waiting" aria-hidden="true" data-part="head-mark"></span>Approval needed</div>${approvalBody(approve, error)}</div>`;

/** The error sentence of docs/screens/needs.md, "Needs you – approval could not be sent". */
export const approvalError =
	"Your approval did not reach Reviewer. build-box is not answering. Nothing was pushed.";

/**
 * Reference markup of the ApprovalCard cases, from the example of docs/design-system.md, section
 * ApprovalCard, and the card of docs/screens/chat.md, "Bot chat – needs approval": `default` the
 * card of the chat screen, `error` the same card after a failed send (the error sentence and
 * "Try again" of docs/screens/needs.md, "Needs you – approval could not be sent"), `mobile` the
 * card in a phone column (`data-device="mobile"`, 343px: a 375px screen less its 16px paddings),
 * where Approve and Deny share the width and Always allow stands below them.
 *
 * Deviations: the screens' line breaks and indentation between the elements are left out (they
 * stand in flex columns and rows). The error line stands below the actions, as the spec (AC1) and
 * section ApprovalCard say; the screen "Needs you – approval could not be sent" shows it between
 * the code block and the actions, and its description says "above the code block" (reported to
 * the Spec approver, execution decision E11). It carries `role="alert"` as in that screen.
 */
export const approvalCardReference: Record<string, string> = {
	default: card("Approve"),
	error: card("Try again", approvalError),
	mobile: `<div data-device="mobile" style="width: 343px">${card("Approve")}</div>`,
};
