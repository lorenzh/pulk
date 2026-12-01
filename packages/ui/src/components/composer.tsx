import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import { Badge } from "./badge.tsx";
import { Button } from "./button.tsx";
import { Icon } from "./icon.tsx";
import { type BotState, markClassName, markMotion } from "./state-mark.tsx";

/** `bot`: the foot of a bot chat; `team`: the foot of a team chat (`hx-chat-foot--team`). */
export type ComposerFootVariant = "bot" | "team";

export type ComposerFootProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** `team` keeps more room at the bottom on desktop and tablet, as a team has no meter. */
	variant?: ComposerFootVariant;
	/** `ComposerStatus` (optional), `Composer` and `ComposerMeter` (not in a team chat). */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

// .hx-chat-foot: padding 0 24px 12px (phone 0 16px 16px); --team 24px at the bottom (phone 16px).
const feet: Record<ComposerFootVariant, string> = {
	bot: "pb-3",
	team: "pb-6 mobile:pb-4",
};

/**
 * The chat input at the foot of the history: a centred column of at most 800px with the status
 * line, the composer and the context meter. Implements `div.hx-chat-foot` (with
 * `hx-chat-foot--team`) and its `div.hx-chat-foot-col` of `docs/design/bundle.css`; section
 * Composer of `docs/design-system.md`.
 */
export function ComposerFoot({
	variant = "bot",
	children,
	className,
	...props
}: ComposerFootProps) {
	return (
		<div
			className={cn(
				"flex flex-none flex-col border-none px-6 mobile:px-4 mobile:pb-4",
				feet[variant],
				className,
			)}
			{...props}
		>
			<div
				data-slot="foot-col"
				className="mx-auto flex w-full max-w-[800px] flex-col border-none"
			>
				{children}
			</div>
		</div>
	);
}

/** The Stop button of the status line: its text and the action it reports. */
export type ComposerStop = { label: string; onStop: () => void };

