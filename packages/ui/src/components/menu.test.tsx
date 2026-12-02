import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
	Button,
	Menu,
	type MenuEntry,
	MenuListbox,
	SegmentedControl,
} from "../index.ts";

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
	test("the portalled language menu switches from its standard layout to the phone auth layout", async () => {
		const trigger = <Button>Language</Button>;
		const entries: MenuEntry[] = [
			{
				type: "radio",
				label: "Language",
				value: "en",
				onValueChange: mock(),
				options: [{ value: "en", label: "English" }],
			},
		];
		const props = {
			trigger,
			entries,
			defaultOpen: true,
			variant: "language" as const,
		};
		const view = render(<Menu {...props} />);
		const row = screen.getByRole("menuitemradio", { name: "English" });
		const menu = screen.getByRole("menu");
		expect(view.container.contains(menu)).toBe(false);
		expect(menu.getAttribute("data-align")).toBe("start");
		expect(menu.classList.contains("min-w-[200px]")).toBe(true);
		expect(row.classList.contains("mobile:h-11")).toBe(true);
		expect(row.classList.contains("mobile:text-[15px]")).toBe(true);

		view.rerender(<Menu {...props} authDevice="mobile" />);
		await waitFor(() => expect(menu.getAttribute("data-align")).toBe("end"));
		expect(menu.classList.contains("min-w-[184px]")).toBe(true);
		expect(row.classList.contains("h-12")).toBe(true);
		expect(row.classList.contains("text-[16px]")).toBe(true);
		expect(row.classList.contains("mobile:h-11")).toBe(false);
	});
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

// Task 02 of 060: the field, the foot, keys and side text on a row, the submenu and the listbox.
function full({
	onDone = mock(),
	onLanguage = mock(),
	onTheme = mock(),
	language = "de",
}: {
	onDone?: () => void;
	onLanguage?: (value: string) => void;
	onTheme?: (value: string) => void;
	language?: string;
} = {}) {
	const languages = [
		{ value: "en", label: "English" },
		{ value: "de", label: "Deutsch" },
	];
	const entries: MenuEntry[] = [
		{ type: "header", name: "Sam Example", meta: "sam@example.com" },
		{ type: "item", label: "Settings", sub: "Profile and hub" },
		{
			type: "field",
			label: "Theme",
			control: (labelId) => (
				<SegmentedControl
					aria-labelledby={labelId}
					width="fill"
					options={[
						{ value: "light", label: "Light" },
						{ value: "dark", label: "Dark" },
					]}
					onValueChange={onTheme}
				/>
			),
		},
		{
			type: "submenu",
			label: "Language",
			value: language,
			options: languages,
			onValueChange: onLanguage,
		},
		{ type: "item", label: "Keyboard shortcuts", keys: ["?"] },
		{ type: "foot", label: "Done", onSelect: onDone },
	];
	render(
		<Menu
			variant="account"
			trigger={<Button variant="outline">Account</Button>}
			entries={entries}
		/>,
	);
	return screen.getByRole("button", { name: "Account" });
}

function row(name: string) {
	const found = screen
		.getAllByRole("menuitem")
		.find((item) => item.textContent?.startsWith(name));
	if (!found) throw new Error(`no row ${name}`);
	return found;
}

describe("Menu side", () => {
	test("opens on the side the page asks for, below its trigger by default", async () => {
		const user = userEvent.setup();
		render(
			<>
				<Menu
					trigger={<Button variant="outline">Unten</Button>}
					entries={[{ type: "item", label: "Eins" }]}
				/>
				<Menu
					side="top"
					trigger={<Button variant="outline">Oben</Button>}
					entries={[{ type: "item", label: "Zwei" }]}
				/>
			</>,
		);
		await user.click(screen.getByRole("button", { name: "Unten" }));
		expect(screen.getByRole("menu").getAttribute("data-side")).toBe("bottom");
		await user.keyboard("{Escape}");
		await user.click(screen.getByRole("button", { name: "Oben" }));
		expect(screen.getByRole("menu").getAttribute("data-side")).toBe("top");
	});
});

