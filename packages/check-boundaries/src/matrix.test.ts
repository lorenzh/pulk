import { afterEach, describe, expect, test } from "bun:test";
import { architecture, defaultTable, makeRepo, removeRepo } from "./fixture.ts";
import { BoundaryError, checkBoundaries } from "./index.ts";

const roots: string[] = [];

afterEach(() => {
	for (const root of roots.splice(0)) removeRepo(root);
});

async function failure(doc: string): Promise<BoundaryError> {
	const root = makeRepo({ "docs/architecture.md": doc });
	roots.push(root);
	const error = await checkBoundaries(root).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(BoundaryError);
	expect(error).toBeInstanceOf(Error);
	return error as BoundaryError;
}

function replaceRow(index: number, row: string): string {
	const lines = defaultTable.split("\n");
	lines[index] = row;
	return lines.join("\n");
}

describe("reading the matrix", () => {
	test("reads the table after the heading and before the next ## heading", async () => {
		const doc = [
			"# Architecture",
			"",
			"| | x |",
			"| --- | --- |",
			"| `packages/a` | yes |",
			"",
			architecture(),
		].join("\n");
		const root = makeRepo({ "docs/architecture.md": doc });
		roots.push(root);
		expect(await checkBoundaries(root)).toEqual([]);
	});

	const malformed: [string, string, RegExp][] = [
		[
			"a missing heading",
			`# Architecture\n\n## Other\n\n${defaultTable}`,
			/heading "## Dependency rules" is missing/,
		],
		[
			"a missing table",
			"## Dependency rules\n\nNo table here.\n",
			/no matrix table/,
		],
		[
			"a table that only appears after the next ## heading",
			`## Dependency rules\n\nText.\n\n## Later\n\n${defaultTable}\n`,
			/no matrix table/,
		],
		[
			"a row with too few cells",
			architecture(replaceRow(2, "| `packages/a` | — | no |")),
			/has 3 cells, the header has 4/,
		],
		[
			"a row with too many cells",
			architecture(replaceRow(2, "| `packages/a` | — | no | yes | no |")),
			/has 5 cells, the header has 4/,
		],
		[
			"a label without backticks",
			architecture(replaceRow(2, "| packages/a | — | no | yes |")),
			/row label "packages\/a"/,
		],
		[
			"a label outside apps and packages",
			architecture(replaceRow(2, "| `tools/a` | — | no | yes |")),
			/row label "`tools\/a`"/,
		],
		[
			"a bad cell",
			architecture(replaceRow(2, "| `packages/a` | — | maybe | yes |")),
			/cell "maybe" is not yes, no or —/,
		],
		[
			"an empty cell",
			architecture(replaceRow(2, "| `packages/a` | — |  | yes |")),
			/cell "" is not yes, no or —/,
		],
		[
			"a duplicate row",
			architecture(replaceRow(3, "| `packages/a` | no | no | no |")),
			/row `packages\/a` occurs twice/,
		],
		[
			"a duplicate column",
			architecture(replaceRow(0, "| | a | b | a |")),
			/column a occurs twice/,
		],
		[
			"a header whose first cell is not empty",
			architecture(replaceRow(0, "| row | a | b | c |")),
			/first header cell must be empty/,
		],
		[
			"an empty column name",
			architecture(replaceRow(0, "| | a |  | c |")),
			/empty column name/,
		],
	];

	for (const [name, doc, pattern] of malformed) {
		test(`throws BoundaryError for ${name}`, async () => {
			const error = await failure(doc);
			expect(error.message).toStartWith("docs/architecture.md");
			expect(error.message).toMatch(pattern);
		});
	}

	test("throws BoundaryError when docs/architecture.md is missing", async () => {
		const root = makeRepo();
		roots.push(root);
		await Bun.file(`${root}/docs/architecture.md`).delete();
		const error = await checkBoundaries(root).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(BoundaryError);
		expect((error as Error).message).toMatch(
			/docs\/architecture.md: cannot read/,
		);
	});

	test("throws BoundaryError for a package.json that is not valid JSON", async () => {
		const root = makeRepo({ "packages/b/package.json": "{ name: " });
		roots.push(root);
		const error = await checkBoundaries(root).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(BoundaryError);
		expect((error as Error).message).toMatch(
			/^packages\/b\/package.json: not valid JSON/,
		);
	});

	test("throws BoundaryError for a source file that cannot be parsed", async () => {
		const root = makeRepo({ "packages/b/src/x.ts": "import { from" });
		roots.push(root);
		const error = await checkBoundaries(root).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(BoundaryError);
		expect((error as Error).message).toMatch(
			/^packages\/b\/src\/x.ts: cannot parse/,
		);
	});
});
