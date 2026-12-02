import { type ComponentProps, type ReactNode, useId } from "react";
import type { Device } from "../device.ts";
import { cn } from "../lib/cn.ts";

export type AuthCardProps = Omit<ComponentProps<"div">, "children"> & {
	device: Device;
	tools?: ReactNode;
	/** A decorative Logo and a direct span for the visible word mark. */
	brand: ReactNode;
	heading: ReactNode;
	hint?: ReactNode;
	/** Caller-owned form or equivalent content. */
	children: ReactNode;
};

/** The form-level error above submit (`hx-auth-error`). */
export function AuthCardAlert({ children }: Pick<AuthCardProps, "children">) {
	return (
		<div
			data-slot="auth-error"
			role="alert"
			className="rounded-md border border-solid border-destructive px-3 py-2.5 text-[13px] leading-5 text-destructive"
		>
			{children}
		</div>
	);
}

/** The labelled divider between sign-in methods (`hx-or`). */
export function AuthCardDivider({ children }: Pick<AuthCardProps, "children">) {
	return (
		<div className="flex items-center gap-3 text-[12px] leading-4 text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
			{children}
		</div>
	);
}

/**
 * The signed-out frame from AuthCard in the design system. Implements `hx-auth`,
 * `hx-auth-tools`, `hx-auth-brand` and `hx-auth-card`. Compose `hx-auth-error` with AuthCardAlert inside the form.
 */
export function AuthCard({
	device,
	tools,
	brand,
	heading,
	hint,
	children,
	className,
	...props
}: AuthCardProps) {
	const headingId = useId();
	return (
		<div
			{...props}
			data-device={device}
			className={cn(
				"relative flex min-h-[640px] flex-col items-center gap-6 overflow-auto border-none bg-sidebar px-6 pt-24 pb-12 text-foreground",
				"tablet:pt-[120px] mobile:items-stretch mobile:gap-7 mobile:bg-background mobile:pt-12 mobile:pb-6",
				"font-[family-name:var(--font-sans)] text-sm leading-5 antialiased",
				className,
			)}
		>
			{tools != null && (
				<div
					data-slot="auth-tools"
					className="absolute top-4 right-4 flex items-center gap-1 border-none mobile:top-2 mobile:right-2"
				>
					{tools}
				</div>
			)}
			<div
				data-slot="auth-brand"
				className="flex flex-col items-center self-center gap-2 border-none [&>span]:border-none [&>span]:font-semibold [&>span]:text-[26px] [&>span]:leading-[1.25] [&>span]:tracking-[-0.03em] tablet:[&>span]:text-[30px]"
			>
				{brand}
			</div>
			<section
				data-slot="auth-frame"
				aria-labelledby={headingId}
				className={cn(
					"flex w-full max-w-[400px] flex-col gap-[18px] rounded-xl border border-solid border-border bg-card p-7",
					"tablet:max-w-[460px] tablet:gap-5 tablet:p-9 mobile:max-w-none mobile:gap-5 mobile:[border:0] mobile:bg-transparent mobile:p-0",
					"[&>form]:flex [&>form]:flex-col [&>form]:gap-[inherit]",
					"[&_button[aria-busy=true]]:gap-2 [&_button[aria-busy=true]_[role=status]]:gap-2 [&_button[aria-busy=true]_[role=status]]:[font:inherit]",
					"tablet:[&_button:not([role=checkbox])]:h-11 tablet:[&_button:not([role=checkbox])]:text-[15px] mobile:[&_button:not([role=checkbox])]:h-12 mobile:[&_button:not([role=checkbox])]:text-[16px]",
					"tablet:[&_button[role=checkbox]]:py-2.5 mobile:[&_button[role=checkbox]]:py-2.5",
					"tablet:[&_input:not([type=checkbox],[type=radio],[type=hidden])]:h-11 tablet:[&_input:not([type=checkbox],[type=radio],[type=hidden])]:text-[15px]",
					"mobile:[&_input:not([type=checkbox],[type=radio],[type=hidden])]:h-12 mobile:[&_input:not([type=checkbox],[type=radio],[type=hidden])]:text-[16px]",
				)}
			>
				<div>
					<h1
						id={headingId}
						className="m-0 font-medium text-[18px] leading-[1.4] tablet:text-[20px] mobile:text-[22px]"
					>
						{heading}
					</h1>
					{hint != null && (
						<p className="mt-1 text-[12px] leading-4 text-muted-foreground">
							{hint}
						</p>
					)}
				</div>
				{children}
			</section>
		</div>
	);
}
