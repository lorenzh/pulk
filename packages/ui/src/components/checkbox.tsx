import { Checkbox as RadixCheckbox } from "radix-ui";
import { type ComponentProps, type ReactNode, useId } from "react";
import { cn } from "../lib/cn.ts";

export type CheckboxVariant = "plain" | "row";

type CheckboxBaseProps = Omit<
	ComponentProps<typeof RadixCheckbox.Root>,
	| "children"
	| "className"
	| "asChild"
	| "checked"
	| "defaultChecked"
	| "onCheckedChange"
> & {
	checked?: boolean;
	defaultChecked?: boolean;
	onCheckedChange?: (checked: boolean) => void;
	/** Layout only (width, margins, flex); the look comes from `variant`. */
	className?: string;
	/** The visible label; it names the checkbox. */
	children: ReactNode;
};

/** A single checkbox with its sentence, such as a consent (`hx-check`). */
export type CheckboxPlainProps = CheckboxBaseProps & {
	variant?: "plain";
	hint?: never;
};

/** A row of a bordered list (`hx-check-row`), with side info in `hint` as its description. */
export type CheckboxRowProps = CheckboxBaseProps & {
	variant: "row";
	hint?: ReactNode;
};

export type CheckboxProps = CheckboxPlainProps | CheckboxRowProps;

// Shared by both forms: a button with role=checkbox.
const base =
	"group w-full p-0 bg-transparent text-inherit text-left cursor-pointer font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5";

// .hx-check: the box at the top of the first line; at least 44px high on tablet and mobile (G1).
// `[border:0]` as in bundle.css, because Tailwind's preflight leaves a solid border style
// behind border-0.
const plain =
	"flex items-start gap-2.5 [border:0] tablet:min-h-11 mobile:min-h-11";

// .hx-item.hx-check-row: a 52px row with a line on top (`border: 0; border-top: 1px solid`),
// rounded at the ends of the list. Width and style per side, because Tailwind sorts the
// arbitrary `border` after `border-top`.
const row =
	"flex items-center gap-3 min-h-[52px] py-2.5 px-3.5 [border-style:solid_none_none] [border-width:1px_0_0] [border-top-color:var(--border)] first:[border-top:0] first:rounded-t-lg last:rounded-b-lg hover:bg-accent";

// .hx-checkbox: an 18px box in `input`; checked in `primary` with a check mark in
// `primary-foreground` (`[aria-checked="true"] > .hx-checkbox` and its ::after).
const box =
	"flex-none grid place-items-center size-[18px] [border:1.5px_solid_var(--input)] rounded-[4px] group-aria-checked:bg-primary group-aria-checked:border-primary group-aria-checked:after:content-[''] group-aria-checked:after:w-[9px] group-aria-checked:after:h-[5px] group-aria-checked:after:[border-left:2px_solid_var(--primary-foreground)] group-aria-checked:after:[border-bottom:2px_solid_var(--primary-foreground)] group-aria-checked:after:[transform:translateY(-1px)_rotate(-45deg)]";

/**
 * A choice that applies with "Save": a consent or one of several choices. Implements
 * `hx-check`, `hx-checkbox` and `hx-check-row` of `docs/design/bundle.css` on Radix Checkbox;
 * section Checkbox of `docs/design-system.md`. Space toggles it; `aria-checked` announces the
 * state. A row stands in a bordered list. Not included in this slice: that list (`hx-items`)
 * and the base of its rows (`hx-item`), which belong to ItemList.
 */
export function Checkbox({
	variant = "plain",
	hint,
	className,
	children,
	onCheckedChange,
	...props
}: CheckboxProps) {
	const id = useId();
	const isRow = variant === "row";
	const nameId = `${id}-name`;
	const hintId = `${id}-hint`;
	const hasHint = isRow && hint !== undefined && hint !== null;
	return (
		<RadixCheckbox.Root
			aria-labelledby={isRow ? nameId : undefined}
			aria-describedby={hasHint ? hintId : undefined}
			{...props}
			onCheckedChange={(state) => onCheckedChange?.(state === true)}
			className={cn(base, isRow ? row : plain, className)}
		>
			<span aria-hidden="true" className={cn(box, !isRow && "mt-px")} />
			{isRow ? (
				<>
					<span id={nameId} className="min-w-0 flex-1">
						{children}
					</span>
					{hasHint && (
						<span
							id={hintId}
							className="border-none text-[12px] leading-4 text-muted-foreground"
						>
							{hint}
						</span>
					)}
				</>
			) : (
				<span>{children}</span>
			)}
		</RadixCheckbox.Root>
	);
}
