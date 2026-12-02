import { DropdownMenu as RadixMenu } from "radix-ui";
import {
	type ComponentProps,
	type KeyboardEvent,
	type ReactElement,
	type ReactNode,
	useId,
	useRef,
	useState,
} from "react";
import type { Device } from "../device.ts";
import { cn } from "../lib/cn.ts";
import { Badge } from "./badge.tsx";
import { Button } from "./button.tsx";
import { Icon } from "./icon.tsx";
import { Keys } from "./keys.tsx";
import {
	SidebarItem,
	type SidebarItemMedia,
	sidebarItemName,
	sidebarItemRow,
	sidebarItemSizes,
	sidebarItemSub,
} from "./sidebar-item.tsx";

/**
 * One choice of a radio group in a `Menu`: the value it reports and the text of its row; `lang`
 * marks a row named in its own language (the languages of the language submenu).
 */
export type MenuOption = { value: string; label: string; lang?: string };

/**
 * One entry of a `Menu`, top to bottom:
 * - `item`: a row (`role="menuitem"`) that runs `onSelect` and closes the menu;
 * - `radio`: a named group (`hx-menu-group`) of rows (`role="menuitemradio"`), the row of
 *   `value` checked with `hx-menu-check`; choosing a row reports its value;
 * - `separator`: `hx-menu-sep`;
 * - `label`: a group label (`hx-sidebar-label`);
 * - `header`: `hx-menu-header` with a name and an optional line below it;
 * - `field`: `hx-menu-field` with its label (`hx-menu-label`) and a control the page passes, for
 *   example the theme as `SegmentedControl` (`width="fill"`); `control` gets the id of the label
 *   to name the control with `aria-labelledby`. Choosing in the control keeps the menu open; Tab
 *   and Shift+Tab reach it from the rows around it;
 * - `submenu`: a row (`role="menuitem"`, `aria-haspopup="menu"`) with the label of the current
 *   value as side text and a chevron; it opens a `compact` menu of radio rows to its right. Enter,
 *   Space or ArrowRight opens it with the focus on the checked row; choosing a row reports its
 *   value and closes the submenu; Escape or ArrowLeft closes it and returns the focus to its row.
 *   `open` and `onOpenChange` control it (the catalog holds it open);
 * - `foot`: `hx-menu-foot` with one full-width outline button ("Done" on the phone) that runs
 *   `onSelect` and closes the menu.
 *
 * An `item` may show a side text (`sub`, `hx-sidebar-item-sub`) and the keys of its shortcut
 * (`keys`, `hx-keys`) after its label; the menu registers no shortcut.
 */
export type MenuEntry =
	| {
			type: "item";
			label: string;
			onSelect?: (event: Event) => void;
			disabled?: boolean;
			sub?: ReactNode;
			keys?: readonly string[];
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
	| { type: "header"; name: ReactNode; meta?: ReactNode }
	| { type: "field"; label: string; control: (labelId: string) => ReactNode }
	| {
			type: "submenu";
			label: string;
			value: string;
			options: readonly MenuOption[];
			onValueChange?: (value: string) => void;
			open?: boolean;
			onOpenChange?: (open: boolean) => void;
	  }
	| { type: "foot"; label: string; onSelect?: (event: Event) => void };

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
	/**
	 * The side of the trigger the menu opens on; the default is `bottom`. The page provides the
	 * position (section Menu): the composer opens its menus above their trigger (`top`). Near the
	 * edge of the window the menu flips to the other side.
	 */
	side?: MenuSide;
	/** Use the sign-in layout for a language menu, even when it is portalled. */
	authDevice?: Device;
};

/** The side of its trigger a `Menu` opens on. */
export type MenuSide = "top" | "bottom";

// .hx-popover.hx-menu of docs/design/bundle.css: a column with a 1px gap, at least 200px wide.
// The shadow is an arbitrary property: the shadow-* utility adds Tailwind's empty ring shadows
// in front of it. Radix sets `outline: none` on the content, which takes the focus on open.
const popover =
	"flex flex-col gap-px min-w-[200px] p-1 rounded-lg border border-solid border-border bg-popover text-popover-foreground [box-shadow:var(--shadow-popover)]";

const content = cn("z-50", popover);

const contents: Record<MenuVariant, string> = {
	default: "",
	compact: "",
	account: "w-[248px]",
	language: "",
};