export type ComposerStatusProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "role"
> & {
	/** The bot state its mark shows; the state word stands in the chat head, not here. */
	state: BotState;
	/** The current step, for example "Editing src/routes/public.ts"; shortens with "…". */
	children: ReactNode;
	/** The words of an outline badge after the text, for example "1 queued". */
	badge?: ReactNode;
	/** Stop on the right (outline, small, with the `stop` icon at 10px); none in a team chat. */
	stop?: ComposerStop;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * What the bot does right now, above the composer: the state mark, the text that fills the line
 * and shortens with "…", an optional outline badge and Stop. Implements
 * `div.hx-chat-status[role=status]` with `span.hx-chat-status-text` of `docs/design/bundle.css`;
 * section Composer of `docs/design-system.md`.
 */
export function ComposerStatus({
	state,
	children,
	badge,
	stop,
	className,
	...props
}: ComposerStatusProps) {
	return (
		<div
			role="status"
			data-slot="chat-status"
			className={cn(
				"flex min-h-9 items-center gap-2.5 rounded-t-lg border border-border border-solid bg-card [border-bottom:0] px-3 py-1.5 font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5",
				className,
			)}
			{...props}
		>
			{markMotion}
			<span
				aria-hidden="true"
				data-slot="status-mark"
				data-state={state}
				className={markClassName(state)}
			/>
			<span
				data-slot="status-text"
				className="min-w-0 flex-auto overflow-hidden text-ellipsis whitespace-nowrap border-none"
			>
				{children}
			</span>
			{badge !== undefined && (
				<Badge data-slot="status-badge" variant="outline">
					{badge}
				</Badge>
			)}
			{stop && (
				<Button
					data-slot="stop"
					variant="outline"
					size="sm"
					onClick={stop.onStop}
				>
					<Icon name="stop" size={10} />
					{stop.label}
				</Button>
			)}
		</div>
	);
}

export type ComposerProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/**
	 * Top to bottom: an optional `ComposerReply` and the attachments (`ChatAttachments` with
	 * `ComposerChip`s), `ComposerRow`, and `ComposerTools` (desktop and tablet).
	 */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The box of the composer: a bordered column with the reply line, the attachments, the row with
 * the field and the tools. Below a status line its top corners are square. Implements
 * `div.hx-composer` of `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function Composer({ className, ...props }: ComposerProps) {
	return (
		<div
			data-slot="composer"
			className={cn(
				"relative flex flex-col gap-2 rounded-lg border border-border border-solid bg-background p-2 mobile:gap-1 [[data-slot=chat-status]+&]:rounded-t-none",
				className,
			)}
			{...props}
		/>
	);
}

export type ComposerRowProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** `ComposerAttach` and `ComposerField`; on the phone also `ComposerSend` (`icon`). */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The row of the attach button and the field, aligned at the top (6px gap); on the phone aligned
 * at the bottom (4px gap), with Send at its end. Implements `div.hx-composer-row` of
 * `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function ComposerRow({ className, ...props }: ComposerRowProps) {
	return (
		<div
			className={cn(
				"flex items-start gap-1.5 border-none mobile:items-end mobile:gap-1",
				className,
			)}
			{...props}
		/>
	);
}

export type ComposerFieldProps = Omit<
	ComponentProps<"textarea">,
	"className" | "aria-label" | "placeholder" | "children"
> & {
	/** Names the field, for example "Message Builder". */
	"aria-label": string;
	/** Names the recipient, for example "Message Builder … type / for commands and skills". */
	placeholder: string;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The text field of the composer: two rows by default (`rows`), at least 32px high, 44px on
 * tablet and phone, without a border or focus ring of its own. Implements
 * `textarea.hx-composer-input` of `docs/design/bundle.css`; section Composer of
 * `docs/design-system.md`. It is the slot of the field: Enter, Shift+Enter and the lists after
 * `/` and `@` are not part of it yet.
 */
export function ComposerField({
	rows = 2,
	className,
	...props
}: ComposerFieldProps) {
	return (
		<textarea
			rows={rows}
			className={cn(
				"min-h-8 min-w-0 flex-auto resize-none bg-transparent [border:0] px-1 py-[5px] font-[family-name:var(--font-sans)] font-normal text-[14px] text-foreground leading-[22px] [outline:0] placeholder:text-muted-foreground placeholder:opacity-100 tablet:min-h-11 mobile:min-h-11 mobile:py-[11px]",
				className,
			)}
			{...props}
		/>
	);
}

export type ComposerToolsProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** `ComposerBar` in a bot chat, `ComposerHint` in a team chat. */
	children?: ReactNode;
	/** `ComposerSend`, on the right of the line (desktop and tablet). */
	send?: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The line below the field: the pickers (or the hint of a team chat) and Send on the right.
 * Implements `div.hx-composer-tools` with the spacer `span.hx-grow` before Send of
 * `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function ComposerTools({
	children,
	send,
	className,
	...props
}: ComposerToolsProps) {
	return (
		<div
			className={cn("flex min-w-0 items-center gap-2 border-none", className)}
			{...props}
		>
			{children}
			{send !== undefined && (
				<>
					<span className="min-w-0 flex-[1_1_0] border-none" />
					{send}
				</>
			)}
		</div>
	);
}

export type ComposerBarProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** The `ComposerPicker`s; on the phone the inline `ComposerMeter` as the last child. */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The pickers in a row with a 2px gap, moved 4px to the left. Implements `div.hx-composer-bar`
 * of `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function ComposerBar({ className, ...props }: ComposerBarProps) {
	return (
		<div
			className={cn(
				"-ml-1 flex min-w-0 items-center gap-0.5 border-none",
				className,
			)}
			{...props}
		/>
	);
}

export type ComposerHintProps = Omit<
	ComponentProps<"span">,
	"children" | "className"
> & {
	/** For example "Enter sends · Shift+Enter for a new line". */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The hint below the field of a team chat, in place of the pickers: 12/16 in
 * `muted-foreground`. Implements `span.hx-hint` of `docs/design/bundle.css` in
 * `hx-composer-tools`; section Composer of `docs/design-system.md` (execution decision E16).
 */
export function ComposerHint({ className, ...props }: ComposerHintProps) {
	return (
		<span
			className={cn(
				"border-none text-[12px] text-muted-foreground leading-4",
				className,
			)}
			{...props}
		/>
	);
}

/** `text`: the label with the send icon (desktop and tablet); `icon`: the icon only (phone). */
export type ComposerSendVariant = "text" | "icon";

export type ComposerSendProps = Omit<
	ComponentProps<"button">,
	"children" | "className" | "aria-label" | "onClick" | "type"
> & {
	/** "Send": the visible text, or the accessible name of the icon form. */
	label: string;
	variant?: ComposerSendVariant;
	/** Reports a click on Send. */
	onSend?: () => void;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * Send: the one primary action of the composer, small, with the `send` icon after the text and
 * an 8px gap; icon only on the phone. Implements `button.hx-btn.hx-composer-send` of
 * `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function ComposerSend({
	label,
	variant = "text",
	onSend,
	className,
	...props
}: ComposerSendProps) {
	const send = <Icon name="send" size={16} />;
	return variant === "icon" ? (
		<Button
			icon
			size="sm"
			aria-label={label}
			onClick={onSend}
			className={cn("gap-2", className)}
			{...props}
		>
			{send}
		</Button>
	) : (
		<Button
			size="sm"
			onClick={onSend}
			className={cn("gap-2", className)}
			{...props}
		>
			{label}
			{send}
		</Button>
	);
}

/** `default`: below the composer; `inline`: the last child of the bar on the phone. */
export type ComposerMeterVariant = "default" | "inline";

export type ComposerMeterProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "role" | "aria-label"
> & {
	/** The share of the context in use, 0 to 100. */
	value: number;
	/** For example "Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %." */
	"aria-label": string;
	/** The value text, for example "Context 38 % · 76k / 200k" or "38 %". */
	children: ReactNode;
	variant?: ComposerMeterVariant;
	/** Layout only; the look is fixed. */
	className?: string;
};

// The share at which the session restarts and hands over to itself (section Composer).
const limit = 60;

const meters: Record<ComposerMeterVariant, { ctx: string; bar: string }> = {
	// .hx-composer-ctx: on the right, 10px gap, padding 8px 4px 0; .hx-meter 120×4.
	default: { ctx: "justify-end gap-2.5 px-1 pt-2", bar: "w-[120px]" },
	// .hx-composer-ctx--inline: on the right of the bar, 6px gap; .hx-meter--sm 28px.
	inline: { ctx: "ml-auto flex-none justify-end gap-1.5 pr-1", bar: "w-7" },
};

/**
 * How much of the context the session uses: a bar with the share and, below the composer, the
 * limit at 60 %, then the value text in mono 12/16. Implements `div.hx-composer-ctx[role=meter]`
 * (with `hx-composer-ctx--inline`) and `span.hx-meter` (with `hx-meter--sm`), `hx-meter-fill` and
 * `hx-meter-limit` of `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function ComposerMeter({
	value,
	children,
	variant = "default",
	className,
	...props
}: ComposerMeterProps) {
	const meter = meters[variant];
	return (
		// The meter of section Composer: a styled bar plus the value text in one element that
		// carries the value; a native <meter> cannot hold the text or take the bar's look.
		// biome-ignore lint/a11y/useSemanticElements: see above
		<div
			role="meter"
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={value}
			className={cn(
				"flex items-center whitespace-nowrap border-none font-[family-name:var(--font-mono)] font-normal text-[12px] text-muted-foreground leading-4",
				meter.ctx,
				className,
			)}
			{...props}
		>
			<span
				aria-hidden="true"
				data-slot="meter"
				className={cn(
					"relative block h-1 overflow-hidden rounded-[2px] border-none bg-muted",
					meter.bar,
				)}
			>
				<span
					data-slot="meter-fill"
					style={{ width: `${value}%` }}
					className="absolute top-0 bottom-0 left-0 rounded-[2px] border-none bg-muted-foreground"
				/>
				{variant === "default" && (
					<span
						data-slot="meter-limit"
						style={{ left: `${limit}%` }}
						className="absolute top-0 bottom-0 w-px border-none bg-input"
					/>
				)}
			</span>
			<span data-slot="meter-value" className="border-none">
				{children}
			</span>
		</div>
	);
}
