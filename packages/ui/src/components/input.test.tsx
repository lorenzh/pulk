import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { Field, Input } from "../index.ts";

afterEach(cleanup);

describe("Input", () => {
	test("keeps its own description next to the field's hint", () => {
		render(
			<>
				<span id="extra">Shown in the bot list.</span>
				<Field label="Name" hint="How the bot appears in chats.">
					<Input aria-describedby="extra" />
				</Field>
			</>,
		);
		expect(
			screen.getByRole("textbox", {
				name: "Name",
				description: "How the bot appears in chats. Shown in the bot list.",
			}),
		).toBeDefined();
	});

	test("merges a layout class without dropping its own look", () => {
		render(<Input aria-label="Name" className="max-w-80" />);
		const { className } = screen.getByRole("textbox", { name: "Name" });
		expect(className).toContain("max-w-80");
		expect(className).toContain("border-input");
	});
});
