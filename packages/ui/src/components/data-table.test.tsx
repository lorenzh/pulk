import { afterEach, expect, mock, test } from "bun:test";
import {
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import { DataTable, type DataTableRow, Page } from "../index.ts";

afterEach(cleanup);
const columns = [
	{ key: "name", label: "Name" },
	{ key: "count", label: "Runs", numeric: true },
	{ key: "status", label: "Status" },
];
const first = {
	key: "a",
	interactive: true,
	cells: {
		name: "First",
		count: 2,
		status: { state: "done", label: "Complete" },
	},
} as const;
const second = {
	key: "b",
	interactive: true,
	cells: { name: "Second", count: 0 },
} as const;
test("selection follows interactive keys through reorder and activation stays caller-controlled", () => {
	const activate = mock();
	const action = mock();
	const submits = mock();
	const fixed: DataTableRow = {
		key: "c",
		cells: {
			name: (
				<button type="button" onClick={action}>
					Details
				</button>
			),
		},
	};
	const draw = (rows: DataTableRow[], selectedKey?: string) => (
		<form onSubmit={submits}>
			<DataTable
				columns={columns}
				rows={rows}
				onActivate={activate}
				{...(selectedKey && { selectedKey })}
			/>
		</form>
	);
	const { rerender } = render(draw([first, second, fixed], "b"));
	const row = screen.getByRole("row", { name: /Second/ });
	expect(row.getAttribute("aria-selected")).toBe("true");
	row.focus();
	rerender(draw([fixed, second, first], "b"));
	expect(document.activeElement).toBe(row);
	expect(screen.getAllByRole("row")[2]).toBe(row);
	for (let i = 0; i < 2; i++) {
		fireEvent.click(row);
		for (const key of ["Enter", " "]) {
			expect(fireEvent.keyDown(row, { key })).toBe(false);
			expect(fireEvent.keyDown(row, { key, repeat: true })).toBe(false);
			fireEvent.keyUp(row, { key });
		}
	}
	fireEvent.keyDown(row, { key: "a" });
	expect(activate.mock.calls).toEqual(Array(6).fill(["b"]));
	const staticRow = screen.getByRole("row", { name: /Details/ });
	expect(staticRow.hasAttribute("tabindex")).toBe(false);
	fireEvent.click(staticRow);
	fireEvent.keyDown(staticRow, { key: "Enter" });
	fireEvent.click(within(staticRow).getByRole("button"));
	expect(action).toHaveBeenCalledTimes(1);
	expect(activate).toHaveBeenCalledTimes(6);
	expect(submits).not.toHaveBeenCalled();
	for (const key of ["c", "missing", undefined]) {
		rerender(draw([fixed, first], key));
		expect(screen.queryByRole("row", { selected: true })).toBeNull();
	}
	expect(screen.getByText("Complete").getAttribute("data-state")).toBe("done");
});

test("empty data retains native headers and the Page can replace the table while loading", () => {
	const table = <DataTable rows={[]} columns={columns} />;
	const sections = [{ key: "data", title: "Runs", children: table }];
	const { rerender } = render(<Page sections={sections} />);
	expect(screen.getAllByRole("columnheader").map((n) => n.textContent)).toEqual(
		["Name", "Runs", "Status"],
	);
	expect(screen.queryByRole("cell")).toBeNull();
	rerender(<Page sections={sections} loading={{ label: "Loading runs" }} />);
	expect(screen.getByRole("status", { name: "Loading runs" })).toBeTruthy();
	expect(screen.queryByRole("table")).toBeNull();
});
