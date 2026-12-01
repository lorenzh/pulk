import type { Dialog as RadixDialog } from "radix-ui";
import type { ReactElement, ReactNode } from "react";
import { Dialog } from "./dialog.tsx";
import { Keys } from "./keys.tsx";

/** A row of the overview: the action, verb first, and its keys, one entry per key. */
export type KeyboardShortcut = { action: string; keys: readonly string[] };

/** A group of rows under its title ("Navigation"). */
export type KeyboardShortcutGroup = {
	title: string;
	shortcuts: readonly KeyboardShortcut[];
};

export type KeyboardShortcutsProps = Omit<
	RadixDialog.DialogProps,
	"children" | "modal"
> & {
	/** The element that opens the overview; the focus returns to it on close. */
	trigger?: ReactElement;
	/** The heading ("Keyboard shortcuts"); it names the dialog. */
	title: ReactNode;
	/** The accessible name of the close button ("Close"). */
	closeLabel: string;
	groups: readonly KeyboardShortcutGroup[];
	/** The element the open overview is rendered into (see `Dialog`). */
	container?: Element | DocumentFragment | null;
};

// .hx-shortcut-group, .hx-shortcut-title and .hx-shortcut (bundle.css lines 479–481).
const group = "flex flex-col gap-0.5 border-none";
const title =
	"m-0 mb-1 border-none font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground";
const row =
	"flex min-h-8 items-center justify-between gap-4 border-none font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5";

/**
 * The overview of the keyboard shortcuts: a `Dialog` with the close header, no description and
 * no footer, its body `hx-shortcuts` with groups of rows, each the action and its keys. Implements
 * `hx-shortcuts`, `hx-shortcut-group`, `hx-shortcut-title` and `hx-shortcut` of
 * `docs/design/bundle.css` with `Keys`; section KeyboardShortcuts of `docs/design-system.md`. As
 * a dialog it traps the focus, Escape and the close button close it, and the focus returns to the
 * trigger. It registers no shortcut: the page opens it (with `?` or from the account menu). The
 * groups and rows are props.
 */
export function KeyboardShortcuts({
	groups,
	...props
}: KeyboardShortcutsProps) {
	return (
		<Dialog {...props} body="shortcuts">
			{groups.map((g) => (
				<div key={g.title} className={group}>
					<h3 className={title}>{g.title}</h3>
					{g.shortcuts.map((s) => (
						<div key={s.action} className={row}>
							<span className="border-none">{s.action}</span>
							<Keys keys={s.keys} />
						</div>
					))}
				</div>
			))}
		</Dialog>
	);
}
