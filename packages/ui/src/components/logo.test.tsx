import { afterEach, expect, test } from "bun:test";
import { Logo } from "@pulk/ui";
import { cleanup, render, screen } from "@testing-library/react";

afterEach(cleanup);

test("a sidebar figure stays decorative and 16px on every device", () => {
	const example = (device: "desktop" | "tablet" | "mobile") => (
		<span>
			<Logo size="sidebar" device={device} decorative />
			pulk
		</span>
	);
	const { container, rerender } = render(example("desktop"));
	for (const device of ["desktop", "tablet", "mobile"] as const) {
		rerender(example(device));
		const svg = container.querySelector("svg");
		expect(svg?.getAttribute("aria-hidden")).toBe("true");
		expect(svg?.getAttribute("width")).toBe("16");
		expect(svg?.getAttribute("height")).toBe("16");
		expect(screen.queryByRole("img")).toBeNull();
	}
	expect(screen.getByText("pulk")).toBeDefined();
});

test("a standalone auth figure keeps its name and sizes from the caller's device", () => {
	const { rerender } = render(
		<Logo size="auth" device="desktop" name="pulk" />,
	);
	const svg = screen.getByRole("img", { name: "pulk" });
	for (const [device, size] of [
		["desktop", 56],
		["tablet", 64],
		["mobile", 56],
	] as const) {
		rerender(<Logo size="auth" device={device} name="pulk" />);
		expect(svg.getAttribute("width")).toBe(String(size));
		expect(svg.getAttribute("height")).toBe(String(size));
	}
	expect(svg.getAttribute("viewBox")).toBe("0 0 64 64");
	expect(
		[...svg.children].map((shape) => [
			shape.localName,
			shape.getAttribute("fill"),
		]),
	).toEqual([
		["path", "#0E1A2B"],
		["path", "#F4F7FA"],
		["path", "#F2A91E"],
		["circle", "#F4F7FA"],
		["circle", "#F4F7FA"],
		["path", "#F2A91E"],
	]);
	expect(svg.firstElementChild?.getAttribute("stroke")).toBe(
		"var(--foreground)",
	);
	expect(svg.firstElementChild?.getAttribute("stroke-width")).toBe("2.2");
	expect(svg.firstElementChild?.getAttribute("paint-order")).toBe("stroke");
});

test("the six rendered shapes match the canonical SVG in Signs", async () => {
	const design = Bun.file(
		new URL("../../../../docs/design-system.md", import.meta.url),
	);
	const markup = (await design.text()).match(
		/^<svg class="hx-logo".*<\/svg>$/m,
	)?.[0];
	if (!markup)
		throw new Error("The canonical Logo is missing from the design system");
	const expected = document.createElement("template");
	expected.innerHTML = markup;
	const shapes = expected.content.querySelector("svg")?.children;
	if (!shapes) throw new Error("The canonical Logo has no SVG");

	render(<Logo size="auth" device="tablet" name="pulk" />);
	const actual = screen.getByRole("img", { name: "pulk" }).children;
	expect(shapes).toHaveLength(6);
	expect(actual).toHaveLength(shapes.length);
	for (const [index, shape] of Array.from(shapes).entries()) {
		expect(actual[index]?.localName).toBe(shape.localName);
		for (const { name, value } of shape.attributes) {
			expect(actual[index]?.getAttribute(name)).toBe(value);
		}
	}
});