// Rows are .hx-sidebar-item with the row classes of SidebarItem, 32px, 44px on tablet and mobile
// (G1). The row under the keyboard or the pointer (Radix `data-highlighted`) has the hover look
// of .hx-sidebar-item; a row with keyboard focus has its focus ring (`sidebar-ring`, inside).
const sidebarItem = cn(
	sidebarItemRow,
	"select-none data-highlighted:bg-sidebar-accent data-highlighted:text-sidebar-accent-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50",
);

// .hx-menu-item: the row of the language menu, 32px, 4px radius, 13/20, check at the end,
// checked on `accent`; 44px in 15px on tablet and mobile (G1 and its font size).
const menuItem =
	"flex items-center justify-between gap-3 w-full h-8 px-2.5 rounded-sm border-none bg-transparent font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5 text-foreground text-left cursor-pointer select-none aria-checked:bg-accent";

const languageSizes =
	"tablet:h-11 tablet:text-[15px] mobile:h-11 mobile:text-[15px]";
const authLanguageSizes: Record<Device, string> = {
	desktop: "",
	tablet: "h-11 text-[15px] leading-5",
	mobile: "h-12 text-[16px] leading-5",
};

const rows: Record<MenuVariant, string> = {
	default: sidebarItem,
	compact: cn(sidebarItem, sidebarItemSizes.compact),
	account: sidebarItem,
	language: cn(menuItem, languageSizes),
};

// .hx-sidebar-item-name; the row of the language menu shows its text as it is.
const names: Record<MenuVariant, string> = {
	default: sidebarItemName,
	compact: sidebarItemName,
	account: sidebarItemName,
	language: "border-none",
};

// .hx-menu .hx-sidebar-label: 12/16 in `muted-foreground`, padding 6px 8px 4px.
const label =
	"pt-1.5 px-2 pb-1 border-none font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground";

// .hx-menu-group: a column with a 1px gap.
const group = "flex flex-col gap-px border-none";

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

function RadioRows({
	options,
	className,
	nameClassName = sidebarItemName,
	onSelect,
	refs,
}: {
	options: readonly MenuOption[];
	className: string;
	nameClassName?: string;
	onSelect?: (event: Event) => void;
	refs?: Map<string, HTMLElement>;
}) {
	return options.map((option) => (
		<RadixMenu.RadioItem
			key={option.value}
			value={option.value}
			lang={option.lang}
			onSelect={onSelect}
			ref={(el) => {
				if (el) refs?.set(option.value, el);
				else refs?.delete(option.value);
			}}
			className={className}
		>
			<span className={nameClassName}>{option.label}</span>
			<Check />
		</RadixMenu.RadioItem>
	));
}

type Container = MenuProps["container"];

// .hx-menu-field: a column with a 6px gap, padding 6px 8px; .hx-menu-label like .hx-menu-meta.
function Field({ entry }: { entry: Extract<MenuEntry, { type: "field" }> }) {
	const labelId = useId();
	return (
		<div
			data-slot="field"
			className="flex flex-col gap-1.5 py-1.5 px-2 border-none"
		>
			<span
				id={labelId}
				data-slot="field-label"
				className="border-none font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground"
			>
				{entry.label}
			</span>
			{entry.control(labelId)}
		</div>
	);
}

const subKeys = ["Enter", " ", "ArrowRight"];

