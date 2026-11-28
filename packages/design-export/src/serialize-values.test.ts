import { describe, expect, test } from "bun:test";
import { serializeValues, valuesSchema } from "./serialize-values.ts";

describe("serializeValues", () => {
	test("turns a function into the marker {$fn: true}", () => {
		expect(serializeValues({ go: () => 1 })).toEqual({ go: { $fn: true } });
	});

	test("drops undefined and keeps nested objects and arrays", () => {
		const input = {
			a: undefined,
			b: {
				c: [1, "x", null, undefined, { d: true, e: undefined }],
				f: () => 0,
			},
		};
		expect(serializeValues(input)).toEqual({
			b: { c: [1, "x", null, { d: true }], f: { $fn: true } },
		});
	});

	test("produces JSON that the values schema accepts", () => {
		const json = JSON.stringify(
			serializeValues({ a: [1, { b: () => 0 }], c: "s" }),
		);
		expect(valuesSchema.parse(JSON.parse(json))).toEqual({
			a: [1, { b: { $fn: true } }],
			c: "s",
		});
	});
});
