import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import {
	BotAvatar,
	type BotAvatarFigureProps,
	type BotAvatarPhotoProps,
} from "./bot-avatar.tsx";
import { Button } from "./button.tsx";
import { ChatAttachments } from "./chat-message-parts.tsx";
import { EmptyState } from "./empty-state.tsx";

type AvatarOmit = "size" | "static" | "bare" | "loading" | "className";

/** The bot's avatar: its figure or photo and its state; size, stillness and mark are fixed here. */
export type ChatAvatar =
	| Omit<BotAvatarFigureProps, AvatarOmit>
	| Omit<BotAvatarPhotoProps, AvatarOmit>;

// The meta line's time and your message's time: 12/16 in muted-foreground.
const time =
	"border-none font-[family-name:var(--font-sans)] font-normal text-[12px] text-muted-foreground leading-4";

export type ChatListProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** The day separators and messages, oldest first. */
	children: ReactNode;
	/** Layout only (flex placement in the chat); the look is fixed. */
	className?: string;
};

/**
 * The chat history: a scrolling list, newest at the bottom, with one centred column of at most
 * 800px. Implements `div.hx-chat-list` > `div.hx-chat-col` of `docs/design/bundle.css` (padding
 * 24px 24px 20px, on the phone 16px 16px 20px); section ChatMessage of `docs/design-system.md`.
 * Scrolling to the newest message is the page's.
 */
export function ChatList({ children, className, ...props }: ChatListProps) {
	return (
		<div
			className={cn(
				"flex min-h-0 flex-auto flex-col-reverse overflow-auto border-none px-6 pt-6 pb-5 mobile:px-4 mobile:pt-4",
				className,
			)}
			{...props}
		>
			<div
				data-slot="chat-col"
				className="mx-auto box-border flex w-full max-w-[800px] flex-col gap-[22px] border-none"
			>
				{children}
			</div>
		</div>
	);
}

export type ChatEmptyProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "title"
> & {
	avatar: ChatAvatar;
	/** The bot's name, for example "Inbox is ready". */
	title: ReactNode;
	/** One sentence about the bot's role. */
	children: ReactNode;
	/** Two or three suggestions, shown as outline buttons below each other. */
	suggestions: readonly string[];
	/** Reports the chosen suggestion; the page sends it as the first message. */
	onSuggest: (suggestion: string) => void;
	/** Layout only (flex placement in the chat); the look is fixed. */
	className?: string;
};

/**
 * The empty chat of a new bot: the history centred around an `EmptyState` with the large avatar,
 * the title, one sentence and the suggestions as stacked outline buttons. Implements
 * `div.hx-chat-list.hx-chat-list--empty` > `hx-empty` (`hx-empty-actions--stack`) of
 * `docs/design/bundle.css`; sections ChatMessage and EmptyState of `docs/design-system.md`.
 */
export function ChatEmpty({
	avatar,
	title,
	children,
	suggestions,
	onSuggest,
	className,
	...props
}: ChatEmptyProps) {
	return (
		<div
			className={cn(
				"flex min-h-0 flex-auto flex-col-reverse justify-center overflow-auto border-none p-6 mobile:p-4",
				className,
			)}
			{...props}
		>
			<EmptyState
				className="mx-auto w-full p-0"
				media={
					<BotAvatar
						{...avatar}
						size="xl"
						static
						bare
						data-slot="empty-avatar"
					/>
				}
				title={title}
				actions={suggestions.map((suggestion) => (
					<Button
						key={suggestion}
						variant="outline"
						onClick={() => onSuggest(suggestion)}
					>
						{suggestion}
					</Button>
				))}
				actionsLayout="stack"
			>
				{children}
			</EmptyState>
		</div>
	);
}

