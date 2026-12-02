import type { ComponentProps } from "react";
import { cn } from "../lib/cn.ts";

export type KeysProps = Omit<
	ComponentProps<"span">,
	"children" | "className"
> & {
	/** One entry per key, in the order they are pressed, for example `["⌘", "K"]`. */
	keys: readonly string[];
	/** Layout only (margins, alignment); the look is fixed. */
	className?: string;
};

// .hx-keys: an inline row of key caps with a 3px gap, never shrinking.
const row = "inline-flex flex-none items-center gap-[3px] border-none";

// .hx-kbd: a 20px key cap, at least 20px wide, a thicker line at the bottom, 500 11px/1 in
// `muted-foreground` on `background`.
const cap =
	"inline-grid h-5 min-w-5 place-items-center whitespace-nowrap rounded-[5px] border border-b-2 border-solid border-border bg-background px-[5px] font-[family-name:var(--font-sans)] font-medium text-[11px] leading-none text-muted-foreground";

/**
 * A keyboard shortcut as key caps, one `kbd` per key. Implements `hx-keys` with `hx-kbd` of
 * `docs/design/bundle.css`; section KeyboardShortcuts of `docs/design-system.md` (also used by
 * `SidebarItem`, the command menu and menu rows). The keys are a required prop; the component
 * registers no shortcut.
 */
export function Keys({ keys, className, ...props }: KeysProps) {
	return (
		<span className={cn(row, className)} {...props}>
			{keys.map((key, index) => (
				// Keys may repeat (for example ↑ ↑); their order is fixed.
				// biome-ignore lint/suspicious/noArrayIndexKey: see above
				<kbd key={index} className={cap}>
					{key}
				</kbd>
			))}
		</span>
	);
}
