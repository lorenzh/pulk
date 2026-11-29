# Review: 010-package-boundary-script, task 01

Reviewed commit: 3ffb14853673f8dbbe024031d0e35ec3ae301e15 plus the uncommitted implementation of task 01 (blobs in the Verify log of `task.md`), committed afterwards as the task commit with no change to the reviewed files (010-package-boundary-script, 2026-11-29)
Base (merge-base): 026440ff3ed3c6aa9fd0e234d06e1491ba8782d7
CI run belongs to: 3ffb14853673f8dbbe024031d0e35ec3ae301e15 SAME (runs skipped: draft)

Lane: one task (minor). This report is the branch review of the one-task verifier (rule 17).

## One Minute

**approve with suggestions.** The new tool `packages/check-boundaries` reports relative, absolute and `file:` imports that leave a workspace, `@pulk/` declarations the matrix forbids, and unregistered or misnamed workspaces; it reads the matrix from `docs/architecture.md` and runs in `bun run check` and `pre-push`. Every criterion was run; mutations of each rule and of the matrix grammar make tests fail. Two small gaps stay: the lexer does not know JSX text, and `import type X = require()` is not checked or documented.

- Findings: 0 needs fix · 0 should fix · 2 can fix
- CI: not available for a draft (runs skipped by K7), local gates instead
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (sections 3, 4, 6, 8), ADR 0004, the contract `docs/specs/010-package-boundary-script/task.md`, `biome.json`, `lefthook.yml`, `bunfig.toml`, `docs/templates/package-readme.md`
- Security: no trust boundary touched (the script reads repository files only and spawns no process); no security lens
- Criteria: 13 of 13 [OK]
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), one-task verifier
- Not checked: hosted CI (after ready)

## CI result

Source: GitHub Actions · runs 46255011353 (CI) and 46255011320 (Audit) · commit 3ffb14853673f8dbbe024031d0e35ec3ae301e15 · skipped (draft, K7)

| Job   | Result    | Duration |
| ----- | --------- | -------- |
| ci    | [SKIPPED] | 0        |
| audit | [SKIPPED] | 0        |

Reports: local gates at the working tree: `bun run check` exit 0 (Biome "Checked 148 files … No fixes applied", then `boundaries: ok (2 workspaces, 37 files)`); `bun run typecheck` exit 0; `bun test` exit 0, 125 pass, 0 fail; `bunx lefthook run pre-push --force` exit 0 (typecheck, test, boundaries); `bun audit` "No vulnerabilities found".

## Acceptance criteria

| #   | Criterion (verbatim)                                                                                                     | Status | Evidence                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `packages/check-boundaries` exists as in P1 … `bun run typecheck`, `bun test` and the coverage threshold pass.           | [OK]   | fields read; `managing-docs` `query -t tooling` / `-k "import matrix"` list the README; typecheck exit 0; 125 pass, tool files 97.44–100 % lines |
| 2   | (issue criterion 1) A relative import from `packages/a/src/x.ts` to a file of the sibling workspace … are not reported.  | [OK]   | `bun test packages/check-boundaries/src/imports.test.ts` pass; mutation `isInside` → true: 26 fail                                               |
| 3   | (issue criterion 2) A relative import inside one workspace passes … the specifiers `.` and `..` are treated as relative. | [OK]   | tests pass; control in the Verify log                                                                                                            |
| 4   | (issue criterion 3) A workspace that declares a `@pulk/` dependency that the matrix does not allow … are not.            | [OK]   | `declarations.test.ts` pass; mutation `no` as allowed: 6 fail                                                                                    |
| 5   | Registration: a workspace without a matrix row … `node_modules` and dot folders are skipped.                             | [OK]   | `registration.test.ts` pass; mutations: 1 fail each                                                                                              |
| 6   | Matrix reading and exit codes … including the sorted order and the last line).                                           | [OK]   | `matrix.test.ts`, `cli.test.ts` (subprocess) pass; six grammar and sort mutations fail tests                                                     |
| 7   | Executable observation on the real repository … the copy is deleted and the working tree is untouched.                   | [OK]   | ok exit 0; rule 1 message exit 1; rule 2 message exit 1; copy removed                                                                            |
| 8   | Wiring: `package.json` `scripts.boundaries` and `scripts.check` are exactly those of P2 … no `.github` path).            | [OK]   | diff read; pre-push shows `✔️ boundaries`; no `.github` path                                                                                     |
| 9   | `biome.json` (P9): the rule `noRestrictedImports` and its pattern are gone … `bun run check` exits 0 on the repository.  | [OK]   | only the `style` block removed; parses; check exit 0                                                                                             |
| 10  | `docs/architecture.md`, `docs/code-conventions.md`, `docs/ci.md` … frontmatter of the changed documents is unchanged.    | [OK]   | sentences found; both greps exit 1; K9 only                                                                                                      |
| 11  | Constitution K9 (P12) … At approval the author confirms that K9 is still the next free amendment number.                 | [OK]   | hunks only in section 4 and section 8; `main` took K10                                                                                           |
| 12  | ADR 0004 is unchanged by the task … (the verifier lists each statement of the Decision section with a verdict).          | [OK]   | `git diff 3ffb148 -- docs/adr` empty; table in the Verify log                                                                                    |
| 13  | Documentation and scope (rule 12; final) … (`git diff --name-status 026440f`).                                           | [OK]   | links resolve; gates exit 0; only allowed files                                                                                                  |

