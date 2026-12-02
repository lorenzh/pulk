import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
	ComposerAttach,
	ComposerChip,
	ComposerPicker,
	ComposerReply,
	type MenuEntry,
} from "../index.ts";

afterEach(cleanup);

describe("ComposerAttach", () => {
	test("the + button is named by the page, opens the page's menu and reports the chosen item", async () => {
		const user = userEvent.setup();
		const onFile = mock(() => {});
		render(
			<ComposerAttach
				aria-label="Datei, Foto oder Kamerabild hinzufügen"
				entries={[
					{ type: "item", label: "Datei", onSelect: onFile },
					{ type: "item", label: "Foto" },
					{ type: "item", label: "Foto aufnehmen" },
				]}
			/>,
		);
		const button = screen.getByRole("button", {
			name: "Datei, Foto oder Kamerabild hinzufügen",
		});
		expect(button.getAttribute("aria-haspopup")).toBe("menu");
		expect(button.textContent).toBe("");
		button.focus();
		await user.keyboard("{Enter}");
		const menu = screen.getByRole("menu");
		expect(
			within(menu)
				.getAllByRole("menuitem")
				.map((item) => item.textContent),
		).toEqual(["Datei", "Foto", "Foto aufnehmen"]);
		await user.keyboard("{Enter}");
		expect(onFile).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole("menu")).toBeNull();
	});
});

const permissions = (onValueChange: (value: string) => void): MenuEntry[] => [
	{ type: "label", label: "Rechte · Claude Code" },
	{
		type: "radio",
		label: "Rechte",
		value: "edits",
		onValueChange,
		options: [
			{ value: "ask", label: "Immer fragen" },
			{ value: "edits", label: "Änderungen annehmen" },
		],
	},
];

describe("ComposerPicker", () => {
	test("shows the current value with a caret, is named by the page and opens a compact menu whose choice it reports", async () => {
		const user = userEvent.setup();
		const onValueChange = mock((_value: string) => {});
		render(
			<ComposerPicker
				label="Änderungen annehmen"
				aria-label="Rechte · Claude Code, aktuell Änderungen annehmen"
				entries={permissions(onValueChange)}
			/>,
		);
		const picker = screen.getByRole("button", {
			name: "Rechte · Claude Code, aktuell Änderungen annehmen",
		});
		expect(picker.getAttribute("aria-haspopup")).toBe("menu");
		expect(picker.textContent).toBe("Änderungen annehmen▾");
		expect(
			picker.querySelector("span:last-child")?.getAttribute("aria-hidden"),
		).toBe("true");
		await user.click(picker);
		expect(picker.getAttribute("aria-expanded")).toBe("true");
		expect(
			screen
				.getByRole("menuitemradio", { name: "Änderungen annehmen" })
				.getAttribute("aria-checked"),
		).toBe("true");
		await user.click(
			screen.getByRole("menuitemradio", { name: "Immer fragen" }),
		);
		expect(onValueChange).toHaveBeenCalledWith("ask");
		expect(screen.queryByRole("menu")).toBeNull();
	});

	test("the shared picker of the phone shows a group per setting and Done closes it", async () => {
		const user = userEvent.setup();
		const onDone = mock(() => {});
		render(
			<ComposerPicker
				label="Sonnet · Mittel"
				entries={[
					{ type: "label", label: "Modell" },
					{
						type: "radio",
						label: "Modell",
						value: "sonnet",
						options: [
							{ value: "opus", label: "Opus" },
							{ value: "sonnet", label: "Sonnet" },
						],
					},
					{ type: "label", label: "Aufwand" },
					{
						type: "radio",
						label: "Aufwand",
						value: "medium",
						options: [
							{ value: "low", label: "Niedrig" },
							{ value: "medium", label: "Mittel" },
						],
					},
					{ type: "foot", label: "Fertig", onSelect: onDone },
				]}
			/>,
		);
		await user.click(screen.getByRole("button", { name: "Sonnet · Mittel" }));
		expect(screen.getByRole("group", { name: "Modell" })).toBeDefined();
		expect(screen.getByRole("group", { name: "Aufwand" })).toBeDefined();
		await user.click(screen.getByRole("menuitem", { name: "Fertig" }));
		expect(onDone).toHaveBeenCalledTimes(1);
		expect(screen.queryByRole("menu")).toBeNull();
	});
});

describe("ComposerReply and ComposerChip", () => {
	test("the reply line shows the page's label in bold and the quoted line; its close button reports Cancel", async () => {
		const onCancel = mock(() => {});
		render(
			<ComposerReply
				label="Antwort an Builder"
				cancelLabel="Antwort abbrechen"
				onCancel={onCancel}
			>
				Verstanden. Ich arbeite daran.
			</ComposerReply>,
		);
		expect(screen.getByText("Antwort an Builder").tagName).toBe("B");
		expect(
			screen.getByText("Verstanden. Ich arbeite daran.", { exact: false }),
		).toBeDefined();
		await userEvent
			.setup()
			.click(screen.getByRole("button", { name: "Antwort abbrechen" }));
		expect(onCancel).toHaveBeenCalledTimes(1);
	});

	test("an attachment chip shows its icon, name and size with the remove icon, is named by the page and reports Remove", async () => {
		const onRemove = mock(() => {});
		render(
			<ComposerChip
				aria-label="screenshot.png entfernen"
				icon="image"
				name="screenshot.png"
				size="212 KB"
				onRemove={onRemove}
			/>,
		);
		const chip = screen.getByRole("button", {
			name: "screenshot.png entfernen",
		});
		expect(chip.textContent).toBe("screenshot.png212 KB");
		const icons = chip.querySelectorAll("svg");
		expect(icons.length).toBe(2);
		expect(icons[1]?.getAttribute("width")).toBe("10");
		chip.focus();
		await userEvent.setup().keyboard("{Enter}");
		expect(onRemove).toHaveBeenCalledTimes(1);
	});
});
