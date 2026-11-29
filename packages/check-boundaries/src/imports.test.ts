import { afterEach, describe, expect, test } from "bun:test";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { type Files, makeRepo, removeRepo } from "./fixture.ts";
import { checkBoundaries, type Violation } from "./index.ts";

const roots: string[] = [];

afterEach(() => {
	for (const root of roots.splice(0)) removeRepo(root);
});

async function check(files: Files): Promise<Violation[]> {
	const root = makeRepo(files);
	roots.push(root);
	return checkBoundaries(root);
}

async function scan(
	source: string,
	file = "packages/a/src/x.ts",
): Promise<Violation[]> {
	return check({ [file]: source });
}

const sibling = "../../b/src/index.ts";
const leaves = (specifier: string, target = "packages/b/src/index.ts") =>
	`import "${specifier}" leaves workspace packages/a (resolves to ${target})`;

describe("rule 1: relative imports that leave a workspace", () => {
	const forms: [string, string][] = [
		["static import", `import { b } from "${sibling}";\nconsole.log(b);`],
		["default import", `import b from "${sibling}";\nb();`],
		["side-effect import", `import "${sibling}";`],
		["import type", `import type { B } from "${sibling}";`],
		["import { type X }", `import { type B } from "${sibling}";`],
		["import type * as N", `import type * as N from "${sibling}";`],
		["export … from", `export { b } from "${sibling}";`],
		["export type … from", `export type { B } from "${sibling}";`],
		["export type *", `export type * from "${sibling}";`],
		["export *", `export * from "${sibling}";`],
		["export * as N", `export * as N from "${sibling}";`],
		["dynamic import", `const m = await import("${sibling}");\nm;`],
		["require", `const m = require("${sibling}");\nm;`],
		["import x = require", `import m = require("${sibling}");\nm;`],
		["template literal", `const m = await import(\`${sibling}\`);\nm;`],
		["template literal in require", `const m = require(\`${sibling}\`);\nm;`],
		[
			"multi-line type import",
			`import type {\n\tB,\n\tC, // the second\n} from "${sibling}";`,
		],
	];

	for (const [name, source] of forms) {
		test(`reports a sibling-workspace path in the form: ${name}`, async () => {
			expect(await scan(source)).toEqual([
				{ rule: 1, file: "packages/a/src/x.ts", message: leaves(sibling) },
			]);
		});
	}

	test("reports a path to a folder outside every workspace", async () => {
		const specifier = "../../../scripts/x.ts";
		expect(await scan(`import x from "${specifier}";\nx;`)).toEqual([
			{
				rule: 1,
				file: "packages/a/src/x.ts",
				message: leaves(specifier, "scripts/x.ts"),
			},
		]);
	});

	test("reports a path from an app into a library", async () => {
		const specifier = "../../../packages/a/src/index.ts";
		expect(
			await check({
				"apps/web/package.json": JSON.stringify({ name: "@pulk/web" }),
				"apps/web/src/main.ts": `import "${specifier}";`,
			}),
		).toEqual([
			{
				rule: 1,
				file: "apps/web/src/main.ts",
				message: `import "${specifier}" leaves workspace apps/web (resolves to packages/a/src/index.ts)`,
			},
		]);
	});

	test("reports an absolute path and a file: URL into a sibling workspace", async () => {
		const root = makeRepo();
		roots.push(root);
		const absolute = join(root, "packages/b/src/index.ts");
		const url = pathToFileURL(absolute).href;
		await Bun.write(
			join(root, "packages/a/src/x.ts"),
			`import "${absolute}";\nimport "${url}";`,
		);
		const messages = (await checkBoundaries(root)).map((v) => v.message);
		expect(messages).toEqual(
			[leaves(absolute), leaves(url)].sort((x, y) => (x < y ? -1 : 1)),
		);
	});

	test("reports a file: URL that names a host", async () => {
		const specifier = "file://host/x.ts";
		const violations = await scan(`import "${specifier}";`);
		expect(violations).toHaveLength(1);
		expect(violations[0]?.message).toStartWith(
			`import "${specifier}" leaves workspace packages/a`,
		);
	});

	test("reports every extension, test files included", async () => {
		const files: Files = {};
		for (const ext of ["ts", "tsx", "mts", "cts", "js", "jsx", "mjs", "cjs"])
			files[`packages/a/src/x.${ext}`] = `import "${sibling}";`;
		files["packages/a/src/x.test.ts"] = `import "${sibling}";`;
		const violations = await check(files);
		expect(violations.map((v) => v.file)).toEqual([
			"packages/a/src/x.cjs",
			"packages/a/src/x.cts",
			"packages/a/src/x.js",
			"packages/a/src/x.jsx",
			"packages/a/src/x.mjs",
			"packages/a/src/x.mts",
			"packages/a/src/x.test.ts",
			"packages/a/src/x.ts",
			"packages/a/src/x.tsx",
		]);
	});

	test("ignores import-like text in comments, strings and templates", async () => {
		const source = [
			`// import a from "${sibling}";`,
			`/* export * from "${sibling}"; */`,
			"/**",
			` * import type { B } from "${sibling}";`,
			" */",
			`const s = 'import type { B } from "${sibling}"';`,
			`const d = "export type * from '${sibling}'";`,
			`const t = \`import type { B } from "${sibling}"\`;`,
			`const u = \`\${s} export type { B } from "${sibling}" \${d}\`;`,
			`const n = \`outer \${\`inner import type { B } from "${sibling}"\`}\`;`,
			`const r = /import type { B } from "\\.\\.\\/"/;`,
			`const o = { import: 1, export: 2 };`,
			`console.log(s, d, t, u, n, r, o.import, import.meta.url);`,
		].join("\n");
		expect(await scan(source)).toEqual([]);
	});

	test("ignores /// <reference path> and the type-position import()", async () => {
		const source = [
			`/// <reference path="${sibling}" />`,
			`let v: import("${sibling}").B;`,
			`type T = typeof import("${sibling}");`,
			"v;",
		].join("\n");
		expect(await scan(source)).toEqual([]);
	});

	test("reports each import once when a type and a value form name the same path", async () => {
		const source = `import type { B } from "${sibling}";\nimport { b } from "${sibling}";\nb;`;
		expect(await scan(source)).toHaveLength(1);
	});
});

