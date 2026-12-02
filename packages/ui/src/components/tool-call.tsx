import { type ComponentProps, Fragment, type ReactNode, useState } from "react";
import { cn } from "../lib/cn.ts";
import { markClassName, markMotion } from "./state-mark.tsx";

/** The state of a call: `working` running, `done` done, `blocked` failed. */
export type ToolCallState = "working" | "done" | "blocked";

/**
 * One line of the output: `prompt` a command after the prompt `$`, `muted` a quiet line (a run
 * line, a count), `ok` a passing line (with ✓), `err` a failing line (with ✗).
 */
export type ToolCallLine = {
	type: "prompt" | "muted" | "ok" | "err";
	text: string;
};

/** A call starts collapsed; only a failed call (`blocked`) may start open. */
type ToolCallStateProps =
	| { state: "working" | "done"; defaultOpen?: never }
	| { state: "blocked"; defaultOpen?: boolean };

export type ToolCallProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> &
	ToolCallStateProps & {
		/** The tool, for example "Terminal" or "Read". */
		name: ReactNode;
		/** The argument, in mono; shortened with an ellipsis when it does not fit. */
		arg: string;
		/** The state word with the duration, for example "failed · 8.4 s". */
		meta: ReactNode;
		lines: readonly ToolCallLine[];
		/** Layout only (margins); the look comes from `state`. */
		className?: string;
	};

// .hx-tool-head: a line without frame or surface, 8px wider than its column on each side so that
// the hover surface (`accent`) stands around the text; 400 13/20.
const head =
	"my-0 -mx-2 flex min-h-7 w-[calc(100%+16px)] cursor-pointer items-center gap-2 rounded-md border-none bg-transparent px-2 py-1 text-left font-[family-name:var(--font-sans)] font-normal text-[13px] text-foreground leading-5 hover:bg-accent";

// .hx-terminal: the output on `code`, Geist Mono 12/20; hidden while the call is collapsed.
const terminal =
	"m-0 overflow-x-auto rounded-lg border-none bg-code px-4 py-3 font-[family-name:var(--font-mono)] font-normal text-[12px] text-code-foreground leading-5 whitespace-pre-wrap wrap-anywhere";

// .hx-terminal .t-prompt, .t-muted, .t-ok and .t-err.
const lineClasses: Record<ToolCallLine["type"], string> = {
	prompt: "border-none text-terminal-prompt",
	muted: "border-none text-muted-foreground",
	ok: "border-none text-success",
	err: "border-none text-destructive",
};

function Line({ type, text }: ToolCallLine) {
	if (type === "prompt") {
		return (
			<>
				<span data-slot="t-prompt" className={lineClasses.prompt}>
					$
				</span>{" "}
				{text}
			</>
		);
	}
	const sign = type === "ok" ? "✓ " : type === "err" ? "✗ " : "";
	return (
		<span data-slot={`t-${type}`} className={lineClasses[type]}>
			{sign}
			{text}
		</span>
	);
}

/**
 * A tool call of the agent as one line in the chat: state mark, tool name, argument, state word
 * with duration and a chevron; the output expands below it. Implements `hx-tool` with
 * `hx-tool-head`, `-name`, `-arg`, `-meta`, `-chevron` and `hx-terminal` with the line classes
 * `t-prompt`, `t-muted`, `t-ok`, `t-err` of `docs/design/bundle.css`; section ToolCall of
 * `docs/design-system.md`. The head is a button with `aria-expanded`; click, Enter or Space
 * toggles the output. The call starts collapsed; only a failed call may start open
 * (`defaultOpen`). The texts are props; `$`, ✓, ✗ and › are signs, not text.
 */
export function ToolCall({
	state,
	defaultOpen = false,
	name,
	arg,
	meta,
	lines,
	className,
	...props
}: ToolCallProps) {
	const [open, setOpen] = useState(defaultOpen);
	return (
		<div
			data-open={open}
			className={cn("flex flex-col gap-1 border-none", className)}
			{...props}
		>
			{markMotion}
			<button
				type="button"
				aria-expanded={open}
				className={head}
				onClick={() => setOpen(!open)}
			>
				<span
					aria-hidden="true"
					data-slot="tool-mark"
					data-state={state}
					className={markClassName(state)}
				/>
				<span
					data-slot="tool-name"
					className="border-none font-medium whitespace-nowrap"
				>
					{name}
				</span>
				<span
					data-slot="tool-arg"
					className="min-w-0 flex-1 overflow-hidden text-ellipsis border-none font-[family-name:var(--font-mono)] font-normal text-[12px] text-muted-foreground leading-4 whitespace-nowrap"
				>
					{arg}
				</span>
				<span
					data-slot="tool-meta"
					className="border-none text-[12px] text-muted-foreground leading-4 whitespace-nowrap"
				>
					{meta}
				</span>
				<span
					aria-hidden="true"
					data-slot="tool-chevron"
					className={cn(
						"w-3 flex-none border-none font-[family-name:var(--font-mono)] font-normal text-[12px] text-muted-foreground leading-none [transition:transform_.12s]",
						open && "[transform:rotate(90deg)]",
					)}
				>
					›
				</span>
			</button>
			<pre className={cn(terminal, !open && "hidden")}>
				{lines.map((line, index) => (
					// Lines may repeat; their order is fixed.
					// biome-ignore lint/suspicious/noArrayIndexKey: see above
					<Fragment key={index}>
						{index > 0 && "\n"}
						<Line {...line} />
					</Fragment>
				))}
			</pre>
		</div>
	);
}
