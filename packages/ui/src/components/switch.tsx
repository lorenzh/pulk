import { Switch as RadixSwitch } from "radix-ui";
import { type ComponentProps, type ReactNode, useId, useState } from "react";
import { cn } from "../lib/cn.ts";

export type SwitchProps = Omit<
	ComponentProps<typeof RadixSwitch.Root>,
	"children" | "className" | "asChild"
> & {
	/**
	 * The visible label on the left of the row; it names the switch unless `aria-label` names
	 * the whole sentence ("Builder may use GitHub").
	 */
	label: ReactNode;
	/** The state words ("on", "off") shown before the switch where the context does not say it. */
	stateLabels?: { on: ReactNode; off: ReactNode };
	/** Layout only (width, margins, flex) of the row. */
	className?: string;
};

// .hx-switch-row: label left, switch right; at least 44px high on tablet and mobile (G1).
const row =
	"flex items-center justify-between gap-4 min-h-8 border-none text-[13px] tablet:min-h-11 mobile:min-h-11";

// .hx-switch-state
const state =
	"min-w-[22px] border-none text-right text-[12px] leading-4 text-muted-foreground";

// .hx-switch: a 30 × 18px track in `input`, on in `primary`. On tablet and mobile it is scaled by
// 1.3 with a 4px margin on the right and has an invisible 34px hit area, 44px after the scale
// (G1, hit areas). The track shows no text and keeps the browser's font and colour of a button,
// as in bundle.css (`[font:revert]`, `[color:revert]` undo Tailwind's preflight). The transforms are arbitrary properties, as `transform` in bundle.css; the
// scale-* utility would set the separate `scale` property.
const track =
	"relative flex-none [font:revert] [color:revert] w-[30px] h-[18px] p-0 [border:1px_solid_var(--input)] rounded-[9px] bg-input cursor-pointer transition-[background-color,border-color] duration-[120ms] motion-reduce:transition-none aria-checked:bg-primary aria-checked:border-primary disabled:opacity-50 disabled:cursor-not-allowed";

const touch =
	"tablet:[transform:scale(1.3)] tablet:mr-1 tablet:before:content-[''] tablet:before:absolute tablet:before:top-1/2 tablet:before:left-1/2 tablet:before:w-[max(100%,34px)] tablet:before:h-[max(100%,34px)] tablet:before:[transform:translate(-50%,-50%)] mobile:[transform:scale(1.3)] mobile:mr-1 mobile:before:content-[''] mobile:before:absolute mobile:before:top-1/2 mobile:before:left-1/2 mobile:before:w-[max(100%,34px)] mobile:before:h-[max(100%,34px)] mobile:before:[transform:translate(-50%,-50%)]";

// .hx-switch::after: the knob, in `background`, on in `primary-foreground` and 12px to the right.
// The drift check compares the knob with that `::after`, so its radius (`50%`) and its move
// (`transform`, not the separate `translate` property of the translate-x-* utility) are
// declared as in bundle.css.
const thumb =
	"pointer-events-none absolute top-px left-px size-[14px] rounded-[50%] bg-background transition-transform duration-[120ms] motion-reduce:transition-none data-[state=checked]:[transform:translateX(12px)] data-[state=checked]:bg-primary-foreground";

/**
 * Turns a right or a setting on or off at once, in a row with its label. Implements
 * `hx-switch`, `hx-switch-row` and `hx-switch-state` of `docs/design/bundle.css` on Radix
 * Switch; section Switch of `docs/design-system.md`. Space or Enter toggles it; `aria-checked`
 * announces the state, the position of the knob shows it. Not included in this slice: the note
 * of a settings page that a switch applies at once (`hx-settings-now`, section Settings).
 */
export function Switch({
	label,
	stateLabels,
	className,
	checked,
	defaultChecked = false,
	onCheckedChange,
	...props
}: SwitchProps) {
	const labelId = useId();
	const [own, setOwn] = useState(defaultChecked);
	const isOn = checked ?? own;
	return (
		<div className={cn(row, className)}>
			<span id={labelId}>{label}</span>
			{stateLabels && (
				<span className={state}>{isOn ? stateLabels.on : stateLabels.off}</span>
			)}
			<RadixSwitch.Root
				aria-labelledby={props["aria-label"] ? undefined : labelId}
				{...props}
				checked={isOn}
				onCheckedChange={(next) => {
					if (checked === undefined) setOwn(next);
					onCheckedChange?.(next);
				}}
				className={cn(track, touch)}
			>
				<RadixSwitch.Thumb className={thumb} />
			</RadixSwitch.Root>
		</div>
	);
}
