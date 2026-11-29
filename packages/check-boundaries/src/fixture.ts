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

export function architecture(table: string = defaultTable): string {
	return [
		"# Architecture",
		"",
		"## Dependency rules",
		"",
		"The matrix shows which workspace may import which library.",
		"",
		table,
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
