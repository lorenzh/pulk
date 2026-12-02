import { type ComponentProps, type ReactNode, useId, useState } from "react";
import { cn } from "../lib/cn.ts";
import { Button } from "./button.tsx";
import { StateMark } from "./state-mark.tsx";

/** The action a button of a pending entry reports: Approve or Discard. */
export type MemoryDecision = "approve" | "discard";

/** A new entry of a bot that waits for approval: its state word and its two actions. */
export type MemoryPending = {
	/** The word of the `waiting` state, for example "needs approval". */
	word: ReactNode;
	/** The texts of the actions, for example "Approve" and "Discard". */
	labels: { approve: ReactNode; discard: ReactNode };
	/** Reports the button that was pressed. */
	onDecide?: (decision: MemoryDecision) => void;
};

/** One line of the history: date · who · what. */
export type MemoryLogLine = { date: string; who: ReactNode; what: ReactNode };

/** The history of an entry and the text of the button that expands and collapses it. */
export type MemoryHistory = {
	/** The text of the button, for example "History". */
	label: ReactNode;
	lines: readonly MemoryLogLine[];
	/** The history starts expanded. */
	defaultOpen?: boolean;
};

export type MemoryEntryProps = Omit<
	ComponentProps<"article">,
	"children" | "className"
> & {
	/** The key of the entry, in mono, for example "repo/test-command". */
	entryKey: string;
	/** The text; inline code (`InlineCode`) is allowed. */
	children: ReactNode;
	/** A new entry of a bot that needs approval. */
	pending?: MemoryPending;
	history?: MemoryHistory;
	/** Layout only (margins). */
	className?: string;
};

// .hx-memory: a column with an 8px gap and 16px above and below, no card; an entry that follows
// another has a fine line on top (`.hx-memory + .hx-memory`).
const entry =
	"flex flex-col gap-2 border-none px-0 py-4 [&+&]:[border-top:1px_solid_var(--border)]";

/**
 * An entry in the shared memory: the key in mono, the approval state, the actions on the right,
 * the text and the history. Implements `hx-memory` with `hx-memory-head`, `-key`, `-text` and
 * `-log` of `docs/design/bundle.css`; section MemoryEntry of `docs/design-system.md`. Entries
 * stand below each other without cards; a fine line separates them. A new entry of a bot
 * (`pending`) shows the `waiting` state with its word and the actions Approve (primary) and
 * Discard (ghost), which report their action through `onDecide`; the page approves or removes
 * the entry. The history button (ghost, `aria-expanded`) expands and collapses the history lines
 * (date · who · what); the entry keeps that state. Every text is a prop; the separator `·` is a
 * sign.
 */
export function MemoryEntry({
	entryKey,
	children,
	pending,
	history,
	className,
	...props
}: MemoryEntryProps) {
	const [open, setOpen] = useState(history?.defaultOpen ?? false);
	const logId = useId();
	return (
		<article className={cn(entry, className)} {...props}>
			<div
				data-slot="memory-head"
				className="flex min-h-7 flex-wrap items-center gap-3 border-none"
			>
				<span
					data-slot="memory-key"
					className="border-none font-[family-name:var(--font-mono)] font-medium text-[12px] leading-4"
				>
					{entryKey}
				</span>
				{pending && (
					<StateMark data-slot="memory-state" state="waiting">
						{pending.word}
					</StateMark>
				)}
				<span
					data-slot="memory-grow"
					className="min-w-0 flex-[1_1_0px] border-none"
				/>
				{pending && (
					<>
						<Button
							data-slot="memory-approve"
							size="sm"
							onClick={() => pending.onDecide?.("approve")}
						>
							{pending.labels.approve}
						</Button>
						<Button
							data-slot="memory-discard"
							size="sm"
							variant="ghost"
							onClick={() => pending.onDecide?.("discard")}
						>
							{pending.labels.discard}
						</Button>
					</>
				)}
				{history && (
					<Button
						data-slot="memory-history"
						size="sm"
						variant="ghost"
						aria-expanded={open}
						aria-controls={logId}
						onClick={() => setOpen(!open)}
					>
						{history.label}
					</Button>
				)}
			</div>
			<p
				data-slot="memory-text"
				className="m-0 border-none text-[14px] leading-[22px]"
			>
				{children}
			</p>
			{history && (
				<ul
					id={logId}
					data-slot="memory-log"
					hidden={!open}
					className="m-0 flex list-none flex-col gap-0.5 border-none p-0 text-[12px] text-muted-foreground leading-4"
				>
					{history.lines.map((line, index) => (
						// Lines may repeat; their order is fixed.
						// biome-ignore lint/suspicious/noArrayIndexKey: see above
						<li key={index} className="border-none">
							{line.date} · {line.who} · {line.what}
						</li>
					))}
				</ul>
			)}
		</article>
	);
}
