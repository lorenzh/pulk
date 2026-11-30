import { ToggleGroup as RadixToggleGroup } from "radix-ui";
import { useState } from "react";
import { cn } from "../lib/cn.ts";
import { Button } from "./button.tsx";

/** One segment of a `SegmentedControl`: the value it reports and the text it shows. */
export type SegmentedControlOption = { value: string; label: string };

/** `auto`: as wide as the segments (`hx-seg`); `fill`: the full width (`hx-seg--fill`). */
export type SegmentedControlWidth = "auto" | "fill";

/** The group needs a name: the id of a visible label, or a label of its own. */
export type SegmentedControlName =
	| { "aria-labelledby": string; "aria-label"?: never }
	| { "aria-label": string; "aria-labelledby"?: never };

export type SegmentedControlProps = SegmentedControlName & {
	options: readonly SegmentedControlOption[];
	/** The selected value (controlled); without it the control keeps its own. */
	value?: string;
	/** The value selected first; the default is the first option. */
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	width?: SegmentedControlWidth;
	/** Layout only (margins, flex). */
	className?: string;
};

// .hx-seg and .hx-seg--fill of docs/design/bundle.css.
const seg =
	"inline-grid grid-flow-col gap-0.5 p-0.5 rounded-md border border-solid border-border self-start";

const widths: Record<SegmentedControlWidth, string> = {
	auto: "",
	fill: "grid auto-cols-fr self-stretch",
};

/**
 * Two to three fixed values side by side; one press selects. Implements `hx-seg` and
 * `hx-seg--fill` of `docs/design/bundle.css` on Radix Toggle Group (single); section
 * SegmentedControl of `docs/design-system.md`. The segments are `Button`s in size `sm`, the
 * selected one `secondary`, the others `ghost`. The group is one tab stop; the arrow keys move
 * between the segments, Home and End jump, Space or Enter selects. The selected segment is
 * announced as checked (`role="radio"`, `aria-checked`); pressing it again keeps it selected.
 */
export function SegmentedControl({
	options,
	value,
	defaultValue,
	onValueChange,
	width = "auto",
	className,
	...name
}: SegmentedControlProps) {
	const [own, setOwn] = useState(defaultValue ?? options[0]?.value ?? "");
	const current = value ?? own;
	return (
		<RadixToggleGroup.Root
			{...name}
			type="single"
			value={current}
			onValueChange={(next) => {
				if (!next) return;
				if (value === undefined) setOwn(next);
				onValueChange?.(next);
			}}
			className={cn(seg, widths[width], className)}
		>
			{options.map((option) => (
				<RadixToggleGroup.Item key={option.value} value={option.value} asChild>
					<Button
						size="sm"
						variant={option.value === current ? "secondary" : "ghost"}
					>
						{option.label}
					</Button>
				</RadixToggleGroup.Item>
			))}
		</RadixToggleGroup.Root>
	);
}
