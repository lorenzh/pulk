import { afterAll, describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const cli = join(import.meta.dir, "cli.ts");

function run(...args: string[]): { code: number; stderr: string } {
	const result = Bun.spawnSync([process.execPath, cli, ...args]);
	return { code: result.exitCode, stderr: result.stderr.toString() };
}

describe("cli read errors", () => {
	const dir = mkdtempSync(join(tmpdir(), "design-export-cli-"));
	const missing = join(dir, "missing.json");
	afterAll(() => rmSync(dir, { recursive: true }));

	test.each(["tokens-css", "copy"])(
		"%s names a missing file and the error code once",
		(command) => {
			expect(run(command, missing)).toEqual({
				code: 1,
				stderr: `error: ${missing}: cannot read (ENOENT)\n`,
			});
		},
	);

	test("tokens-css prefixes an invalid tokens.json once", () => {
		const bad = join(dir, "bad.json");
		writeFileSync(bad, "{}");
		const { code, stderr } = run("tokens-css", bad);
		expect(code).toBe(1);
		expect(stderr.startsWith(`error: ${bad}: `)).toBe(true);
		expect(stderr.split(bad).length).toBe(2);
	});
});
