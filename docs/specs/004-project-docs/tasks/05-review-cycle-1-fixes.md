# Task 05: Review cycle 1 fixes

**Origin:** gap (review cycle 1) — findings 1 and 2 of `review.md` cycle 1 and execution decisions E1 to E3
**Path:** normal
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by this change (c2157a3)
**Complexity:** medium — edits in six documents that earlier tasks own
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5)
**Routes:** native Agent tool / Anthropic / inherited effort
**Fallbacks and limits:** Opus → Fable; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 attempts. Branch cycle 1 of 3 is used.

## Goal

The documents claim only what the boundary gate enforces, two section 8 cells of the constitution say what their amendments do, and four terms are explained to a new reader.

## Execution decisions

E1, E2 and E3 of `spec.md`, copied into the changes below.

# Context packet

## Rules in force

| Source                    | Rule, verbatim                                                                                                                                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.1         | Code comments, commit messages, branches, PR title, body and comments use English.                                                                                                                   |
| Constitution §3.5         | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files. |
| Constitution §3.7         | Do not skip git hooks (`--no-verify`).                                                                                                                                                               |
| Spec, execution agreement | Make exactly the changes listed below. Anything further in substance is not yours to decide: stop and report it.                                                                                     |

## Changes to make

Link targets in the quoted sentences below are written relative to this task file, so that they resolve here (packet repair after review cycle 2, finding 4). In the target documents they are relative to the document: `security.md`, `code-conventions.md`, `../SECURITY.md`.

1. `docs/architecture.md`, section "Dependency rules": replace the sentences that describe what `biome.json` enforces with this text (as one paragraph or a short list, same content): "Lint rules in `biome.json` enforce part of the matrix. An import of a package that the workspace's `package.json` does not declare fails (`noUndeclaredDependencies`). A relative import whose path contains `packages/` or `apps/` fails (`noRestrictedImports`). Not machine-checked: that a `package.json` declares only the dependencies the matrix allows; a relative import between two workspaces of the same folder, such as `../../db/src/index.ts`; and a deep import by package name past the `exports` field, which Bun rejects at run time. The task review checks these until a boundary check script exists (issue #10). The rule also rejects a path inside one workspace that passes through a folder named `packages` or `apps`, so no workspace uses these folder names inside itself." Keep the matrix and the two sentences "every import not marked is forbidden" and "No workspace imports an app" unchanged.
2. `docs/architecture.md`, open points: the Sheriff point becomes "Sheriff, a tool that checks module boundaries from a configuration file, for boundaries inside a package, once it supports TypeScript 7".
3. `docs/code-conventions.md`, quality gates: the boundary rule becomes "Another workspace is imported by its package name, never by a relative path; `biome.json` enforces this for paths that contain `packages/` or `apps/`, and the task review covers the rest until issue #10 is done."
4. `docs/code-conventions.md`, section "Security": add one sentence at its start: "These are rules for code; the threat model and the fixed rules of the system are in [security.md](../../../security.md)."
5. `docs/security.md`: add one sentence at the end of its "Fixed rules" section: "The rules for code that follow from these are in the Security section of [code-conventions.md](../../../code-conventions.md); how to report a vulnerability is in [SECURITY.md](../../../../SECURITY.md)."
6. `docs/README.md`: add below the "read first" sentence: "A document with the line `Status: target state` describes what will be built, not what exists; it becomes current as changes build it." Add one index line for the root file: "[../SECURITY.md](../../../../SECURITY.md): how to report a security vulnerability."
7. `docs/adr/README.md`: add two sentences: "Spec approval sets the status of the ADR to `accepted`." and "When a later ADR supersedes it, only the Status line of the old ADR changes, to `superseded by NNNN`; nothing else in it is edited."
8. `docs/CONSTITUTION.md`, section 8: the Reason cell of the A3 row becomes "Server code and packages have no build step, the web UI has one; the source of the test location now names the code conventions (change 004)". The Reason cell of the A6 row becomes "Specs may propose changes to the project documents; without such a proposal the documentation task only describes what the change built (change 004)". No other cell and no rule text changes.

## Files this task may change

- `docs/architecture.md`
- `docs/code-conventions.md`
- `docs/security.md`
- `docs/README.md`
- `docs/adr/README.md`
- `docs/CONSTITUTION.md`

**Out of bounds:** every other file, `biome.json` included.
**Workspace:** `<worktree>`, branch `004-project-docs`. Do not commit; leave edits in the working tree.

## Acceptance criteria

