import { describe, expect, test } from "bun:test";
import { cn } from "./cn.ts";

describe("cn", () => {
	test("joins class values with one space", () => {
		expect(cn("flex", "gap-2", "items-center")).toBe("flex gap-2 items-center");
	});

	test("drops falsy values", () => {
		expect(cn("flex", false, undefined, null, "", "gap-2")).toBe("flex gap-2");
	});

	test("resolves conflicting Tailwind utilities, the last one wins", () => {
		expect(cn("p-2", "p-4")).toBe("p-4");
		expect(cn("bg-primary text-sm", "bg-destructive")).toBe(
			"text-sm bg-destructive",
		);
	});
});