describe("rule 1: imports that stay inside a workspace", () => {
	test("passes a path through folders named packages or apps", async () => {
		const violations = await check({
			"packages/a/src/packages/deep/x.ts": `import y from "../../apps/y.ts";\nimport type { Z } from "../../packages/z.ts";\ny;`,
			"packages/a/src/apps/y.ts": "export default 1;",
		});
		expect(violations).toEqual([]);
	});

	test("passes a bare package name and a non-literal dynamic import", async () => {
		const source = [
			`import { z } from "zod";`,
			`import type { X } from "@pulk/b";`,
			`export * from "@pulk/c";`,
			`const name = "${sibling}";`,
			"const m = await import(name);",
			"const r = require(name);",
			// biome-ignore lint/suspicious/noTemplateCurlyInString: fixture source with a substitution
			"const t = await import(`../../${name}`);",
			"z; m; r; t;",
		].join("\n");
		expect(await scan(source)).toEqual([]);
	});

	test("treats . and .. as relative", async () => {
		expect(
			await scan(`import a from ".";\nimport b from "..";\na; b;`),
		).toEqual([]);
		expect(await scan(`import a from "..";\na;`, "packages/a/x.ts")).toEqual([
			{
				rule: 1,
				file: "packages/a/x.ts",
				message: `import ".." leaves workspace packages/a (resolves to packages)`,
			},
		]);
	});

	test("skips node_modules, dist, coverage and dot folders", async () => {
		const files: Files = {};
		for (const dir of ["node_modules/x", "dist", "coverage", ".cache"])
			files[`packages/a/${dir}/x.ts`] = `import "${sibling}";`;
		expect(await check(files)).toEqual([]);
	});
});
