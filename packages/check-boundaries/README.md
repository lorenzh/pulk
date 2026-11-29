---

title: "@pulk/check-boundaries"
description: "A development tool that checks relative imports and workspace dependencies against the import matrix of docs/architecture.md; bun run check runs it."
tags: ["architecture", "quality-gates", "tooling", "cli"]
keywords: ["boundaries", "import matrix", "relative import", "workspace dependency", "check script", "bun run boundaries", "pre-push"]
---

# @pulk/check-boundaries

## Purpose

`@pulk/check-boundaries` checks the workspace boundaries of the repository against the import
matrix in the section "Dependency rules" of
[`docs/architecture.md`](../../docs/architecture.md). The decision is
[ADR 0004](../../docs/adr/0004-check-boundaries-with-a-script.md). It reports a violation when:

1. An import with a relative, absolute or `file:` path leaves the workspace that holds the
   importing file. A path inside one workspace may pass through folders named `packages` or
   `apps`.
2. A `package.json` declares a `@pulk/` dependency that the matrix does not mark `yes` for its
   workspace, in `dependencies`, `devDependencies`, `peerDependencies` or `optionalDependencies`.
   A name that is not a column of the matrix (an app, a development tool, an unknown name) is
   never allowed.
3. A workspace has no row in the matrix, or its `package.json` name is not
   `@pulk/<directory name>`.

It is a development tool. It imports no workspace, no workspace imports it, and it declares no
dependency: it uses only Bun and Node built-ins. It does not check third-party dependencies (Biome's
`noUndeclaredDependencies` does), the deep import by package name past `exports`,
`/// <reference path>`, the type-position `import("x").T` or an import with a non-literal argument.

## Installation

The tool is not imported by other workspaces. It is installed with the repository:

```sh
bun install
```

The `exports` field names `src/index.ts`; a workspace that needed the function would add
`"@pulk/check-boundaries": "workspace:*"` to its `dependencies` and a `yes` cell to the matrix.

## Public API or commands

Run the command from the repository root:

```sh
bun run boundaries
bun packages/check-boundaries/src/cli.ts [--root <dir>]
```

- `bun run check` runs Biome and then `bun run boundaries`; the hook `pre-push` runs it in the job
  `boundaries`.
- Standard output has one line per violation, `<repo-relative file>: <message>`, sorted by file
  and then message, and then `boundaries: <n> violation(s)`. Without violations it prints only
  `boundaries: ok (<w> workspaces, <f> files)`.
- Exit code 0: no violation. Exit code 1: violations. Exit code 2: the matrix, a `package.json` or
  a source file cannot be read, or the arguments are wrong; the message is on standard error.

`src/index.ts` exports:

- `checkBoundaries(root: string): Promise<Violation[]>` checks the repository at `root` and
  returns the sorted violations.
- `Violation`: `{ rule: 1 | 2 | 3; file: string; message: string }`.
- `BoundaryError`, a subclass of `Error` that `checkBoundaries` throws for a matrix that cannot be
  read, a `package.json` that is not valid JSON or a source file that cannot be parsed.

### What it reads

- Workspaces: every directory `apps/<name>` and `packages/<name>` with a `package.json`.
- Source files: the extensions `.ts`, `.tsx`, `.mts`, `.cts`, `.js`, `.jsx`, `.mjs` and `.cjs`,
  test files included. It skips the directories `node_modules`, `dist`, `coverage` and every
  directory whose name starts with a dot.
- Imports: `Bun.Transpiler.scanImports` finds the value imports, the dynamic `import("…")`,
  `require("…")` and `import x = require("…")`. It drops the type-only forms, so the lexer in
  `src/scanner.ts` finds every static `import … from`, `import "…"` and `export … from`, also with
  `type`. The lexer skips comments, strings, template literals and regular expressions, so
  import-like text inside them never counts. A template literal without substitution counts as a
  string.
- Paths: a specifier is checked when it is `.` or `..`, or starts with `./`, `../`, `/` or `file:`.
  A `file:` URL is converted with `fileURLToPath`; then the path resolves lexically against the
  directory of the file. The target need not exist. A `file:` URL that names no local path, such as
  one with a host, counts as leaving the workspace.
- The matrix: the first Markdown table after the line `## Dependency rules`, before the next line
  that starts with `## `. The header has an empty first cell and one column per library; column
  `<c>` stands for `@pulk/<c>`. Each row is labelled `` `apps/<name>` `` or `` `packages/<name>` ``;
  the cells are `yes`, `no` or `—`. A missing heading or table, a wrong cell count, a bad label or
  cell, or a duplicate row or column is an error with exit code 2.

## Configuration

- `--root <dir>` checks another repository root, for tests. The default is the repository that
  holds the script.
- The tool reads `docs/architecture.md`, the `package.json` of every workspace and the source
  files. A new workspace needs a row in the matrix before its first commit passes
  `bun run check`.

## Example

```sh
$ bun run boundaries
boundaries: ok (2 workspaces, 37 files)
```

```ts
import { checkBoundaries } from "@pulk/check-boundaries";

for (const violation of await checkBoundaries(process.cwd()))
	console.log(`${violation.file}: ${violation.message}`);
```

## Tests

```sh
bun test packages/check-boundaries
```

The tests build fixture repositories in a temporary directory, never the real repository. The
command line is tested as a subprocess.
