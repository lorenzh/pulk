import { readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";
import { classMap } from "./class-map.ts";
import { definedClasses } from "./classes.ts";
import { copyTable } from "./copy.ts";
import { readDcFile } from "./dc-file.ts";
import { type RenderResult, renderTemplate } from "./render.ts";
import { runScreenScript } from "./sandbox.ts";
import { parseValues } from "./serialize-values.ts";
import { tokensCss } from "./tokens-css.ts";

const usage = `Usage: bun packages/design-export/src/cli.ts <command> …

  tokens-css <tokens.json> [--out <file>]
  render <screen.dc.html> [--select <css selector>] [--out <file>]
  copy <rendered.html>`;

class UsageError extends Error {}

type Args = { input: string; options: Map<string, string> };

function parseArgs(argv: string[], allowed: string[]): Args {
	const [input, ...rest] = argv;
	if (!input || input.startsWith("--"))
		throw new UsageError("missing input file");
	const options = new Map<string, string>();
	for (let i = 0; i < rest.length; i += 2) {
		const flag = rest[i] ?? "";
		const value = rest[i + 1];
		if (!allowed.includes(flag) || value === undefined)
			throw new UsageError(`unexpected argument ${flag}`);
		options.set(flag, value);
	}
	return { input, options };
}

function readInput(path: string): string {
	try {
		return readFileSync(path, "utf8");
	} catch (error) {
		const { code, message } = error as NodeJS.ErrnoException;
		throw new Error(`${path}: cannot read (${code ?? message})`);
	}
}

function write(text: string, out: string | undefined): void {
	if (out === undefined) process.stdout.write(text);
	else {
		try {
			writeFileSync(out, text);
		} catch (error) {
			const { code, message } = error as NodeJS.ErrnoException;
			throw new Error(`${out}: cannot write (${code ?? message})`);
		}
	}
}

function runTokensCss(argv: string[]): void {
	const { input, options } = parseArgs(argv, ["--out"]);
	const text = readInput(input);
	let css: string;
	try {
		const json: unknown = JSON.parse(text);
		css = tokensCss(json);
	} catch (error) {
		throw new Error(`${input}: ${(error as Error).message}`);
	}
	write(css, options.get("--out"));
}

async function runRender(argv: string[]): Promise<void> {
	const { input, options } = parseArgs(argv, ["--select", "--out"]);
	const dc = readDcFile(readInput(input), basename(input));
	const sandbox = await runScreenScript(dc.script).catch((error: unknown) => {
		throw new Error(`${input}: ${(error as Error).message}`);
	});
	for (const line of sandbox.log) process.stderr.write(`sandbox: ${line}\n`);
	let values: ReturnType<typeof parseValues>;
	try {
		values = parseValues(sandbox.json);
	} catch (error) {
		throw new Error(`${input}: ${(error as Error).message}`);
	}
	const bundle = readInput(
		new URL("../../../docs/design/bundle.css", import.meta.url).pathname,
	);
	const select = options.get("--select");
	let result: RenderResult;
	try {
		result = renderTemplate(dc.template, values, {
			classMap,
			defined: definedClasses(bundle),
			...(select === undefined ? {} : { select }),
		});
	} catch (error) {
		throw new Error(`${input}: ${(error as Error).message}`);
	}
	for (const warning of result.warnings) process.stderr.write(`${warning}\n`);
	write(result.html, options.get("--out"));
}

function runCopy(argv: string[]): void {
	const { input } = parseArgs(argv, []);
	write(copyTable(readInput(input)), undefined);
}

async function main(argv: string[]): Promise<void> {
	const [command, ...rest] = argv;
	if (command === "tokens-css") return runTokensCss(rest);
	if (command === "render") return runRender(rest);
	if (command === "copy") return runCopy(rest);
	throw new UsageError(
		command ? `unknown command ${command}` : "missing command",
	);
}

try {
	await main(process.argv.slice(2));
} catch (error) {
	const message = (error as Error).message;
	process.stderr.write(
		error instanceof UsageError
			? `${message}\n\n${usage}\n`
			: `error: ${message}\n`,
	);
	process.exit(1);
}
