import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { Field, Input, Textarea } from "../index.ts";

afterEach(cleanup);

describe("Field", () => {
	test("its label names the input and its hint describes it", () => {
		render(
			<Field label="Name" hint="How the bot appears in chats.">
				<Input defaultValue="Triage" />
			</Field>,
		);
		const input = screen.getByRole("textbox", {
			name: "Name",
			description: "How the bot appears in chats.",
		});
		expect(input.getAttribute("aria-invalid")).toBeNull();
	});

	test("its label names the textarea and its hint describes it", () => {
		render(
			<Field label="Role" hint="Written into AGENTS.md.">
				<Textarea />
			</Field>,
		);
		expect(
			screen.getByRole("textbox", {
				name: "Role",
				description: "Written into AGENTS.md.",
			}),
		).toBeDefined();
	});

	test("an error marks the control invalid and is announced with the hint", () => {
		render(
			<Field
				label="Password"
				hint="At least 12 characters."
				error="5 more characters. The password needs at least 12."
			>
				<Input type="text" />
			</Field>,
		);
		const input = screen.getByRole("textbox", {
			name: "Password",
			description:
				"At least 12 characters. 5 more characters. The password needs at least 12.",
		});
		expect(input.getAttribute("aria-invalid")).toBe("true");
		expect(screen.getByRole("alert").textContent).toBe(
			"5 more characters. The password needs at least 12.",
		);
	});

	test("an error marks a textarea invalid", () => {
		render(
			<Field label="Role" error="Write at least one sentence.">
				<Textarea />
			</Field>,
		);
		const textarea = screen.getByRole("textbox", {
			name: "Role",
			description: "Write at least one sentence.",
		});
		expect(textarea.getAttribute("aria-invalid")).toBe("true");
	});

	test("two fields keep their labels and hints apart", () => {
		render(
			<>
				<Field label="Name" hint="First hint.">
					<Input />
				</Field>
				<Field label="Workspace" hint="Second hint.">
					<Input mono />
				</Field>
			</>,
		);
		expect(
			screen.getByRole("textbox", { name: "Name", description: "First hint." }),
		).toBeDefined();
		expect(
			screen.getByRole("textbox", {
				name: "Workspace",
				description: "Second hint.",
			}),
		).toBeDefined();
	});
});

// AC4: a field without its label does not typecheck (checked by `bun run typecheck`).
export function missingLabel() {
	return (
		// @ts-expect-error a field needs a label
		<Field>
			<Input />
		</Field>
	);
}
