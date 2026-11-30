import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Switch } from "../index.ts";

afterEach(cleanup);

const onOff = { on: "on", off: "off" };

describe("Switch", () => {
	test("takes its name from the label and Space toggles its checked state", async () => {
		const user = userEvent.setup();
		const onCheckedChange = mock();
		render(
			<Switch
				label="Edit files in the workspace"
				onCheckedChange={onCheckedChange}
			/>,
		);
		const control = screen.getByRole("switch", {
			name: "Edit files in the workspace",
		});
		expect(control.getAttribute("aria-checked")).toBe("false");
		await user.tab();
		await user.keyboard(" ");
		expect(control.getAttribute("aria-checked")).toBe("true");
		await user.keyboard("{Enter}");
		expect(control.getAttribute("aria-checked")).toBe("false");
		expect(onCheckedChange.mock.calls).toEqual([[true], [false]]);
	});

	test("an aria-label names the whole sentence instead of the label", () => {
		render(<Switch label="GitHub" aria-label="Builder may use GitHub" />);
		expect(
			screen.getByRole("switch", { name: "Builder may use GitHub" }),
		).toBeDefined();
	});

	test("the state word follows the checked state", async () => {
		const user = userEvent.setup();
		render(<Switch label="Run shell commands" stateLabels={onOff} />);
		expect(screen.getByText("off")).toBeDefined();
		await user.click(
			screen.getByRole("switch", { name: "Run shell commands" }),
		);
		expect(screen.getByText("on")).toBeDefined();
		expect(screen.queryByText("off")).toBeNull();
	});

	test("a controlled switch shows the state it is given", async () => {
		const user = userEvent.setup();
		const onCheckedChange = mock();
		render(
			<Switch
				label="Run shell commands"
				stateLabels={onOff}
				checked
				onCheckedChange={onCheckedChange}
			/>,
		);
		const control = screen.getByRole("switch", { name: "Run shell commands" });
		await user.click(control);
		expect(onCheckedChange).toHaveBeenCalledWith(false);
		expect(control.getAttribute("aria-checked")).toBe("true");
		expect(screen.getByText("on")).toBeDefined();
	});

	test("a disabled switch does not toggle", async () => {
		const user = userEvent.setup();
		render(<Switch label="Run shell commands" disabled />);
		const control = screen.getByRole("switch", { name: "Run shell commands" });
		await user.click(control);
		control.focus();
		await user.keyboard(" ");
		expect(control.getAttribute("aria-checked")).toBe("false");
	});
});

// AC4: a switch without its label does not typecheck (checked by `bun run typecheck`).
export function missingLabel() {
	// @ts-expect-error a switch needs a label
	return <Switch />;
}
