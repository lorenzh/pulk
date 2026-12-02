import { type ComponentProps, type ReactNode, useId, useRef } from "react";
import type { Device } from "../device.ts";
import { cn } from "../lib/cn.ts";

export type ShellNav = "open" | "rail" | "closed";

type Bindings<T extends "aside" | "div" | "button" | "span" | "h1"> = Omit<
	ComponentProps<T>,
	"children" | "className" | "style"
>;

export type AppShellPanel = {
	title: string;
	close: ReactNode;
	children: ReactNode;
	resizeLabel: string;
	bindings?: Bindings<"aside">;
	gripRef?: ComponentProps<"span">["ref"];
};

export type AppShellProps = Omit<
	ComponentProps<"div">,
	"title" | "children"
> & {
	device: Device;
	nav?: ShellNav;
	title: string;
	navigationLabel: string;
	brand?: ReactNode;
	navigationActions?: ReactNode;
	navigation?: ReactNode;
	account?: ReactNode;
	/** Leading control in the page head, typically the phone menu or Back button. */
	opener?: ReactNode;
	/** Breadcrumb links before the heading, with 44px touch targets on tablet and mobile. */
	breadcrumbs?: ReactNode;
	actions?: ReactNode;
	status?: ReactNode;
	children: ReactNode;
	panel?: AppShellPanel;
	panelWidth?: number;
	onPanelWidthChange?: (width: number) => void;
	drawerBindings?: Bindings<"aside">;
	mainBindings?: Bindings<"div">;
	headingBindings?: Bindings<"h1">;
	scrimBindings?: Bindings<"button">;
};

const defaultNav: Record<Device, ShellNav> = {
	desktop: "open",
	tablet: "rail",
	mobile: "closed",
};

function effectiveNav(device: Device, nav?: ShellNav) {
	if (nav === "open" || nav === defaultNav[device]) return nav;
	if (device === "desktop" && nav === "rail") return nav;
	return defaultNav[device];
}

function panelPixels(value = 360) {
	return Number.isFinite(value) ? Math.min(560, Math.max(320, value)) : 360;
}

const head =
	"flex h-14 flex-none items-center gap-2.5 border-none [border-bottom:1px_solid_var(--border)]";
const heading =
	"m-0 truncate border-none font-[family-name:var(--font-sans)] font-medium text-[15px] leading-5";

function Panel({
	panel,
	device,
	panelWidth,
	onPanelWidthChange,
}: Pick<AppShellProps, "device" | "panelWidth" | "onPanelWidthChange"> & {
	panel: AppShellPanel;
}) {
	const id = useId();
	const drag = useRef<{ id: number; x: number; width: number } | null>(null);
	const width = panelPixels(panelWidth);
	return (
		<aside
			aria-labelledby={id}
			{...panel.bindings}
			data-slot="panel"
			style={device === "mobile" ? undefined : { width }}
			className={cn(
				"flex flex-none flex-col border-none bg-background",
				device === "mobile"
					? "absolute inset-0 z-30"
					: "[border-left:1px_solid_var(--border)]",
				device === "desktop" && "relative",
				device === "tablet" &&
					"absolute inset-y-0 right-0 z-20 [box-shadow:var(--shadow-dialog)]",
			)}
		>
			{device !== "mobile" && (
				// biome-ignore lint/a11y/useSemanticElements: this is a draggable window splitter.
				<span
					role="separator"
					aria-orientation="vertical"
					aria-label={panel.resizeLabel}
					tabIndex={0}
					ref={panel.gripRef}
					aria-valuemin={320}
					aria-valuemax={560}
					aria-valuenow={width}
					className={cn(
						"absolute inset-y-0 z-2 grid touch-none cursor-col-resize place-items-center border-none before:h-11 before:w-1 before:rounded-[2px] before:bg-[color-mix(in_oklch,var(--foreground)_32%,var(--background))] before:[box-shadow:0_0_0_3px_var(--background)] before:transition-[background-color,height] before:duration-[120ms] hover:before:h-16 hover:before:bg-primary active:before:h-16 active:before:bg-primary focus-visible:outline-none focus-visible:before:h-16 focus-visible:before:bg-primary",
						device === "tablet" ? "-left-3.5 w-7" : "-left-2 w-4",
					)}
					onKeyDown={(event) => {
						if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
						event.preventDefault();
						onPanelWidthChange?.(
							panelPixels(width + (event.key === "ArrowLeft" ? 16 : -16)),
						);
					}}
					onPointerDown={(event) => {
						if (event.button !== 0 || drag.current) return;
						event.currentTarget.setPointerCapture(event.pointerId);
						drag.current = { id: event.pointerId, x: event.clientX, width };
					}}
					onPointerMove={(event) => {
						const start = drag.current;
						if (start && start.id === event.pointerId)
							onPanelWidthChange?.(
								panelPixels(start.width + start.x - event.clientX),
							);
					}}
					onLostPointerCapture={() => {
						drag.current = null;
					}}
				/>
			)}
			<header
				data-slot="panel-head"
				className={cn(head, device === "mobile" ? "px-4" : "px-5")}
			>
				<span id={id} className={cn(heading, "min-w-0 flex-1")}>
					{panel.title}
				</span>
				{panel.close}
			</header>
			{panel.children}
		</aside>
	);
}

