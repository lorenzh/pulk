import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, KeyboardShortcuts } from "../index.ts";

afterEach(cleanup);

function shortcuts({
	onOpenChange = mock(),
}: {
	onOpenChange?: (open: boolean) => void;
} = {}) {
	render(
		<KeyboardShortcuts
			trigger={<Button variant="outline">Keyboard shortcuts</Button>}
			title="Keyboard shortcuts"
			closeLabel="Close"
			groups={[
				{
					title: "Navigation",
					shortcuts: [
						{ action: "Open the command menu", keys: ["⌘", "K"] },
						{ action: "Show or hide the navigation", keys: ["⌘", "B"] },
					],
				},
				{
					title: "Help",
					shortcuts: [{ action: "Show this list", keys: ["?"] }],
				},
			]}
			onOpenChange={onOpenChange}
		/>,
	);
	return screen.getByRole("button", { name: "Keyboard shortcuts" });
}

describe("KeyboardShortcuts", () => {
	test("a dialog named by its title, with the page's groups of actions and keys", async () => {
		const user = userEvent.setup();
		await user.click(shortcuts());
		const dialog = screen.getByRole("dialog", { name: "Keyboard shortcuts" });
		expect(dialog.hasAttribute("aria-describedby")).toBe(false);
		expect(
			within(dialog)
				.getAllByRole("heading", { level: 3 })
				.map((h) => h.textContent),
		).toEqual(["Navigation", "Help"]);
		const row = within(dialog).getByText("Open the command menu").parentElement;
		expect(
			[...(row?.querySelectorAll("kbd") ?? [])].map((k) => k.textContent),
		).toEqual(["⌘", "K"]);
		expect(dialog.textContent).toContain("Show this list?");
	});

	test("traps the focus on its close button", async () => {
		const user = userEvent.setup();
		await user.click(shortcuts());
		const close = screen.getByRole("button", { name: "Close" });
		expect(document.activeElement).toBe(close);
		await user.tab();
		expect(document.activeElement).toBe(close);
		await user.tab({ shift: true });
		expect(document.activeElement).toBe(close);
	});

	test("Escape closes it and returns the focus to the trigger", async () => {
		const user = userEvent.setup();
		const onOpenChange = mock();
		const trigger = shortcuts({ onOpenChange });
		trigger.focus();
		await user.keyboard("{Enter}");
		await user.keyboard("{Escape}");
		expect(screen.queryByRole("dialog")).toBeNull();
		expect(onOpenChange).toHaveBeenLastCalledWith(false);
		expect(document.activeElement).toBe(trigger);
	});

	test("the close button closes it and returns the focus to the trigger", async () => {
		const user = userEvent.setup();
		const trigger = shortcuts();
		await user.click(trigger);
		await user.click(screen.getByRole("button", { name: "Close" }));
		expect(screen.queryByRole("dialog")).toBeNull();
		expect(document.activeElement).toBe(trigger);
	});

	test("it registers no ? shortcut: pressing ? does not open it", async () => {
		const user = userEvent.setup();
		shortcuts();
		await user.keyboard("?");
		document.body.focus();
		await user.keyboard("?");
		expect(screen.queryByRole("dialog")).toBeNull();
	});
});
