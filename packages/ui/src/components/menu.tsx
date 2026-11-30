import { DropdownMenu as RadixMenu } from "radix-ui";
import type { ReactElement, ReactNode } from "react";
import { cn } from "../lib/cn.ts";

/** One choice of a radio group in a `Menu`: the value it reports and the text of its row. */
export type MenuOption = { value: string; label: string };

/**
 * One entry of a `Menu`, top to bottom:
 * - `item`: a row (`role="menuitem"`) that runs `onSelect` and closes the menu;
 * - `radio`: a named group (`hx-menu-group`) of rows (`role="menuitemradio"`), the row of
 *   `value` checked with `hx-menu-check`; choosing a row reports its value;
 * - `separator`: `hx-menu-sep`;
 * - `label`: a group label (`hx-sidebar-label`);
 * - `header`: `hx-menu-header` with a name and an optional line below it.
 */
export type MenuEntry =
	| {
			type: "item";
			label: string;
			onSelect?: (event: Event) => void;
			disabled?: boolean;
	  }
	| {
			type: "radio";
			label: string;
			value: string;
			options: readonly MenuOption[];
			onValueChange?: (value: string) => void;
	  }
	| { type: "separator" }
	| { type: "label"; label: string }
	| { type: "header"; name: ReactNode; meta?: ReactNode };

/**
 * `default`: `hx-menu`; `compact`: rows 30px on the desktop (`hx-menu--compact`); `account`:
 * 248px wide (`hx-menu--account`); `language`: rows `hx-menu-item`, the language menu of the
 * sign-in.
 */
export type MenuVariant = "default" | "compact" | "account" | "language";

export type MenuProps = Omit<
	RadixMenu.DropdownMenuProps,
	"children" | "dir"
> & {
	/** The element that opens the menu, usually a `Button`; it names the menu. */
	trigger: ReactElement;
	entries: readonly MenuEntry[];
	variant?: MenuVariant;
	/**
	 * The element the open menu is rendered into; the default is `document.body`. Inside an
	 * element with `data-theme` or `data-device` (a catalog case), pass that element so that the
	 * menu keeps its theme and device.
	 */
	container?: Element | DocumentFragment | null;
};

// .hx-popover.hx-menu of docs/design/bundle.css: a column with a 1px gap, at least 200px wide.
// The shadow is an arbitrary property: the shadow-* utility adds Tailwind's empty ring shadows
// in front of it. Radix sets `outline: none` on the content, which takes the focus on open.
const content =
	"z-50 flex flex-col gap-px min-w-[200px] p-1 rounded-lg border border-solid border-border bg-popover text-popover-foreground [box-shadow:var(--shadow-popover)]";

const contents: Record<MenuVariant, string> = {
	default: "",
	compact: "",
	account: "w-[248px]",
	language: "",
};

// Rows are .hx-sidebar-item, 32px, 44px on tablet and mobile (G1). The row under the keyboard
// or the pointer (Radix `data-highlighted`) has the hover look of .hx-sidebar-item; a row with
// keyboard focus has its focus ring (`sidebar-ring`, inside).
const sidebarItem =
	"flex items-center gap-2.5 w-full h-8 px-2 rounded-md border-none bg-transparent font-[family-name:var(--font-sans)] font-normal text-[13px] leading-4 text-sidebar-foreground text-left cursor-pointer select-none data-highlighted:bg-sidebar-accent data-highlighted:text-sidebar-accent-foreground focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-sidebar-ring focus-visible:-outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 tablet:h-11 mobile:h-11";

// .hx-menu-item: the row of the language menu, 32px, 4px radius, 13/20, check at the end,
// checked on `accent`; 44px in 15px on tablet and mobile (G1 and its font size).
const menuItem =
	"flex items-center justify-between gap-3 w-full h-8 px-2.5 rounded-sm border-none bg-transparent font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5 text-foreground text-left cursor-pointer select-none aria-checked:bg-accent tablet:h-11 tablet:text-[15px] mobile:h-11 mobile:text-[15px]";

const rows: Record<MenuVariant, string> = {
	default: sidebarItem,
	compact: cn(sidebarItem, "h-[30px]"),
	account: sidebarItem,
	language: menuItem,
};

// .hx-sidebar-item-name; the row of the language menu shows its text as it is.
const names: Record<MenuVariant, string> = {
	default: "flex-1 min-w-0 truncate border-none",
	compact: "flex-1 min-w-0 truncate border-none",
	account: "flex-1 min-w-0 truncate border-none",
	language: "border-none",
};

