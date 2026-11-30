import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, Menu, type MenuEntry } from "../index.ts";

afterEach(cleanup);

function account({
	onShortcuts = mock(),
	onSignOut = mock(),
	onLanguage = mock(),
	container,
}: {
	onShortcuts?: () => void;
	onSignOut?: () => void;
	onLanguage?: (value: string) => void;
	container?: HTMLElement;
} = {}) {
	const entries: MenuEntry[] = [
		{ type: "header", name: "Lena", meta: "lena@pulk.dev" },
		{ type: "separator" },
		{
			type: "radio",
			label: "Language",
			value: "en",
			onValueChange: onLanguage,
			options: [
				{ value: "en", label: "English" },
				{ value: "de", label: "Deutsch" },
			],
		},
		{ type: "separator" },
		{ type: "label", label: "Help" },
		{ type: "item", label: "Keyboard shortcuts", onSelect: onShortcuts },
		{ type: "item", label: "Sign out", onSelect: onSignOut },
	];
	render(
		<Menu
			variant="account"
			trigger={<Button variant="outline">Account</Button>}
			entries={entries}
			container={container ?? null}
		/>,
	);
	return screen.getByRole("button", { name: "Account" });
}

function focused() {
	return document.activeElement?.textContent;
}

describe("Menu", () => {
	test("opens with Enter, names its items by their labels and is named by its trigger", async () => {
		const user = userEvent.setup();
		const trigger = account();
		expect(screen.queryByRole("menu")).toBeNull();
		trigger.focus();
		await user.keyboard("{Enter}");
		expect(screen.getByRole("menu", { name: "Account" })).toBeDefined();
		expect(
			screen.getAllByRole("menuitem").map((item) => item.textContent),
		).toEqual(["Keyboard shortcuts", "Sign out"]);
		expect(screen.getByRole("group", { name: "Language" })).toBeDefined();
		expect(
			screen
				.getByRole("menuitemradio", { name: "English" })
				.getAttribute("aria-checked"),
		).toBe("true");
		expect(
			screen
				.getByRole("menuitemradio", { name: "Deutsch" })
				.getAttribute("aria-checked"),
		).toBe("false");
	});

	test("the arrows move, Enter chooses an item and closes the menu", async () => {
		const user = userEvent.setup();
		const onShortcuts = mock();
		const onSignOut = mock();
		const trigger = account({ onShortcuts, onSignOut });
		trigger.focus();
		await user.keyboard("{ArrowDown}");
		expect(focused()).toBe("English");
		await user.keyboard("{ArrowDown}{ArrowDown}");
		expect(focused()).toBe("Keyboard shortcuts");
		await user.keyboard("{ArrowDown}");
		expect(focused()).toBe("Sign out");
		await user.keyboard("{ArrowUp}");
		expect(focused()).toBe("Keyboard shortcuts");
		await user.keyboard("{Enter}");
		expect(onShortcuts).toHaveBeenCalledTimes(1);
		expect(onSignOut).not.toHaveBeenCalled();
		expect(screen.queryByRole("menu")).toBeNull();
	});

	test("typeahead moves to the item that starts with the typed letter", async () => {
		const user = userEvent.setup();
		const trigger = account();
		trigger.focus();
		await user.keyboard("{ArrowDown}");
		expect(focused()).toBe("English");
		await user.keyboard("s");
		expect(focused()).toBe("Sign out");
	});

	test("a radio row reports its value", async () => {
		const user = userEvent.setup();
		const onLanguage = mock();
		const trigger = account({ onLanguage });
		trigger.focus();
		await user.keyboard("{ArrowDown}{ArrowDown}");
		expect(focused()).toBe("Deutsch");
		await user.keyboard("{Enter}");
		expect(onLanguage).toHaveBeenCalledWith("de");
	});

	test("Escape closes the menu and returns focus to the trigger", async () => {
		const user = userEvent.setup();
		const trigger = account();
		trigger.focus();
		await user.keyboard("{Enter}");
		expect(screen.getByRole("menu")).toBeDefined();
		await user.keyboard("{Escape}");
		expect(screen.queryByRole("menu")).toBeNull();
		expect(document.activeElement).toBe(trigger);
	});

	test("opens into the given container", async () => {
		const user = userEvent.setup();
		const container = document.createElement("div");
		document.body.append(container);
		const trigger = account({ container });
		await user.click(trigger);
		expect(container.querySelector("[role=menu]")).not.toBeNull();
		container.remove();
	});
});

// AC4: an item without its label does not typecheck (`bun run typecheck`).
export function missingTexts() {
	return [
		<Menu
			key="item"
			trigger={<Button>Account</Button>}
			// @ts-expect-error an item needs a label
			entries={[{ type: "item", onSelect: () => {} }]}
		/>,
		<Menu
			key="group"
			trigger={<Button>Account</Button>}
			entries={[
				// @ts-expect-error a radio group needs a label
				{ type: "radio", value: "en", options: [] },
			]}
		/>,
	];
}
