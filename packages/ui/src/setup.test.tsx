import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";

afterEach(cleanup);

test("renders under happy-dom and finds an element by role", () => {
	render(<button type="button">Save</button>);
	const button = screen.getByRole("button", { name: "Save" });
	expect(button.tagName).toBe("BUTTON");
	expect(document.body.contains(button)).toBe(true);
});
