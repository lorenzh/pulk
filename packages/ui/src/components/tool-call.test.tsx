import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToolCall, type ToolCallProps } from "../index.ts";

afterEach(cleanup);

const failed = [
	{ type: "prompt", text: "npm test" },
	{ type: "muted", text: "RUN v2.1.4 ~/bots/builder" },
	{ type: "ok", text: "limits.test.ts (12 tests)" },
	{
		type: "err",
		text: "limits.header.test.ts > sends Retry-After when over the limit",
	},
] as const;

function head(name: string) {
	return screen.getByRole("button", { name });
}

describe("ToolCall", () => {
	test("its head is a button named by its props that starts collapsed", () => {
		const { container } = render(
			<ToolCall
				state="done"
				name="Read"
				arg="src/limits.ts"
				meta="done"
				lines={[{ type: "muted", text: "86 lines" }]}
			/>,
		);
		const button = head("Read src/limits.ts done");
		expect(button.getAttribute("aria-expanded")).toBe("false");
		expect(container.firstElementChild?.getAttribute("data-open")).toBe(
			"false",
		);
		expect(
			button.querySelector("[data-state]")?.getAttribute("data-state"),
		).toBe("done");
	});

	test("click, Enter and Space toggle the output", async () => {
		const user = userEvent.setup();
		const { container } = render(
			<ToolCall
				state="working"
				name="Edit"
				arg="src/routes/public.ts"
				meta="running"
				lines={[{ type: "muted", text: "Waiting for the edit …" }]}
			/>,
		);
		const button = head("Edit src/routes/public.ts running");
		const root = container.firstElementChild;
		await user.click(button);
		expect(button.getAttribute("aria-expanded")).toBe("true");
		expect(root?.getAttribute("data-open")).toBe("true");
		await user.keyboard("{Enter}");
		expect(button.getAttribute("aria-expanded")).toBe("false");
		await user.keyboard(" ");
		expect(button.getAttribute("aria-expanded")).toBe("true");
		expect(root?.getAttribute("data-open")).toBe("true");
	});

	test("a failed call may start open and shows its lines with prompt, ✓ and ✗", () => {
		const { container } = render(
			<ToolCall
				state="blocked"
				defaultOpen
				name="Terminal"
				arg="npm test"
				meta="failed · 8.4 s"
				lines={failed}
			/>,
		);
		expect(
			head("Terminal npm test failed · 8.4 s").getAttribute("aria-expanded"),
		).toBe("true");
		expect(container.querySelector("pre")?.textContent).toBe(
			"$ npm test\nRUN v2.1.4 ~/bots/builder\n✓ limits.test.ts (12 tests)\n✗ limits.header.test.ts > sends Retry-After when over the limit",
		);
	});
});

// AC5: only a failed call may start open (`bun run typecheck`).
export function rejectedOpen() {
	// @ts-expect-error: only a blocked call may start open
	const props: ToolCallProps = {
		state: "done",
		defaultOpen: true,
		name: "Read",
		arg: "src/limits.ts",
		meta: "done",
		lines: [],
	};
	return <ToolCall {...props} />;
}
