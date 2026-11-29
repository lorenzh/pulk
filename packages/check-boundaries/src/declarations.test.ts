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

function manifest(name: string, fields: Record<string, unknown>): string {
	return JSON.stringify({ name, ...fields });
}

const fields = [
	"dependencies",
	"devDependencies",
	"peerDependencies",
	"optionalDependencies",
];

const forbids = (dep: string, field: string, workspace = "packages/a") =>
	`${workspace} declares ${dep} in ${field}, which the matrix forbids for ${workspace}`;

describe("rule 2: workspace dependencies against the matrix", () => {
	for (const field of fields) {
		test(`reports a cell no, an app, a tool and an unknown name in ${field}`, async () => {
			const violations = await check({
				"packages/a/package.json": manifest("@pulk/a", {
					[field]: {
						"@pulk/b": "workspace:*",
						"@pulk/web": "workspace:*",
						"@pulk/tool": "workspace:*",
						"@pulk/unknown": "workspace:*",
					},
				}),
			});
			expect(violations).toEqual(
				["@pulk/b", "@pulk/tool", "@pulk/unknown", "@pulk/web"].map((dep) => ({
					rule: 2,
					file: "packages/a/package.json",
					message: forbids(dep, field),
				})),
			);
		});
	}

	test("reports the own package, whose cell is —", async () => {
		const violations = await check({
			"packages/a/package.json": manifest("@pulk/a", {
				dependencies: { "@pulk/a": "workspace:*" },
			}),
		});
		expect(violations.map((v) => v.message)).toEqual([
			forbids("@pulk/a", "dependencies"),
		]);
	});

	test("passes an allowed dependency and third-party dependencies", async () => {
		const violations = await check(
			{
				"packages/a/package.json": manifest("@pulk/a", {
					dependencies: { "@pulk/c": "workspace:*", zod: "4.6.7" },
					devDependencies: { "@types/bun": "1.4.5" },
					peerDependencies: { react: "19.0.0" },
				}),
				"apps/web/package.json": manifest("@pulk/web", {
					dependencies: { "@pulk/a": "workspace:*", "@pulk/c": "workspace:*" },
				}),
			},
			["packages/b", "packages/c"],
		);
		expect(violations).toEqual([]);
	});

	test("ignores dependency fields that are not objects", async () => {
		const violations = await check({
			"packages/a/package.json": manifest("@pulk/a", {
				dependencies: ["@pulk/b"],
				devDependencies: "@pulk/b",
			}),
		});
		expect(violations).toEqual([]);
	});
});
