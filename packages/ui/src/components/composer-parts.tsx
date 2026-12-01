import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import { Button } from "./button.tsx";
import { Icon } from "./icon.tsx";
import { Menu, type MenuProps } from "./menu.tsx";

/** The menu a button opens: its entries from the page, its portal and, if wanted, its state. */
type MenuOwnProps = Pick<
	MenuProps,
	"entries" | "container" | "open" | "defaultOpen" | "onOpenChange"
>;

// Splits the props of the menu from those of its trigger button; a prop the page leaves out stays
// out (exact optional props).
function split<T extends MenuOwnProps>({
	entries,
	container,
	open,
	defaultOpen,
	onOpenChange,
	...rest
}: T) {
	const menu: MenuOwnProps = {
		entries,
		...(container !== undefined && { container }),
		...(open !== undefined && { open }),
		...(defaultOpen !== undefined && { defaultOpen }),
		...(onOpenChange !== undefined && { onOpenChange }),
	};
	return [menu, rest] as const;
}

export type ComposerAttachProps = Omit<
	ComponentProps<"button">,
	"children" | "className" | "aria-label" | "type"
> &
	MenuOwnProps & {
		/** For example "Add a file, a photo or a camera picture". */
		"aria-label": string;
		/** Layout only; the look is fixed. */
		className?: string;
	};

/**
 * The attach button `+` of the composer, a ghost icon button that opens a `Menu` of the page's
 * items (File, Photo, Take a picture). Implements the attach button (`hx-btn--ghost
 * hx-btn--icon` with the `plus` icon) of `div.hx-composer-row` in `docs/design/bundle.css`;
 * section Composer of `docs/design-system.md`.
 */
export function ComposerAttach(all: ComposerAttachProps) {
	const [menu, props] = split(all);
	return (
		<Menu
			side="top"
			{...menu}
			trigger={
				<Button variant="ghost" icon {...props}>
					<Icon name="plus" size={16} />
				</Button>
			}
		/>
	);
}

export type ComposerPickerProps = Omit<
	ComponentProps<"button">,
	"children" | "className" | "type"
> &
	MenuOwnProps & {
		/** The current value, for example "Sonnet" or, on the phone, "Sonnet · Medium". */
		label: string;
		/** Layout only; the look is fixed. */
		className?: string;
	};

/**
 * A picker of the composer (model, effort, permissions): a small ghost button with the current
 * value and the caret "▾", at most 150px on the phone, that opens a `compact` `Menu` with the
 * page's radio rows (on the phone, model and effort share one picker whose menu has a group per
 * setting and a foot "Done"). Implements `button.hx-composer-pick` with `span.hx-composer-caret`
 * of `docs/design/bundle.css`; sections Composer and Menu of `docs/design-system.md`. An
 * `aria-label` from the page may name the setting, for example "Model · Claude Code, current
 * Sonnet".
 */
export function ComposerPicker(all: ComposerPickerProps) {
	const [menu, { label, className, "aria-label": name, ...props }] = split(all);
	return (
		<Menu
			variant="compact"
			side="top"
			{...menu}
			trigger={
				<Button
					variant="ghost"
					size="sm"
					className={cn(
						"min-w-0 gap-1 mobile:max-w-[150px] mobile:px-1.5",
						className,
					)}
					{...(name !== undefined && { "aria-label": name })}
					{...props}
				>
					<span
						data-slot="pick-label"
						className="overflow-hidden text-ellipsis border-none"
					>
						{label}
					</span>
					<span
						aria-hidden="true"
						data-slot="pick-caret"
						className="flex-none border-none text-[10px]"
					>
						▾
					</span>
				</Button>
			}
		/>
	);
}

export type ComposerReplyProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** In bold before the quote, for example "Reply to Builder". */
	label: ReactNode;
	/** One line of the quoted message; shortens with "…". */
	children: ReactNode;
	/** The name of the close button, for example "Cancel reply". */
	cancelLabel: string;
	/** Reports a click on the close button. */
	onCancel: () => void;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The reply line above the field: the `reply` icon, the label in bold and one line of the quoted
 * message in the type of the quote, and a small ghost close button ("×", Cancel reply). Section
 * Composer of `docs/design-system.md` ("a line with the quote and ×"); the line has no `hx-`
 * class of its own: an 8px flex row with `span.hx-icon`, the text in the type of `hx-quote` and
 * `hx-btn--ghost hx-btn--icon hx-btn--sm` of `docs/design/bundle.css` (execution decision E16).
 */
export function ComposerReply({
	label,
	children,
	cancelLabel,
	onCancel,
	className,
	...props
}: ComposerReplyProps) {
	return (
		<div
			className={cn("flex items-center gap-2 border-none", className)}
			{...props}
		>
			<span
				data-slot="reply-icon"
				className="grid flex-none place-items-center border-none text-muted-foreground"
			>
				<Icon name="reply" size={14} />
			</span>
			<span
				data-slot="reply-text"
				className="min-w-0 flex-[1_1_0] overflow-hidden text-ellipsis whitespace-nowrap border-none font-[family-name:var(--font-sans)] font-normal text-[12px] text-muted-foreground leading-[18px]"
			>
				<b className="border-none font-medium text-foreground">{label}</b>{" "}
				{children}
			</span>
			<Button
				data-slot="cancel"
				variant="ghost"
				size="sm"
				icon
				aria-label={cancelLabel}
				onClick={onCancel}
			>
				<Icon name="close" size={14} />
			</Button>
		</div>
	);
}

/** The icon of an attached file: `image` for a picture, `file` for every other file. */
export type ComposerChipIcon = "file" | "image";

export type ComposerChipProps = Omit<
	ComponentProps<"button">,
	"children" | "className" | "aria-label" | "onClick" | "type"
> & {
	/** Names the action, for example "Remove screenshot.png". */
	"aria-label": string;
	/** The file name. */
	name: ReactNode;
	/** The file size, for example "212 KB". */
	size: ReactNode;
	icon?: ComposerChipIcon;
	/** Reports a click on the chip, which removes the attachment. */
	onRemove: () => void;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * An attachment in the field of the composer: a button with the file's icon, its name, its size
 * and the remove icon (`close` at 10px); a click removes it. Implements `button.hx-attachment`
 * with `span.hx-icon` of `docs/design/bundle.css` (36px high on the desktop, 44px on tablet and
 * phone); section Composer of `docs/design-system.md`. The chips stand in `ChatAttachments`.
 */
export function ComposerChip({
	name,
	size,
	icon = "file",
	onRemove,
	className,
	...props
}: ComposerChipProps) {
	return (
		<button
			type="button"
			onClick={onRemove}
			className={cn(
				"inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-border border-solid bg-background px-2.5 font-[family-name:var(--font-sans)] font-normal text-[12px] text-foreground leading-4 tablet:h-11 mobile:h-11",
				className,
			)}
			{...props}
		>
			<Icon name={icon} size={14} />
			<span data-slot="chip-name" className="border-none">
				{name}
			</span>
			<small
				data-slot="chip-size"
				className="border-none text-[12px] text-muted-foreground"
			>
				{size}
			</small>
			<span
				aria-hidden="true"
				data-slot="chip-remove"
				className="grid flex-none place-items-center border-none text-muted-foreground"
			>
				<Icon name="close" size={10} />
			</span>
		</button>
	);
}
