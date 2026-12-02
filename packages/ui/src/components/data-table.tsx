import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import { type BotState, StateMark } from "./state-mark.tsx";

export type DataTableColumn = {
	key: string;
	label: string;
	numeric?: boolean;
	mono?: boolean;
};
export type DataTableStatus = { state: BotState; label: string };
type DisplayCell = string | number | DataTableStatus;
export type DataTableRow = { key: string } & (
	| { interactive: true; cells: Readonly<Record<string, DisplayCell>> }
	| {
			interactive?: false;
			cells: Readonly<Record<string, ReactNode | DataTableStatus>>;
	  }
);
export type DataTableProps = Omit<ComponentProps<"table">, "children"> & {
	columns: readonly DataTableColumn[];
	rows: readonly DataTableRow[];
	selectedKey?: string;
	onActivate?: (key: string) => void;
};

function cellContent(cell: ReactNode | DataTableStatus) {
	if (cell && typeof cell === "object" && "state" in cell)
		return <StateMark state={cell.state}>{cell.label}</StateMark>;
	return cell;
}
const numeric = "text-right font-[family-name:var(--font-mono)] text-[12px]";

/** Use unique row and column keys. Cell values are addressed by column key. */
export function DataTable({
	columns,
	rows,
	selectedKey,
	onActivate,
	className,
	...props
}: DataTableProps) {
	return (
		<table
			{...props}
			data-slot="data-table"
			className={cn(
				"w-full border-collapse border-none text-[13px] leading-5",
				className,
			)}
		>
			<thead>
				<tr>
					{columns.map((column) => (
						<th
							key={column.key}
							scope="col"
							className={cn(
								"h-8 whitespace-nowrap border-none px-3 py-0 text-left font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground",
								column.numeric && numeric,
							)}
						>
							{column.label}
						</th>
					))}
				</tr>
			</thead>
			<tbody>
				{rows.map((row) => (
					<tr
						key={row.key}
						className={cn(
							"border-none",
							row.interactive &&
								"cursor-pointer hover:[&>td]:bg-accent aria-selected:[&>td]:bg-accent focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2",
						)}
						{...(row.interactive && {
							tabIndex: 0,
							"aria-selected": row.key === selectedKey || undefined,
							onClick: () => onActivate?.(row.key),
							onKeyDown: (event) => {
								if (event.key === "Enter" || event.key === " ") {
									event.preventDefault();
									if (!event.repeat) onActivate?.(row.key);
								}
							},
						})}
					>
						{columns.map((column) => (
							<td
								key={column.key}
								className={cn(
									"h-10 whitespace-nowrap border-none [border-top:1px_solid_var(--border)] px-3 py-0",
									column.numeric && numeric,
									column.mono &&
										"font-[family-name:var(--font-mono)] text-[12px]",
								)}
							>
								{cellContent(row.cells[column.key])}
							</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	);
}
