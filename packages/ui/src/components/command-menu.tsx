import { Command, useCommandState } from "cmdk";
import { Dialog as RadixDialog } from "radix-ui";
import type { ReactElement, ReactNode } from "react";
import { Icon } from "./icon.tsx";
import { Keys } from "./keys.tsx";
import {
	SidebarItem,
	type SidebarItemMedia,
	type SidebarItemState,
} from "./sidebar-item.tsx";

/**
 * A hit: a row of the result list. `id` is unique across the menu; it is the hit's value and is
 * passed to `onRun`. On the right the row shows the bot's state, a side text (for example "on for
 * 3 bots") or the keys of an action.
 */
export type CommandMenuHit = {
	id: string;
	name: string;
	media?: SidebarItemMedia;
	state?: SidebarItemState;
	sub?: ReactNode;
	keys?: readonly string[];
};

/** A group of hits under its name ("Bots", "MCP servers"); a group without hits is not shown. */
export type CommandMenuGroup = {
	label: string;
	hits: readonly CommandMenuHit[];
};

/** A key hint of the footer: its keys and the text after them ("Move"). */
export type CommandMenuHint = { keys: readonly string[]; label: string };

/**
 * The search field: its accessible name, its placeholder and the keys on its right ("Esc").
 * `query` sets the text (the page holds it); typing reports the text through `onQueryChange`.
 */
export type CommandMenuSearch = {
	label: string;
	placeholder: string;
	keys: readonly string[];
	query?: string;
	onQueryChange?: (query: string) => void;
};

/**
 * The result list: its accessible name, the page's groups of hits (the page filters them by the
 * query) and the text shown in `role="status"` when no group has hits.
 */
export type CommandMenuResults = {
	label: string;
	groups: readonly CommandMenuGroup[];
	empty: ReactNode;
};

export type CommandMenuProps = Omit<
	RadixDialog.DialogProps,
	"children" | "modal"
> & {
	/** The element that opens the menu; the focus returns to it on close. */
	trigger?: ReactElement;
	/** The name of the dialog ("Command menu"). */
	"aria-label": string;
	search: CommandMenuSearch;
	results: CommandMenuResults;
	/** Runs a hit (Enter on the selected hit, or a click), with the hit's `id`. */
	onRun: (id: string) => void;
	/** The key hints of the footer; the footer shows on the desktop only. */
	hints?: readonly CommandMenuHint[];
	/**
	 * The element the open menu is rendered into; the default is `document.body`. Inside an
	 * element with `data-theme` or `data-device` (a catalog case, the app shell), pass that
	 * element so that the menu keeps its theme and device.
	 */
	container?: Element | DocumentFragment | null;
};

// .hx-cmd, fixed to the viewport like the Dialog's overlay; on the phone the menu fills the
// screen on `background` (bundle.css lines 487 and 499).
const overlay =
	"fixed inset-0 z-[70] flex items-start justify-center px-6 pt-[88px] pb-6 border-none bg-overlay mobile:p-0 mobile:bg-background";

// .hx-cmd-box. The shadow is an arbitrary property, as in `Dialog`. On the phone: full size,
// without border, corners and shadow (`border: 0`, line 500).
const box =
	"flex max-h-full w-[min(560px,100%)] flex-col overflow-hidden rounded-xl border border-solid border-border bg-popover text-popover-foreground [box-shadow:var(--shadow-dialog)] mobile:h-full mobile:w-full mobile:rounded-none mobile:border-0 mobile:border-none mobile:border-current mobile:[box-shadow:none]";

// .hx-cmd-head: 52px, a line below.
const head =
	"flex h-[52px] flex-none items-center gap-2.5 px-3.5 [border-style:none_none_solid] [border-width:0_0_1px] border-b-border";

// span.hx-icon.
const icon =
	"grid flex-none place-items-center border-none text-muted-foreground";

// .hx-cmd-input. The padding is the browser's own for a text field, which bundle.css keeps.
const input =
	"h-full min-w-0 flex-auto border-none bg-transparent px-0.5 py-px font-[family-name:var(--font-sans)] font-normal text-[15px] leading-5 text-foreground outline-none placeholder:text-muted-foreground";

// .hx-cmd-list; cmdk's inner sizer does not take part in the layout.
const list =
	"flex max-h-[432px] min-h-0 flex-auto flex-col gap-px overflow-auto border-none p-1.5 mobile:max-h-none [&>[cmdk-list-sizer]]:contents";

// cmdk renders a group as its name and the `role="group"` element with the hits: both stand in
// the list's column (the group's wrapper and the name's wrapper do not take part in the layout),
// the hits in a column with a 1px gap (.hx-menu-group).
const group =
	"contents [&>[cmdk-group-heading]]:contents [&>[cmdk-group-items]]:flex [&>[cmdk-group-items]]:flex-col [&>[cmdk-group-items]]:gap-px [&>[cmdk-group-items]]:border-none";

