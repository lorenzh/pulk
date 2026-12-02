import { type ComponentProps, type ReactNode, useId } from "react";
import { cn } from "../lib/cn.ts";
import { Checkbox } from "./checkbox.tsx";

export type ItemListRow = {
	key: string;
	title: string;
	mark?: ReactNode;
	subline?: ReactNode;
	meta?: ReactNode;
};

export type ItemListStaticRow = ItemListRow & {
	actions?: ReactNode;
	children?: ReactNode;
};

export type ItemListCheckRow = ItemListRow & { checked: boolean };
export type ItemListLinkRow = ItemListRow &
	Pick<ComponentProps<"a">, "href" | "onClick" | "aria-current"> & {
		href: string;
	};

type ItemListBase = Omit<ComponentProps<"div">, "children">;

type ItemListSelection =
	| {
			variant: "plain";
			rows: readonly ItemListRow[];
			openKey?: string;
			onActivate?: (key: string) => void;
			onCheckedChange?: never;
	  }
	| {
			variant: "bordered" | "wrap";
			rows: readonly ItemListStaticRow[];
			openKey?: never;
			onActivate?: never;
			onCheckedChange?: never;
	  }
	| {
			variant: "compact";
			rows: readonly ItemListCheckRow[];
			openKey?: never;
			onActivate?: never;
			onCheckedChange?: (key: string, checked: boolean) => void;
	  }
	| {
			variant: "link";
			rows: readonly ItemListLinkRow[];
			openKey?: never;
			onActivate?: never;
			onCheckedChange?: never;
	  };

export type ItemListProps = ItemListBase & ItemListSelection;

const borderedRow =
	"flex min-h-[52px] items-center gap-3 border-none [border-top:1px_solid_var(--border)] px-3.5 py-2.5 first:[border-top:0] font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5";
const plainRow =
	"m-0 flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-md border-none bg-transparent px-3 py-1.5 text-left font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5 text-foreground hover:bg-accent aria-pressed:bg-accent";

function Mark({ children }: { children: ReactNode }) {
	if (children == null) return null;
	return (
		<span
			data-slot="item-mark"
			className="inline-flex flex-none items-center border-none"
		>
			{children}
		</span>
	);
}

function RowText({
	row,
	id,
	plain,
}: {
	row: ItemListRow;
	id?: string;
	plain?: boolean;
}) {
	return (
		<span className="flex min-w-0 flex-1 flex-col border-none">
			<span
				id={id}
				data-slot="item-title"
				className={cn(
					"border-none [overflow-wrap:anywhere]",
					plain && "font-medium",
				)}
			>
				{row.title}
			</span>
			{row.subline != null && (
				<span
					data-slot="item-subline"
					className={cn(
						"border-none text-[12px] leading-4 text-muted-foreground",
						plain && "truncate",
					)}
				>
					{row.subline}
				</span>
			)}
		</span>
	);
}

function Meta({ children }: { children: ReactNode }) {
	if (children == null) return null;
	return (
		<span
			data-slot="item-meta"
			className="border-none text-right font-[family-name:var(--font-mono)] text-[12px] leading-4 whitespace-nowrap text-muted-foreground"
		>
			{children}
		</span>
	);
}

function PlainRow({
	row,
	pressed,
	onActivate,
}: {
	row: ItemListRow;
	pressed: boolean;
	onActivate?: (key: string) => void;
}) {
	const id = useId();
	return (
		<button
			type="button"
			aria-labelledby={id}
			aria-pressed={pressed}
			data-slot="item-row"
			className={plainRow}
			onClick={() => onActivate?.(row.key)}
		>
			<Mark>{row.mark}</Mark>
			<RowText row={row} id={id} plain />
			<Meta>{row.meta}</Meta>
		</button>
	);
}

function StaticRow({ row, wrap }: { row: ItemListStaticRow; wrap: boolean }) {
	return (
		<div
			data-slot="item-row"
			className={cn(
				borderedRow,
				"[&>button]:h-7 tablet:[&>button]:h-11 mobile:[&>button]:h-11",
				wrap && "flex-wrap",
			)}
		>
			<Mark>{row.mark}</Mark>
			<RowText row={row} />
			<Meta>{row.meta}</Meta>
			{row.actions}
			{row.children}
		</div>
	);
}

function CheckRow({
	row,
	onCheckedChange,
}: {
	row: ItemListCheckRow;
	onCheckedChange?: (key: string, checked: boolean) => void;
}) {
	const id = useId();
	return (
		<Checkbox
			type="button"
			variant="row"
			className="min-h-11 py-1.5 [&:not(:has(~[data-slot=item-row]))]:rounded-b-lg"
			data-slot="item-row"
			aria-labelledby={id}
			checked={row.checked}
			onCheckedChange={(checked) => onCheckedChange?.(row.key, checked)}
			hint={row.meta != null ? <Meta>{row.meta}</Meta> : undefined}
		>
			<span className="flex items-center gap-3 border-none">
				<Mark>{row.mark}</Mark>
				<RowText row={row} id={id} />
			</span>
		</Checkbox>
	);
}

function LinkRow({ row }: { row: ItemListLinkRow }) {
	const id = useId();
	return (
		<a
			href={row.href}
			onClick={row.onClick}
			aria-current={row["aria-current"]}
			aria-labelledby={id}
			data-slot="item-row"
			className={cn(
				borderedRow,
				"text-inherit no-underline tablet:min-h-14 mobile:min-h-14",
			)}
		>
			<RowText row={row} id={id} />
			<Meta>{row.meta}</Meta>
			<Mark>{row.mark}</Mark>
		</a>
	);
}

/** Ordered caller data with unique stable keys and a native interaction for each variant. */
export function ItemList({
	className,
	variant,
	rows,
	openKey,
	onActivate,
	onCheckedChange,
	...container
}: ItemListProps) {
	const plain = variant === "plain";
	return (
		<div
			{...container}
			data-slot="item-list"
			className={cn(
				"flex flex-col",
				plain
					? "gap-0.5 border-none"
					: "[border:1px_solid_var(--border)] rounded-lg",
				className,
			)}
		>
			{variant === "plain" &&
				rows.map((row) => (
					<PlainRow
						key={row.key}
						row={row}
						pressed={row.key === openKey}
						{...(onActivate && { onActivate })}
					/>
				))}
			{(variant === "bordered" || variant === "wrap") &&
				rows.map((row) => (
					<StaticRow key={row.key} row={row} wrap={variant === "wrap"} />
				))}
			{variant === "compact" &&
				rows.map((row) => (
					<CheckRow
						key={row.key}
						row={row}
						{...(onCheckedChange && { onCheckedChange })}
					/>
				))}
			{variant === "link" &&
				rows.map((row) => <LinkRow key={row.key} row={row} />)}
		</div>
	);
}
