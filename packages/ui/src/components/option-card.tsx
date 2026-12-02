import { RadioGroup as RadixRadioGroup } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "../lib/cn.ts";

/** One card of an `OptionCard` group. */
export type OptionCardOption = {
	value: string;
	/** The name, in bold, for example "studio-mac". */
	name: ReactNode;
	/** One line of side info, for example "macOS · 3 bots"; for a disabled option its reason. */
	info: ReactNode;
	/** A dot before the text: the machine is `online` or `offline`. */
	dot?: "online" | "offline";
	/** Not selectable: shown faded with its reason in `info`, skipped by the arrow keys. */
	disabled?: boolean;
};

/** `1`: the cards below each other (`hx-options`); `3`: three equal columns (`hx-grid-3`). */
export type OptionCardColumns = 1 | 3;

export type OptionCardProps = {
	/** The id of the visible label that names the group. */
	"aria-labelledby": string;
	options: readonly OptionCardOption[];
	/** The selected value; the page controls it. */
	value: string;
	onValueChange: (value: string) => void;
	columns?: OptionCardColumns;
	/** Layout only (margins). */
	className?: string;
};

// .hx-options (a grid with an 8px gap) and .hx-grid-3 (three equal columns with a 12px gap, one
// column on mobile).
const layouts: Record<OptionCardColumns, string> = {
	1: "grid gap-2 border-none",
	3: "grid grid-cols-[repeat(3,minmax(0,1fr))] gap-3 border-none mobile:grid-cols-[minmax(0,1fr)]",
};

// .hx-option with its hover, checked and disabled rules, and X6: at least 56px on tablet and
// mobile. A disabled card keeps no hover surface (`aria-disabled` wins over `:hover`).
const option =
	"group flex w-full min-w-0 cursor-pointer items-center gap-3 rounded-lg border border-solid border-border bg-card px-3.5 py-3 text-left font-[family-name:var(--font-sans)] font-normal text-[13px] text-foreground leading-5 hover:bg-accent aria-checked:border-primary aria-checked:[box-shadow:inset_0_0_0_1px_var(--primary)] aria-disabled:cursor-not-allowed aria-disabled:bg-transparent aria-disabled:opacity-55 aria-disabled:hover:bg-transparent tablet:min-h-14 mobile:min-h-14";

// .hx-option-text b and span: the name 500, the side info 12/16 muted; both on one line.
const line = "overflow-hidden text-ellipsis whitespace-nowrap border-none";

// .hx-dot: 8px, `state-done` when online, a ring in `muted-foreground` when offline.
const dots: Record<NonNullable<OptionCardOption["dot"]>, string> = {
	online: "bg-state-done",
	offline:
		"bg-transparent [box-shadow:inset_0_0_0_1.5px_var(--muted-foreground)]",
};

/**
 * A choice among a few things with a description (machine, harness): cards with a radio circle,
 * one is selected. Implements `hx-options` (`hx-grid-3`) with `hx-option`, `hx-option-text`,
 * `hx-dot` and `hx-radio` of `docs/design/bundle.css` on Radix RadioGroup; section OptionCard of
 * `docs/design-system.md`. The group is named by the page's label (`aria-labelledby`) and is one
 * tab stop; the arrow keys move and select within it and skip a disabled option. The value is
 * controlled by the page (`value`, `onValueChange`). A disabled option carries
 * `aria-disabled="true"` and stays visible, faded, with its reason as side info. `columns={3}`
 * sets three equal columns, below each other on mobile; on tablet and mobile a card is at least
 * 56px high. Every text is a prop.
 */
export function OptionCard({
	options,
	value,
	onValueChange,
	columns = 1,
	className,
	...name
}: OptionCardProps) {
	return (
		<RadixRadioGroup.Root
			{...name}
			value={value}
			onValueChange={onValueChange}
			className={cn(layouts[columns], className)}
		>
			{options.map((item) => (
				<RadixRadioGroup.Item
					key={item.value}
					value={item.value}
					disabled={item.disabled}
					aria-disabled={item.disabled || undefined}
					className={option}
				>
					{item.dot && (
						<span
							aria-hidden="true"
							data-on={item.dot === "online"}
							className={cn(
								"size-2 flex-none rounded-[50%] border-none",
								dots[item.dot],
							)}
						/>
					)}
					<span
						data-slot="option-text"
						className="flex min-w-0 flex-auto flex-col border-none"
					>
						<b className={cn(line, "font-medium")}>{item.name}</b>
						<span
							className={cn(
								line,
								"text-[12px] text-muted-foreground leading-4",
							)}
						>
							{item.info}
						</span>
					</span>
					<span
						aria-hidden="true"
						data-slot="option-radio"
						className="size-4 flex-none rounded-[50%] border-[1.5px] border-solid border-input group-aria-checked:border-primary group-aria-checked:[background:radial-gradient(circle,var(--primary)_0_3.5px,transparent_4px)]"
					/>
				</RadixRadioGroup.Item>
			))}
		</RadixRadioGroup.Root>
	);
}
