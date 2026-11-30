import { Select as RadixSelect } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import { controlBase, Field, useFieldControl } from "./field.tsx";

/** One choice of a `Select`: the value it reports and the text it shows. */
export type SelectOption = { value: string; label: string };

export type SelectWidth = "full" | "narrow";

export type SelectProps = Omit<RadixSelect.SelectProps, "children" | "dir"> & {
	/** The visible label; it names the select. */
	label: ReactNode;
	/** The text the select shows while nothing is chosen. */
	placeholder: string;
	options: readonly SelectOption[];
	/** Help text below the select; it describes the select. */
	hint?: ReactNode;
	/** `full` fills its column; `narrow` stops at 280px (`hx-select--narrow`). */
	width?: SelectWidth;
	/**
	 * The element the open list is rendered into; the default is `document.body`. Inside an
	 * element with `data-theme` or `data-device` (a catalog case), pass that element so that the
	 * list keeps its theme and device.
	 */
	container?: Element | DocumentFragment | null;
	/** Layout only (width, margins, flex) of the field. */
	className?: string;
};

// .hx-select of docs/design/bundle.css: the control look with a 28px right padding for the
// arrow, which is drawn as two gradients as in bundle.css. 44px high on tablet and mobile (G1).
// `items-center`, `whitespace-pre` and the disabled opacity of 0.7 are the browser's own rules
// for the native select, which the reference shows. The placeholder text is muted; bundle.css
// has no placeholder for the native select.
const trigger =
	"appearance-none items-center pr-7 text-left whitespace-pre cursor-pointer disabled:opacity-70 bg-[image:linear-gradient(45deg,transparent_50%,currentColor_50%),linear-gradient(135deg,currentColor_50%,transparent_50%)] bg-[position:calc(100%-15px)_13px,calc(100%-10px)_13px] bg-[size:5px_5px,5px_5px] bg-no-repeat tablet:h-11 mobile:h-11 [&[data-placeholder]>span]:text-muted-foreground";

const widths: Record<SelectWidth, string> = {
	full: "",
	narrow: "max-w-[280px]",
};

// The open list follows section Menu: .hx-popover.hx-menu with role=listbox, as wide as the
// select and at least 200px. The shadow is an arbitrary property: the shadow-* utility adds
// Tailwind's empty ring shadows in front of it.
const content =
	"z-50 flex flex-col gap-px w-[var(--radix-select-trigger-width)] min-w-[200px] max-h-[var(--radix-select-content-available-height)] p-1 rounded-lg border border-solid border-border bg-popover text-popover-foreground [box-shadow:var(--shadow-popover)]";

// Rows are .hx-sidebar-item with role=option, 44px on tablet and mobile (G1). The row under the
// keyboard or the pointer is on accent, as `aria-selected="true"` in section Menu; it carries the
// focus, so the global focus ring is turned off for it.
const item =
	"flex items-center gap-2.5 w-full h-8 px-2 rounded-md border-none bg-transparent font-[family-name:var(--font-sans)] font-normal text-[13px] leading-4 text-sidebar-foreground text-left cursor-pointer select-none outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground tablet:h-11 mobile:h-11";

function SelectTrigger({
	placeholder,
	width,
}: {
	placeholder: string;
	width: SelectWidth;
}) {
	const aria = useFieldControl({});
	return (
		<RadixSelect.Trigger
			{...aria}
			className={cn(controlBase, trigger, widths[width])}
		>
			<RadixSelect.Value placeholder={placeholder} />
		</RadixSelect.Trigger>
	);
}

/**
 * A choice from a longer fixed list, in a field with label and hint. Implements `hx-select` and
 * `hx-select--narrow` of `docs/design/bundle.css` on Radix Select; section Select of
 * `docs/design-system.md`. The open list follows section Menu (`hx-popover`, `hx-menu`,
 * `hx-sidebar-item`, `hx-menu-check`). It opens with Enter, Space or the arrow keys, moves with
 * the arrows, chooses with Enter and closes with Escape.
 */
export function Select({
	label,
	placeholder,
	options,
	hint,
	width = "full",
	container,
	className,
	...props
}: SelectProps) {
	return (
		<RadixSelect.Root {...props}>
			<Field label={label} hint={hint} className={className}>
				<SelectTrigger placeholder={placeholder} width={width} />
			</Field>
			<RadixSelect.Portal container={container}>
				<RadixSelect.Content
					position="popper"
					sideOffset={4}
					className={content}
				>
					<RadixSelect.Viewport className="flex flex-col gap-px">
						{options.map((option) => (
							<RadixSelect.Item
								key={option.value}
								value={option.value}
								className={item}
							>
								<span className="min-w-0 flex-1 truncate">
									<RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
								</span>
								<RadixSelect.ItemIndicator className="w-3.5 text-center text-primary">
									<svg
										viewBox="0 0 14 14"
										width="14"
										height="14"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.5"
										aria-hidden="true"
									>
										<path d="M3 7.5l2.5 2.5L11 4.5" />
									</svg>
								</RadixSelect.ItemIndicator>
							</RadixSelect.Item>
						))}
					</RadixSelect.Viewport>
				</RadixSelect.Content>
			</RadixSelect.Portal>
		</RadixSelect.Root>
	);
}
