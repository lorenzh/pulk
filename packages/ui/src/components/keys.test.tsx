import { afterEach, describe, expect, test } from "bun:test";
import { cleanup, render } from "@testing-library/react";
import { Keys } from "../index.ts";

afterEach(cleanup);

describe("Keys", () => {
	test("shows one key cap per key it is given, in order", () => {
		const { container } = render(<Keys keys={["⌘", "K"]} />);
		const caps = [...container.querySelectorAll("kbd")];
		expect(caps.map((cap) => cap.textContent)).toEqual(["⌘", "K"]);
		expect(caps[0]?.parentElement?.tagName).toBe("SPAN");
		expect(caps[0]?.parentElement).toBe(caps[1]?.parentElement ?? null);
	});
});

// D7: the keys are a required prop (`bun run typecheck`).
export function rejectedKeys() {
	// @ts-expect-error: keys is required
	return <Keys />;
}
