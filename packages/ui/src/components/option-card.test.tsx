import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import {
	OptionCard,
	type OptionCardOption,
	type OptionCardProps,
} from "../index.ts";

afterEach(cleanup);

const harnesses: OptionCardOption[] = [
	{ value: "claude", name: "Claude Code", info: "Angemeldet" },
	{ value: "codex", name: "Codex", info: "Nicht angemeldet" },
	{
		value: "cursor",
		name: "Cursor",
		info: "Nicht installiert",
		disabled: true,
	},
];

const machines: OptionCardOption[] = [
	{
		value: "studio",
		name: "studio-mac",
		info: "macOS · 3 bots",
		dot: "online",
	},
	{
		value: "laptop",
		name: "laptop",
		info: "macOS · offline since 09:40",
		dot: "offline",
	},
];

function group(props: Partial<OptionCardProps> = {}) {
	return render(
		<>
			<span id="har-lbl">Harness</span>
			<OptionCard
				aria-labelledby="har-lbl"
				options={harnesses}
				value="claude"
				onValueChange={() => {}}
				columns={3}
				{...props}
			/>
		</>,
	);
}

// The page controls the value; this one keeps it in state and reports every change.
function Page({ onChange }: { onChange: (value: string) => void }) {
	const [value, setValue] = useState("claude");
	return (
		<>
			<button type="button">before</button>
			<span id="har-lbl">Harness</span>
			<OptionCard
				aria-labelledby="har-lbl"
				options={[
					harnesses[0] as OptionCardOption,
					harnesses[2] as OptionCardOption,
					harnesses[1] as OptionCardOption,
				]}
				value={value}
				onValueChange={(next) => {
					onChange(next);
					setValue(next);
				}}
			/>
			<button type="button">after</button>
		</>
	);
}

// Radix moves the focus a task after keydown and checks the radio that receives it while the
// arrow key is held, as in a browser, where keyup comes later; so the key is released after a task.
async function arrow(user: ReturnType<typeof userEvent.setup>, key: string) {
	await user.keyboard(`{${key}>}`);
	await new Promise((resolve) => setTimeout(resolve, 0));
	await user.keyboard(`{/${key}}`);
}

function checked(name: string) {
	return screen
		.getByRole("radio", { name: new RegExp(`^${name}`) })
		.getAttribute("aria-checked");
}

describe("OptionCard", () => {
	test("is a radio group named by its label, each card named by its texts, the value checked", () => {
		group();
		const radiogroup = screen.getByRole("radiogroup", { name: "Harness" });
		const radios = screen.getAllByRole("radio");
		expect(radios.every((radio) => radiogroup.contains(radio))).toBe(true);
		expect(radios.map((radio) => radio.textContent)).toEqual([
			"Claude CodeAngemeldet",
			"CodexNicht angemeldet",
			"CursorNicht installiert",
		]);
		expect(radios.map((radio) => radio.getAttribute("aria-checked"))).toEqual([
			"true",
			"false",
			"false",
		]);
		expect(radios[0]?.querySelector("b")?.textContent).toBe("Claude Code");
	});

	test("a not selectable option stays visible with its reason, carries aria-disabled and reports nothing", async () => {
		const user = userEvent.setup();
		const onValueChange = mock();
		group({ onValueChange });
		const cursor = screen.getByRole("radio", { name: /^Cursor/ });
		expect(cursor.getAttribute("aria-disabled")).toBe("true");
		expect(cursor.textContent).toContain("Nicht installiert");
		expect(
			screen
				.getByRole("radio", { name: /^Codex/ })
				.getAttribute("aria-disabled"),
		).not.toBe("true");
		await user.click(cursor);
		expect(onValueChange).not.toHaveBeenCalled();
	});

	test("a dot shows whether the machine is online or offline", () => {
		group({ options: machines, value: "studio", columns: 1 });
		const dots = screen
			.getAllByRole("radio")
			.map((radio) => radio.querySelector("[data-on]"));
		expect(dots.map((dot) => dot?.getAttribute("data-on"))).toEqual([
			"true",
			"false",
		]);
		expect(
			dots.every((dot) => dot?.getAttribute("aria-hidden") === "true"),
		).toBe(true);
	});

	test("the value is controlled by the page: a click reports it, the check follows the page", async () => {
		const user = userEvent.setup();
		const onValueChange = mock();
		const { rerender } = group({ onValueChange });
		await user.click(screen.getByRole("radio", { name: /^Codex/ }));
		expect(onValueChange.mock.calls).toEqual([["codex"]]);
		expect(checked("Claude Code")).toBe("true");
		rerender(
			<>
				<span id="har-lbl">Harness</span>
				<OptionCard
					aria-labelledby="har-lbl"
					options={harnesses}
					value="codex"
					onValueChange={onValueChange}
				/>
			</>,
		);
		expect(checked("Codex")).toBe("true");
		expect(checked("Claude Code")).toBe("false");
	});

	test("one tab stop; the arrow keys move and select within the group and skip a disabled option", async () => {
		const user = userEvent.setup();
		const onChange = mock();
		render(<Page onChange={onChange} />);
		await user.click(screen.getByRole("button", { name: "before" }));
		await user.tab();
		expect(document.activeElement).toBe(
			screen.getByRole("radio", { name: /^Claude Code/ }),
		);
		await arrow(user, "ArrowDown");
		expect(document.activeElement).toBe(
			screen.getByRole("radio", { name: /^Codex/ }),
		);
		expect(checked("Codex")).toBe("true");
		await arrow(user, "ArrowUp");
		expect(checked("Claude Code")).toBe("true");
		await arrow(user, "ArrowRight");
		expect(checked("Codex")).toBe("true");
		await arrow(user, "ArrowLeft");
		expect(checked("Claude Code")).toBe("true");
		expect(onChange.mock.calls).toEqual([
			["codex"],
			["claude"],
			["codex"],
			["claude"],
		]);
		await user.tab();
		expect(document.activeElement).toBe(
			screen.getByRole("button", { name: "after" }),
		);
	});
});