/** The bounded page frame from AppShell. Callers own the open surfaces and their focus. */
export function AppShell({
	device,
	nav,
	title,
	navigationLabel,
	brand,
	navigationActions,
	navigation,
	account,
	opener,
	breadcrumbs,
	actions,
	status,
	children,
	panel,
	panelWidth,
	onPanelWidthChange,
	drawerBindings,
	mainBindings,
	headingBindings,
	scrimBindings,
	className,
	...props
}: AppShellProps) {
	const mode = effectiveNav(device, nav);
	const tabletOpen = device === "tablet" && mode === "open";
	return (
		<div
			{...props}
			data-device={device}
			data-nav={mode}
			className={cn(
				"relative flex overflow-hidden border-none bg-background text-foreground",
				className,
			)}
		>
			{device === "mobile" && mode === "open" && (
				<button
					{...scrimBindings}
					type="button"
					aria-hidden="true"
					tabIndex={-1}
					data-slot="scrim"
					className="absolute inset-0 z-44 border-none bg-[var(--overlay)] p-0"
				/>
			)}
			{mode !== "closed" && (
				<aside
					aria-label={navigationLabel}
					{...drawerBindings}
					data-slot="navigation"
					className={cn(
						"flex min-h-0 flex-none flex-col border-none [border-right:1px_solid_var(--sidebar-border)] bg-sidebar text-sidebar-foreground transition-[width] duration-150 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:[transition:none]",
						mode === "rail" ? "w-14" : "w-[280px]",
						(tabletOpen || device === "mobile") &&
							"absolute inset-y-0 left-0 z-45 [box-shadow:var(--shadow-dialog)]",
						tabletOpen && "w-80",
						device === "mobile" && "w-[86%] max-w-80",
					)}
				>
					<div
						data-slot="navigation-head"
						className={cn(
							"flex h-14 flex-none items-center gap-2 border-none",
							mode === "rail" ? "justify-center" : "px-4",
						)}
					>
						<span
							data-slot="brand"
							className="flex items-center gap-2 border-none rail:hidden"
						>
							{brand}
						</span>
						<span className="grow rail:hidden" />
						{navigationActions}
					</div>
					<div className="min-h-0 flex-auto overflow-auto">{navigation}</div>
					<div
						data-slot="account-foot"
						className="relative flex-none border-none [border-top:1px_solid_var(--sidebar-border)] p-2 [&>button]:h-11"
					>
						{account}
					</div>
				</aside>
			)}
			<div
				{...mainBindings}
				data-slot="main"
				className={cn(
					"flex min-w-0 flex-auto flex-col border-none",
					tabletOpen && "ml-14",
				)}
			>
				<header
					data-slot="head"
					className={cn(head, device === "mobile" ? "px-4" : "px-6")}
				>
					{opener}
					<div
						className={cn(
							"contents",
							device !== "desktop" && "[&_a[href]]:touch-link-target",
						)}
					>
						{breadcrumbs}
					</div>
					<div className="flex min-w-0 flex-1 flex-col">
						<h1 {...headingBindings} className={heading}>
							{title}
						</h1>
					</div>
					{actions}
				</header>
				{status}
				{children}
			</div>
			{panel && (
				<Panel
					device={device}
					panel={panel}
					{...(panelWidth !== undefined && { panelWidth })}
					{...(onPanelWidthChange && { onPanelWidthChange })}
				/>
			)}
		</div>
	);
}
