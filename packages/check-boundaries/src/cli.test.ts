import { afterEach, describe, expect, test } from "bun:test";
import { join } from "node:path";
import { architecture, makeRepo, removeRepo } from "./fixture.ts";
import { main } from "./main.ts";

const cli = join(import.meta.dir, "cli.ts");
const roots: string[] = [];

afterEach(() => {
	for (const root of roots.splice(0)) removeRepo(root);
});

function repo(files: Record<string, string> = {}): string {
	const root = makeRepo(files);
	roots.push(root);
	return root;
}

function run(args: string[]) {
	const result = Bun.spawnSync(["bun", cli, ...args]);
	return {
		code: result.exitCode,
		stdout: result.stdout.toString(),
		stderr: result.stderr.toString(),
	};
}

describe("the command line", () => {
	test("prints ok with the counts and exits 0", () => {
		const root = repo({
			"packages/a/src/x.ts": 'import "./y.ts";',
			"packages/a/src/y.ts": "export {};",
		});
		expect(run(["--root", root])).toEqual({
			code: 0,
			stdout: "boundaries: ok (3 workspaces, 2 files)\n",
			stderr: "",
		});
	});

	test("prints sorted violations, the count, and exits 1", () => {
		const root = repo({
			"packages/b/src/z.ts": 'import "../../a/z.ts";\nimport "../../a/y.ts";',
			"packages/a/src/x.ts": 'import "../../c/x.ts";',
			"packages/a/package.json": JSON.stringify({
				name: "@pulk/a",
				dependencies: { "@pulk/b": "workspace:*" },
			}),
		});
		const result = run(["--root", root]);
		expect(result.code).toBe(1);
		expect(result.stderr).toBe("");
		expect(result.stdout).toBe(
			[
				"packages/a/package.json: packages/a declares @pulk/b in dependencies, which the matrix forbids for packages/a",
				'packages/a/src/x.ts: import "../../c/x.ts" leaves workspace packages/a (resolves to packages/c/x.ts)',
				'packages/b/src/z.ts: import "../../a/y.ts" leaves workspace packages/b (resolves to packages/a/y.ts)',
				'packages/b/src/z.ts: import "../../a/z.ts" leaves workspace packages/b (resolves to packages/a/z.ts)',
				"boundaries: 4 violation(s)",
				"",
			].join("\n"),
		);
	});

	test("prints the count of one violation", () => {
		const root = repo({ "packages/a/src/x.ts": 'import "../../c/x.ts";' });
		const result = run(["--root", root]);
		expect(result.code).toBe(1);
		expect(result.stdout).toEndWith("\nboundaries: 1 violation(s)\n");
	});

	test("exits 2 with the problem on stderr for a malformed matrix", () => {
		const root = repo({
			"docs/architecture.md": architecture(
				"| | a |\n| --- | --- |\n| `packages/a` | maybe |",
			),
		});
		const result = run(["--root", root]);
		expect(result.code).toBe(2);
		expect(result.stdout).toBe("");
		expect(result.stderr).toMatch(/cell "maybe" is not yes, no or —/);
	});

	test("exits 2 for a package.json that is not valid JSON", () => {
		const root = repo({ "packages/a/package.json": "{" });
		const result = run(["--root", root]);
		expect(result.code).toBe(2);
		expect(result.stderr).toMatch(/packages\/a\/package.json: not valid JSON/);
	});

	test("exits 2 for a source file that cannot be parsed", () => {
		const root = repo({ "packages/a/src/x.ts": "export const = ;" });
		const result = run(["--root", root]);
		expect(result.code).toBe(2);
		expect(result.stderr).toMatch(/packages\/a\/src\/x.ts: cannot parse/);
	});

	test("exits 2 with the usage for an unknown argument", () => {
		const result = run(["--rot", "x"]);
		expect(result.code).toBe(2);
		expect(result.stderr).toMatch(
			/^Usage: bun packages\/check-boundaries\/src\/cli.ts/,
		);
	});
});

describe("main", () => {
	test("uses the default root without arguments", async () => {
		const root = repo();
		expect(await main([], root)).toEqual({
			code: 0,
			stdout: "boundaries: ok (3 workspaces, 0 files)\n",
			stderr: "",
		});
	});

	test("reports a violation with exit code 1", async () => {
		const root = repo({ "packages/a/src/x.ts": 'import "../../c/x.ts";' });
		const result = await main(["--root", root], "/nowhere");
		expect(result.code).toBe(1);
		expect(result.stdout).toBe(
			'packages/a/src/x.ts: import "../../c/x.ts" leaves workspace packages/a (resolves to packages/c/x.ts)\nboundaries: 1 violation(s)\n',
		);
	});

	test("rejects --root without a value", async () => {
		const result = await main(["--root"], "/nowhere");
		expect(result.code).toBe(2);
		expect(result.stderr).toMatch(/Usage/);
	});

	test("exits 2 with the message of an unexpected error", async () => {
		const result = await main([], "/nowhere", () => {
			throw new Error("disk failure");
		});
		expect(result).toEqual({ code: 2, stdout: "", stderr: "disk failure\n" });
	});
});
