import { resolve } from "node:path";
import { type Result, scanRepository } from "./check.ts";

export type Outcome = { code: number; stdout: string; stderr: string };

const usage =
	"Usage: bun packages/check-boundaries/src/cli.ts [--root <dir>]\n";

function parseRoot(argv: string[], defaultRoot: string): string | undefined {
	if (argv.length === 0) return defaultRoot;
	const [flag, value] = argv;
	if (argv.length === 2 && flag === "--root" && value) return resolve(value);
	return undefined;
}

function report({ violations, workspaces, files }: Result): string {
	const lines = violations.map((v) => `${v.file}: ${v.message}`);
	lines.push(
		violations.length > 0
			? `boundaries: ${violations.length} violation(s)`
			: `boundaries: ok (${workspaces} workspaces, ${files} files)`,
	);
	return `${lines.join("\n")}\n`;
}

/**
 * The command line: exit code 0 without violations, 1 with violations, 2 when the
 * repository cannot be read or the arguments are wrong.
 */
export async function main(
	argv: string[],
	defaultRoot: string,
	check: (root: string) => Result = scanRepository,
): Promise<Outcome> {
	const root = parseRoot(argv, defaultRoot);
	if (root === undefined) return { code: 2, stdout: "", stderr: usage };
	try {
		const result = check(root);
		const code = result.violations.length > 0 ? 1 : 0;
		return { code, stdout: report(result), stderr: "" };
	} catch (error) {
		return { code: 2, stdout: "", stderr: `${(error as Error).message}\n` };
	}
}
