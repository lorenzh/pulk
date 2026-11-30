import type { ComponentProps } from "react";
import { cn } from "../lib/cn.ts";
import { controlBase, useFieldControl } from "./field.tsx";

export type InputProps = Omit<ComponentProps<"input">, "className"> & {
	/** Mono font for paths, handles, IDs, codes and commands (`hx-input--mono`). */
	mono?: boolean;
	/** Layout only (width, margins, flex); the look comes from the component. */
	className?: string;
};

// .hx-input of docs/design/bundle.css, its placeholder and aria-invalid rules, and the device
// rule: 44px high on tablet and mobile (G1).
const input =
	"placeholder:text-muted-foreground placeholder:opacity-100 aria-invalid:border-destructive tablet:h-11 mobile:h-11";

// Font size before line height: tailwind-merge drops a leading-* that precedes a text size.
const mono = "font-[family-name:var(--font-mono)] text-[12px] leading-5";

/**
 * A single-line text field. Implements `hx-input` and `hx-input--mono` of
 * `docs/design/bundle.css`; section Input of `docs/design-system.md`. It stands in a `Field`,
 * which gives it its name, description and `aria-invalid`.
 */
export function Input({
	mono: isMono = false,
	className,
	...props
}: InputProps) {
	const aria = useFieldControl(props);
	return (
		<input
			{...props}
			{...aria}
			className={cn(controlBase, input, isMono && mono, className)}
		/>
	);
}
