import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";

export type ButtonVariant =
	| "default"
	| "secondary"
	| "outline"
	| "ghost"
	| "destructive";

export type ButtonSize = "sm" | "default" | "lg";

type ButtonBaseProps = Omit<
	ComponentProps<"button">,
	"children" | "aria-label"
> & {
	variant?: ButtonVariant;
	size?: ButtonSize;
	/** Layout only (width, margins, flex); the look comes from `variant` and `size`. */
	className?: string;
	children: ReactNode;
};

/** A button with a visible text: the text in `children` is its accessible name. */
export type ButtonTextProps = ButtonBaseProps & {
	icon?: false;
	"aria-label"?: string;
};

/** A square icon button (`hx-btn--icon`): it has no visible text, so it needs `aria-label`. */
export type ButtonIconProps = ButtonBaseProps & {
	icon: true;
	"aria-label": string;
};

export type ButtonProps = ButtonTextProps | ButtonIconProps;

// .hx-btn, its :disabled rule and G1 of docs/design-system.md (44px on tablet and mobile). The
// font family is var(--font-sans) as in bundle.css: the utility font-sans writes the list
// literally, and Bun's CSS bundler widens its system-ui into further fallback fonts.
const base =
	"inline-flex items-center justify-center gap-1.5 rounded-md border border-solid border-transparent bg-primary font-[family-name:var(--font-sans)] font-medium text-primary-foreground no-underline whitespace-nowrap cursor-pointer select-none transition-[background-color,border-color,opacity] duration-[120ms] motion-reduce:transition-none hover:opacity-90 disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground tablet:h-11 mobile:h-11";

const variants: Record<ButtonVariant, string> = {
	default: "",
	secondary: "bg-secondary text-secondary-foreground",
	outline:
		"border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground hover:opacity-100 disabled:bg-transparent disabled:text-foreground disabled:opacity-50",
	ghost:
		"bg-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground hover:opacity-100 aria-pressed:bg-accent aria-pressed:text-accent-foreground aria-pressed:opacity-100 disabled:border-transparent disabled:bg-transparent disabled:text-foreground disabled:opacity-50",
	destructive: "bg-destructive text-destructive-foreground",
};

// Font size before line height: tailwind-merge drops a leading-* that precedes a text size.
const sizes: Record<ButtonSize, string> = {
	sm: "h-7 px-2.5 text-[12px] leading-5",
	default: "h-8 px-3 text-[13px] leading-5",
	lg: "h-9 px-4 text-[14px] leading-5",
};

const iconSizes: Record<ButtonSize, string> = {
	sm: "w-7 px-0",
	default: "w-8 px-0",
	lg: "w-9 px-0",
};

/**
 * Triggers an action. Implements `hx-btn` with its variants (`hx-btn--secondary`, `--outline`,
 * `--ghost`, `--destructive`), sizes (`hx-btn--sm`, `--lg`) and the icon form (`hx-btn--icon`)
 * of `docs/design/bundle.css`; section Button of `docs/design-system.md`. On tablet and mobile
 * (`data-device` on an ancestor) every button is 44px high and an icon button 44px wide (G1).
 * Not included in this slice: the busy form (`hx-btn--busy` with `hx-loader` before the text).
 */
export function Button({
	variant = "default",
	size = "default",
	icon = false,
	type = "button",
	className,
	...props
}: ButtonProps) {
	return (
		<button
			type={type}
			className={cn(
				base,
				sizes[size],
				variants[variant],
				icon && iconSizes[size],
				icon && "tablet:w-11 mobile:w-11",
				className,
			)}
			{...props}
		/>
	);
}
