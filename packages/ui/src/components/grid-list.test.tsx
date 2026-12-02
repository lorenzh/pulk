import { afterEach, expect, mock, test } from "bun:test";
import {
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import { GridList, type GridListProps } from "../index.ts";

afterEach(cleanup);

const machines = {
	nameLabel: "Machine",
	columns: [
		{ key: "bots", label: "Bots" },
		{ key: "version", label: "Version" },
	],
	rows: [
		{
			key: "nas",
			name: "Storage",
			subline: "Online · Linux",
			phoneSummary: "Online · 2 bots",
			cells: {
				bots: { text: "Builder, Reviewer", content: <b>2 avatars</b> },
				version: { text: "0.4.2" },
			},
		},
	],
} satisfies Partial<GridListProps>;

test("only the current device's values describe the button, whose identity survives device changes", () => {
	const activate = mock();
	const draw = (
		device: "desktop" | "tablet" | "mobile",
		tabletColumn?: string,
	) => (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				throw new Error("submitted");
			}}
		>
			<GridList
				{...machines}
				device={device}
				onActivate={activate}
				{...(tabletColumn && { tabletColumn })}
			/>
		</form>
	);
	const { rerender } = render(draw("desktop"));
	const list = screen.getByRole("list");
	expect(list.contains(screen.getByText("Machine"))).toBe(false);
	const row = within(screen.getByRole("listitem")).getByRole("button", {
		name: "Storage",
		description: "Online · Linux, Bots: Builder, Reviewer, Version: 0.4.2",
	});
	row.focus();
	fireEvent.click(row);
	expect(activate.mock.calls).toEqual([["nas"]]);
	rerender(draw("tablet", "bots"));
	expect(
		screen.getByRole("button", {
			description: "Online · Linux, Bots: Builder, Reviewer",
		}),
	).toBe(row);
	expect(screen.queryByText("0.4.2")).toBeNull();
	for (const key of ["gone", undefined]) {
		rerender(draw("tablet", key));
		expect(screen.getByRole("button", { description: "Online · Linux" })).toBe(
			row,
		);
		expect(screen.queryByText("2 avatars")).toBeNull();
	}
	rerender(draw("mobile", "bots"));
	expect(screen.getByRole("button", { description: "Online · 2 bots" })).toBe(
		row,
	);
	expect(document.activeElement).toBe(row);
	expect(screen.queryByText("Machine")).toBeNull();
	expect(row.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
});

test("named loading replaces every action and list item with three inert skeletons", () => {
	render(
		<GridList
			{...machines}
			device="desktop"
			loading={{ label: "Loading machines" }}
		/>,
	);
	const status = screen.getByRole("status", { name: "Loading machines" });
	expect(status.querySelectorAll(":scope > [aria-hidden=true]")).toHaveLength(
		3,
	);
	expect(screen.queryByRole("button")).toBeNull();
	expect(screen.queryByRole("listitem")).toBeNull();
});
