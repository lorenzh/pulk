import {
	type AppShellProps,
	Button,
	ItemList,
	type ItemListProps,
	Page,
} from "@pulk/ui";
import { type MouseEvent, useState } from "react";

function useEditable<T>(initial: T) {
	const [previous, setPrevious] = useState(initial);
	const [value, setValue] = useState(initial);
	if (previous !== initial) {
		setPrevious(initial);
		setValue(initial);
	}
	return [value, setValue] as const;
}

export function ItemListExample({
	device,
	...list
}: ItemListProps & { device: AppShellProps["device"] }) {
	const [active, setActive] = useEditable(
		list.variant === "plain" ? list.openKey : undefined,
	);
	const first = list.rows[0];
	const [checked, setChecked] = useEditable(
		list.variant === "compact" ? list.rows[0]?.checked : undefined,
	);
	const [checks, setChecks] = useState<Record<string, boolean>>({});
	const [result, setResult] = useState("");
	const [submits, setSubmits] = useState(0);

	let rows: ItemListProps = list;
	switch (list.variant) {
		case "plain":
			rows = {
				...list,
				...(active !== undefined && { openKey: active }),
				onActivate: setActive,
			};
			break;
		case "compact":
			rows = {
				...list,
				rows: list.rows.map((row) => ({
					...row,
					checked:
						row.key === first?.key
							? (checked ?? row.checked)
							: (checks[row.key] ?? row.checked),
				})),
				onCheckedChange: (key, value) => {
					if (key === first?.key) setChecked(value);
					else setChecks((current) => ({ ...current, [key]: value }));
				},
			};
			break;
		case "link":
			rows = {
				...list,
				rows: list.rows.map((row) => ({
					...row,
					onClick: (event: MouseEvent<HTMLAnchorElement>) => {
						event.preventDefault();
						setResult(`${row.title} geöffnet`);
					},
				})),
			};
			break;
		case "bordered":
		case "wrap":
			rows = {
				...list,
				rows: list.rows.map((row) => ({
					...row,
					actions: (
						<Button
							size="sm"
							variant="outline"
							onClick={() => setResult(`${row.title} ausgewählt`)}
						>
							{row.key === "github" ? "Erneuern" : "Details"}
						</Button>
					),
				})),
			};
	}
	return (
		<form
			data-submissions={submits}
			onSubmit={(event) => {
				event.preventDefault();
				setSubmits(submits + 1);
			}}
		>
			<Page device={device} className="max-w-[704px]">
				<ItemList {...rows} />
				{result && (
					<p role="status" className="m-0 text-[13px] leading-5">
						{result}
					</p>
				)}
			</Page>
		</form>
	);
}
