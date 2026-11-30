import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";

/** `row`: side by side, wrapping; `stack`: below each other over the full width (suggestions). */
export type EmptyStateActionsLayout = "row" | "stack";

/** `start` everywhere; `center` only for "Needs you". */
export type EmptyStateAlign = "start" | "center";

export type EmptyStateProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "title"
> & {
	/** Names the state (`hx-empty-title`, a level-2 heading). */
	title: ReactNode;
	/** One sentence with the next step (`hx-empty-text`). */
	children: ReactNode;
	/** A `BotAvatar` in `xl` above the title (`hx-empty-media`). */
	media?: ReactNode;
	/** Buttons (`hx-empty-actions`), at most one primary. */
	actions?: ReactNode;
	actionsLayout?: EmptyStateActionsLayout;
	align?: EmptyStateAlign;
	/** Layout only (width, margins); the look is fixed. */
	className?: string;
};

// .hx-empty-actions--stack .hx-btn and its refinement after G1: the buttons wrap their text, so
// they grow from 36px (44px on tablet and mobile) instead of having a fixed height. Height,
// alignment and wrapping are important: `[&>*]` has the specificity of the button's own
// utilities (`h-8`, `tablet:h-11`, `justify-center`, `whitespace-nowrap`), whose order in the
// stylesheet would otherwise decide.
const stack =
	"flex-col self-stretch [&>*]:h-auto! [&>*]:min-h-9 [&>*]:justify-start! [&>*]:py-2 [&>*]:text-left [&>*]:whitespace-normal! tablet:[&>*]:min-h-11 mobile:[&>*]:min-h-11";

/**
 * What a page shows while it holds nothing: optional media, a title, one sentence and optional
 * actions. Implements `hx-empty` with its parts `hx-empty-media`, `hx-empty-body`
 * (`hx-empty-title`, `hx-empty-text`) and `hx-empty-actions` (with `hx-empty-actions--stack`),
 * and `hx-empty--center` of `docs/design/bundle.css`; section EmptyState of
 * `docs/design-system.md`. Not included in this slice: the state mark at double size in the media
 * (`.hx-empty-media > .hx-mark`) and the empty chat list around it (`hx-chat-list--empty`).
 */
export function EmptyState({
	title,
	children,
	media,
	actions,
	actionsLayout = "row",
	align = "start",
	className,
	...props
}: EmptyStateProps) {
	return (
		<div
			className={cn(
				"flex max-w-[520px] flex-col items-start gap-3 border-none px-0 py-10",
				align === "center" && "max-w-none items-center py-[72px] text-center",
				className,
			)}
			{...props}
		>
			{media !== undefined && (
				<div className="grid min-h-6 min-w-6 place-items-center border-none">
					{media}
				</div>
			)}
			<div className="flex flex-col gap-1 border-none">
				<h2 className="m-0 border-none font-[family-name:var(--font-sans)] font-medium text-[18px] leading-[26px]">
					{title}
				</h2>
				<p className="m-0 border-none font-[family-name:var(--font-sans)] font-normal text-[14px] leading-[22px] text-muted-foreground">
					{children}
				</p>
			</div>
			{actions !== undefined && (
				<div
					className={cn(
						"flex flex-wrap gap-2 border-none",
						actionsLayout === "stack" && stack,
					)}
				>
					{actions}
				</div>
			)}
		</div>
	);
}
