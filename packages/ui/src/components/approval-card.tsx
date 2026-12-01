import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import { Button } from "./button.tsx";
import { CodeBlock } from "./code-block.tsx";
import { markClassName, markMotion } from "./state-mark.tsx";

/** The decision a button of an approval reports: Approve, Deny or Always allow. */
export type ApprovalDecision = "approve" | "deny" | "always";

/** The texts of the three actions, for example "Approve", "Deny", "Always allow git push". */
export type ApprovalLabels = {
	approve: ReactNode;
	deny: ReactNode;
	always: ReactNode;
};

/** The content of an approval: what `ApprovalCard` and the approval of a `NeedCard` share. */
export type ApprovalBodyProps = {
	/** What the bot wants to do, in one sentence. */
	text: ReactNode;
	/** The command, shown after the prompt `$`. */
	command: string;
	labels: ApprovalLabels;
	/** Reports the button that was pressed. */
	onDecide?: (decision: ApprovalDecision) => void;
	/** Why the decision could not be sent; shown below the actions, the buttons stay. */
	error?: ReactNode;
};

export type ApprovalCardProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "role" | "aria-label"
> &
	ApprovalBodyProps & {
		/** Names the group, for example "Approval request". */
		"aria-label": string;
		/** The head next to the `waiting` mark, for example "Approval needed". */
		heading: ReactNode;
		/** Layout only (margins, width). */
		className?: string;
	};

/**
 * `.hx-approval-error`: one sentence 13/20 in `destructive`. `NeedCard` shows the errors of its
 * other kinds with it, as no other error class exists for a card.
 */
export const approvalErrorClassName =
	"m-0 border-none font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5 text-destructive";

// .hx-approval-actions: a wrapping row with an 8px gap. On mobile Approve and Deny share the
// width (`flex: 1 1 0`) and Always allow stands below them at full width.
const actions = "flex flex-wrap items-center gap-2 border-none";
const shared = "mobile:flex-[1_1_0px]";
const always = "ml-auto mobile:ml-0 mobile:flex-[1_1_100%]";

/**
 * The parts of an approval below its head: the sentence (`hx-approval-text`), the command as
 * `CodeBlock`, the actions (`hx-approval-actions`, `hx-approval-always`) and the error
 * (`hx-approval-error`). `ApprovalCard` and `NeedApproval` render it.
 */
export function ApprovalBody({
	text,
	command,
	labels,
	onDecide,
	error,
}: ApprovalBodyProps) {
	return (
		<>
			<p
				data-slot="approval-text"
				className="m-0 border-none font-[family-name:var(--font-sans)] font-normal text-[14px] leading-[22px]"
			>
				{text}
			</p>
			<CodeBlock
				data-slot="approval-code"
				lines={[{ text: command, command: true }]}
			/>
			<div data-slot="approval-actions" className={actions}>
				<Button
					data-slot="approve"
					className={shared}
					onClick={() => onDecide?.("approve")}
				>
					{labels.approve}
				</Button>
				<Button
					data-slot="deny"
					variant="outline"
					className={shared}
					onClick={() => onDecide?.("deny")}
				>
					{labels.deny}
				</Button>
				<Button
					data-slot="always"
					variant="ghost"
					className={always}
					onClick={() => onDecide?.("always")}
				>
					{labels.always}
				</Button>
			</div>
			{error !== undefined && (
				<p
					data-slot="approval-error"
					role="alert"
					className={approvalErrorClassName}
				>
					{error}
				</p>
			)}
		</>
	);
}

/**
 * Holds the bot until you decide: a card with the `waiting` mark and a head, one sentence, the
 * command and the actions Approve (primary), Deny (outline) and Always allow (ghost, on the
 * right). Implements `hx-approval` with `-head`, `-text`, `-actions`, `-always` and `-error` of
 * `docs/design/bundle.css`; section ApprovalCard of `docs/design-system.md`. Each button reports
 * its decision through `onDecide`; the page sends it and replaces the card with its result line.
 * An `error` shows below the actions (`role="alert"`) and the buttons stay. On mobile Approve and
 * Deny share the width and Always allow stands below them. Every text is a prop.
 */
export function ApprovalCard({
	heading,
	text,
	command,
	labels,
	onDecide,
	error,
	className,
	...props
}: ApprovalCardProps) {
	return (
		// `div.hx-approval[role=group]` as in section ApprovalCard; a fieldset would draw its own
		// frame and legend.
		// biome-ignore lint/a11y/useSemanticElements: see above
		<div
			role="group"
			{...props}
			className={cn(
				"flex flex-col gap-3 rounded-lg border border-solid border-border bg-card p-4",
				className,
			)}
		>
			<div
				data-slot="approval-head"
				className="flex items-center gap-2 border-none font-[family-name:var(--font-sans)] font-medium text-[14px] leading-5"
			>
				{markMotion}
				<span
					aria-hidden="true"
					data-slot="approval-mark"
					data-state="waiting"
					className={markClassName("waiting")}
				/>
				{heading}
			</div>
			<ApprovalBody
				text={text}
				command={command}
				labels={labels}
				{...(onDecide && { onDecide })}
				error={error}
			/>
		</div>
	);
}
