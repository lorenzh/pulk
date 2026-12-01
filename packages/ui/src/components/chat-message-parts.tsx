import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import { Icon } from "./icon.tsx";
import { type BotState, markClassName, markMotion } from "./state-mark.tsx";

export type ChatQuoteProps = Omit<
	ComponentProps<"button">,
	"children" | "className"
> & {
	/** The author of the quoted message, in bold. */
	name: ReactNode;
	/** One line of the quoted message; cut with an ellipsis when it does not fit. */
	children: ReactNode;
	/** Layout only (margins); the look is fixed. */
	className?: string;
};

/**
 * A reply's quote of an earlier message, above your bubble: a button with the author in `<b>` and
 * one line of text; the page scrolls to the original on click. Implements `button.hx-quote` of
 * `docs/design/bundle.css` (at least 44px high on tablet and phone); section ChatMessage of
 * `docs/design-system.md`. Its accessible name is the name and the line; a `title` from the page
 * may describe the action.
 */
export function ChatQuote({
	name,
	children,
	className,
	...props
}: ChatQuoteProps) {
	return (
		<button
			type="button"
			className={cn(
				"flex max-w-full cursor-pointer flex-col items-start gap-0 border-none border-l-2 border-l-border bg-transparent [border-left-style:solid] py-0.5 pr-0 pl-2.5 text-left font-[family-name:var(--font-sans)] font-normal text-[12px] text-muted-foreground leading-[18px] tablet:min-h-11 mobile:min-h-11",
				className,
			)}
			{...props}
		>
			<b className="border-none font-medium text-foreground">{name}</b>
			<span className="max-w-full overflow-hidden text-ellipsis whitespace-nowrap border-none">
				{children}
			</span>
		</button>
	);
}

/** One step the bot took: `done` with a check icon, `working` (running) with the working mark. */
export type ChatStepLine = { state: "done" | "working"; text: ReactNode };

export type ChatStepsProps = Omit<
	ComponentProps<"ul">,
	"children" | "className" | "aria-label"
> & {
	/** Names the list, for example "Steps". */
	"aria-label": string;
	steps: readonly ChatStepLine[];
	/** Layout only (margins); the look is fixed. */
	className?: string;
};

/**
 * What the bot did, one line per step in mono 12/18: a done step with the `check-small` icon in
 * the colour of the `done` state, the running step with the `working` mark. Implements
 * `ul.hx-steps` of `docs/design/bundle.css`; section ChatMessage of `docs/design-system.md`.
 */
export function ChatSteps({ steps, className, ...props }: ChatStepsProps) {
	return (
		<ul
			className={cn(
				"m-0 flex list-none flex-col gap-1 border-none p-0 font-[family-name:var(--font-mono)] font-normal text-[12px] text-muted-foreground leading-[18px]",
				className,
			)}
			{...props}
		>
			{markMotion}
			{steps.map((step, index) => (
				// Steps may repeat; their order is fixed.
				// biome-ignore lint/suspicious/noArrayIndexKey: see above
				<li key={index} className="flex items-center gap-2 border-none">
					{step.state === "done" ? (
						<Icon name="check-small" size={12} className="text-state-done" />
					) : (
						<span
							aria-hidden="true"
							data-slot="step-mark"
							data-state="working"
							className={markClassName("working")}
						/>
					)}
					<span data-slot="step-text" className="border-none">
						{step.text}
					</span>
				</li>
			))}
		</ul>
	);
}

export type ChatStepProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** The state mark of the line, for example `done` for an approved command. */
	state: BotState;
	/** What happened, for example "You approved" with the command as `InlineCode`. */
	children: ReactNode;
	/** Layout only (margins); the look is fixed. */
	className?: string;
};

/**
 * A completed approval in the chat, on the same line as a tool call but not clickable: the state
 * mark and the text. Implements `div.hx-step` of `docs/design/bundle.css` (it shares its rule with
 * `hx-tool-head`); sections ChatMessage and ToolCall of `docs/design-system.md`.
 */
export function ChatStep({
	state,
	children,
	className,
	...props
}: ChatStepProps) {
	return (
		<div
			className={cn(
				"my-0 -mx-2 flex min-h-7 w-[calc(100%+16px)] items-center gap-2 rounded-md border-none bg-transparent px-2 py-1 text-left font-[family-name:var(--font-sans)] font-normal text-[13px] text-foreground leading-5",
				className,
			)}
			{...props}
		>
			{markMotion}
			<span
				aria-hidden="true"
				data-slot="step-mark"
				data-state={state}
				className={markClassName(state)}
			/>
			<span data-slot="step-text" className="border-none">
				{children}
			</span>
		</div>
	);
}

