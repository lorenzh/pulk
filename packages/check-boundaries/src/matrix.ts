import { BoundaryError } from "./errors.ts";

/** Row label (`packages/a`) → column name (`shared`) → whether the import is allowed. */
export type Matrix = Map<string, Map<string, boolean>>;

export type CellToken = "yes" | "no" | "—";

/** Row label → column name → the cell as written, before `no` and `—` collapse. */
export type TokenRow = Map<string, CellToken>;

export type Document = {
	kernel: Matrix;
	role: Map<string, TokenRow>;
};

export const matrixFile = "docs/architecture.md";
const heading = "## Dependency rules";
const roleHeading = "### Domain packages";
const labelPattern = /^`((?:apps|packages)\/[^`/\s]+)`$/;
const separatorCell = /^:?-+:?$/;
const domainColumns = ["own core", "other core", "`*-api`", "`*-ui`"];
const templateRows = [
	"packages/<d>-core",
	"packages/<d>-api",
	"packages/<d>-ui",
];

type Line = { number: number; text: string };

type KernelParse = {
	matrix: Matrix;
	columns: string[];
	tokens: Map<string, TokenRow>;
	endLine: number;
};

function fail(message: string, line?: Line): BoundaryError {
	const where = line ? `${matrixFile}:${line.number}` : matrixFile;
	return new BoundaryError(`${where}: ${message}`);
}

function splitCells(text: string): string[] {
	let inner = text.trim().slice(1);
	if (inner.endsWith("|")) inner = inner.slice(0, -1);
	return inner.split("|").map((cell) => cell.trim());
}

function readTable(lines: string[], start: number, missing: string): Line[] {
	const table: Line[] = [];
	for (let i = start; i < lines.length; i++) {
		const text = lines[i] ?? "";
		const isRow = text.trimStart().startsWith("|");
		if (isRow) table.push({ number: i + 1, text });
		if (table.length > 0 && !isRow) break;
		if (table.length === 0 && text.startsWith("## ")) break;
	}
	if (table.length === 0) throw fail(missing);
	return table;
}

function parseHeader(line: Line): string[] {
	const [first, ...columns] = splitCells(line.text);
	if (first !== "") throw fail("the first header cell must be empty", line);
	return uniqueColumns(columns, line);
}

/** Role-table corner may be `Row imports column`; do not require it to be empty. */
function parseRoleHeader(line: Line, kernelColumns: string[]): string[] {
	const columns = uniqueColumns(splitCells(line.text).slice(1), line);
	const present = new Set(columns);
	for (const column of [...kernelColumns, ...domainColumns]) {
		if (!present.has(column))
			throw fail(`role table is missing column ${column}`, line);
	}
	return columns;
}

function uniqueColumns(columns: string[], line: Line): string[] {
	const seen = new Set<string>();
	for (const column of columns) {
		if (column === "") throw fail("empty column name in the header", line);
		if (seen.has(column)) throw fail(`column ${column} occurs twice`, line);
		seen.add(column);
	}
	return columns;
}

function tokenOf(value: string, line: Line): CellToken {
	if (value === "yes" || value === "no" || value === "—") return value;
	throw fail(`cell "${value}" is not yes, no or —`, line);
}

function parseTokenRow(line: Line, columns: string[]): [string, TokenRow] {
	const cells = splitCells(line.text);
	if (cells.length !== columns.length + 1)
		throw fail(
			`matrix row has ${cells.length} cells, the header has ${columns.length + 1}`,
			line,
		);
	const [label = "", ...values] = cells;
	const match = labelPattern.exec(label);
	if (!match?.[1])
		throw fail(
			`row label "${label}" is not a backticked apps/<name> or packages/<name>`,
			line,
		);
	const row: TokenRow = new Map();
	values.forEach((value, index) => {
		row.set(columns[index] ?? "", tokenOf(value, line));
	});
	return [match[1], row];
}

function booleans(tokens: Map<string, TokenRow>): Matrix {
	const matrix: Matrix = new Map();
	for (const [label, row] of tokens) {
		const values = new Map<string, boolean>();
		for (const [column, token] of row) values.set(column, token === "yes");
		matrix.set(label, values);
	}
	return matrix;
}

function isSeparator(line: Line): boolean {
	return splitCells(line.text).every((cell) => separatorCell.test(cell));
}

function parseKernel(lines: string[]): KernelParse {
	const start = lines.findIndex((line) => line.trimEnd() === heading);
	if (start < 0) throw fail(`heading "${heading}" is missing`);
	const table = readTable(
		lines,
		start + 1,
		`no matrix table under "${heading}"`,
	);
	const header = table[0];
	if (!header) throw fail(`no matrix table under "${heading}"`);
	const columns = parseHeader(header);
	const tokens: Map<string, TokenRow> = new Map();
	for (const line of table.slice(1)) {
		if (isSeparator(line)) continue;
		const [label, row] = parseTokenRow(line, columns);
		if (tokens.has(label)) throw fail(`row \`${label}\` occurs twice`, line);
		tokens.set(label, row);
	}
	const endLine = table[table.length - 1]?.number ?? header.number;
	return { matrix: booleans(tokens), columns, tokens, endLine };
}

