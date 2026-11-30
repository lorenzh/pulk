import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { Loader, type LoaderSize } from "../index.ts";

afterEach(cleanup);

describe("Loader", () => {
	test("is announced as a status by its label; the moving mark is hidden", () => {
		render(<Loader>Loading history …</Loader>);
		const status = screen.getByRole("status");
		expect(status.textContent).toBe("Loading history …");
		const mark = status.querySelector("[aria-hidden='true']");
		expect(mark?.textContent).toBe("");
	});

	test("the three sizes give three different marks", () => {
		const sizes: LoaderSize[] = ["default", "md", "lg"];
		const looks = sizes.map((size) => {
			const { unmount } = render(<Loader size={size}>Connecting …</Loader>);
			const look =
				screen.getByRole("status").querySelector("[aria-hidden='true']")
					?.className ?? "";
			unmount();
			return look;
		});
		expect(new Set(looks).size).toBe(3);
	});
});

// AC4: a loader without its label does not typecheck (`bun run typecheck`).
export function missingLabel() {
	// @ts-expect-error the label is required
	return <Loader size="md" />;
}
