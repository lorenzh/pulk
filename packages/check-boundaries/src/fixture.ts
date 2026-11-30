import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

export const defaultTable = [
	"|                 | a   | b   | c   |",
	"| --------------- | --- | --- | --- |",
	"| `packages/a`    | —   | no  | yes |",
	"| `packages/b`    | no  | —   | no  |",
	"| `packages/c`    | no  | no  | —   |",
	"| `packages/tool` | no  | no  | no  |",
	"| `packages/gone` | no  | no  | no  |",
	"| `apps/web`      | yes | no  | yes |",
].join("\n");

const domainColumns = ["own core", "other core", "`*-api`", "`*-ui`"];
const templateLabels = [
	"`packages/<d>-core`",
	"`packages/<d>-api`",
	"`packages/<d>-ui`",
];

function cellsOf(line: string): string[] {
	let inner = line.trim().slice(1);
	if (inner.endsWith("|")) inner = inner.slice(0, -1);
	return inner.split("|").map((cell) => cell.trim());
}

/** A valid role table mirroring app kernel cells, placed after `table`. */
function roleTableFor(kernelTable: string): string {
	const rows = kernelTable
		.split("\n")
		.filter((line) => line.trimStart().startsWith("|"));
	const columns = cellsOf(rows[0] ?? "| |").slice(1);
	const seen = new Set<string>();
	const apps: string[][] = [];
	for (const row of rows.slice(1)) {
		const cells = cellsOf(row);
		if (cells.every((cell) => /^:?-+:?$/.test(cell))) continue;
		const label = cells[0] ?? "";
		if (!label.startsWith("`apps/") || seen.has(label)) continue;
		seen.add(label);
		apps.push(cells);
	}
	const all = [...columns, ...domainColumns];
	const lines = [
		`| Row imports column | ${all.join(" | ")} |`,
		`| ${["---", ...all.map(() => "---")].join(" | ")} |`,
	];
	for (const cells of apps) {
		const values = columns.map((_, index) => cells[index + 1] ?? "no");
		lines.push(
			`| ${cells[0]} | ${[...values, "no", "no", "no", "no"].join(" | ")} |`,
		);
	}
	const template = [...columns.map(() => "no"), "—", "no", "no", "no"];
	for (const label of templateLabels) {
		lines.push(`| ${label} | ${template.join(" | ")} |`);
	}
	return lines.join("\n");
}

export function architecture(
	table: string = defaultTable,
	roleTable?: string,
): string {
	return [
		"# Architecture",
		"",
		"## Dependency rules",
		"",
		"The matrix shows which workspace may import which library.",
		"",
		table,
		"",
		"### Domain packages",
		"",
		"The domain packages follow this role table.",
		"",
		roleTable ?? roleTableFor(table),
		"",
		"No workspace imports an app.",
		"",
		"## Next section",
		"",
	].join("\n");
}

const defaultWorkspaces = ["packages/a", "packages/b", "packages/c"];

export type Files = Record<string, string>;

/** Writes a fixture repository into a new temporary directory and returns its path. */
export function makeRepo(
	files: Files = {},
	workspaces: string[] = defaultWorkspaces,
): string {
	const root = mkdtempSync(join(tmpdir(), "check-boundaries-"));
	const all: Files = { "docs/architecture.md": architecture() };
	for (const path of workspaces) {
		const name = path.split("/")[1] ?? "";
		all[`${path}/package.json`] = JSON.stringify({ name: `@pulk/${name}` });
	}
	Object.assign(all, files);
	for (const [path, content] of Object.entries(all)) {
		const target = join(root, path);
		mkdirSync(dirname(target), { recursive: true });
		writeFileSync(target, content);
	}
	return root;
}

export function removeRepo(root: string): void {
	rmSync(root, { recursive: true, force: true });
}