describe("Menu parts", () => {
	test("a field shows its label and the page's control, named by the label and reached with Tab", async () => {
		const user = userEvent.setup();
		const onTheme = mock();
		const trigger = full({ onTheme });
		trigger.focus();
		await user.keyboard("{ArrowDown}");
		expect(focused()).toStartWith("Settings");
		const group = screen.getByRole("radiogroup", { name: "Theme" });
		expect(screen.getByText("Theme")).toBeDefined();
		await user.keyboard("{Tab}");
		expect(group.contains(document.activeElement)).toBe(true);
		await user.keyboard("{ArrowRight}{Enter}");
		expect(onTheme).toHaveBeenCalledWith("dark");
		expect(screen.getByRole("menu")).toBeDefined();
		await user.keyboard("{Tab}");
		expect(focused()).toStartWith("Language");
		await user.keyboard("{Shift>}{Tab}{/Shift}");
		expect(focused()).toBe("Dark");
		await user.keyboard("{Shift>}{Tab}{/Shift}");
		expect(focused()).toStartWith("Settings");
	});

	test("a menu without a field keeps Tab from moving the focus, as Radix does", async () => {
		const user = userEvent.setup();
		const trigger = account();
		trigger.focus();
		await user.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");
		expect(focused()).toBe("Keyboard shortcuts");
		await user.keyboard("{Tab}");
		expect(focused()).toBe("Keyboard shortcuts");
		await user.keyboard("{Shift>}{Tab}{/Shift}");
		expect(focused()).toBe("Keyboard shortcuts");
	});

	test("an item row shows its side text and keys after its name", async () => {
		const user = userEvent.setup();
		const trigger = full();
		await user.click(trigger);
		expect(row("Settings").textContent).toBe("SettingsProfile and hub");
		const shortcuts = row("Keyboard shortcuts");
		expect(shortcuts.querySelector("kbd")?.textContent).toBe("?");
	});

	test("the foot is one button that runs its action and closes the menu", async () => {
		const user = userEvent.setup();
		const onDone = mock();
		const trigger = full({ onDone });
		await user.click(trigger);
		await user.click(screen.getByRole("menuitem", { name: "Done" }));
		expect(onDone).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole("menu")).toBeNull();
	});
});

describe("Menu submenu", () => {
	async function openLanguage(key: string) {
		const user = userEvent.setup();
		const onLanguage = mock();
		const trigger = full({ onLanguage });
		trigger.focus();
		await user.keyboard("{ArrowDown}");
		const language = row("Language");
		language.focus();
		expect(language.getAttribute("aria-haspopup")).toBe("menu");
		expect(language.textContent).toBe("LanguageDeutsch");
		await user.keyboard(key);
		return { user, language, onLanguage };
	}

	for (const key of ["{Enter}", " ", "{ArrowRight}"]) {
		test(`${key} opens the submenu with the focus on the checked row`, async () => {
			const { language } = await openLanguage(key);
			const sub = screen.getByRole("menu", { name: /^Language/ });
			expect(language.getAttribute("aria-expanded")).toBe("true");
			expect(
				screen
					.getAllByRole("menuitemradio")
					.map((r) => [r.textContent, r.getAttribute("aria-checked")]),
			).toEqual([
				["English", "false"],
				["Deutsch", "true"],
			]);
			expect(sub.contains(document.activeElement)).toBe(true);
			expect(focused()).toBe("Deutsch");
		});
	}

	test("choosing a row reports its value and closes the submenu only", async () => {
		const { user, language, onLanguage } = await openLanguage("{ArrowRight}");
		await user.keyboard("{ArrowUp}");
		expect(focused()).toBe("English");
		await user.keyboard("{Enter}");
		expect(onLanguage).toHaveBeenCalledWith("en");
		expect(screen.getAllByRole("menu")).toHaveLength(1);
		expect(document.activeElement).toBe(language);
	});

	for (const key of ["{Escape}", "{ArrowLeft}"]) {
		test(`${key} closes the submenu and returns the focus to its row`, async () => {
			const { user, language } = await openLanguage("{ArrowRight}");
			expect(screen.getAllByRole("menu")).toHaveLength(2);
			await user.keyboard(key);
			expect(screen.getAllByRole("menu")).toHaveLength(1);
			expect(language.getAttribute("aria-expanded")).toBe("false");
			expect(document.activeElement).toBe(language);
		});
	}
});