- [x] 1. Each of the eight changes is present with the content given (`grep -F` on a distinctive phrase of each; wording may differ only in line breaks)
- [x] 2. `grep -n "relative import path into another workspace fails\|a relative path into another workspace fails" docs/architecture.md docs/code-conventions.md` finds nothing: no document claims that every relative cross-workspace import fails
- [x] 3. The claims match the gate, proven in a throwaway workspace with the repository's `biome.json`: `packages/a` importing `../../b/src/index.ts` exits 0; `apps/hub` importing `../../../packages/b/src/index.ts` exits non-zero; `packages/a` importing `./packages/x.ts` exits non-zero. Each of the three is stated in `docs/architecture.md`
- [x] 4. `git diff HEAD --stat` lists only the six files; `git diff -w --word-diff HEAD -- docs/CONSTITUTION.md` shows only the two Reason cells
- [x] 5. The import matrix in `docs/architecture.md` is unchanged (`git diff HEAD -- docs/architecture.md` shows no matrix row)
- [x] 6. Link check: every relative link in the six files resolves (shell loop and output in the report)
- [x] 7. Frontmatter of the six files is unchanged; `bun run fix` was run and `bun run check` exits 0

## Baseline commands for this surface

**Captured at:** ebb743c — branch head after review cycle 1

| Command                              | Can this task break it?                                | Baseline result |
| ------------------------------------ | ------------------------------------------------------ | --------------- |
| `bun run check`                      | yes — Markdown formatting                              | exit 0          |
| `bunx lefthook run pre-push --force` | no — no configuration touched; deferred to branch head | exit 0          |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

- **Commit:** the six files, this task file, `docs/specs/004-project-docs/log.md`
- **Message:** `004-project-docs task 05: Review cycle 1 fixes`

## Verify log

| Attempt | Criteria met | Baseline held                | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------- | ------------ | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | 1–7 met      | yes (`bun run check` exit 0) | Each of the eight changes found with `grep -F` on line-joined text (all count 1; both CONSTITUTION Reason cells exact). Criterion 2 grep empty. Throwaway workspace with the repository's `biome.json` and `bunx @biomejs/biome@2.6.9 lint`: `packages/a` → `../../b/src/index.ts` exit 0; `apps/hub` → `../../../packages/b/src/index.ts` exit 1 (`noRestrictedImports`); `packages/a` → `./packages/x.ts` exit 1 (`noRestrictedImports`); also undeclared `zod` exit 1 (`noUndeclaredDependencies`). `git diff HEAD --stat` six files; `-w --word-diff` of CONSTITUTION.md shows the A3 and A6 Reason cells plus the widened separator of that column (re-alignment only). No matrix row in the diff; "not marked" and "No workspace imports an app" unchanged. Link loop: 22 targets ok, 0 broken. Frontmatter of the six files identical to HEAD. |

**Verifier:** requested `opus`, effective Opus 5.5 (self-reported)
**Verdict:** met (attempt 1 of 3)

## Task review

| Question                                              | Answer | Evidence                                                                                                                                         |
| ----------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Were copied rules obeyed?                             | yes    | §3.1 English text; §3.5 `bun run check` exit 0; §3.7 no hook skipped; execution agreement: only the eight listed changes, each traced to a hunk. |
| Did edits stay within the task surface?               | yes    | `git status --short` before the records: ` M` on exactly the six listed files; `biome.json` untouched.                                           |
| Is the work finished?                                 | yes    | Criteria 1–7 met; no `TODO`; the three gate behaviours stated in `docs/architecture.md` match the throwaway run.                                 |
| Is the diff legible without its author's explanation? | yes    | Small prose hunks; each sentence matches the packet text; the CONSTITUTION hunk is two cells plus column re-alignment.                           |

Notes (info, carry to the branch review):

- `docs/architecture.md` keeps "Every package that a workspace imports, also a development tool such as Playwright, is declared in that workspace's `package.json`." as its own paragraph. Within the packet: it is approved B10 text and a rule for people, not a claim about what `biome.json` enforces; change 1 replaces only the gate sentences, and dropping it would be a change in substance the packet does not list.
- Overclaim sweep (`enforce`, `boundar`, `relative import`, `lint rule` over `docs/`, `CLAUDE.md`, `README.md`): no document now claims more than the gate does. `docs/CONSTITUTION.md` section 4 row "includes ... the package boundary rules" stays true (the rules that exist run in `bun run check`); not touched by this task.
- The CONSTITUTION table is re-aligned by the formatter because the A3 and A6 cells are longer; `-w` hides the padding.

**Task review verdict:** clean (no blocking finding).