function findRoleHeading(lines: string[], fromLine: number): number {
	for (let i = fromLine; i < lines.length; i++) {
		const text = lines[i] ?? "";
		if (text.startsWith("## ")) break;
		if (text.trimEnd() === roleHeading) return i;
	}
	throw fail(`no role table under "${roleHeading}"`);
}

function takeRoleRows(
	lines: Line[],
	columns: string[],
): { role: Map<string, TokenRow>; roleLines: Map<string, Line> } {
	const role: Map<string, TokenRow> = new Map();
	const roleLines: Map<string, Line> = new Map();
	for (const line of lines) {
		if (isSeparator(line)) continue;
		const [label, row] = parseTokenRow(line, columns);
		if (role.has(label)) throw fail(`row \`${label}\` occurs twice`, line);
		role.set(label, row);
		roleLines.set(label, line);
	}
	return { role, roleLines };
}

function requireTemplateRows(role: Map<string, TokenRow>): void {
	for (const label of templateRows) {
		if (!role.has(label)) throw fail(`role table is missing row \`${label}\``);
	}
}

function assertAppKernelCells(
	kernelTokens: Map<string, TokenRow>,
	role: Map<string, TokenRow>,
	roleLines: Map<string, Line>,
	kernelColumns: string[],
): void {
	for (const [label, roleRow] of role) {
		if (!label.startsWith("apps/")) continue;
		const kernelRow = kernelTokens.get(label);
		if (!kernelRow) continue;
		assertOneApp(
			label,
			kernelRow,
			roleRow,
			roleLines.get(label),
			kernelColumns,
		);
	}
}

function assertOneApp(
	label: string,
	kernelRow: TokenRow,
	roleRow: TokenRow,
	line: Line | undefined,
	kernelColumns: string[],
): void {
	for (const column of kernelColumns) {
		const kernelCell = kernelRow.get(column);
		const roleCell = roleRow.get(column);
		if (
			kernelCell === undefined ||
			roleCell === undefined ||
			kernelCell === roleCell
		)
			continue;
		throw fail(
			`app \`${label}\` column ${column} is "${kernelCell}" in the kernel matrix and "${roleCell}" in the role table`,
			line,
		);
	}
}

function parseRoleTable(
	lines: string[],
	afterLine: number,
	kernelColumns: string[],
	kernelTokens: Map<string, TokenRow>,
): Map<string, TokenRow> {
	const headingIndex = findRoleHeading(lines, afterLine);
	const missing = `no role table under "${roleHeading}"`;
	const table = readTable(lines, headingIndex + 1, missing);
	const header = table[0];
	if (!header) throw fail(missing);
	const columns = parseRoleHeader(header, kernelColumns);
	const { role, roleLines } = takeRoleRows(table.slice(1), columns);
	requireTemplateRows(role);
	assertAppKernelCells(kernelTokens, role, roleLines, kernelColumns);
	return role;
}

/** Reads the kernel matrix and the domain role table from `docs/architecture.md`. */
export function parseDocument(text: string): Document {
	const lines = text.split(/\r?\n/);
	const kernel = parseKernel(lines);
	const role = parseRoleTable(
		lines,
		kernel.endLine,
		kernel.columns,
		kernel.tokens,
	);
	return { kernel: kernel.matrix, role };
}
