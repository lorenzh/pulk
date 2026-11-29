import { describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { classMap } from "./class-map.ts";
import { definedClasses } from "./classes.ts";

const bundleCss = readFileSync(
	new URL("../../../docs/design/bundle.css", import.meta.url),
	"utf8",
);

describe("classMap", () => {
	test("holds the 114 entries of the reviewed class map", () => {
		expect(Object.keys(classMap)).toHaveLength(114);
		const digest = createHash("sha256")
			.update(JSON.stringify(classMap, null, 1))
			.digest("hex");
		expect(digest).toBe(
			"337786915b47c7068ff3616b5bf0356d2355c3a66382e6f38f3ccf637c3afee3",
		);
	});

	test("is frozen", () => {
		expect(Object.isFrozen(classMap)).toBe(true);
	});

	test("every non-empty target is a class defined in docs/design/bundle.css", () => {
		const defined = definedClasses(bundleCss);
		const missing = Object.values(classMap)
			.flatMap((target) => target.split(" "))
			.filter((name) => name !== "" && !defined.has(name));
		expect(missing).toEqual([]);
	});

	test("drops only the design placeholder and the replaced footer column", () => {
		const dropped = Object.entries(classMap)
			.filter(([, target]) => target === "")
			.map(([source]) => source);
		expect(dropped).toEqual(["mg-foot-in", "sh-slot"]);
	});
});
