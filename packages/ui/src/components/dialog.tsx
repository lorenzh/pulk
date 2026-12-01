import { Dialog as RadixDialog } from "radix-ui";
import type { ReactElement, ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import { Button } from "./button.tsx";

/**
 * `default`: `hx-dialog-body`; `list`: `hx-dialog-body--list`, 8px at top and bottom for a list;
 * `shortcuts`: `hx-dialog-body.hx-shortcuts`, 20px between its groups and 24px at the bottom (the
 * keyboard shortcuts overview, `KeyboardShortcuts`).
 */
export type DialogBody = "default" | "list" | "shortcuts";

export type DialogProps = Omit<
	RadixDialog.DialogProps,
	"children" | "modal"
> & {
	/** The element that opens the dialog, usually a `Button`; the focus returns to it on close. */
	trigger?: ReactElement;
	/** The heading; it names the dialog. */
	title: ReactNode;
	/** The line below the heading; it describes the dialog. Without it there is no line. */
	description?: ReactNode;
	/** The accessible name of the close button in the header ("Close"). */
	closeLabel: string;
	/** The body. */
	children: ReactNode;
	/** The buttons at the bottom: cancel as `outline` left of the primary button. */
	footer?: ReactNode;
	body?: DialogBody;
	/**
	 * The element the open dialog is rendered into; the default is `document.body`. Inside an
	 * element with `data-theme` or `data-device` (a catalog case), pass that element so that the
	 * dialog keeps its theme and device.
	 */
	container?: Element | DocumentFragment | null;
};

// .hx-overlay of docs/design/bundle.css, fixed to the viewport: section Dialog allows
// `position: fixed` instead of a `position: relative` frame.
const overlay =
	"fixed inset-0 z-50 grid place-items-center p-4 border-none bg-overlay";

// .hx-dialog. The shadow is an arbitrary property: the shadow-* utility adds Tailwind's empty
// ring shadows in front of it.
const dialog =
	"w-[min(460px,100%)] rounded-xl border border-solid border-border bg-popover text-popover-foreground [box-shadow:var(--shadow-dialog)]";

// .hx-dialog-header.hx-dialog-header--close and .hx-grow.
const header = "flex items-start gap-3 px-6 pt-6 pb-0 border-none";
const heading = "flex-1 basis-0 min-w-0 border-none";

// .hx-dialog-title and .hx-dialog-desc.
const title =
	"m-0 border-none font-[family-name:var(--font-sans)] font-medium text-[16px] leading-6";
const description =
	"mt-1 mx-0 mb-0 border-none text-[13px] leading-5 text-muted-foreground";

// .hx-dialog-body, .hx-dialog-body--list and .hx-dialog-body.hx-shortcuts; .hx-dialog-footer,
// 12px on top after a list body.
const bodies: Record<DialogBody, string> = {
	default: "px-6 py-5",
	list: "px-6 py-2",
	shortcuts: "px-6 pt-5 pb-6 gap-5",
};
const body = "flex flex-col gap-3 border-none";
const footers: Record<DialogBody, string> = {
	default: "pt-0",
	list: "pt-3",
	shortcuts: "pt-0",
};
const footer = "flex justify-end gap-2 px-6 pb-6 border-none";

function CloseIcon() {
	return (
		<svg
			viewBox="0 0 14 14"
			width="14"
			height="14"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			aria-hidden="true"
		>
			<path d="M3.5 3.5l7 7M10.5 3.5l-7 7" />
		</svg>
	);
}

/**
 * Interrupts for a self-contained task (connect a machine, revoke access). Implements
 * `hx-overlay`, `hx-dialog` and its parts (`hx-dialog-header--close`, `hx-dialog-title`,
 * `hx-dialog-desc`, `hx-dialog-body`, `hx-dialog-body--list`, `hx-dialog-footer`) of
 * `docs/design/bundle.css` on Radix Dialog; section Dialog of `docs/design-system.md`. It is
 * modal: on open the focus moves into the dialog and stays there (Tab and Shift+Tab cycle), the
 * rest of the page is hidden from assistive technology, Escape or the close button closes it
 * and the focus returns to the element that opened it. The title names the dialog, the
 * description, when given, describes it; the close button is a ghost icon button named by `closeLabel`.
 * Not included in this slice: the header without a close button (`hx-dialog-header` alone) and
 * the layer inside the app shell (`hx-shell-layer`); the dialog always lies on `hx-overlay`.
 */
export function Dialog({
	trigger,
	title: titleText,
	description: descriptionText,
	closeLabel,
	children,
	footer: footerContent,
	body: bodyVariant = "default",
	container,
	...props
}: DialogProps) {
	return (
		<RadixDialog.Root {...props}>
			{trigger && <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger>}
			<RadixDialog.Portal container={container}>
				<RadixDialog.Overlay className={overlay}>
					<RadixDialog.Content
						className={dialog}
						{...(descriptionText === undefined && {
							"aria-describedby": undefined,
						})}
					>
						<div className={header}>
							<div className={heading}>
								<RadixDialog.Title className={title}>
									{titleText}
								</RadixDialog.Title>
								{descriptionText !== undefined && (
									<RadixDialog.Description className={description}>
										{descriptionText}
									</RadixDialog.Description>
								)}
							</div>
							<RadixDialog.Close asChild>
								<Button variant="ghost" size="sm" icon aria-label={closeLabel}>
									<CloseIcon />
								</Button>
							</RadixDialog.Close>
						</div>
						<div className={cn(body, bodies[bodyVariant])}>{children}</div>
						{footerContent && (
							<div className={cn(footer, footers[bodyVariant])}>
								{footerContent}
							</div>
						)}
					</RadixDialog.Content>
				</RadixDialog.Overlay>
			</RadixDialog.Portal>
		</RadixDialog.Root>
	);
}
