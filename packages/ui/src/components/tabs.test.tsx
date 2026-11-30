import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs, type TabsItem } from "../index.ts";

afterEach(cleanup);

const views: TabsItem[] = [
	{ value: "overview", label: "Overview", content: "Overview panel" },
	{ value: "workspace", label: "Workspace", content: "Workspace panel" },
	{ value: "memory", label: "Memory", content: "Memory panel" },
];

function selected() {
	return screen
		.getAllByRole("tab")
		.filter((tab) => tab.getAttribute("aria-selected") === "true")
		.map((tab) => tab.textContent);
}

describe("Tabs", () => {
	test("names each tab by its label, names the list and selects the first tab", () => {
		render(<Tabs label="View" items={views} />);
		expect(screen.getByRole("tablist", { name: "View" })).toBeDefined();
		expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
			"Overview",
			"Workspace",
			"Memory",
		]);
		expect(selected()).toEqual(["Overview"]);
		expect(screen.getByRole("tabpanel", { name: "Overview" }).textContent).toBe(
			"Overview panel",
		);
	});

	test("the arrow keys move and select, Home and End jump", async () => {
		const user = userEvent.setup();
		const onValueChange = mock();
		render(<Tabs variant="line" items={views} onValueChange={onValueChange} />);
		await user.tab();
		expect(document.activeElement).toBe(
			screen.getByRole("tab", { name: "Overview" }),
		);
		await user.keyboard("{ArrowRight}");
		expect(document.activeElement).toBe(
			screen.getByRole("tab", { name: "Workspace" }),
		);
		expect(selected()).toEqual(["Workspace"]);
		expect(onValueChange).toHaveBeenLastCalledWith("workspace");
		await user.keyboard("{End}");
		expect(selected()).toEqual(["Memory"]);
		await user.keyboard("{Home}");
		expect(selected()).toEqual(["Overview"]);
		await user.keyboard("{ArrowLeft}");
		expect(selected()).toEqual(["Memory"]);
		expect(screen.getByRole("tabpanel", { name: "Memory" }).textContent).toBe(
			"Memory panel",
		);
	});

	test("starts at the given value", () => {
		render(<Tabs items={views} defaultValue="workspace" />);
		expect(selected()).toEqual(["Workspace"]);
	});
});

// AC4: a tab without its label does not typecheck (`bun run typecheck`).
export function missingTexts() {
	return [
		<Tabs
			key="label"
			// @ts-expect-error a tab needs a label
			items={[{ value: "overview", content: "Overview panel" }]}
		/>,
	];
}
