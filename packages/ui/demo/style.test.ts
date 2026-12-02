import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { styleViolations } from "./style.ts";
import { phoneWidth, tabletWidth } from "./viewport.ts";

// The authored UI of the catalog: the modules in demo/ itself. The cases, the reference markup,
// fixtures, tests and the checker are not catalog UI.
const authored = readdirSync(import.meta.dir)
	.filter((name) => /\.tsx?$/.test(name))
	.filter((name) => !/\.(test|fixture)\.tsx?$/.test(name))
	.filter((name) => !["reference.ts", "style.ts"].includes(name));

const source = (name: string) =>
	readFileSync(join(import.meta.dir, name), "utf8");

describe("the style check", () => {
	test("accepts token utilities, layout utilities and plain text", () => {
		expect(
			styleViolations(
				'<div className="flex min-h-screen gap-4 rounded-lg border border-border bg-sidebar p-4 font-mono text-sm text-muted-foreground hover:bg-accent dark:text-foreground" />',
			),
		).toEqual([]);
		expect(
			styleViolations('cn("w-full overflow-auto", open && "bg-primary")'),
		).toEqual([]);
		expect(
			styleViolations('<a href="#/all">F6 moves the focus to "#/button"</a>'),
		).toEqual([]);
	});

	test("rejects a hard-coded colour", () => {
		expect(styleViolations('<i className="bg-[#1e293b]" />')).toEqual([
			"bg-[#1e293b]",
		]);
		expect(styleViolations('<i className="p-2 text-red-500" />')).toEqual([
			"text-red-500",
		]);
		expect(styleViolations('<i className="hover:bg-white" />')).toEqual([
			"hover:bg-white",
		]);
		expect(styleViolations('<i style={{ color: "#fff" }} />')).toEqual([
			"#fff",
		]);
		expect(
			styleViolations('<i style={{ background: "oklch(0.5 0.1 200)" }} />'),
		).toEqual(["oklch(0.5"]);
	});

	test("rejects an arbitrary size", () => {
		expect(styleViolations('<i className="w-[123px]" />')).toEqual([
			"w-[123px]",
		]);
		expect(styleViolations('<i className="text-[13px] leading-5" />')).toEqual([
			"text-[13px]",
		]);
		expect(styleViolations('<i style={{ width: "820px" }} />')).toEqual([
			"820px",
		]);
	});

	test("rejects a unitless pixel size", () => {
		for (const [code, size] of [
			["<i style={{ width: 820 }} />", "820"],
			["<i style={{ minHeight: 480 }} />", "480"],
			["<i style={{ fontSize: 13 }} />", "13"],
			["<i style={{ borderRadius: 6.5 }} />", "6.5"],
			["<iframe title='x' width={820} />", "820"],
			['<img alt="" height="480" />', "480"],
		] as const) {
			const violations = styleViolations(code);
			expect({ code, count: violations.length }).toEqual({ code, count: 1 });
			expect(violations[0]).toContain(size);
		}
	});

	test("accepts unitless numbers that are no sizes", () => {
		for (const code of [
			"<i style={{ opacity: 0.5, zIndex: 2, flexGrow: 1, lineHeight: 1.5 }} />",
			"<textarea rows={3} tabIndex={-1} />",
			"setSelection({ hash, serial: 0 })",
			"<i style={{ width: frameWidth(route.device) }} />",
		]) {
			expect({ code, violations: styleViolations(code) }).toEqual({
				code,
				violations: [],
			});
		}
	});

	test("rejects a font outside the token fonts", () => {
		expect(styleViolations('<i className="font-[Inter]" />')).toEqual([
			"font-[Inter]",
		]);
		expect(styleViolations('<i style={{ fontFamily: "Inter" }} />')).toEqual([
			"fontFamily",
		]);
	});
});

describe("the authored catalog UI", () => {
	test("covers the shell, the frame and the entry", () => {
		for (const name of ["shell.tsx", "frame.tsx", "main.tsx", "viewport.ts"]) {
			expect(authored).toContain(name);
		}
	});

	test("uses only token utilities", () => {
		for (const name of authored) {
			expect({ name, violations: styleViolations(source(name)) }).toEqual({
				name,
				violations: [],
			});
		}
	});

	test("the two device widths of the Screens reference are named once", () => {
		expect([tabletWidth, phoneWidth]).toEqual([820, 390]);
		for (const name of authored.filter((entry) => entry !== "viewport.ts")) {
			expect({ name, literal: /\b(?:820|390)\b/.test(source(name)) }).toEqual({
				name,
				literal: false,
			});
		}
	});
});
