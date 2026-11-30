import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { Badge, type BadgeVariant } from "../index.ts";

afterEach(cleanup);

const variants: BadgeVariant[] = [
	"default",
	"primary",
	"outline",
	"destructive",
	"success",
	"warning",
	"info",
	"warn-soft",
	"info-soft",
	"ok-soft",
];

describe("Badge", () => {
	test("shows the words it is given", () => {
		render(<Badge>3 bots</Badge>);
		expect(screen.getByText("3 bots").tagName).toBe("SPAN");
	});

	test("each variant has its own look", () => {
		const looks = variants.map((variant) => {
			const { unmount } = render(<Badge variant={variant}>Update</Badge>);
			const look = screen.getByText("Update").className;
			unmount();
			return look;
		});
		expect(new Set(looks).size).toBe(variants.length);
	});

	test("mono sets the mono font for model names, also on the outline variant", () => {
		render(
			<Badge variant="outline" mono>
				claude-sonnet-4-5
			</Badge>,
		);
		const { className } = screen.getByText("claude-sonnet-4-5");
		expect(className).toContain("--font-mono");
		expect(className).toContain("border-border");
	});
});

// AC4: a badge without its words does not typecheck (`bun run typecheck`).
export function missingText() {
	// @ts-expect-error the words are required
	return <Badge />;
}
