import { readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { BoundaryError, type Violation } from "./errors.ts";
import {
	isInside,
	isPathSpecifier,
	resolveSpecifier,
	specifiersOf,
} from "./imports.ts";
import {
	type Document,
	type Matrix,
	matrixFile,
	parseDocument,
	type TokenRow,
} from "./matrix.ts";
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

type Side = "core" | "api" | "ui";

type DomainName = { domain: string; side: Side; forbidden: boolean };

type Class =
	| { kind: "app" }
	| { kind: "kernel" }
	| { kind: "domain"; domain: string; side: Side }
	| { kind: "forbidden" }
	| { kind: "missing" };

const domainPattern = /^(?<domain>.+)-(?<side>core|api|ui)$/;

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

function kernelDirectoryNames(kernel: Matrix): Set<string> {
	const names = new Set<string>();
	for (const label of kernel.keys()) {
		if (!label.startsWith("packages/")) continue;
		names.add(label.slice("packages/".length));
	}
	return names;
}

function domainName(
	name: string,
	kernelNames: Set<string>,
): DomainName | undefined {
	const match = domainPattern.exec(name);
	const domain = match?.groups?.domain;
	const side = match?.groups?.side;
	if (!domain || (side !== "core" && side !== "api" && side !== "ui"))
		return undefined;
	return { domain, side, forbidden: kernelNames.has(domain) };
}

function classify(
	workspace: Workspace,
	kernel: Matrix,
	kernelNames: Set<string>,
): Class {
	if (kernel.has(workspace.path)) {
		return workspace.path.startsWith("apps/")
			? { kind: "app" }
			: { kind: "kernel" };
	}
	const parsed = domainName(workspace.name, kernelNames);
	if (!parsed) return { kind: "missing" };
	if (parsed.forbidden) return { kind: "forbidden" };
	return { kind: "domain", domain: parsed.domain, side: parsed.side };
}

function sideColumn(side: "api" | "ui"): string {
	return side === "api" ? "`*-api`" : "`*-ui`";
}

function allowsKernel(
	pkg: string,
	kernelRow: Map<string, boolean>,
	kernelNames: Set<string>,
): boolean {
	const parsed = domainName(pkg, kernelNames);
	if (parsed && !parsed.forbidden) return false;
	return kernelRow.get(pkg) === true;
}

function allowsApp(
	pkg: string,
	kernelRow: Map<string, boolean>,
	role: TokenRow | undefined,
	kernelNames: Set<string>,
): boolean {
	const parsed = domainName(pkg, kernelNames);
	if (!parsed || parsed.forbidden) return kernelRow.get(pkg) === true;
	if (!role) return false;
	if (parsed.side === "core") {
		return role.get("own core") === "yes" || role.get("other core") === "yes";
	}
	return role.get(sideColumn(parsed.side)) === "yes";
}

function allowsDomain(
	pkg: string,
	importer: string,
	role: TokenRow,
	kernelNames: Set<string>,
): boolean {
	const parsed = domainName(pkg, kernelNames);
	if (!parsed || parsed.forbidden) return role.get(pkg) === "yes";
	if (parsed.side === "core") {
		const column = parsed.domain === importer ? "own core" : "other core";
		return role.get(column) === "yes";
	}
	return role.get(sideColumn(parsed.side)) === "yes";
}

function permissionOf(
	workspace: Workspace,
	doc: Document,
	kernelNames: Set<string>,
): ((pkg: string) => boolean) | undefined {
	const kind = classify(workspace, doc.kernel, kernelNames);
	if (kind.kind === "kernel") {
		const row = doc.kernel.get(workspace.path);
		if (!row) return undefined;
		return (pkg) => allowsKernel(pkg, row, kernelNames);
	}
	if (kind.kind === "app") {
		const row = doc.kernel.get(workspace.path);
		if (!row) return undefined;
		const role = doc.role.get(workspace.path);
		return (pkg) => allowsApp(pkg, row, role, kernelNames);
	}
	if (kind.kind === "domain") {
		const role = doc.role.get(`packages/<d>-${kind.side}`);
		if (!role) return undefined;
		return (pkg) => allowsDomain(pkg, kind.domain, role, kernelNames);
	}
	return undefined;
}

function checkDeclarations(
	workspace: Workspace,
	doc: Document,
	kernelNames: Set<string>,
): Violation[] {
	const allows = permissionOf(workspace, doc, kernelNames);
	if (!allows) return [];
	const violations: Violation[] = [];
	for (const field of dependencyFields) {
		for (const name of declaredNames(workspace.manifest, field)) {
			if (allows(name.slice("@pulk/".length))) continue;
			violations.push({
				rule: 2,
				file: `${workspace.path}/package.json`,
				message: `${workspace.path} declares ${name} in ${field}, which the matrix forbids for ${workspace.path}`,
			});
		}
	}
	return violations;
}

function checkRegistration(
	workspace: Workspace,
	kernel: Matrix,
	kernelNames: Set<string>,
): Violation[] {
	const file = `${workspace.path}/package.json`;
	const violations: Violation[] = [];
	const kind = classify(workspace, kernel, kernelNames);
	if (kind.kind === "forbidden")
		violations.push({
			rule: 3,
			file,
			message: `workspace ${workspace.path} matches no role`,
		});
	else if (kind.kind === "missing")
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

function isDomainCore(workspace: Workspace, kernelNames: Set<string>): boolean {
	const parsed = domainName(workspace.name, kernelNames);
	return parsed !== undefined && !parsed.forbidden && parsed.side === "core";
}

function coreTargets(
	workspace: Workspace,
	byPackage: Map<string, string>,
): string[] {
	const targets = new Set<string>();
	const own = `@pulk/${workspace.name}`;
	for (const field of dependencyFields) {
		for (const name of declaredNames(workspace.manifest, field)) {
			// Own package is the `own core` cell (rule 2), not a cycle edge.
			if (!name.endsWith("-core") || name === own) continue;
			const target = byPackage.get(name);
			if (target) targets.add(target);
		}
	}
	return [...targets].sort();
}

function coreEdges(
	workspaces: Workspace[],
	kernelNames: Set<string>,
): Map<string, string[]> {
	const cores = workspaces.filter((workspace) =>
		isDomainCore(workspace, kernelNames),
	);
	const byPackage = new Map(
		cores.map((workspace) => [`@pulk/${workspace.name}`, workspace.path]),
	);
	const edges = new Map<string, string[]>();
	for (const workspace of cores) {
		edges.set(workspace.path, coreTargets(workspace, byPackage));
	}
	return edges;
}

function rotateCycle(stack: string[], next: string): string[] {
	const start = stack.indexOf(next);
	const body = stack.slice(Math.max(start, 0));
	let minAt = 0;
	for (let index = 1; index < body.length; index++) {
		if ((body[index] ?? "") < (body[minAt] ?? "")) minAt = index;
	}
	const rotated = [...body.slice(minAt), ...body.slice(0, minAt)];
	const first = rotated[0] ?? next;
	return [...rotated, first];
}

function directedCycles(
	nodes: string[],
	edges: Map<string, string[]>,
): string[][] {
	const color = new Map<string, "white" | "gray" | "black">();
	const stack: string[] = [];
	const found: string[][] = [];
	const visit = (node: string): void => {
		color.set(node, "gray");
		stack.push(node);
		for (const next of edges.get(node) ?? []) {
			const state = color.get(next) ?? "white";
			if (state === "gray") found.push(rotateCycle(stack, next));
			else if (state === "white") visit(next);
		}
		stack.pop();
		color.set(node, "black");
	};
	for (const node of nodes) {
		if ((color.get(node) ?? "white") === "white") visit(node);
	}
	return found;
}

function checkCoreCycles(
	workspaces: Workspace[],
	kernelNames: Set<string>,
): Violation[] {
	const edges = coreEdges(workspaces, kernelNames);
	const violations: Violation[] = [];
	const seen = new Set<string>();
	for (const cycle of directedCycles([...edges.keys()].sort(), edges)) {
		const message = `cycle among domain -core packages: ${cycle.join(" → ")}`;
		if (seen.has(message)) continue;
		seen.add(message);
		violations.push({
			rule: 4,
			file: `${cycle[0] ?? ""}/package.json`,
			message,
		});
	}
	return violations;
}

function compare(a: Violation, b: Violation): number {
	if (a.file !== b.file) return a.file < b.file ? -1 : 1;
	if (a.message === b.message) return 0;
	return a.message < b.message ? -1 : 1;
}

/** Checks the repository at `root` and counts what it read. */
export function scanRepository(root: string): Result {
	const doc = parseDocument(readText(root, matrixFile));
	const kernelNames = kernelDirectoryNames(doc.kernel);
	const workspaces = findWorkspaces(root);
	const violations: Violation[] = [];
	let files = 0;
	for (const workspace of workspaces) {
		violations.push(
			...checkRegistration(workspace, doc.kernel, kernelNames),
			...checkDeclarations(workspace, doc, kernelNames),
		);
		for (const file of listSources(workspace.directory)) {
			files++;
			violations.push(...checkImports(root, workspace, file));
		}
	}
	violations.push(...checkCoreCycles(workspaces, kernelNames));
	return {
		violations: violations.sort(compare),
		workspaces: workspaces.length,
		files,
	};
}