// .hx-cmd-group.
const groupLabel =
	"border-none px-2 pt-2 pb-1 font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground";

// .hx-cmd-empty.
const empty =
	"border-none px-3 py-7 text-center font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5 text-muted-foreground";

// .hx-cmd-foot with .hx-cmd-hint; on the desktop only (section CommandMenu).
const foot =
	"flex flex-none items-center gap-4 px-3.5 py-2 [border-style:solid_none_none] [border-width:1px_0_0] border-t-border font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground tablet:hidden mobile:hidden";
const hint = "inline-flex items-center gap-1.5 border-none";

function Hit({
	hit,
	onRun,
}: {
	hit: CommandMenuHit;
	onRun: (id: string) => void;
}) {
	// The selected hit comes from cmdk; SidebarItem sets `aria-selected` from it, so the row and
	// cmdk's keyboard handling (which reads `aria-selected`) agree.
	const selected = useCommandState((state) => state.value === hit.id);
	return (
		<Command.Item asChild value={hit.id} onSelect={() => onRun(hit.id)}>
			<SidebarItem
				place="option"
				size="cmd"
				selected={selected}
				tabIndex={-1}
				{...(hit.media && { media: hit.media })}
				{...(hit.state && { state: hit.state })}
				{...(hit.sub !== undefined && { sub: hit.sub })}
				{...(hit.keys && { keys: hit.keys })}
			>
				{hit.name}
			</SidebarItem>
		</Command.Item>
	);
}

/**
 * The search over everything (⌘K): a modal dialog with a search field, the page's hits in groups
 * and key hints. Implements `hx-cmd`, `hx-cmd-box`, `hx-cmd-head`, `hx-cmd-input`,
 * `hx-cmd-list`, `hx-cmd-group`, `hx-cmd-empty`, `hx-cmd-foot` and `hx-cmd-hint` of
 * `docs/design/bundle.css`, hits as `SidebarItem` (`hx-sidebar-item`); section CommandMenu of
 * `docs/design-system.md`. Built on Radix Dialog with cmdk's `Command` (the combobox, the
 * listbox and the keyboard). It opens with the focus in the search field; typing reports the
 * query, and the page filters (the component does not); ArrowDown and ArrowUp move the selected
 * hit (`aria-selected`) across the groups; Enter or a click runs a hit (`onRun` with its id);
 * Escape closes the menu and the focus returns to the trigger. With no hits it shows the page's
 * empty text in `role="status"`. The footer is hidden on tablet and phone; on the phone the menu
 * fills the screen. It registers no shortcut: the page opens it (⌘K). Every text is a prop.
 */
export function CommandMenu({
	trigger,
	"aria-label": label,
	search,
	results,
	onRun,
	hints,
	container,
	...props
}: CommandMenuProps) {
	const groups = results.groups.filter((g) => g.hits.length > 0);
	// The first hit is selected from the first render on; cmdk would select it only after its
	// items have registered, a render later.
	const first = groups[0]?.hits[0]?.id;
	return (
		<RadixDialog.Root {...props}>
			{trigger && <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger>}
			<RadixDialog.Portal container={container}>
				<RadixDialog.Overlay className={overlay}>
					<RadixDialog.Content
						asChild
						aria-label={label}
						aria-modal="true"
						aria-labelledby={undefined}
						aria-describedby={undefined}
					>
						<Command
							className={box}
							label={search.label}
							shouldFilter={false}
							{...(first !== undefined && { defaultValue: first })}
							vimBindings={false}
						>
							<div data-slot="head" className={head}>
								<span aria-hidden="true" data-slot="icon" className={icon}>
									<Icon name="search" size={16} />
								</span>
								<Command.Input
									className={input}
									placeholder={search.placeholder}
									{...(search.query !== undefined && { value: search.query })}
									{...(search.onQueryChange && {
										onValueChange: search.onQueryChange,
									})}
								/>
								<Keys data-slot="keys" keys={search.keys} />
							</div>
							<Command.List className={list} label={results.label}>
								{groups.length === 0 ? (
									<div role="status" className={empty}>
										{results.empty}
									</div>
								) : (
									groups.map((g) => (
										<Command.Group
											key={g.label}
											className={group}
											heading={
												<div data-slot="group-label" className={groupLabel}>
													{g.label}
												</div>
											}
										>
											{g.hits.map((hit) => (
												<Hit key={hit.id} hit={hit} onRun={onRun} />
											))}
										</Command.Group>
									))
								)}
							</Command.List>
							{hints && hints.length > 0 && (
								<div data-slot="foot" className={foot}>
									{hints.map((h) => (
										<span key={h.label} data-slot="hint" className={hint}>
											<Keys data-slot="keys" keys={h.keys} />
											{h.label}
										</span>
									))}
								</div>
							)}
						</Command>
					</RadixDialog.Content>
				</RadixDialog.Overlay>
			</RadixDialog.Portal>
		</RadixDialog.Root>
	);
}
