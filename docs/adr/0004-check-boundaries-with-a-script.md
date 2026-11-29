---

title: "0004 Check workspace boundaries with a script"
description: "A script in packages/check-boundaries checks relative imports and workspace dependencies against the import matrix, and replaces the Biome rule noRestrictedImports."
tags: ["adr", "architecture", "quality-gates", "tooling"]
keywords: ["boundaries", "import matrix", "relative import", "workspace dependency", "noRestrictedImports", "biome", "check script", "pre-push"]
---

# 0004. Check workspace boundaries with a script

## Status

proposed

One of `proposed`, `accepted` or `superseded by NNNN`. Spec approval of change 010 sets it to `accepted`.

## Date

2026-11-29

## Context

`docs/architecture.md` has an import matrix that says which workspace may import which library. Biome enforces part of it. The rule `noRestrictedImports` rejects a relative import whose path contains `packages/` or `apps/`. The branch review of the change that wrote the architecture (issue #4) proved three gaps in a throwaway workspace:

- A relative import between two workspaces of the same folder, such as `../../db/src/index.ts` in `packages/a`, passes the rule.
- The rule also rejects a path inside one workspace that passes through a folder named `packages` or `apps`.
- Nothing checks that a `package.json` declares only the workspace dependencies that the matrix allows.

Until the gaps are closed, the task review checks these imports by hand (issue #10). Rule 14 of the constitution requires an ADR to disable or replace a boundary rule of section 4.

## Decision

A script in the private development-tool workspace `packages/check-boundaries` checks the repository. `bun run boundaries` runs it. `bun run check` runs Biome and then the script, so the step `check` of the workflow `CI` runs it and a failure fails the job `ci`; the hook `pre-push` has a job of its own for it.

The script reads the matrix from the table in the section "Dependency rules" of `docs/architecture.md`, so the document and the check cannot differ. It reports a violation when:

1. An import with a relative, absolute or `file:` path leaves the workspace that holds the importing file. The path resolves lexically against the directory of the file and must stay inside the directory of the workspace. A path inside one workspace may pass through folders named `packages` or `apps`. The script reads the value imports, the type-only imports, `export … from`, the dynamic `import("…")`, `require("…")` and `import x = require("…")` with a string argument; bare package names stay with `noUndeclaredDependencies` and rule 2.
2. A `package.json` of a workspace declares a dependency (`dependencies`, `devDependencies`, `peerDependencies` or `optionalDependencies`) on a `@pulk/` package that the matrix does not mark `yes` for it. A name that is not a column of the matrix, such as an app, a development tool or an unknown name, is never allowed.
3. A workspace has no row in the matrix, or its `package.json` name is not `@pulk/<directory name>`.

The Biome rule `noRestrictedImports` with its pattern is removed from `biome.json`, because the script covers it without the false positive. The rule `noUndeclaredDependencies` stays.

## Consequences

- The matrix table in `docs/architecture.md` is now read by a program: its format (the header with the library names, one row per workspace path, cells `yes`, `no` or `—`) must stay as it is. The script fails with a clear message when it cannot read the table.
- A new workspace needs a row in the matrix before its first commit passes `bun run check`.
- A relative import across workspaces is no longer marked in the editor by Biome; it shows up when `bun run check` runs.
- Still not checked: the deep import by package name past the `exports` field (Bun rejects it at run time), `/// <reference path>`, the type-position `import("…").T` and an import with a non-literal argument.
- When Biome fails, `bun run check` stops before the script, so the CI step `check` then hides the boundary result until Biome is green.
- Documents that describe the gap or the Biome rule change: `docs/architecture.md`, `docs/code-conventions.md`, `docs/ci.md`, `docs/tech-stack.md`, `docs/README.md`, `docs/CONSTITUTION.md` (section 4, amendment K9) and `CLAUDE.md`.

## Alternatives considered

- Keep `noRestrictedImports` next to the script: the false positive stays, so a workspace could never use a folder named `packages` or `apps` inside itself.
- Narrow the Biome pattern: Biome patterns match path text and cannot say whether a path leaves a workspace.
- Sheriff: it checks module boundaries from a configuration file, but it does not support TypeScript 7 yet (open point of `docs/architecture.md`).
- A configuration file as the source of the matrix: it would make two sources of one rule that must be kept equal by hand.
- Review only: it is what happens today, and the gaps were found only by a proof in a throwaway workspace.