// The submenu row and its compact menu of radio rows (Radix Sub). Radix focuses the first row
// of a submenu opened from the keyboard; `onEntryFocus` focuses the checked row instead. A chosen
// row closes only the submenu (Radix would close the whole menu), and Escape closes only the
// submenu (Radix closes the whole menu); both return the focus to the submenu row.
function Submenu({
	entry,
	className,
	container,
}: {
	entry: Extract<MenuEntry, { type: "submenu" }>;
	className: string;
	container: Container;
}) {
	const [own, setOwn] = useState(false);
	const open = entry.open ?? own;
	const trigger = useRef<HTMLDivElement>(null);
	const fromKeyboard = useRef(false);
	const radios = useRef(new Map<string, HTMLElement>()).current;
	const setOpen = (next: boolean) => {
		setOwn(next);
		entry.onOpenChange?.(next);
	};
	const close = () => {
		setOpen(false);
		trigger.current?.focus();
	};
	const current = entry.options.find((option) => option.value === entry.value);
	// The types of SubContent leave out `onEntryFocus` and `align`, but @radix-ui/react-menu 2.2.1
	// passes both on (MenuSubContent takes `align` and spreads the rest into MenuContentImpl).
	// Opened from the keyboard, the checked row takes the focus, not the first. The submenu stands
	// to the right of the menu with its bottom on the bottom of its row ("Account menu –
	// language" of docs/screens/shell.md): `align="end"`, and a side offset of the menu's border
	// and padding (5px) plus the 4px the menu keeps from its trigger.
	const untyped: object = {
		align: "end",
		onEntryFocus: (event: Event) => {
			if (!fromKeyboard.current) return;
			fromKeyboard.current = false;
			const checked = radios.get(entry.value);
			if (!checked) return;
			event.preventDefault();
			checked.focus();
		},
	};
	return (
		<RadixMenu.Sub open={open} onOpenChange={setOpen}>
			<RadixMenu.SubTrigger
				ref={trigger}
				onKeyDown={(event) => {
					fromKeyboard.current = subKeys.includes(event.key);
				}}
				onPointerMove={() => {
					fromKeyboard.current = false;
				}}
				className={className}
			>
				<span data-slot="name" className={sidebarItemName}>
					{entry.label}
				</span>
				{current && (
					<span data-slot="sub" className={sidebarItemSub}>
						{current.label}
					</span>
				)}
				<Icon name="chevron-right" size={12} />
			</RadixMenu.SubTrigger>
			<RadixMenu.Portal container={container}>
				<RadixMenu.SubContent
					data-slot="submenu"
					sideOffset={9}
					{...untyped}
					onEscapeKeyDown={(event) => {
						event.preventDefault();
						close();
					}}
					className={content}
				>
					<RadixMenu.RadioGroup
						aria-label={entry.label}
						value={entry.value}
						onValueChange={entry.onValueChange}
						className={group}
					>
						<RadioRows
							options={entry.options}
							className={rows.compact}
							refs={radios}
							onSelect={(event) => {
								event.preventDefault();
								close();
							}}
						/>
					</RadixMenu.RadioGroup>
				</RadixMenu.SubContent>
			</RadixMenu.Portal>
		</RadixMenu.Sub>
	);
}

