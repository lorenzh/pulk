import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { BoundaryError } from "./errors.ts";
import { sourceExtensions } from "./imports.ts";

export type Workspace = {
	/** Repository-relative path, such as `packages/a`; also the label of its matrix row. */
	path: string;
	/** Absolute directory. */
	directory: string;
	/** The directory name, such as `a`. */
	name: string;
	manifest: Record<string, unknown>;
};

const skipped = new Set(["node_modules", "dist", "coverage"]);

export function isSkipped(name: string): boolean {
	return skipped.has(name) || name.startsWith(".");
}

function isDirectory(path: string): boolean {
	return existsSync(path) && statSync(path).isDirectory();
}

function readManifest(file: string, path: string): Record<string, unknown> {
	let parsed: unknown;
	try {
		parsed = JSON.parse(readFileSync(file, "utf8"));
	} catch (error) {
		throw new BoundaryError(
			`${path}: not valid JSON (${(error as Error).message})`,
		);
	}
	const isObject =
		typeof parsed === "object" && parsed !== null && !Array.isArray(parsed);
	return isObject ? (parsed as Record<string, unknown>) : {};
}

/** Every directory `apps/<name>` and `packages/<name>` that holds a package.json. */
export function findWorkspaces(root: string): Workspace[] {
	const found: Workspace[] = [];
	for (const folder of ["apps", "packages"]) {
		const parent = join(root, folder);
		if (!isDirectory(parent)) continue;
		for (const name of readdirSync(parent).sort()) {
			const directory = join(parent, name);
			const manifest = join(directory, "package.json");
			if (isSkipped(name) || !isDirectory(directory) || !existsSync(manifest))
				continue;
			const path = `${folder}/${name}`;
			found.push({
				path,
				directory,
				name,
				manifest: readManifest(manifest, `${path}/package.json`),
			});
		}
	}
	return found;
}

/** Every source file of a directory tree, without the skipped directories. */
export function listSources(directory: string): string[] {
	const files: string[] = [];
	const entries = readdirSync(directory, { withFileTypes: true });
	for (const entry of entries.sort((a, b) => (a.name < b.name ? -1 : 1))) {
		const path = join(directory, entry.name);
		if (entry.isDirectory() && !isSkipped(entry.name))
			files.push(...listSources(path));
		else if (entry.isFile() && sourceExtensions.has(extname(entry.name)))
			files.push(path);
	}
	return files;
}
