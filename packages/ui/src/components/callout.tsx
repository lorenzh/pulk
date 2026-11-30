import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";

/**
 * `info` a neutral explanation (`muted`); `ok` something worked (`state-done-soft`); `warn` a
 * consequence of the choice (`state-waiting-soft`).
 */
export type CalloutVariant = "info" | "ok" | "warn";

export type CalloutProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "title" | "role"
> & {
	variant?: CalloutVariant;
	/** The first sentence, the cause, in `<b>`. */
	title: ReactNode;
	/** The next step. */
	children: ReactNode;
	/** Layout only (width, margins); the look comes from `variant`. */
	className?: string;
};

const variants: Record<CalloutVariant, string> = {
	info: "border-none bg-muted",
	ok: "border border-solid border-[color:color-mix(in_oklch,var(--state-done)_45%,var(--border))] bg-state-done-soft",
	warn: "border border-solid border-[color:color-mix(in_oklch,var(--state-waiting)_45%,var(--border))] bg-state-waiting-soft",
};

/**
 * A note in a form or on a page that explains a consequence: the cause first, in bold, then the
 * next step; announced as a status. Implements `hx-callout` with `hx-callout--info`, `--ok` and
 * `--warn` of `docs/design/bundle.css`; section Callout of `docs/design-system.md`. Not included
 * in this slice: the code block in a callout (`hx-code`, CodeBlock), `hx-alert` (loading failed)
 * and `hx-danger` (danger zone) of the same section.
 */
export function Callout({
	variant = "info",
	title,
	children,
	className,
	...props
}: CalloutProps) {
	return (
		<div
			role="status"
			className={cn(
				"flex flex-col gap-2.5 rounded-lg px-3.5 py-3 font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5",
				variants[variant],
				className,
			)}
			{...props}
		>
			<div className="border-none">
				<b className="border-none font-medium">{title}</b> {children}
			</div>
		</div>
	);
}