export type ChatDayProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "role"
> & {
	/** The day, for example "Today". */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * A change of day in the history: the day between two lines. Implements `div.hx-day[role=separator]`
 * of `docs/design/bundle.css`; section ChatMessage of `docs/design-system.md`.
 */
export function ChatDay({ className, ...props }: ChatDayProps) {
	return (
		// The day is text between two lines, which an `<hr>` cannot hold; the section names
		// `div.hx-day[role=separator]`.
		// biome-ignore lint/a11y/useSemanticElements: see above
		<div
			role="separator"
			className={cn(
				"flex items-center gap-3 border-none font-[family-name:var(--font-sans)] font-normal text-[12px] text-muted-foreground leading-4 before:h-px before:flex-1 before:bg-border before:content-[''] after:h-px after:flex-1 after:bg-border after:content-['']",
				className,
			)}
			{...props}
		/>
	);
}

export type ChatMessageProps = Omit<
	ComponentProps<"article">,
	"children" | "className"
> & {
	avatar: ChatAvatar;
	/** The bot's name in the meta line. */
	name: ReactNode;
	/** The time in the meta line, for example "10:03". */
	time: ReactNode;
	/**
	 * The body: paragraphs (`<p>`, with `InlineCode` and `ChatMention`), `ChatSteps`, `ChatStep`,
	 * `ApprovalCard`, `ToolCall`, `CodeBlock`, `ChatAttachments`, `ChatNote`.
	 */
	children: ReactNode;
	/** Layout only (margins); the look is fixed. */
	className?: string;
};

/**
 * A bot message on the left, without a bubble: the avatar (28px, without its mark) and a body with
 * the meta line (name and time) and the content in 14/22. Implements `article.hx-msg` with
 * `hx-msg-body` and `hx-msg-meta` of `docs/design/bundle.css`; section ChatMessage of
 * `docs/design-system.md`. The parts of the body are `ChatSteps`, `ChatStep`, `ChatAttachments`
 * with `ChatAttachment` and `ChatThumb`, `ChatMention`, `ChatNote` and the existing components.
 */
export function ChatMessage({
	avatar,
	name,
	time: at,
	children,
	className,
	...props
}: ChatMessageProps) {
	return (
		<article
			className={cn("flex items-start gap-3 border-none", className)}
			{...props}
		>
			<BotAvatar {...avatar} static bare data-slot="msg-avatar" />
			<div
				data-slot="msg-body"
				className="flex min-w-0 flex-auto flex-col gap-2 border-none [&_p]:m-0 [&>p]:border-none font-[family-name:var(--font-sans)] font-normal text-[14px] leading-[22px] wrap-anywhere"
			>
				<div
					data-slot="msg-meta"
					className="flex items-baseline gap-2 border-none font-[family-name:var(--font-sans)] font-medium text-[13px] leading-5"
				>
					<span className="border-none">{name}</span>
					<time className={time}>{at}</time>
				</div>
				{children}
			</div>
		</article>
	);
}

export type ChatOwnMessageProps = Omit<
	ComponentProps<"article">,
	"children" | "className" | "aria-label"
> & {
	/** Names the message, for example "You, 10:02". */
	"aria-label": string;
	/** The text of the bubble (with `ChatMention` in a team chat). */
	children: ReactNode;
	/** A `ChatQuote` of the message this one answers, above the bubble. */
	quote?: ReactNode;
	/** `ChatThumb` and `ChatAttachment` buttons, above the bubble, in `ChatAttachments`. */
	attachments?: ReactNode;
	/** The time below the bubble, for example "10:02". */
	time?: ReactNode;
	/** It follows another own message directly (`hx-msg--me-cont`). */
	continued?: boolean;
	/** Layout only (margins); the look is fixed. */
	className?: string;
};

/**
 * Your own message on the right: an optional quote and attachments, the bubble and the time.
 * Implements `article.hx-msg--me` (with `hx-msg--me-cont`) and `div.hx-bubble` of
 * `docs/design/bundle.css`; section ChatMessage of `docs/design-system.md`.
 */
export function ChatOwnMessage({
	children,
	quote,
	attachments,
	time: at,
	continued = false,
	className,
	...props
}: ChatOwnMessageProps) {
	return (
		<article
			data-continued={continued || undefined}
			className={cn(
				"flex max-w-[78%] flex-col items-end gap-1.5 self-end border-none mobile:max-w-[88%]",
				continued && "-mt-3.5",
				className,
			)}
			{...props}
		>
			{quote}
			{attachments !== undefined && (
				<ChatAttachments>{attachments}</ChatAttachments>
			)}
			<div
				data-slot="bubble"
				className="rounded-[16px_16px_4px_16px] border-none bg-muted px-3.5 py-[9px] font-[family-name:var(--font-sans)] font-normal text-[14px] leading-[22px]"
			>
				{children}
			</div>
			{at !== undefined && <time className={time}>{at}</time>}
		</article>
	);
}
