import { readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { BoundaryError, type Violation } from "./errors.ts";
import {
	isInside,
	isPathSpecifier,
	resolveSpecifier,
	specifiersOf,
} from "./imports.ts";
import { type Matrix, matrixFile, parseMatrix } from "./matrix.ts";
import { findWorkspaces, listSources, type Workspace } from "./workspaces.ts";

export type Result = {
	violations: Violation[];
	workspaces: number;
	files: number;
};

const dependencyFields = [
	"dependencies",
	"devDependencies",
	"peerDependencies",
	"optionalDependencies",
];

function readText(root: string, path: string): string {
	try {
		return readFileSync(join(root, path), "utf8");
	} catch (error) {
		const { code, message } = error as NodeJS.ErrnoException;
		throw new BoundaryError(`${path}: cannot read (${code ?? message})`);
	}
}

function checkImports(
	root: string,
	workspace: Workspace,
	file: string,
): Violation[] {
	const path = relative(root, file);
	const violations: Violation[] = [];
	for (const specifier of specifiersOf(readText(root, path), path)) {
		if (!isPathSpecifier(specifier)) continue;
		const target = resolveSpecifier(specifier, dirname(file));
		if (target !== undefined && isInside(workspace.directory, target)) continue;
		const shown =
			target === undefined ? specifier : relative(root, target) || ".";
		violations.push({
			rule: 1,
			file: path,
			message: `import "${specifier}" leaves workspace ${workspace.path} (resolves to ${shown})`,
		});
	}
	return violations;
}

function declaredNames(
	manifest: Record<string, unknown>,
	field: string,
): string[] {
	const value = manifest[field];
	if (typeof value !== "object" || value === null || Array.isArray(value))
		return [];
	return Object.keys(value).filter((name) => name.startsWith("@pulk/"));
}

function checkDeclarations(workspace: Workspace, matrix: Matrix): Violation[] {
	const row = matrix.get(workspace.path);
	if (!row) return [];
	const violations: Violation[] = [];
	for (const field of dependencyFields) {
		for (const name of declaredNames(workspace.manifest, field)) {
			if (row.get(name.slice("@pulk/".length)) === true) continue;
			violations.push({
				rule: 2,
				file: `${workspace.path}/package.json`,
				message: `${workspace.path} declares ${name} in ${field}, which the matrix forbids for ${workspace.path}`,
			});
		}
	}
	return violations;
}

function checkRegistration(workspace: Workspace, matrix: Matrix): Violation[] {
	const file = `${workspace.path}/package.json`;
	const violations: Violation[] = [];
	if (!matrix.has(workspace.path))
		violations.push({
			rule: 3,
			file,
			message: `workspace ${workspace.path} has no row in the matrix`,
		});
	const { name } = workspace.manifest;
	const expected = `@pulk/${workspace.name}`;
	if (name !== expected)
		violations.push({
			rule: 3,
			file,
			message: `package name "${typeof name === "string" ? name : ""}" must be "${expected}"`,
		});
	return violations;
}

function compare(a: Violation, b: Violation): number {
	if (a.file !== b.file) return a.file < b.file ? -1 : 1;
	if (a.message === b.message) return 0;
	return a.message < b.message ? -1 : 1;
}

/** Checks the repository at `root` and counts what it read. */
export function scanRepository(root: string): Result {
	const matrix = parseMatrix(readText(root, matrixFile));
	const workspaces = findWorkspaces(root);
	const violations: Violation[] = [];
	let files = 0;
	for (const workspace of workspaces) {
		violations.push(
			...checkRegistration(workspace, matrix),
			...checkDeclarations(workspace, matrix),
		);
		for (const file of listSources(workspace.directory)) {
			files++;
			violations.push(...checkImports(root, workspace, file));
		}
	}
	return {
		violations: violations.sort(compare),
		workspaces: workspaces.length,
		files,
	};
}
