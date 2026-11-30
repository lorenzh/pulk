import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { Textarea } from "../index.ts";

afterEach(cleanup);

describe("Textarea", () => {
	test("merges a layout class without dropping its own look", () => {
		render(<Textarea aria-label="Role" className="max-w-80" />);
		const { className } = screen.getByRole("textbox", { name: "Role" });
		expect(className).toContain("max-w-80");
		expect(className).toContain("border-input");
	});
});
