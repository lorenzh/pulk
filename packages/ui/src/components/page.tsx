import { type ComponentProps, type ReactNode, useId } from "react";
import type { Device } from "../device.ts";
import { cn } from "../lib/cn.ts";

export type PageWidth = "default" | "wide";
export type PageSpacing = "default" | "list" | "needs" | "index";

export type PageSection = {
	key: string;
	title: string;
	description?: ReactNode;
	tight?: boolean;
	children: ReactNode;
};

export type PageFooter = {
	note?: ReactNode;
	/** Use direct Button children or a fragment of buttons. */
	actions: ReactNode;
};

type PageLayout = {
	wrapColumn: (column: ReactNode) => ReactNode;
	columnClassName?: string;
	footerColumnClassName?: string;
};

export type PageProps = Omit<ComponentProps<"div">, "children"> & {
	/** Defaults to the device inherited from AppShell. */
	device?: Device;
	width?: PageWidth;
	spacing?: PageSpacing;
	/** Use a unique, stable key for each section. */
	sections?: readonly PageSection[];
	/** Free-form content before the sections, such as a filter or empty state. */
	children?: ReactNode;
	loading?: { label: string };
	footer?: PageFooter;
};

const gutters = "mx-auto w-full px-8 tablet:px-6 mobile:px-4";
const columnPadding: Record<PageSpacing, string> = {
	default: "pt-2 mobile:pt-1",
	list: "pt-6",
	needs: "pt-4",
	index: "pt-4",
};
const divider =
	"border-none [border-top:1px_solid_var(--border)] first:[border-top:0]";
const sectionText = "border-none font-[family-name:var(--font-sans)] leading-5";
const touchLinks =
	"tablet:[&_a:not([data-slot=item-row])]:relative mobile:[&_a:not([data-slot=item-row])]:relative tablet:[&_a:not([data-slot=item-row])]:before:absolute mobile:[&_a:not([data-slot=item-row])]:before:absolute tablet:[&_a:not([data-slot=item-row])]:before:top-1/2 mobile:[&_a:not([data-slot=item-row])]:before:top-1/2 tablet:[&_a:not([data-slot=item-row])]:before:left-1/2 mobile:[&_a:not([data-slot=item-row])]:before:left-1/2 tablet:[&_a:not([data-slot=item-row])]:before:h-[max(100%,44px)] mobile:[&_a:not([data-slot=item-row])]:before:h-[max(100%,44px)] tablet:[&_a:not([data-slot=item-row])]:before:w-[max(100%,44px)] mobile:[&_a:not([data-slot=item-row])]:before:w-[max(100%,44px)] tablet:[&_a:not([data-slot=item-row])]:before:[transform:translate(-50%,-50%)] mobile:[&_a:not([data-slot=item-row])]:before:[transform:translate(-50%,-50%)]";

function Section({ title, description, tight, children }: PageSection) {
	const titleId = useId();
	return (
		<section
			aria-labelledby={titleId}
			data-slot="page-section"
			className={cn(
				divider,
				"grid grid-cols-[minmax(0,1fr)] gap-3.5 py-7 tablet:py-6 mobile:py-6",
			)}
		>
			<div>
				<h2
					id={titleId}
					className={cn(sectionText, "m-0 font-medium text-[14px] leading-5")}
				>
					{title}
				</h2>
				{description != null && (
					<p
						className={cn(
							sectionText,
							"m-0 mt-1 text-[13px] leading-5 text-muted-foreground",
						)}
					>
						{description}
					</p>
				)}
			</div>
			<div
				data-slot="page-fields"
				data-tight={tight ? "true" : undefined}
				className={cn(
					"flex min-w-0 flex-col border-none",
					tight ? "gap-1.5" : "gap-[18px]",
				)}
			>
				{children}
			</div>
		</section>
	);
}

function Skeletons({ label }: { label: string }) {
	return (
		<div aria-label={label} role="status">
			{[0, 1].map((index) => (
				<div
					key={index}
					data-slot="page-skeleton"
					aria-hidden="true"
					className={cn(divider, "flex flex-col gap-3.5 py-7")}
				>
					<span className="block h-3 w-2/5 rounded-[6px] border-none bg-muted" />
					<span className="block h-3 w-3/5 rounded-[6px] border-none bg-muted" />
				</div>
			))}
		</div>
	);
}

/** A scrolling column and persistent footer for a bounded AppShell or other flex layout. */
export function Page({ children, ...props }: PageProps) {
	return <PageFrame page={props}>{children}</PageFrame>;
}

/** Shared by Page and Settings to keep the column, sections and fixed footer in sync. */
export function PageFrame({
	page: {
		device,
		width = "default",
		spacing = "default",
		sections,
		loading,
		footer,
		className,
		...props
	},
	children,
	layout,
}: {
	page: Omit<PageProps, "children">;
	children?: ReactNode;
	layout?: PageLayout;
}) {
	const cap =
		spacing === "needs"
			? "max-w-[760px]"
			: width === "wide"
				? "max-w-[944px]"
				: "max-w-[704px]";
	const column = (
		<div
			data-slot="page-column"
			className={cn(
				gutters,
				cap,
				"border-none pb-10 mobile:pb-8",
				columnPadding[spacing],
				touchLinks,
				layout?.columnClassName,
			)}
		>
			{children}
			{loading ? (
				<Skeletons label={loading.label} />
			) : (
				sections?.map(({ key, ...section }) => (
					<Section key={key} {...section} />
				))
			)}
		</div>
	);
	return (
		<div
			{...props}
			data-device={device}
			className={cn("flex min-h-0 flex-auto flex-col border-none", className)}
		>
			<div
				data-slot="page-scroll"
				className="min-h-0 flex-auto overflow-auto border-none"
			>
				{layout ? layout.wrapColumn(column) : column}
			</div>
			{footer && (
				<footer
					data-slot="page-footer"
					className="flex-none border-none [border-top:1px_solid_var(--border)] bg-background"
				>
					<div
						className={cn(
							gutters,
							cap,
							"flex items-center justify-end gap-2 border-none py-3 mobile:[&>button]:h-auto mobile:[&>button]:min-h-11 mobile:[&>button]:min-w-0 mobile:grid mobile:auto-cols-fr mobile:grid-flow-col mobile:items-stretch mobile:[&>button]:whitespace-normal mobile:[&>button]:[overflow-wrap:anywhere]",
							layout?.footerColumnClassName,
						)}
					>
						{footer.note != null && (
							<span
								data-slot="page-note"
								className={cn(
									sectionText,
									"mr-auto text-[13px] leading-5 text-muted-foreground mobile:hidden",
								)}
							>
								{footer.note}
							</span>
						)}
						{footer.actions}
					</div>
				</footer>
			)}
		</div>
	);
}
