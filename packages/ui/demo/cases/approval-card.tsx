import { ApprovalCard, type ApprovalCardProps } from "../../src/index.ts";
import type { Case } from "../cases.ts";

/** The parts of an approval below its head; NeedCard's approval cases use them too. */
export const approvalBodyParts = {
	"[data-slot='approval-text']": "text",
	"[data-slot='approval-code']": "code",
	"[data-slot='approval-code'] > pre": "pre",
	"[data-slot='approval-code'] > pre > span": "prompt",
	"[data-slot='approval-actions']": "actions",
	"[data-slot='approve']": "approve",
	"[data-slot='deny']": "deny",
	"[data-slot='always']": "always",
	"[data-slot='approval-error']": "error",
};

// The root is marked through its props; its parts are rendered by the component.
const parts = {
	"[data-part='approval'] > [data-slot='approval-head']": "head",
	"[data-part='approval'] > [data-slot='approval-head'] > [data-slot='approval-mark']":
		"head-mark",
	...approvalBodyParts,
};

/** The approval of git push, as in docs/screens/chat.md and docs/screens/needs.md. */
export const approvalSample = {
	text: "Push the branch with the review fixes to the remote.",
	command: "git push origin review/rate-limit",
	labels: { approve: "Approve", deny: "Deny", always: "Always allow git push" },
} as const;

/** The error sentence of docs/screens/needs.md, "Needs you – approval could not be sent". */
export const approvalErrorSample =
	"Your approval did not reach Reviewer. build-box is not answering. Nothing was pushed.";

const card = (props: Partial<ApprovalCardProps> = {}) => (
	<ApprovalCard
		data-part="approval"
		aria-label="Approval request"
		heading="Approval needed"
		{...approvalSample}
		{...props}
	/>
);

/**
 * ApprovalCard cases: section ApprovalCard of docs/design-system.md, docs/screens/chat.md "Bot
 * chat – needs approval" and docs/screens/needs.md "Needs you – approval could not be sent".
 */
export const approvalCardCases: Record<string, Case> = {
	default: { parts, render: () => card() },
	error: {
		parts,
		render: () =>
			card({
				labels: { ...approvalSample.labels, approve: "Try again" },
				error: approvalErrorSample,
			}),
	},
	// The card in a phone column: a 375px screen less its 16px paddings.
	mobile: {
		parts,
		render: () => (
			<div data-device="mobile" className="w-[343px]">
				{card()}
			</div>
		),
	},
};
