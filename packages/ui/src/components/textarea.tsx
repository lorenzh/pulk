import type { ComponentProps } from "react";
import { cn } from "../lib/cn.ts";
import { controlBase, useFieldControl } from "./field.tsx";

export type TextareaProps = Omit<ComponentProps<"textarea">, "className"> & {
	/** Mono font for file content such as AGENTS.md (`hx-textarea--mono`). */
	mono?: boolean;
	/** Layout only (width, margins, flex); the look comes from the component. */
	className?: string;
};

// .hx-textarea of docs/design/bundle.css: grows with its rows from 72px, 6px 10px padding,
// resizes vertically; its placeholder and aria-invalid rules. On tablet and mobile only the
// font grows to 16px (G1), the height stays.
const textarea =
	"block h-auto min-h-[72px] py-1.5 resize-y placeholder:text-muted-foreground placeholder:opacity-100 aria-invalid:border-destructive";

// Font size before line height: tailwind-merge drops a leading-* that precedes a text size.
const mono = "font-[family-name:var(--font-mono)] text-[12px] leading-5";

/**
 * Multi-line text, such as the role of a bot. Implements `hx-textarea` and `hx-textarea--mono`
 * of `docs/design/bundle.css`; section Textarea of `docs/design-system.md`. It stands in a
 * `Field`, which gives it its name, description and `aria-invalid`.
 */
export function Textarea({
	mono: isMono = false,
	className,
	...props
}: TextareaProps) {
	const aria = useFieldControl(props);
	return (
		<textarea
			{...props}
			{...aria}
			className={cn(controlBase, textarea, isMono && mono, className)}
		/>
	);
}
