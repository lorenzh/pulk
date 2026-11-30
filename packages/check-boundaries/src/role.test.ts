import { afterEach, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
	architecture,
	defaultTable,
	type Files,
	makeRepo,
	removeRepo,
} from "./fixture.ts";
import { BoundaryError, checkBoundaries, type Violation } from "./index.ts";
import { main } from "./main.ts";

const roots: string[] = [];
const productionDoc = readFileSync(
	join(import.meta.dir, "../../../docs/architecture.md"),
	"utf8",
);

afterEach(() => {
	for (const root of roots.splice(0)) removeRepo(root);
});

function document(kernel: string, role?: string): string {
	const parts = ["# Architecture", "", "## Dependency rules", "", kernel, ""];
	if (role !== undefined) parts.push("### Domain packages", "", role, "");
	parts.push("## Next section", "");
	return parts.join("\n");
}

function miniKernel(appCellA: string): string {
	return [
		"|              | a   | b   |",
		"| ------------ | --- | --- |",
		"| `packages/a` | —   | no  |",
		`| \`apps/web\`   | ${appCellA} | no  |`,
	].join("\n");
}

function miniRole(appCellA: string): string {
	return [
		"| Row imports column | a | b | own core | other core | `*-api` | `*-ui` |",
		"| --- | --- | --- | --- | --- | --- | --- |",
		`| \`apps/web\` | ${appCellA} | no | no | no | no | no |`,
		"| `packages/<d>-core` | no | no | — | yes | no | no |",
		"| `packages/<d>-api` | no | no | yes | yes | no | no |",
		"| `packages/<d>-ui` | no | no | yes | yes | no | no |",
	].join("\n");
}

function manifest(name: string, dependencies?: Record<string, string>): string {
	return JSON.stringify({
		name,
		...(dependencies ? { dependencies } : {}),
	});
}

const forbids = (dep: string, workspace: string) =>
	`${workspace} declares ${dep} in dependencies, which the matrix forbids for ${workspace}`;

async function check(
	files: Files,
	workspaces?: string[],
): Promise<Violation[]> {
	const root = makeRepo(files, workspaces);
	roots.push(root);
	return checkBoundaries(root);
}

async function checkProduction(files: Files): Promise<Violation[]> {
	return check({ "docs/architecture.md": productionDoc, ...files }, []);
}

async function boundaryError(doc: string): Promise<Error> {
	const error = await check({ "docs/architecture.md": doc }, []).catch(
		(caught: unknown) => caught,
	);
	expect(error).toBeInstanceOf(BoundaryError);
	return error as Error;
}

describe("role table fixture", () => {
	test("architecture() places a role table after the kernel matrix", () => {
		const doc = architecture();
		const kernelAt = doc.indexOf(defaultTable);
		const roleAt = doc.indexOf("### Domain packages");
		const nextAt = doc.indexOf("## Next section");
		expect(kernelAt).toBeGreaterThan(-1);
		expect(roleAt).toBeGreaterThan(kernelAt);
		expect(nextAt).toBeGreaterThan(roleAt);
		expect(doc).toContain("| Row imports column |");
	});
});

describe("AC-parse: the role table is required", () => {
	test("a missing role table is exit 2 with zero workspaces", async () => {
		const root = makeRepo(
			{ "docs/architecture.md": document(defaultTable) },
			[],
		);
		roots.push(root);
		const error = await checkBoundaries(root).catch(
			(caught: unknown) => caught,
		);
		expect(error).toBeInstanceOf(BoundaryError);
		expect((error as Error).message).toMatch(
			/no role table under "### Domain packages"/,
		);
		expect((await main(["--root", root], "/unused")).code).toBe(2);
	});

	test("a role table after the next ## heading is missing", async () => {
		const doc = [
			document(defaultTable),
			"### Domain packages",
			"",
			miniRole("—"),
			"",
		].join("\n");
		const error = await boundaryError(doc);
		expect(error.message).toMatch(/no role table under "### Domain packages"/);
	});

	test("a bad role-table cell is exit 2", async () => {
		const role = miniRole("—").replace(
			"| `apps/web` | — | no | no | no | no | no |",
			"| `apps/web` | maybe | no | no | no | no | no |",
		);
		const error = await boundaryError(document(miniKernel("—"), role));
		expect(error.message).toMatch(/cell "maybe" is not yes, no or —/);
	});

	test("a role table without a domain column is exit 2", async () => {
		const role = [
			"| Row imports column | a | b | own core | other core | `*-api` |",
			"| --- | --- | --- | --- | --- | --- |",
			"| `apps/web` | — | no | no | no | no |",
			"| `packages/<d>-core` | no | no | — | yes | no |",
			"| `packages/<d>-api` | no | no | yes | yes | no |",
			"| `packages/<d>-ui` | no | no | yes | yes | no |",
		].join("\n");
		const error = await boundaryError(document(miniKernel("—"), role));
		expect(error.message).toMatch(/role table is missing column `\*-ui`/);
	});

	test("a role table without a side template row is exit 2", async () => {
		const role = miniRole("—")
			.split("\n")
			.filter((line) => !line.includes("<d>-ui"))
			.join("\n");
		const error = await boundaryError(document(miniKernel("—"), role));
		expect(error.message).toMatch(
			/role table is missing row `packages\/<d>-ui`/,
		);
	});
});

