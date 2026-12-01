import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, CommandMenu, type CommandMenuGroup } from "../index.ts";

afterEach(cleanup);

const groups: CommandMenuGroup[] = [
	{
		label: "Bots",
		hits: [
			{
				id: "bot-reviewer",
				name: "Reviewer",
				media: {
					type: "avatar",
					accessory: "brille",
					color: "violett",
					state: "waiting",
					bare: true,
				},
				state: { state: "waiting", word: "needs approval" },
			},
			{
				id: "bot-builder",
				name: "Builder",
				state: { state: "working", word: "working" },
			},
		],
	},
	{
		label: "MCP servers",
		hits: [
			{
				id: "mcp-github",
				name: "github",
				media: { type: "icon", icon: "mcp" },
				sub: "on for 3 bots",
			},
		],
	},
	{
		label: "Actions",
		hits: [
			{
				id: "action-new-bot",
				name: "New bot",
				media: { type: "plus" },
				keys: ["⌘", "N"],
			},
		],
	},
];

function menu({
	onRun = mock(),
	onQueryChange = mock(),
	onOpenChange = mock(),
	results = groups,
}: {
	onRun?: (id: string) => void;
	onQueryChange?: (query: string) => void;
	onOpenChange?: (open: boolean) => void;
	results?: readonly CommandMenuGroup[];
} = {}) {
	render(
		<CommandMenu
			trigger={<Button variant="outline">Search</Button>}
			aria-label="Command menu"
			search={{
				label: "Search bots, teams, settings and actions",
				placeholder: "Search or run a command …",
				keys: ["Esc"],
				onQueryChange,
			}}
			results={{
				label: "Results",
				groups: results,
				empty: "Nothing found for “xyz”.",
			}}
			hints={[
				{ keys: ["↑", "↓"], label: "Move" },
				{ keys: ["Enter"], label: "Open" },
			]}
			onRun={onRun}
			onOpenChange={onOpenChange}
		/>,
	);
	return screen.getByRole("button", { name: "Search" });
}

function selected() {
	return screen
		.getAllByRole("option")
		.filter((o) => o.getAttribute("aria-selected") === "true")
		.map((o) => o.textContent);
}

describe("CommandMenu", () => {
	test("opens as a modal dialog with the focus in its search field", async () => {
		const user = userEvent.setup();
		const trigger = menu();
		expect(screen.queryByRole("dialog")).toBeNull();
		trigger.focus();
		await user.keyboard("{Enter}");
		const dialog = screen.getByRole("dialog", { name: "Command menu" });
		expect(dialog.getAttribute("aria-modal")).toBe("true");
		const field = screen.getByRole("combobox", {
			name: "Search bots, teams, settings and actions",
		});
		expect(field.getAttribute("placeholder")).toBe("Search or run a command …");
		expect(document.activeElement).toBe(field);
	});

	test("its texts come from the page: list and group names, hits, keys and hints", async () => {
		const user = userEvent.setup();
		await user.click(menu());
		const list = screen.getByRole("listbox", { name: "Results" });
		const bots = within(list).getByRole("group", { name: "Bots" });
		expect(
			within(bots)
				.getAllByRole("option")
				.map((o) => o.textContent),
		).toEqual(["Reviewerneeds approval", "Builderworking"]);
		expect(
			within(list).getByRole("group", { name: "MCP servers" }).textContent,
		).toContain("on for 3 bots");
		expect(
			within(list)
				.getByRole("option", { name: /New bot/ })
				.querySelectorAll("kbd").length,
		).toBe(2);
		const dialog = screen.getByRole("dialog");
		expect(dialog.textContent).toContain("Esc");
		expect(dialog.textContent).toContain("Move");
		expect(dialog.textContent).toContain("Open");
	});

	test("typing reports the query and leaves the filtering to the page", async () => {
		const user = userEvent.setup();
		const onQueryChange = mock();
		await user.click(menu({ onQueryChange }));
		await user.keyboard("re");
		expect(onQueryChange).toHaveBeenLastCalledWith("re");
		expect(screen.getAllByRole("option")).toHaveLength(4);
	});

	test("ArrowDown and ArrowUp move the selected hit across groups", async () => {
		const user = userEvent.setup();
		await user.click(menu());
		expect(selected()).toEqual(["Reviewerneeds approval"]);
		await user.keyboard("{ArrowDown}");
		expect(selected()).toEqual(["Builderworking"]);
		await user.keyboard("{ArrowDown}");
		expect(selected()).toEqual(["githubon for 3 bots"]);
		const field = screen.getByRole("combobox");
		const active = field.getAttribute("aria-activedescendant");
		expect(active).toBe(screen.getByRole("option", { name: /github/ }).id);
		await user.keyboard("{ArrowUp}");
		expect(selected()).toEqual(["Builderworking"]);
		expect(document.activeElement).toBe(field);
	});

	test("Enter runs the selected hit with its id", async () => {
		const user = userEvent.setup();
		const onRun = mock();
		await user.click(menu({ onRun }));
		await user.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}{Enter}");
		expect(onRun).toHaveBeenCalledTimes(1);
		expect(onRun).toHaveBeenCalledWith("action-new-bot");
	});

	test("a click runs the hit", async () => {
		const user = userEvent.setup();
		const onRun = mock();
		await user.click(menu({ onRun }));
		await user.click(screen.getByRole("option", { name: /github/ }));
		expect(onRun).toHaveBeenCalledWith("mcp-github");
	});

	test("Escape closes the menu and returns the focus to the trigger", async () => {
		const user = userEvent.setup();
		const onOpenChange = mock();
		const trigger = menu({ onOpenChange });
		trigger.focus();
		await user.keyboard("{Enter}");
		await user.keyboard("{Escape}");
		expect(screen.queryByRole("dialog")).toBeNull();
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
		expect(document.activeElement).toBe(trigger);
	});

	test("with no hits it shows the page's empty text as a status", async () => {
		const user = userEvent.setup();
		await user.click(menu({ results: [{ label: "Bots", hits: [] }] }));
		expect(screen.queryAllByRole("option")).toHaveLength(0);
		expect(screen.getByRole("status").textContent).toBe(
			"Nothing found for “xyz”.",
		);
	});

	test("with hits it shows no empty text", async () => {
		const user = userEvent.setup();
		await user.click(menu());
		expect(screen.queryByRole("status")).toBeNull();
	});
});
