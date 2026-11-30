import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import { markMotion } from "./state-mark.tsx";

/** `default` 12px, `md` 24px, `lg` 48px. */
export type LoaderSize = "default" | "md" | "lg";

export type LoaderProps = Omit<
	ComponentProps<"span">,
	"children" | "className" | "role"
> & {
	size?: LoaderSize;
	/** The word next to the loader ("Loading history …"); it is announced as the status. */
	children: ReactNode;
	/** Layout only (margins, alignment); the look comes from `size`. */
	className?: string;
};

// .hx-loader: --k scales the box and every step of the loop (keyframes in state-mark.tsx).
const sizes: Record<LoaderSize, string> = {
	default: "[--k:1] size-3",
	md: "[--k:2] size-6",
	lg: "[--k:4] size-12",
};

// .hx-loader::before walks through the states in 6 s; with prefers-reduced-motion an open arc in
// state-working stands still (its four border colours set at once, as in state-mark.tsx).
const loop =
	"inline-grid flex-none place-items-center border-none before:block before:size-[calc(9px*var(--k))] before:rounded-[50%] before:[background:var(--state-idle)] before:[animation:pulk-loader_6s_ease-in-out_infinite] motion-reduce:before:[animation:none]! motion-reduce:before:[background:none]! motion-reduce:before:box-border motion-reduce:before:[border-width:calc(1.5px*var(--k))]! motion-reduce:before:[border-style:solid]! motion-reduce:before:[border-color:var(--state-working)_transparent_var(--state-working)_var(--state-working)]!";

/**
 * The loading indicator: a mark that walks through the bot states, with its word next to it,
 * announced as a status (`role="status"`). Implements `hx-loader` with `hx-loader--md` and
 * `--lg` of `docs/design/bundle.css`, in `hx-state`; section Loader of `docs/design-system.md`.
 * The word is `children`. Not included in this slice: the loader in a busy button
 * (`hx-btn--busy`), the mark of an unknown state (that is `StateMark` and `BotAvatar` with
 * `loading`) and the skeletons `hx-skel` and `hx-skel-section`.
 */
export function Loader({
	size = "default",
	className,
	children,
	...props
}: LoaderProps) {
	return (
		<span
			role="status"
			className={cn(
				"inline-flex items-center gap-1.5 whitespace-nowrap border-none font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground",
				className,
			)}
			{...props}
		>
			{markMotion}
			<span aria-hidden="true" className={cn(loop, sizes[size])} />
			{children}
		</span>
	);
}