describe("MenuListbox", () => {
	const groups = [
		{
			label: "pulk",
			options: [
				{ id: "cmd-handoff", label: "/handoff", sub: "Write a handover" },
				{ id: "cmd-memory", label: "/memory", sub: "Show the memory" },
			],
		},
		{
			label: "Skills of this bot",
			options: [{ id: "cmd-review", label: "/review", sub: "Review a diff" }],
		},
	];

	test("renders inline a named listbox of groups whose active option is selected", () => {
		const { container } = render(
			<MenuListbox
				variant="list"
				aria-label="Commands and skills"
				groups={groups}
				activeId="cmd-memory"
				onChoose={() => {}}
			/>,
		);
		const listbox = screen.getByRole("listbox", {
			name: "Commands and skills",
		});
		expect(container.contains(listbox)).toBe(true);
		expect(screen.getByRole("group", { name: "pulk" })).toBeDefined();
		expect(
			screen.getByRole("group", { name: "Skills of this bot" }),
		).toBeDefined();
		expect(
			screen
				.getAllByRole("option")
				.map((o) => [o.id, o.getAttribute("aria-selected")]),
		).toEqual([
			["cmd-handoff", "false"],
			["cmd-memory", "true"],
			["cmd-review", "false"],
		]);
		expect(
			screen.getByRole("option", { name: "/memory Show the memory" }),
		).toBeDefined();
	});

	test("a click on an option reports it, keeps the focus where it was and does not filter", async () => {
		const user = userEvent.setup();
		const onChoose = mock();
		render(
			<>
				<textarea aria-label="Message" />
				<MenuListbox
					variant="mention"
					aria-label="Mention"
					options={[
						{
							id: "m-reviewer",
							label: "Reviewer",
							handle: "@reviewer",
							badge: "Bot",
						},
						{
							id: "m-researcher",
							label: "Researcher",
							handle: "@researcher",
							badge: "Bot",
						},
					]}
					activeId="m-reviewer"
					onChoose={onChoose}
				/>
			</>,
		);
		expect(
			screen.getAllByRole("option").map((option) => option.textContent),
		).toEqual(["Reviewer@reviewerBot", "Researcher@researcherBot"]);
		const field = screen.getByRole("textbox", { name: "Message" });
		field.focus();
		await user.click(screen.getByRole("option", { name: /Researcher/ }));
		expect(onChoose).toHaveBeenCalledWith("m-researcher");
		expect(document.activeElement).toBe(field);
		expect(screen.getAllByRole("option")).toHaveLength(2);
		for (const option of screen.getAllByRole("option")) {
			expect(option.tabIndex).toBe(-1);
		}
	});
});

// AC3: the new parts without their texts do not typecheck (`bun run typecheck`).
export function missingPartTexts() {
	return [
		<Menu
			key="field"
			trigger={<Button>Account</Button>}
			// @ts-expect-error a field needs a label
			entries={[{ type: "field", control: () => null }]}
		/>,
		<Menu
			key="foot"
			trigger={<Button>Account</Button>}
			// @ts-expect-error a foot needs the label of its button
			entries={[{ type: "foot" }]}
		/>,
		<Menu
			key="submenu"
			trigger={<Button>Account</Button>}
			entries={[
				// @ts-expect-error a submenu needs a label
				{ type: "submenu", value: "en", options: [] },
			]}
		/>,
		// @ts-expect-error a listbox needs a name
		<MenuListbox
			key="listbox"
			variant="list"
			options={[]}
			onChoose={() => {}}
		/>,
	];
}