## Can fix (does not block)

### 1. The lexer treats JSX text as code · `packages/check-boundaries/src/scanner.ts:50`

```ts
48		else if (char === "/" && next === "*") this.skipTo("*/", 2);
49		else if (char === '"' || char === "'") this.readString(char);
50		else if (char === "`") this.readTemplate(this.pos + 1, true);  <-- here
51		else if (char === "/" && this.regexAllowed()) this.readRegex();
```

- Effect: A backtick in JSX text hides a later type-only import. Import-like JSX text is reported.
- Proof: `bun <scratch>/edge.ts <worktree>`, case "jsx backtick in text" (`x.tsx`: JSX text with one backtick, then `import type { B } from "../../b/src/index.ts";`, then JSX text with a second backtick) -> `[]`; case "jsx text with import text" (`<p>import type X from "../../b/src/index.ts"</p>`) -> one rule 1 violation
- Fix: Name JSX text as unchecked in the README, or end the template scan at JSX text in `.tsx`/`.jsx`.

### 2. `import type X = require()` is unchecked and undocumented · `packages/check-boundaries/README.md:29`

```md
29 dependency: it uses only Bun and Node built-ins. It does not check third-party dependencies (Biome's
30 `noUndeclaredDependencies` does), the deep import by package name past `exports`,
31 `/// <reference path>`, the type-position `import("x").T` or an import with a non-literal argument. <-- here
```

- Effect: A type-only import-equals into a sibling workspace passes. The README's "does not check" list omits it.
- Proof: `bun <scratch>/edge.ts <worktree>` with `import type X = require("../../b/src/index.ts");` -> `[]`; `import m = require("../../b/src/index.ts");` -> one rule 1 violation
- Fix: Add the form to the README list, or match `import type <name> = require("…")` in the scanner.

## Checked

- `bun test packages/check-boundaries` against 13 mutations in a scratch copy (rule 1: `isInside`, `file:`, export scanning; rule 2: `no` as yes, rule off; rule 3: name, row; matrix: cell count, cell value, duplicate row, stop at `## `, `—` as yes; sort) -> each mutation fails 1 to 26 tests
- Edge fixtures -> apostrophe in JSX text, regex literals with quotes, division before a quote, template literal with `import` text, a 10 MB file (under 1 s), CRLF matrix and source, separator variants, symlinked workspace, symlink inside a workspace and a symlink loop (not followed, no hang), `../../a-other` prefix, Windows-style backslash specifier (not a path specifier by P5): all as the contract says
- Judgement calls E1 to E6 of `task.md` -> within the contract; none contradicts P1 to P12 or ADR 0004
- Privacy: no local machine path or email in the diff or the new package (grep exit 1)
- 1 suspicion without proof discarded (a large file failing the scan: the failure came from an invalid fixture with duplicate declarations; a valid 10 MB file passes)

## Not checked

- Hosted CI on the task commit: draft runs are skipped by K7; observed after ready in the delivery row of `log.md`
- `main` moved to 445ff4f36d38471665c68cd24b5f18b3220a9e39 (change 022); the merge is checked by the local gates after the merge, not by this report

## Models and effort

| Role                              | Model (runtime-verified)                    | Effort    | Family    |
| --------------------------------- | ------------------------------------------- | --------- | --------- |
| Implementer                       | Opus 5.5 (`opus`, per task routes)          | inherited | Anthropic |
| Verifier, reviewer, report writer | Opus 5.5 (`claude-opus-5-5`, self-reported) | inherited | Anthropic |

Cross-family rule: NOT MET (Anthropic only)
Round 1 · Base 026440ff3ed3c6aa9fd0e234d06e1491ba8782d7

## VERDICT: APPROVE WITH SUGGESTIONS

Blocking: none
Next: Merge allowed. 2 can-fix findings may become follow-up issues.

approve with suggestions
