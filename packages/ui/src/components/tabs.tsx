import { Tabs as RadixTabs } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "../lib/cn.ts";

/** One view of a `Tabs`: the value it reports, the text of its tab and its panel. */
export type TabsItem = { value: string; label: ReactNode; content: ReactNode };

/** `segment`: the switch on `muted` (`hx-tabs`); `line`: text tabs (`hx-tabs--line`). */
export type TabsVariant = "segment" | "line";

export type TabsProps = Omit<
	RadixTabs.TabsProps,
	"children" | "className" | "orientation" | "dir" | "asChild"
> & {
	items: readonly TabsItem[];
	variant?: TabsVariant;
	/** Names the tab list where no visible heading does ("View"). */
	label?: string;
	/** Layout only (width, margins, flex). */
	className?: string;
};

// .hx-tabs and .hx-tabs--line of docs/design/bundle.css.
const lists: Record<TabsVariant, string> = {
	segment:
		"inline-flex items-center gap-0.5 p-0.5 rounded-md border-none bg-muted",
	line: "flex items-center gap-4 border-none",
};

// .hx-tab, its hover and selected rules; 44px high on tablet and mobile (G1). The focus ring is
// the global one of the base layer. The selected stroke of a segment tab is a box shadow, as in
// bundle.css, written as an arbitrary property: the shadow-* utility adds Tailwind's empty ring
// shadows in front of it.
const tab =
	"h-[26px] px-2.5 rounded-sm bg-transparent font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground whitespace-nowrap cursor-pointer hover:text-foreground aria-selected:font-medium aria-selected:text-foreground tablet:h-11 mobile:h-11";

// .hx-tabs--line .hx-tab: no padding, no radius and a 1.5px stroke below, in `foreground` when
// selected. Only the bottom border is drawn, as `border: 0` and `border-bottom` in bundle.css.
const tabs: Record<TabsVariant, string> = {
	segment:
		"border-none aria-selected:bg-background aria-selected:[box-shadow:0_0_0_1px_var(--border)]",
	line: "h-8 p-0 rounded-none text-[13px] [border-style:none_none_solid] [border-width:0_0_1.5px] border-b-transparent aria-selected:border-b-foreground",
};

/**
 * Switches between views of the same thing. Implements `hx-tabs`, `hx-tabs--line` and `hx-tab`
 * of `docs/design/bundle.css` on Radix Tabs; section Tabs of `docs/design-system.md`. The list
 * is one tab stop; the arrow keys move between the tabs and select them, Home and End jump to
 * the first and the last tab. `aria-selected` announces the selected tab, which names its panel.
 * Without `value` or `defaultValue` the first tab is selected. Not included in this slice: the
 * filters under "Needs you" (`hx-need-tabs`, section NeedCard).
 */
export function Tabs({
	items,
	variant = "segment",
	label,
	className,
	value,
	defaultValue,
	...props
}: TabsProps) {
	const initial =
		value === undefined ? (defaultValue ?? items[0]?.value) : undefined;
	return (
		<RadixTabs.Root
			{...props}
			value={value}
			defaultValue={initial}
			className={className}
		>
			<RadixTabs.List aria-label={label} className={lists[variant]}>
				{items.map((item) => (
					<RadixTabs.Trigger
						key={item.value}
						value={item.value}
						className={cn(tab, tabs[variant])}
					>
						{item.label}
					</RadixTabs.Trigger>
				))}
			</RadixTabs.List>
			{items.map((item) => (
				<RadixTabs.Content
					key={item.value}
					value={item.value}
					className="border-none"
				>
					{item.content}
				</RadixTabs.Content>
			))}
		</RadixTabs.Root>
	);
}
