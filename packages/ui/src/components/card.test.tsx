import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { Button, Card } from "../index.ts";

afterEach(cleanup);

describe("Card", () => {
	test("is a region named by its title, with description, body and footer", () => {
		render(
			<Card
				title="falke-vm"
				description="Daemon 0.4.2 · connected since 09:14"
				aside={<span>online</span>}
				footer={<Button>Remove</Button>}
			>
				10.0.4.17:7420
			</Card>,
		);
		const card = screen.getByRole("region", { name: "falke-vm" });
		expect(
			screen.getByRole("heading", { level: 3, name: "falke-vm" }),
		).toBeDefined();
		expect(card.textContent).toContain("Daemon 0.4.2 · connected since 09:14");
		expect(card.textContent).toContain("online");
		expect(card.textContent).toContain("10.0.4.17:7420");
		expect(screen.getByRole("button", { name: "Remove" })).toBeDefined();
	});

	test("without a title it has no header and no heading", () => {
		const { container } = render(<Card>Ubuntu 24.04 · 8 cores</Card>);
		expect(screen.queryByRole("heading")).toBeNull();
		expect(container.querySelector("header")).toBeNull();
		expect(container.querySelector("footer")).toBeNull();
	});
});

// AC4: a card needs its body, and a description needs a title (`bun run typecheck`).
export function missingParts() {
	return [
		// @ts-expect-error the body is required
		<Card key="body" title="falke-vm" />,
		// @ts-expect-error a description without a title
		<Card key="desc" description="Daemon 0.4.2">
			body
		</Card>,
	];
}
