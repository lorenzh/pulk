import { afterEach, describe, expect, test } from "bun:test";
import { type Files, makeRepo, removeRepo } from "./fixture.ts";
import { checkBoundaries, type Violation } from "./index.ts";

const roots: string[] = [];

afterEach(() => {
	for (const root of roots.splice(0)) removeRepo(root);
});

async function check(
	files: Files,
	workspaces?: string[],
): Promise<Violation[]> {
	const root = makeRepo(files, workspaces);
	roots.push(root);
	return checkBoundaries(root);
}

describe("rule 3: registration", () => {
	test("reports a workspace without a matrix row", async () => {
		const violations = await check({
			"packages/extra/package.json": JSON.stringify({ name: "@pulk/extra" }),
			"apps/cli/package.json": JSON.stringify({ name: "@pulk/cli" }),
		});
		expect(violations).toEqual([
			{
				rule: 3,
				file: "apps/cli/package.json",
				message: "workspace apps/cli has no row in the matrix",
			},
			{
				rule: 3,
				file: "packages/extra/package.json",
				message: "workspace packages/extra has no row in the matrix",
			},
		]);
	});

	test("reports a package name that is not @pulk/<directory>", async () => {
		const violations = await check({
			"packages/a/package.json": JSON.stringify({ name: "@other/a" }),
			"packages/b/package.json": JSON.stringify({ version: "1.0.0" }),
			"packages/c/package.json": JSON.stringify({ name: "@pulk/a" }),
		});
		expect(violations).toEqual([
			{
				rule: 3,
				file: "packages/a/package.json",
				message: 'package name "@other/a" must be "@pulk/a"',
			},
			{
				rule: 3,
				file: "packages/b/package.json",
				message: 'package name "" must be "@pulk/b"',
			},
			{
				rule: 3,
				file: "packages/c/package.json",
				message: 'package name "@pulk/a" must be "@pulk/c"',
			},
		]);
	});

	test("passes a matrix row without a workspace on disk", async () => {
		expect(await check({})).toEqual([]);
	});

	test("passes a repository without apps or packages folders", async () => {
		expect(await check({}, [])).toEqual([]);
	});

	test("skips node_modules and dot folders when looking for workspaces", async () => {
		const violations = await check({
			"packages/node_modules/package.json": JSON.stringify({ name: "x" }),
			"packages/.hidden/package.json": JSON.stringify({ name: "x" }),
			"packages/a/node_modules/@pulk/b/package.json": JSON.stringify({
				name: "@pulk/b",
			}),
			"packages/a/node_modules/@pulk/b/index.ts":
				'import "../../../../../b/x.ts";',
			"packages/a/.turbo/x.ts": 'import "../../b/x.ts";',
		});
		expect(violations).toEqual([]);
	});

	test("does not treat a folder without package.json as a workspace", async () => {
		const violations = await check({
			"packages/notes/readme.ts": 'import "../a/src/index.ts";',
		});
		expect(violations).toEqual([]);
	});
});
