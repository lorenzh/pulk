import {
	ApprovalCard,
	type ApprovalCardProps,
	type ApprovalLabels,
} from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type ApprovalCardArgs = {
	heading: string;
	text: string;
	command: string;
	error: string;
};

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

// The card with the action labels of its preset; a blank error is left out.
const card =
	(labels: ApprovalLabels) =>
	(args: ApprovalCardArgs, { mark }: StoryContext): ApprovalCardProps => ({
		...mark("approval"),
		"aria-label": "Approval request",
		heading: args.heading,
		text: args.text,
		command: args.command,
		labels,
		...(args.error !== "" && { error: args.error }),
	});

const sample: ApprovalCardArgs = {
	heading: "Approval needed",
	text: approvalSample.text,
	command: approvalSample.command,
	error: "",
};

/**
 * The ApprovalCard story: section ApprovalCard of docs/design-system.md, docs/screens/chat.md
 * "Bot chat – needs approval" and docs/screens/needs.md "Needs you – approval could not be sent",
 * as its presets.
 */
export const approvalCardStory = story(ApprovalCard)<ApprovalCardArgs>({
	slug: "approval-card",
	title: "ApprovalCard",
	hx: ["hx-approval"],
	anchor: "approvalcard",
	components: { ApprovalCard },
	controls: {
		heading: { type: "text", required: true },
		text: { type: "text", required: true },
		command: { type: "text", required: true },
		error: { type: "text" },
	},
	props: card(approvalSample.labels),
	render: (props) => <ApprovalCard {...props} />,
	presets: {
		default: { parts, args: sample },
		error: {
			parts,
			args: { ...sample, error: approvalErrorSample },
			props: card({ ...approvalSample.labels, approve: "Try again" }),
		},
		// The card in a phone column: a 375px screen less its 16px paddings.
		mobile: {
			parts,
			args: sample,
			render: (props) => (
				<div data-device="mobile" className="w-[343px]">
					<ApprovalCard {...props} />
				</div>
			),
		},
	},
});
