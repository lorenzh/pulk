---

title: "@pulk/check-boundaries"
description: "A development tool that checks relative imports and workspace dependencies against the import matrix and the domain role table of docs/architecture.md, and rejects a cycle among domain -core packages; bun run check runs it."
tags: ["architecture", "quality-gates", "tooling", "cli"]
keywords: ["boundaries", "import matrix", "role table", "domain package", "relative import", "workspace dependency", "check script", "bun run boundaries", "pre-push", "cycle"]
---

# @pulk/check-boundaries

## Purpose

`@pulk/check-boundaries` checks the workspace boundaries of the repository against the import
matrix and the domain role table in the section "Dependency rules" of
[`docs/architecture.md`](../../docs/architecture.md). The matrix decision is
[ADR 0004](../../docs/adr/0004-check-boundaries-with-a-script.md); the role table is
[ADR 0005](../../docs/adr/0005-cut-workspaces-by-domain.md). It reports a violation when:

1. An import with a relative, absolute or `file:` path leaves the workspace that holds the
   importing file. A path inside one workspace may pass through folders named `packages` or
   `apps`.
2. A `package.json` declares a `@pulk/` dependency that the effective cells do not mark `yes`
   for its workspace, in `dependencies`, `devDependencies`, `peerDependencies` or
   `optionalDependencies`. Those cells come from the kernel matrix, the role table, or both.
   A name that is neither a kernel column nor a recognised domain package is never allowed.
3. A workspace has no row in the kernel matrix and is not a recognised domain package, its
   directory name looks like a domain package whose domain part is a kernel or tool name, or
   its `package.json` name is not `@pulk/<directory name>`.
4. Domain `-core` packages declare `@pulk/` dependencies on each other's `-core` that form a
   cycle.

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
- Exit code 0: no violation. Exit code 1: violations, including a rule 4 cycle. Exit code 2: the
  matrix, the role table, a `package.json` or a source file cannot be read, or the arguments are
  wrong; the message is on standard error.

`src/index.ts` exports:

- `checkBoundaries(root: string): Promise<Violation[]>` checks the repository at `root` and
  returns the sorted violations.
- `Violation`: `{ rule: 1 | 2 | 3 | 4; file: string; message: string }`.
- `BoundaryError`, a subclass of `Error` that `checkBoundaries` throws for a matrix or role table
  that cannot be read, a `package.json` that is not valid JSON or a source file that cannot be
  parsed.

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
- The kernel matrix: the first Markdown table after the line `## Dependency rules`, before the
  next line that starts with `## `. The header has an empty first cell and one column per
  library; column `<c>` stands for `@pulk/<c>`. Each row is labelled `` `apps/<name>` `` or
  `` `packages/<name>` ``; the cells are `yes`, `no` or `—`. A missing heading or table, a wrong
  cell count, a bad label or cell, or a duplicate row or column is an error with exit code 2.
  This table keeps the ADR 0004 format.
- The role table: the first Markdown table under the heading `### Domain packages` after that
  kernel matrix and still before the next `## ` heading. It is required even when the repository
  has no domain workspace. A missing heading or table, a wrong cell count, a bad label or cell,
  or a duplicate row or column is exit code 2. The header must include every kernel-matrix
  column plus `own core`, `other core`, `` `*-api` `` and `` `*-ui` ``. The corner cell may be
  `Row imports column`. The rows `` `packages/<d>-core` ``, `` `packages/<d>-api` `` and
  `` `packages/<d>-ui` `` are required. Cells are `yes`, `no` or `—`; only `yes` allows a
  dependency. For an app that also has a kernel row, each shared kernel column must hold the
  same cell in both tables, or the script exits 2.
- Domain recognition: a workspace `packages/<name>` is a domain package when `<name>` matches
  `<domain>-core`, `<domain>-api` or `<domain>-ui` and `<domain>` is not the directory name of a
  non-app row in the kernel matrix (a kernel library or a development tool). The domains list in
  the architecture document is not an allow-list, so a new name such as `billing-core` is
  recognised without a new matrix row. A match whose `<domain>` is a kernel or tool name, such
  as `packages/ui-core`, is rule 3: `workspace packages/ui-core matches no role`. Any other
  workspace without a kernel row is rule 3: `workspace <path> has no row in the matrix`. The
  package name must still be `@pulk/<directory name>`. A domain package uses the template row
  for its side and does not need its own kernel-matrix row.
- Effective columns, used by rule 2. A kernel library or development tool keeps its kernel-matrix
  row, and every concrete domain package is forbidden on that row. An app takes kernel cells
  from the kernel matrix and domain cells from its role-table row: `yes` in `own core` or in
  `other core` allows any `@pulk/<domain>-core`, because an app belongs to no domain;
  `` `*-api` `` and `` `*-ui` `` allow any domain's `-api` or `-ui`. A domain package takes the
  template row for its side. `own core` allows only `@pulk/<same-domain>-core`, and `—` does not
  allow a dependency on itself. `other core` allows only another domain's `-core`.
  `` `*-api` `` and `` `*-ui` `` allow any domain's `-api` or `-ui`. Kernel columns on that row
  are read from the role table.
- Rule 4 reads `package.json` only, not source imports. The nodes are the domain `-core`
  workspaces on disk. An edge is a `@pulk/<other>-core` entry in `dependencies`,
  `devDependencies`, `peerDependencies` or `optionalDependencies`. A dependency on the same
  package is not an edge; rule 2 decides it from `own core`. One cycle is one violation on the
  `package.json` of the lexicographically first workspace in the cycle. The message is
  `cycle among domain -core packages: <path> → … → <path>`.

## Configuration

- `--root <dir>` checks another repository root, for tests. The default is the repository that
  holds the script.
- The tool reads `docs/architecture.md`, the `package.json` of every workspace and the source
  files. An app or a kernel workspace needs a row in the kernel matrix before its first commit
  passes `bun run check`. A domain package needs the directory name
  `packages/<domain>-<side>` with a `<domain>` that is not a kernel or tool name; the role table
  must already be valid.

## Example

```sh
$ bun run boundaries
boundaries: ok (2 workspaces, 38 files)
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
