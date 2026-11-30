import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";

/**
 * `default` neutral on `secondary` (counters, labels); `outline` for harness and model names;
 * the soft variants for harness states in lists; the filled variants `primary`, `destructive`,
 * `success`, `warning`, `info` at most once per view.
 */
export type BadgeVariant =
	| "default"
	| "primary"
	| "outline"
	| "destructive"
	| "success"
	| "warning"
	| "info"
	| "warn-soft"
	| "info-soft"
	| "ok-soft";

export type BadgeProps = Omit<
	ComponentProps<"span">,
	"children" | "className"
> & {
	variant?: BadgeVariant;
	/** Mono font, for model names (`hx-badge--mono`). */
	mono?: boolean;
	/** The words of the badge; they carry the meaning, never the colour alone. */
	children: ReactNode;
	/** Layout only (margins, alignment); the look comes from `variant` and `mono`. */
	className?: string;
};

// .hx-badge. Font size before line height: tailwind-merge drops a leading-* that precedes a
// text size.
const base =
	"inline-flex h-5 items-center gap-1.5 whitespace-nowrap rounded-sm border border-solid border-transparent bg-secondary px-2 font-[family-name:var(--font-sans)] font-medium text-[12px] leading-4 text-secondary-foreground";

const variants: Record<BadgeVariant, string> = {
	default: "",
	primary: "bg-primary text-primary-foreground",
	outline: "border-border bg-transparent text-muted-foreground",
	destructive: "bg-destructive text-destructive-foreground",
	success: "bg-success text-success-foreground",
	warning: "bg-warning text-warning-foreground",
	info: "bg-info text-info-foreground",
	"warn-soft":
		"border-[color:color-mix(in_oklch,var(--state-waiting)_45%,var(--border))] bg-state-waiting-soft text-foreground",
	"info-soft":
		"border-[color:color-mix(in_oklch,var(--primary)_45%,var(--border))] bg-transparent text-primary",
	"ok-soft":
		"border-[color:color-mix(in_oklch,var(--state-done)_45%,var(--border))] bg-state-done-soft text-foreground",
};

/**
 * Status or a label in one or two words. Implements `hx-badge` with its variants
 * (`hx-badge--primary`, `--outline`, `--destructive`, `--success`, `--warning`, `--info`,
 * `--warn-soft`, `--info-soft`, `--ok-soft`) and `hx-badge--mono` of `docs/design/bundle.css`;
 * section Badge of `docs/design-system.md`. A bot state is not a badge but a `StateMark`
 * (`hx-state`). Not included in this slice: `hx-count`, the counter of the navigation.
 */
export function Badge({
	variant = "default",
	mono = false,
	className,
	...props
}: BadgeProps) {
	return (
		<span
			className={cn(
				base,
				variants[variant],
				mono && "font-[family-name:var(--font-mono)] font-normal",
				className,
			)}
			{...props}
		/>
	);
}