describe("AC-diverge: app kernel cells", () => {
	test("a written token — versus no is exit 2", async () => {
		const error = await boundaryError(
			document(miniKernel("—"), miniRole("no")),
		);
		expect(error.message).toMatch(
			/app `apps\/web` column a is "—" in the kernel matrix and "no" in the role table/,
		);
		const root = roots[roots.length - 1];
		expect(root).toBeString();
		expect((await main(["--root", root ?? ""], "/unused")).code).toBe(2);
	});
});

describe("effective permissions on the production role table", () => {
	test("AC1: auth-core with allowed dependencies passes", async () => {
		expect(
			await checkProduction({
				"packages/auth-core/package.json": manifest("@pulk/auth-core", {
					"@pulk/protocol": "workspace:*",
					"@pulk/shared": "workspace:*",
				}),
			}),
		).toEqual([]);
	});

	test("AC2: apps/hub may declare @pulk/auth-api", async () => {
		expect(
			await checkProduction({
				"apps/hub/package.json": manifest("@pulk/hub", {
					"@pulk/auth-api": "workspace:*",
				}),
			}),
		).toEqual([]);
	});

	test("AC3: auth-ui declaring @pulk/auth-api is rule 2", async () => {
		expect(
			await checkProduction({
				"packages/auth-ui/package.json": manifest("@pulk/auth-ui", {
					"@pulk/auth-api": "workspace:*",
				}),
			}),
		).toEqual([
			{
				rule: 2,
				file: "packages/auth-ui/package.json",
				message: forbids("@pulk/auth-api", "packages/auth-ui"),
			},
		]);
	});

	test("AC-billing: billing-core is allowed without a domains-list row", async () => {
		expect(
			await checkProduction({
				"packages/billing-core/package.json": manifest("@pulk/billing-core", {
					"@pulk/protocol": "workspace:*",
					"@pulk/shared": "workspace:*",
				}),
			}),
		).toEqual([]);
	});

	test("AC-ui-core: a kernel name used as a domain matches no role", async () => {
		expect(
			await checkProduction({
				"packages/ui-core/package.json": manifest("@pulk/ui-core"),
			}),
		).toEqual([
			{
				rule: 3,
				file: "packages/ui-core/package.json",
				message: "workspace packages/ui-core matches no role",
			},
		]);
	});

	test("AC-daemon-core: daemon may declare any domain -core", async () => {
		expect(
			await checkProduction({
				"apps/daemon/package.json": manifest("@pulk/daemon", {
					"@pulk/auth-core": "workspace:*",
				}),
			}),
		).toEqual([]);
	});

	test("AC-own-other: auth-core may declare @pulk/bots-core", async () => {
		expect(
			await checkProduction({
				"packages/auth-core/package.json": manifest("@pulk/auth-core", {
					"@pulk/bots-core": "workspace:*",
				}),
				"packages/bots-core/package.json": manifest("@pulk/bots-core"),
			}),
		).toEqual([]);
	});

	test("AC-own-other: auth-core declaring itself is rule 2 and not rule 4", async () => {
		expect(
			await checkProduction({
				"packages/auth-core/package.json": manifest("@pulk/auth-core", {
					"@pulk/auth-core": "workspace:*",
				}),
			}),
		).toEqual([
			{
				rule: 2,
				file: "packages/auth-core/package.json",
				message: forbids("@pulk/auth-core", "packages/auth-core"),
			},
		]);
	});

	test("AC-api-api: auth-api declaring @pulk/bots-api is rule 2", async () => {
		expect(
			await checkProduction({
				"packages/auth-api/package.json": manifest("@pulk/auth-api", {
					"@pulk/bots-api": "workspace:*",
				}),
			}),
		).toEqual([
			{
				rule: 2,
				file: "packages/auth-api/package.json",
				message: forbids("@pulk/bots-api", "packages/auth-api"),
			},
		]);
	});

	test("AC-kernel-forbid: a kernel library or tool declaring @pulk/auth-core is rule 2", async () => {
		expect(
			await checkProduction({
				"packages/protocol/package.json": manifest("@pulk/protocol", {
					"@pulk/auth-core": "workspace:*",
				}),
				"packages/design-export/package.json": manifest("@pulk/design-export", {
					"@pulk/auth-core": "workspace:*",
				}),
				"packages/auth-core/package.json": manifest("@pulk/auth-core"),
			}),
		).toEqual([
			{
				rule: 2,
				file: "packages/design-export/package.json",
				message: forbids("@pulk/auth-core", "packages/design-export"),
			},
			{
				rule: 2,
				file: "packages/protocol/package.json",
				message: forbids("@pulk/auth-core", "packages/protocol"),
			},
		]);
	});

	test("a domain package with the wrong name is rule 3", async () => {
		expect(
			await checkProduction({
				"packages/auth-core/package.json": manifest("@pulk/auth"),
			}),
		).toEqual([
			{
				rule: 3,
				file: "packages/auth-core/package.json",
				message: 'package name "@pulk/auth" must be "@pulk/auth-core"',
			},
		]);
	});

	test("apps/web may declare a domain -ui and hub may not", async () => {
		expect(
			await checkProduction({
				"apps/web/package.json": manifest("@pulk/web", {
					"@pulk/auth-ui": "workspace:*",
				}),
			}),
		).toEqual([]);
		expect(
			await checkProduction({
				"apps/hub/package.json": manifest("@pulk/hub", {
					"@pulk/auth-api": "workspace:*",
					"@pulk/auth-ui": "workspace:*",
				}),
			}),
		).toEqual([
			{
				rule: 2,
				file: "apps/hub/package.json",
				message: forbids("@pulk/auth-ui", "apps/hub"),
			},
		]);
	});

	test("auth-core declaring a domain -ui is rule 2", async () => {
		expect(
			await checkProduction({
				"packages/auth-core/package.json": manifest("@pulk/auth-core", {
					"@pulk/auth-ui": "workspace:*",
				}),
			}),
		).toEqual([
			{
				rule: 2,
				file: "packages/auth-core/package.json",
				message: forbids("@pulk/auth-ui", "packages/auth-core"),
			},
		]);
	});
});

describe("AC4: acyclic domain -core graph", () => {
	test("auth-core and bots-core depending on each other is rule 4", async () => {
		expect(
			await checkProduction({
				"packages/auth-core/package.json": manifest("@pulk/auth-core", {
					"@pulk/bots-core": "workspace:*",
				}),
				"packages/bots-core/package.json": JSON.stringify({
					name: "@pulk/bots-core",
					optionalDependencies: { "@pulk/auth-core": "workspace:*" },
				}),
			}),
		).toEqual([
			{
				rule: 4,
				file: "packages/auth-core/package.json",
				message:
					"cycle among domain -core packages: packages/auth-core → packages/bots-core → packages/auth-core",
			},
		]);
	});

	test("source imports are not cycle edges", async () => {
		expect(
			await checkProduction({
				"packages/auth-core/package.json": manifest("@pulk/auth-core"),
				"packages/bots-core/package.json": manifest("@pulk/bots-core"),
				"packages/auth-core/src/x.ts": 'import "@pulk/bots-core";\n',
				"packages/bots-core/src/x.ts": 'import "@pulk/auth-core";\n',
			}),
		).toEqual([]);
	});
});
