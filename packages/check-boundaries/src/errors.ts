/** A repository the check cannot read: a broken matrix, manifest or source file. */
export class BoundaryError extends Error {
	override name = "BoundaryError";
}

export type Violation = {
	/** 1: import leaves the workspace, 2: forbidden declaration, 3: registration, 4: `-core` cycle. */
	rule: 1 | 2 | 3 | 4;
	/** Repository-relative path of the file that holds the violation. */
	file: string;
	message: string;
};
