import { scanRepository } from "./check.ts";
import type { Violation } from "./errors.ts";

export { BoundaryError, type Violation } from "./errors.ts";

/**
 * Checks the workspace boundaries of the repository at `root` against the import matrix
 * and domain role table of `docs/architecture.md`. Throws BoundaryError when a table, a
 * package.json or a source file cannot be read.
 */
export async function checkBoundaries(root: string): Promise<Violation[]> {
	return scanRepository(root).violations;
}
