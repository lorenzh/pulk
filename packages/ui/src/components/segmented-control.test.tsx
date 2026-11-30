import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SegmentedControl, type SegmentedControlOption } from "../index.ts";

afterEach(cleanup);

const themes: SegmentedControlOption[] = [
	{ value: "light", label: "Light" },
	{ value: "dark", label: "Dark" },
	{ value: "system", label: "System" },
];

function checked() {
	return screen
		.getAllByRole("radio")
		.filter((item) => item.getAttribute("aria-checked") === "true")
		.map((item) => item.textContent);
}

describe("SegmentedControl", () => {
	test("is named by its label, names each segment and announces the selected one", () => {
		render(
			<>
				<span id="theme">Theme</span>
				<SegmentedControl
					aria-labelledby="theme"
					options={themes}
					defaultValue="system"
				/>
			</>,
		);
		expect(screen.getByRole("radiogroup", { name: "Theme" })).toBeDefined();
		expect(
			screen.getAllByRole("radio").map((item) => item.textContent),
		).toEqual(["Light", "Dark", "System"]);
		expect(checked()).toEqual(["System"]);
	});

	test("the arrow keys move, Home and End jump, Space and Enter select", async () => {
		const user = userEvent.setup();
		const onValueChange = mock();
		render(
			<SegmentedControl
				aria-label="Theme"
				options={themes}
				onValueChange={onValueChange}
			/>,
		);
		expect(checked()).toEqual(["Light"]);
		await user.tab();
		expect(document.activeElement).toBe(
			screen.getByRole("radio", { name: "Light" }),
		);
		await user.keyboard("{ArrowRight}");
		expect(document.activeElement).toBe(
			screen.getByRole("radio", { name: "Dark" }),
		);
		await user.keyboard(" ");
		expect(checked()).toEqual(["Dark"]);
		expect(onValueChange).toHaveBeenLastCalledWith("dark");
		await user.keyboard("{End}");
		expect(document.activeElement).toBe(
			screen.getByRole("radio", { name: "System" }),
		);
		await user.keyboard("{Enter}");
		expect(checked()).toEqual(["System"]);
		await user.keyboard("{Home}");
		expect(document.activeElement).toBe(
			screen.getByRole("radio", { name: "Light" }),
		);
	});

	test("the selected segment stays selected when it is pressed again", async () => {
		const user = userEvent.setup();
		const onValueChange = mock();
		render(
			<SegmentedControl
				aria-label="Theme"
				options={themes}
				defaultValue="dark"
				onValueChange={onValueChange}
			/>,
		);
		await user.click(screen.getByRole("radio", { name: "Dark" }));
		expect(checked()).toEqual(["Dark"]);
		expect(onValueChange).not.toHaveBeenCalled();
	});

	test("a controlled control shows the value it is given", async () => {
		const user = userEvent.setup();
		const onValueChange = mock();
		render(
			<SegmentedControl
				aria-label="Theme"
				options={themes}
				value="light"
				onValueChange={onValueChange}
			/>,
		);
		await user.click(screen.getByRole("radio", { name: "System" }));
		expect(onValueChange).toHaveBeenCalledWith("system");
		expect(checked()).toEqual(["Light"]);
	});
});

// AC4: a control without a name does not typecheck (`bun run typecheck`).
export function missingTexts() {
	return [
		// @ts-expect-error a segmented control needs aria-label or aria-labelledby
		<SegmentedControl key="name" options={themes} />,
	];
}