function Entry({
	entry,
	variant,
	container,
	rowClassName,
}: {
	entry: MenuEntry;
	variant: MenuVariant;
	container: Container;
	rowClassName: string;
}) {
	switch (entry.type) {
		case "item":
			return (
				<RadixMenu.Item
					onSelect={entry.onSelect}
					disabled={entry.disabled}
					className={rowClassName}
				>
					<span className={names[variant]}>{entry.label}</span>
					{entry.sub !== undefined && (
						<span data-slot="sub" className={sidebarItemSub}>
							{entry.sub}
						</span>
					)}
					{entry.keys && <Keys data-slot="keys" keys={entry.keys} />}
				</RadixMenu.Item>
			);
		case "field":
			return <Field entry={entry} />;
		case "submenu":
			return (
				<Submenu entry={entry} className={rowClassName} container={container} />
			);
		case "foot":
			// .hx-menu-foot: padding 6px 4px 2px, its button over the full width.
			return (
				<div data-slot="foot" className="pt-1.5 px-1 pb-0.5 border-none">
					<RadixMenu.Item asChild onSelect={entry.onSelect}>
						<Button variant="outline" className="w-full">
							{entry.label}
						</Button>
					</RadixMenu.Item>
				</div>
			);
		case "radio":
			return (
				<RadixMenu.RadioGroup
					aria-label={entry.label}
					value={entry.value}
					onValueChange={entry.onValueChange}
					className={group}
				>
					<RadioRows
						options={entry.options}
						className={rowClassName}
						nameClassName={names[variant]}
					/>
				</RadixMenu.RadioGroup>
			);
		case "separator":
			// .hx-menu-sep
			return (
				<RadixMenu.Separator className="h-px my-1 border-none bg-border" />
			);
		case "label":
			// .hx-menu .hx-sidebar-label
			return <RadixMenu.Label className={label}>{entry.label}</RadixMenu.Label>;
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

// The stops of Tab in a menu, in the order of the page: its enabled rows and the tab stops of a
// field's control (the other rows have `tabindex="-1"`).
const tabStops =
	'[role^="menuitem"]:not([data-disabled]), button:not([tabindex="-1"]):not(:disabled), input:not(:disabled), [tabindex="0"]';

// Radix prevents Tab in a menu, so a field's control would be out of reach from the keyboard.
// In a menu with a field, Tab and Shift+Tab move the focus to the next or previous row or control
// instead; at the first or last stop, Tab does nothing. A menu without a field leaves Tab to Radix.
function moveByTab(event: KeyboardEvent<HTMLDivElement>) {
	if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey)
		return;
	const from = event.target as Node;
	// A group with roving focus (a SegmentedControl) is a stop of its own and passes the focus to
	// its current item; from inside the group it is no stop.
	const stops = [
		...event.currentTarget.querySelectorAll<HTMLElement>(tabStops),
	].filter((stop) => !stop.contains(from));
	const next = event.shiftKey
		? stops.findLast(
				(stop) =>
					stop.compareDocumentPosition(from) & Node.DOCUMENT_POSITION_FOLLOWING,
			)
		: stops.find(
				(stop) =>
					stop.compareDocumentPosition(from) & Node.DOCUMENT_POSITION_PRECEDING,
			);
	event.preventDefault();
	next?.focus();
}

/**
 * A floating menu that opens from its trigger: the account menu, the pickers of the composer,
 * the language menu. Implements `hx-popover`, `hx-menu` with `hx-menu--account` and
 * `hx-menu--compact`, and its parts `hx-menu-header` (`hx-menu-name`, `hx-menu-meta`),
 * `hx-menu-sep`, `hx-menu-group`, `hx-menu-check`, rows as `hx-sidebar-item` (or `hx-menu-item`
 * for `language`) and group labels as `hx-sidebar-label` of `docs/design/bundle.css` on Radix
 * Dropdown Menu; section Menu of `docs/design-system.md`. Enter, Space or ArrowDown on the
 * trigger opens it; the arrows move, a letter jumps to the next row that starts with it, Enter
 * chooses, Escape closes and returns the focus to the trigger. Also implements `hx-menu-field`
 * with `hx-menu-label`, `hx-menu-foot`, the side text (`hx-sidebar-item-sub`) and keys (`hx-keys`)
 * of a row and a submenu (see `MenuEntry`). In a menu with a field, Tab and Shift+Tab move
 * through the rows and the field's control in order; elsewhere Tab does not move the focus, as
 * Radix has it. The rows take their classes from `SidebarItem`. The lists after `/` and `@` (`hx-menu--list`, `hx-menu--mention`) are
 * `MenuListbox`. Set `authDevice` on a language menu to apply the sign-in layout.
 */
export function Menu({
	trigger,
	entries,
	variant = "default",
	container,
	side = "bottom",
	authDevice,
	...props
}: MenuProps) {
	const inAuth = variant === "language" && authDevice !== undefined;
	const rowClassName = inAuth
		? cn(menuItem, authLanguageSizes[authDevice])
		: rows[variant];
	return (
		<RadixMenu.Root {...props}>
			<RadixMenu.Trigger asChild>{trigger}</RadixMenu.Trigger>
			<RadixMenu.Portal container={container}>
				<RadixMenu.Content
					side={side}
					align={inAuth ? "end" : "start"}
					sideOffset={4}
					onKeyDown={
						entries.some((entry) => entry.type === "field")
							? moveByTab
							: undefined
					}
					className={cn(
						content,
						contents[variant],
						inAuth && "min-w-[184px] gap-0.5",
					)}
				>
					{entries.map((entry, index) => (
						<Entry
							// Entries have no identity of their own; their order is fixed.
							// biome-ignore lint/suspicious/noArrayIndexKey: see above
							key={index}
							entry={entry}
							variant={variant}
							container={container}
							rowClassName={rowClassName}
						/>
					))}
				</RadixMenu.Content>
			</RadixMenu.Portal>
		</RadixMenu.Root>
	);
}

/**
 * `list`: commands and skills after `/` (`hx-menu--list`); `mention`: bots after `@`
 * (`hx-menu--mention`).
 */
export type MenuListboxVariant = "list" | "mention";

/**
 * One option of a `MenuListbox`. `id` is the element id of its row, unique in the page: the owner
 * points `aria-activedescendant` at it and gets it back from `onChoose`.
 */
export type MenuListboxOption = {
	id: string;
	label: ReactNode;
	/** A side detail after the name, for example the description of a command. */
	sub?: ReactNode;
	/** The handle of a bot after its name, set in mono, for example "@reviewer". */
	handle?: string;
	/** The words of an outline badge at the end of the row, for example "Bot". */
	badge?: string;
	media?: SidebarItemMedia;
};

/** A named group of options; its label stands above its rows (`hx-sidebar-label`). */
export type MenuListboxGroup = {
	label: string;
	options: readonly MenuListboxOption[];
};

type MenuListboxItems =
	| { groups: readonly MenuListboxGroup[]; options?: never }
	| { options: readonly MenuListboxOption[]; groups?: never };

export type MenuListboxProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "role" | "aria-label"
> &
	MenuListboxItems & {
		variant: MenuListboxVariant;
		/** The name of the list, for example "Commands and skills". */
		"aria-label": string;
		/** The id of the selected option (`aria-selected`); the owner moves it with the arrows. */
		activeId?: string;
		/** Reports the id of the option that was clicked. */
		onChoose: (id: string) => void;
		/** Layout only (position, margins). */
		className?: string;
	};

const listboxes: Record<MenuListboxVariant, string> = {
	// .hx-menu--list: at most 360px high (300px on mobile), scrolls, padding 6px.
	list: "max-h-[360px] overflow-auto p-1.5 mobile:max-h-[300px]",
	// .hx-menu--mention: at most 320px wide.
	mention: "w-[min(320px,100%)]",
};

const listLabels: Record<MenuListboxVariant, string> = {
	// .hx-menu--list .hx-sidebar-label: 2px at the bottom.
	list: cn(label, "pb-0.5"),
	mention: label,
};

function ListboxGroup({
	group: entry,
	variant,
	children,
}: {
	group: MenuListboxGroup;
	variant: MenuListboxVariant;
	children: ReactNode;
}) {
	const labelId = useId();
	return (
		// A group of options inside a listbox (ARIA `group`); a fieldset groups form controls.
		// biome-ignore lint/a11y/useSemanticElements: see above
		<div role="group" aria-labelledby={labelId} className={group}>
			<span id={labelId} className={listLabels[variant]}>
				{entry.label}
			</span>
			{children}
		</div>
	);
}

// The side text of a row: the description, or the handle in mono and the badge of a mention row
// (docs/screens/chat.md, "Team chat – mentioning"). Both stand in the row's side slot, which is
// then a row with the gap of a SidebarItem row (10px).
const sideRow =
	"[&>[data-slot=sub]]:inline-flex [&>[data-slot=sub]]:items-center [&>[data-slot=sub]]:gap-2.5";

function side(option: MenuListboxOption) {
	if (option.handle === undefined && option.badge === undefined)
		return { sub: option.sub };
	return {
		className: sideRow,
		sub: (
			<>
				{option.sub}
				{option.handle !== undefined && (
					<span
						data-slot="handle"
						className="border-none font-[family-name:var(--font-mono)]"
					>
						{option.handle}
					</span>
				)}
				{option.badge !== undefined && (
					<Badge data-slot="badge" variant="outline">
						{option.badge}
					</Badge>
				)}
			</>
		),
	};
}

/**
 * The lists of the composer: commands and skills after `/` (`list`) and bots after `@`
 * (`mention`). Implements `hx-popover`, `hx-menu` with `hx-menu--list` and `hx-menu--mention`,
 * `hx-menu-group` with its label (`hx-sidebar-label`) and the selected option
 * (`hx-sidebar-item[aria-selected="true"]`) of `docs/design/bundle.css`; section Menu of
 * `docs/design-system.md`. A `role="listbox"` rendered in place (no portal), its rows `SidebarItem`
 * with `role="option"`. Its owner controls it: it passes the options (`groups` or `options`),
 * already filtered, and the selected one (`activeId`), keeps the focus in its field and points
 * `aria-activedescendant` at the selected row's `id`. A click on a row reports it through
 * `onChoose` and leaves the focus where it was; the rows are no tab stops.
 */
export function MenuListbox({
	variant,
	groups,
	options,
	activeId,
	onChoose,
	className,
	...props
}: MenuListboxProps) {
	const row = (option: MenuListboxOption) => (
		<SidebarItem
			key={option.id}
			id={option.id}
			place="option"
			size={variant}
			selected={option.id === activeId}
			{...(option.media && { media: option.media })}
			{...side(option)}
			tabIndex={-1}
			onMouseDown={(event) => event.preventDefault()}
			onClick={() => onChoose(option.id)}
		>
			{option.label}
		</SidebarItem>
	);
	return (
		<div
			role="listbox"
			{...props}
			className={cn(popover, listboxes[variant], className)}
		>
			{groups
				? groups.map((entry) => (
						<ListboxGroup key={entry.label} group={entry} variant={variant}>
							{entry.options.map(row)}
						</ListboxGroup>
					))
				: options.map(row)}
		</div>
	);
}
