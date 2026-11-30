import { afterEach, describe, expect, mock, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "../index.ts";

afterEach(cleanup);

describe("Checkbox", () => {
	test("takes its name from children and Space toggles its checked state", async () => {
		const user = userEvent.setup();
		const onCheckedChange = mock();
		render(
			<Checkbox onCheckedChange={onCheckedChange}>
				I agree to the terms.
			</Checkbox>,
		);
		const checkbox = screen.getByRole("checkbox", {
			name: "I agree to the terms.",
		});
		expect(checkbox.getAttribute("aria-checked")).toBe("false");
		await user.tab();
		await user.keyboard(" ");
		expect(checkbox.getAttribute("aria-checked")).toBe("true");
		await user.keyboard(" ");
		expect(checkbox.getAttribute("aria-checked")).toBe("false");
		expect(onCheckedChange.mock.calls).toEqual([[true], [false]]);
	});

	test("a row takes its name from children and its hint as description", async () => {
		const user = userEvent.setup();
		render(
			<Checkbox variant="row" hint="MCP server · not connected" defaultChecked>
				linear
			</Checkbox>,
		);
		const row = screen.getByRole("checkbox", {
			name: "linear",
			description: "MCP server · not connected",
		});
		expect(row.getAttribute("aria-checked")).toBe("true");
		await user.click(row);
		expect(row.getAttribute("aria-checked")).toBe("false");
	});

	test("a controlled checkbox shows the state it is given", async () => {
		const user = userEvent.setup();
		const onCheckedChange = mock();
		render(
			<Checkbox checked onCheckedChange={onCheckedChange}>
				I agree to the terms.
			</Checkbox>,
		);
		const checkbox = screen.getByRole("checkbox", {
			name: "I agree to the terms.",
		});
		await user.click(checkbox);
		expect(onCheckedChange).toHaveBeenCalledWith(false);
		expect(checkbox.getAttribute("aria-checked")).toBe("true");
	});
});

// AC4: a checkbox without its label does not typecheck (checked by `bun run typecheck`).
export function missingLabel() {
	return [
		// @ts-expect-error a checkbox needs children as its label
		<Checkbox key="plain" />,
		// @ts-expect-error only a row has a hint
		<Checkbox key="hint" hint="Side info">
			linear
		</Checkbox>,
	];
}
