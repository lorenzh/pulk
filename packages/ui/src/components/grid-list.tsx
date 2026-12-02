import { type ComponentProps, type ReactNode, useId } from "react";
import type { Device } from "../device.ts";
import { cn } from "../lib/cn.ts";
import { Icon } from "./icon.tsx";

export type GridListColumn = {
	key: string;
	label: string;
	/** Optional desktop CSS grid track, such as "120px". */
	width?: string;
};
export type GridListCell = { text: string; content?: ReactNode };
export type GridListRow = {
	key: string;
	name: string;
	mark?: ReactNode;
	subline: string;
	phoneSummary: string;
	/** Display-only content, with a localized text equivalent for each column. */
	cells: Readonly<Record<string, GridListCell>>;
};
export type GridListProps = Omit<ComponentProps<"div">, "children"> & {
	device: Device;
	nameLabel: string;
	columns: readonly GridListColumn[];
	rows: readonly GridListRow[];
	tabletColumn?: string;
	onActivate?: (key: string) => void;
	loading?: { label: string };
};

const rowBase =
	"m-0 grid w-full items-center gap-4 border-none bg-card px-4 py-2.5 text-left font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5 text-foreground";
const divider = "[border-top:1px_solid_var(--border)]";

function Entry({
	row,
	device,
	columns,
	track,
	first,
	onActivate,
}: {
	row: GridListRow;
	device: Device;
	columns: readonly GridListColumn[];
	track: string;
	first: boolean;
	onActivate: GridListProps["onActivate"];
}) {
	const id = useId();
	const subline = device === "mobile" ? row.phoneSummary : row.subline;
	const description = [
		subline,
		...columns.flatMap(({ key, label }) => {
			const cell = row.cells[key];
			return cell ? [`${label}: ${cell.text}`] : [];
		}),
	].join(", ");
	return (
		<li>
			<button
				type="button"
				aria-labelledby={id}
				aria-describedby={`${id}-description`}
				data-slot="grid-row"
				className={cn(
					rowBase,
					"cursor-pointer hover:bg-accent",
					device === "desktop" ? "min-h-16" : "min-h-[68px]",
					(!first || device === "desktop") && divider,
				)}
				style={{ gridTemplateColumns: track }}
				onClick={() => onActivate?.(row.key)}
			>
				<span className="flex min-w-0 items-center gap-2">
					{row.mark}
					<span className="flex min-w-0 flex-col [overflow-wrap:anywhere]">
						<span
							data-slot="grid-name"
							id={id}
							className="border-none font-medium"
						>
							{row.name}
						</span>
						<span
							data-slot="grid-subline"
							className="border-none text-[12px] leading-4 text-muted-foreground"
						>
							{subline}
						</span>
					</span>
				</span>
				{columns.map(({ key }) => (
					<span
						key={key}
						data-column={key}
						className="min-w-0 border-none [overflow-wrap:anywhere]"
					>
						{row.cells[key]?.content ?? row.cells[key]?.text}
					</span>
				))}
				<span
					data-slot="grid-chevron"
					aria-hidden="true"
					className="grid flex-none place-items-center border-none text-muted-foreground"
				>
					<Icon name="chevron-right" size={12} />
				</span>
				<span hidden id={`${id}-description`}>
					{description}
				</span>
			</button>
		</li>
	);
}

/** Row and column keys must be unique and stable within their respective lists. */
export function GridList({
	device,
	nameLabel,
	columns,
	rows,
	tabletColumn,
	onActivate,
	loading,
	className,
	...props
}: GridListProps) {
	const visible =
		device === "desktop"
			? columns
			: columns.filter((c) => device === "tablet" && c.key === tabletColumn);
	const track =
		device === "desktop"
			? [
					"minmax(0, 1.3fr)",
					...columns.map((c) => c.width ?? "minmax(0, 1fr)"),
					"16px",
				].join(" ")
			: visible.length
				? "minmax(0, 1fr) auto 16px"
				: "minmax(0, 1fr) 16px";
	return (
		<div
			{...props}
			data-slot="grid-list"
			data-device={device}
			className={cn(
				"flex flex-col overflow-hidden rounded-lg [border:1px_solid_var(--border)]",
				className,
			)}
			{...(loading && { role: "status", "aria-label": loading.label })}
		>
			{loading ? (
				[0, 1, 2].map((index) => (
					<div
						key={index}
						data-slot="grid-skeleton"
						aria-hidden="true"
						className={cn(
							rowBase,
							"flex cursor-default gap-3.5",
							device === "desktop" ? "min-h-16" : "min-h-[68px]",
							index > 0 && divider,
						)}
					>
						<span className="size-7 shrink-0 rounded-full border-none bg-muted" />
						<span className="flex flex-col gap-1.5">
							<span className="h-3 w-24 rounded-[6px] border-none bg-muted" />
							<span className="h-3 w-32 rounded-[6px] border-none bg-muted" />
						</span>
					</div>
				))
			) : (
				<>
					{device === "desktop" && (
						<div
							data-slot="grid-header"
							className={cn(
								rowBase,
								"min-h-9 cursor-default bg-muted text-[12px] leading-4 text-muted-foreground",
							)}
							style={{ gridTemplateColumns: track }}
						>
							<span className="truncate">{nameLabel}</span>
							{columns.map((c) => (
								<span key={c.key} className="truncate">
									{c.label}
								</span>
							))}
						</div>
					)}
					{/* biome-ignore lint/a11y/noRedundantRoles: Safari drops list semantics when list-style is none. */}
					<ul role="list" className="m-0 list-none p-0">
						{rows.map((row, index) => (
							<Entry
								key={row.key}
								row={row}
								first={index === 0}
								columns={visible}
								track={track}
								device={device}
								onActivate={onActivate}
							/>
						))}
					</ul>
				</>
			)}
		</div>
	);
}
