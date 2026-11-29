import { extname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { BoundaryError } from "./errors.ts";
import { staticSpecifiers } from "./scanner.ts";

type Loader = "ts" | "tsx" | "js" | "jsx";

const loaders: Record<string, Loader> = {
	".ts": "ts",
	".mts": "ts",
	".cts": "ts",
	".tsx": "tsx",
	".js": "js",
	".mjs": "js",
	".cjs": "js",
	".jsx": "jsx",
};

export const sourceExtensions = new Set(Object.keys(loaders));

const transpilers = new Map<Loader, Bun.Transpiler>();

function transpiler(loader: Loader): Bun.Transpiler {
	let found = transpilers.get(loader);
	if (!found) {
		found = new Bun.Transpiler({ loader });
		transpilers.set(loader, found);
	}
	return found;
}

/**
 * Every specifier of a source file with a literal argument: the value imports that
 * Bun.Transpiler reports, plus the type-only forms that the scanner finds.
 */
export function specifiersOf(source: string, file: string): string[] {
	const loader = loaders[extname(file)] ?? "ts";
	let scanned: { path: string }[];
	try {
		scanned = transpiler(loader).scanImports(source);
	} catch (error) {
		throw new BoundaryError(
			`${file}: cannot parse (${(error as Error).message})`,
		);
	}
	const all = [
		...scanned.map((entry) => entry.path),
		...staticSpecifiers(source),
	];
	return [...new Set(all)];
}

/** Whether the specifier is a path (relative, absolute or `file:`) and not a package name. */
export function isPathSpecifier(specifier: string): boolean {
	return (
		specifier === "." ||
		specifier === ".." ||
		specifier.startsWith("./") ||
		specifier.startsWith("../") ||
		specifier.startsWith("/") ||
		specifier.startsWith("file:")
	);
}

/** Resolves a path specifier lexically; undefined for a `file:` URL that names no local path. */
export function resolveSpecifier(
	specifier: string,
	directory: string,
): string | undefined {
	let path = specifier;
	if (specifier.startsWith("file:")) {
		try {
			path = fileURLToPath(specifier);
		} catch {
			return undefined;
		}
	}
	return resolve(directory, path);
}

export function isInside(directory: string, target: string): boolean {
	const path = relative(directory, target);
	return path !== ".." && !path.startsWith("../") && !isAbsolute(path);
}
