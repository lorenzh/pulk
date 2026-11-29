import { z } from "zod";

export type JsonValue =
	| string
	| number
	| boolean
	| null
	| JsonValue[]
	| { [key: string]: JsonValue };

// The values of renderVals() after serializeValues(), as they come back from the browser page.
export const valuesSchema = z.record(z.string(), z.json());

// The values that came back from the page; json is undefined when renderVals() returned undefined.
export function parseValues(
	json: string | undefined,
): Record<string, JsonValue> {
	const fail = (): never => {
		throw new Error("renderVals() did not return an object");
	};
	if (json === undefined) return fail();
	let value: unknown;
	try {
		value = JSON.parse(json);
	} catch {
		return fail();
	}
	const parsed = valuesSchema.safeParse(value);
	return parsed.success ? parsed.data : fail();
}

// Runs inside the browser page from its source text, so it must not use anything outside itself.
// Functions become the marker {"$fn": true}; undefined is dropped from objects and arrays.
export function serializeValues(value: unknown): unknown {
	const walk = (v: unknown): unknown => {
		if (typeof v === "function") return { $fn: true };
		if (Array.isArray(v))
			return v.filter((item) => item !== undefined).map(walk);
		if (v === null || typeof v !== "object") return v;
		const out: Record<string, unknown> = {};
		for (const [key, item] of Object.entries(v)) {
			if (item !== undefined) out[key] = walk(item);
		}
		return out;
	};
	return walk(value);
}