// .hx-menu-check: 14px wide, centred, in `primary`.
const check = "w-3.5 border-none text-center text-primary";

function Check() {
	return (
		<RadixMenu.ItemIndicator className={check}>
			<svg
				viewBox="0 0 14 14"
				width="14"
				height="14"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				aria-hidden="true"
				className="inline"
			>
				<path d="M3 7.5l2.5 2.5L11 4.5" />
			</svg>
		</RadixMenu.ItemIndicator>
	);
}

function Entry({ entry, variant }: { entry: MenuEntry; variant: MenuVariant }) {
	switch (entry.type) {
		case "item":
			return (
				<RadixMenu.Item
					onSelect={entry.onSelect}
					disabled={entry.disabled}
					className={rows[variant]}
				>
					<span className={names[variant]}>{entry.label}</span>
				</RadixMenu.Item>
			);
		case "radio":
			return (
				<RadixMenu.RadioGroup
					aria-label={entry.label}
					value={entry.value}
					onValueChange={entry.onValueChange}
					className="flex flex-col gap-px border-none"
				>
					{entry.options.map((option) => (
						<RadixMenu.RadioItem
							key={option.value}
							value={option.value}
							className={rows[variant]}
						>
							<span className={names[variant]}>{option.label}</span>
							<Check />
						</RadixMenu.RadioItem>
					))}
				</RadixMenu.RadioGroup>
			);
		case "separator":
			// .hx-menu-sep
			return (
				<RadixMenu.Separator className="h-px my-1 border-none bg-border" />
			);
		case "label":
			// .hx-menu .hx-sidebar-label
			return (
				<RadixMenu.Label className="pt-1.5 px-2 pb-1 border-none font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground">
					{entry.label}
				</RadixMenu.Label>
			);
		case "header":
			// .hx-menu-header > .hx-menu-name + .hx-menu-meta
			return (
				<div className="flex flex-col pt-1.5 px-2 pb-2 border-none">
					<span className="border-none font-[family-name:var(--font-sans)] font-medium text-[13px] leading-5">
						{entry.name}
					</span>
					{entry.meta && (
						<span className="border-none font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground">
							{entry.meta}
						</span>
					)}
				</div>
			);
	}
}

/**
 * A floating menu that opens from its trigger: the account menu, the pickers of the composer,
 * the language menu. Implements `hx-popover`, `hx-menu` with `hx-menu--account` and
 * `hx-menu--compact`, and its parts `hx-menu-header` (`hx-menu-name`, `hx-menu-meta`),
 * `hx-menu-sep`, `hx-menu-group`, `hx-menu-check`, rows as `hx-sidebar-item` (or `hx-menu-item`
 * for `language`) and group labels as `hx-sidebar-label` of `docs/design/bundle.css` on Radix
 * Dropdown Menu; section Menu of `docs/design-system.md`. Enter, Space or ArrowDown on the
 * trigger opens it; the arrows move, a letter jumps to the next row that starts with it, Enter
 * chooses, Escape closes and returns the focus to the trigger. Not included in this slice: the
 * field with a control (`hx-menu-field` with `hx-menu-label`, the theme of the account menu), the
 * foot with a full-width button (`hx-menu-foot`), the listbox with a selected option
 * (`hx-sidebar-item[aria-selected]`), the shortcut keys of a row (`hx-keys`) and the language
 * menu's context rules in `hx-auth-tools`; `hx-menu--list` (commands after `/`) and
 * `hx-menu--mention` (bots after `@`) belong to the Composer.
 */
export function Menu({
	trigger,
	entries,
	variant = "default",
	container,
	...props
}: MenuProps) {
	return (
		<RadixMenu.Root {...props}>
			<RadixMenu.Trigger asChild>{trigger}</RadixMenu.Trigger>
			<RadixMenu.Portal container={container}>
				<RadixMenu.Content
					align="start"
					sideOffset={4}
					className={cn(content, contents[variant])}
				>
					{entries.map((entry, index) => (
						<Entry
							// Entries have no identity of their own; their order is fixed.
							// biome-ignore lint/suspicious/noArrayIndexKey: see above
							key={index}
							entry={entry}
							variant={variant}
						/>
					))}
				</RadixMenu.Content>
			</RadixMenu.Portal>
		</RadixMenu.Root>
	);
}
