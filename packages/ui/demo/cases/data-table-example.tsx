import {
	DataTable,
	type DataTableProps,
	type DataTableRow,
	type Device,
} from "@pulk/ui";
import { useState } from "react";

export type DataTableExampleProps = Pick<DataTableProps, "selectedKey"> & {
	device: Device;
	headerLabel: string;
	preset: "static" | "interactive" | "empty";
};

function MachineTable({
	device,
	headerLabel,
	preset,
	selectedKey,
}: DataTableExampleProps) {
	const [selection, setSelection] = useState(selectedKey);
	const columns = [
		{ key: "name", label: headerLabel },
		{ key: "status", label: "Status" },
		{ key: "harnesses", label: "Harnesses" },
		{ key: "bots", label: "Bots", numeric: true },
		{ key: "seen", label: "Last seen", mono: true },
	];
	const rows: DataTableRow[] =
		preset === "empty"
			? []
			: [
					{
						key: "falke",
						interactive: preset === "interactive",
						cells: {
							name: "falke-vm",
							status: { state: "done", label: "online" },
							harnesses: "Claude Code, Codex",
							bots: 3,
							seen: "just now",
						},
					},
					{
						key: "uhu",
						interactive: preset === "interactive",
						cells: {
							name: "uhu-nas",
							status: { state: "offline", label: "offline" },
							harnesses: "Claude Code",
							bots: 0,
							seen: "2 h ago",
						},
					},
				];
	return (
		<div data-device={device} className="max-w-full overflow-x-auto">
			<DataTable
				aria-label="Machines"
				columns={columns}
				rows={rows}
				{...(selection && { selectedKey: selection })}
				onActivate={setSelection}
			/>
		</div>
	);
}

export function DataTableExample(props: DataTableExampleProps) {
	return <MachineTable key={props.selectedKey} {...props} />;
}
