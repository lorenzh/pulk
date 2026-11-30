import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { Callout, type CalloutVariant } from "../index.ts";

afterEach(cleanup);

describe("Callout", () => {
	test("is announced as a status with the cause in bold and the next step", () => {
		render(
			<Callout variant="ok" title="studio-mac answered.">
				Check the name and connect it.
			</Callout>,
		);
		const status = screen.getByRole("status");
		expect(status.textContent).toBe(
			"studio-mac answered. Check the name and connect it.",
		);
		expect(screen.getByText("studio-mac answered.").tagName).toBe("B");
	});

	test("each variant has its own look", () => {
		const variants: CalloutVariant[] = ["info", "ok", "warn"];
		const looks = variants.map((variant) => {
			const { unmount } = render(
				<Callout variant={variant} title="Title.">
					Text.
				</Callout>,
			);
			const look = screen.getByRole("status").className;
			unmount();
			return look;
		});
		expect(new Set(looks).size).toBe(3);
	});
});

// AC4: the cause and the next step are required (`bun run typecheck`).
export function missingText() {
	return [
		// @ts-expect-error the title is required
		<Callout key="title">Text.</Callout>,
		// @ts-expect-error the text is required
		<Callout key="text" title="Title." />,
	];
}