export type ChatAttachmentsProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** `ChatThumb` and `ChatAttachment` buttons. */
	children: ReactNode;
	/** Layout only (margins); the look is fixed. */
	className?: string;
};

/**
 * The attachments of a message (thumbnails and files) in a wrapping row with an 8px gap, as the
 * example of section ChatMessage of `docs/design-system.md` (execution decision E15). Implements
 * `div.hx-row` around `hx-thumb` and `hx-attachment` of `docs/design/bundle.css`.
 */
export function ChatAttachments({ className, ...props }: ChatAttachmentsProps) {
	return (
		<div
			data-slot="attachments"
			className={cn("flex flex-wrap items-center gap-2 border-none", className)}
			{...props}
		/>
	);
}

export type ChatAttachmentProps = Omit<
	ComponentProps<"button">,
	"children" | "className"
> & {
	/** The file name. */
	name: ReactNode;
	/** The file size, for example "4 KB". */
	size: ReactNode;
	/** Layout only (margins); the look is fixed. */
	className?: string;
};

/**
 * A file in a message: a button with the file icon, the name and the size; the page opens the
 * file on click. Implements `button.hx-attachment` of `docs/design/bundle.css` (36px high on the
 * desktop, 44px on tablet and phone); section ChatMessage of `docs/design-system.md`. Its
 * accessible name is the name and the size.
 */
export function ChatAttachment({
	name,
	size,
	className,
	...props
}: ChatAttachmentProps) {
	return (
		<button
			type="button"
			className={cn(
				"inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-border border-solid bg-background px-2.5 font-[family-name:var(--font-sans)] font-normal text-[12px] text-foreground leading-4 tablet:h-11 mobile:h-11",
				className,
			)}
			{...props}
		>
			<Icon name="file" size={14} />
			<span className="border-none">{name}</span>
			<small className="border-none text-[12px] text-muted-foreground">
				{size}
			</small>
		</button>
	);
}

export type ChatThumbProps = Omit<
	ComponentProps<"button">,
	"children" | "className" | "aria-label"
> & {
	/** Names the action, for example "Open screenshot support-error.png". */
	"aria-label": string;
	/** The image; it covers the 132×96 tile. */
	src: string;
	/** Layout only (margins); the look is fixed. */
	className?: string;
};

/**
 * An image in a message: a 132×96 button with the picture; the page opens it on click. Implements
 * `button.hx-thumb` of `docs/design/bundle.css`; section ChatMessage of `docs/design-system.md`.
 * The image is decorative (`alt=""`); the button's `aria-label` names it.
 */
export function ChatThumb({ src, className, ...props }: ChatThumbProps) {
	return (
		<button
			type="button"
			className={cn(
				"block h-24 w-[132px] cursor-pointer overflow-hidden rounded-md border border-border border-solid bg-muted p-0",
				className,
			)}
			{...props}
		>
			<img
				src={src}
				alt=""
				className="block size-full border-none object-cover"
			/>
		</button>
	);
}

export type ChatMentionProps = Omit<
	ComponentProps<"span">,
	"children" | "className"
> & {
	/** The handle, for example "@builder". */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * A mention in a team chat, in primary blue and medium weight. Implements `span.hx-mention` of
 * `docs/design/bundle.css`; section ChatMessage of `docs/design-system.md`.
 */
export function ChatMention({ className, ...props }: ChatMentionProps) {
	return (
		<span
			className={cn("border-none font-medium text-primary", className)}
			{...props}
		/>
	);
}

export type ChatNoteProps = Omit<
	ComponentProps<"p">,
	"children" | "className"
> & {
	children: ReactNode;
	/** Layout only (margins); the look is fixed. */
	className?: string;
};

/**
 * A small note line, 12/16 in `muted-foreground`. Implements `hx-note` of
 * `docs/design/bundle.css` (as a `p`); section ChatMessage of `docs/design-system.md`.
 */
export function ChatNote({ className, ...props }: ChatNoteProps) {
	return (
		<p
			className={cn(
				"m-0 border-none text-[12px] text-muted-foreground leading-4",
				className,
			)}
			{...props}
		/>
	);
}
