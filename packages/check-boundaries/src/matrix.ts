import { BoundaryError } from "./errors.ts";

/** Row label (`packages/a`) → column name (`shared`) → whether the import is allowed. */
export type Matrix = Map<string, Map<string, boolean>>;

export const matrixFile = "docs/architecture.md";
const heading = "## Dependency rules";
const labelPattern = /^`((?:apps|packages)\/[^`/\s]+)`$/;
const separatorCell = /^:?-+:?$/;
const cellValues = new Map([
	["yes", true],
	["no", false],
	["—", false],
]);

type Line = { number: number; text: string };

function fail(message: string, line?: Line): BoundaryError {
	const where = line ? `${matrixFile}:${line.number}` : matrixFile;
	return new BoundaryError(`${where}: ${message}`);
}

function splitCells(text: string): string[] {
	let inner = text.trim().slice(1);
	if (inner.endsWith("|")) inner = inner.slice(0, -1);
	return inner.split("|").map((cell) => cell.trim());
}

function findTable(lines: string[], start: number): Line[] {
	const table: Line[] = [];
	for (let i = start; i < lines.length; i++) {
		const text = lines[i] ?? "";
		const isRow = text.trimStart().startsWith("|");
		if (isRow) table.push({ number: i + 1, text });
		if (table.length > 0 && !isRow) break;
		if (table.length === 0 && text.startsWith("## ")) break;
	}
	if (table.length === 0) throw fail(`no matrix table under "${heading}"`);
	return table;
}

function parseHeader(line: Line): string[] {
	const [first, ...columns] = splitCells(line.text);
	if (first !== "") throw fail("the first header cell must be empty", line);
	const seen = new Set<string>();
	for (const column of columns) {
		if (column === "") throw fail("empty column name in the header", line);
		if (seen.has(column)) throw fail(`column ${column} occurs twice`, line);
		seen.add(column);
	}
	return columns;
}

function parseRow(
	line: Line,
	columns: string[],
): [string, Map<string, boolean>] {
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
	const row = new Map<string, boolean>();
	values.forEach((value, index) => {
		const allowed = cellValues.get(value);
		if (allowed === undefined)
			throw fail(`cell "${value}" is not yes, no or —`, line);
		row.set(columns[index] ?? "", allowed);
	});
	return [match[1], row];
}

/** Reads the import matrix from the text of `docs/architecture.md`. */
export function parseMatrix(text: string): Matrix {
	const lines = text.split(/\r?\n/);
	const start = lines.findIndex((line) => line.trimEnd() === heading);
	if (start < 0) throw fail(`heading "${heading}" is missing`);
	const [header, ...rest] = findTable(lines, start + 1);
	const columns = parseHeader(header as Line);
	const matrix: Matrix = new Map();
	for (const line of rest) {
		if (splitCells(line.text).every((cell) => separatorCell.test(cell)))
			continue;
		const [label, row] = parseRow(line, columns);
		if (matrix.has(label)) throw fail(`row \`${label}\` occurs twice`, line);
		matrix.set(label, row);
	}
	return matrix;
}
