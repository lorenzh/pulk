import { describe, expect, test } from "bun:test";
import { compare, formatDifference, type Sample } from "./compare.ts";

const sample = (styles: Record<string, string>, part = "button"): Sample => ({
	case: "button/default/light/desktop",
	part,
	styles,
});

describe("compare", () => {
	test("reports nothing when every value is equal", () => {
		const styles = { height: "32px", color: "oklch(0.99 0.005 255)" };
		expect(compare([sample(styles)], [sample({ ...styles })])).toEqual([]);
	});

	test("names case, part, property, expected and actual of a differing value", () => {
		const expected = [sample({ height: "32px", "font-weight": "500" })];
		const actual = [sample({ height: "32px", "font-weight": "400" })];
		expect(compare(expected, actual)).toEqual([
			{
				case: "button/default/light/desktop",
				part: "button",
				property: "font-weight",
				expected: "500",
				actual: "400",
			},
		]);
	});

	test("treats lengths within 0.5 px as equal", () => {
		const expected = [
			sample({ width: "71.25px", "box-shadow": "0px 0px 0px 2px" }),
		];
		const actual = [
			sample({ width: "71.6px", "box-shadow": "0px 0px 0px 1.7px" }),
		];
		expect(compare(expected, actual)).toEqual([]);
	});

	test("reports lengths that differ by more than 0.5 px", () => {
		const diff = compare(
			[sample({ height: "44px" })],
			[sample({ height: "32px" })],
		);
		expect(diff.map((d) => [d.property, d.expected, d.actual])).toEqual([
			["height", "44px", "32px"],
		]);
	});

	test("compares colours as resolved strings, without a tolerance", () => {
		const diff = compare(
			[sample({ "background-color": "oklch(0.505 0.155 261)" })],
			[sample({ "background-color": "oklch(0.505 0.155 262)" })],
		);
		expect(diff).toHaveLength(1);
		expect(diff[0]?.property).toBe("background-color");
	});

	test("reports a part that the actual side lacks", () => {
		const diff = compare([sample({ height: "32px" })], []);
		expect(diff).toEqual([
			{
				case: "button/default/light/desktop",
				part: "button",
				property: "(part)",
				expected: "present",
				actual: "missing",
			},
		]);
	});

	test("reports a part that only the actual side has", () => {
		const diff = compare([], [sample({ height: "32px" }, "icon")]);
		expect(diff.map((d) => [d.part, d.expected, d.actual])).toEqual([
			["icon", "missing", "present"],
		]);
	});

	test("reports a property read on one side only", () => {
		const diff = compare(
			[sample({ height: "32px", width: "32px" })],
			[sample({ height: "32px" })],
		);
		expect(diff.map((d) => [d.property, d.expected, d.actual])).toEqual([
			["width", "32px", "(none)"],
		]);
	});

	test("reports a part marked twice in one case", () => {
		const twice = [sample({ height: "32px" }), sample({ height: "32px" })];
		const diff = compare([sample({ height: "32px" })], twice);
		expect(diff.map((d) => [d.property, d.expected, d.actual])).toEqual([
			["(part)", "once", "2 times"],
		]);
	});
});

test("formatDifference prints case · part · property · expected · actual", () => {
	expect(
		formatDifference({
			case: "button/sm/dark/mobile",
			part: "button",
			property: "height",
			expected: "44px",
			actual: "28px",
		}),
	).toBe(
		"button/sm/dark/mobile · button · height · expected 44px · actual 28px",
	);
});
