# Task 01: Fix the condition that skips the typecheck (draft, Specify in progress)

**Origin:** minor-lane request (issue #3, https://github.com/lorenzh/pulk/issues/3)
**Status:** open

## Goal

The typecheck runs exactly when `tsc` has something to check, in the `pre-push` hook and in CI, and every document says so.

## Current state at `44cb59e`

- Issue #3 lists three findings. Finding 2 (the source of "tests next to the code") was resolved by change 004: the source cell of the constitution row "Source and tests" now cites `docs/code-conventions.md` (`docs/CONSTITUTION.md` line 25). Finding 3 asks to correct line numbers in the verification record `docs/specs/001-constitution/task.md` line 187; that record is history, written about a state of `CLAUDE.md` that no longer exists. Finding 1 is open and is the subject of this change.
- The skip condition exists in two places with the same text: `lefthook.yml` line 14 (`test -z "$(git ls-files '*.ts' '*.tsx')"`) and `.github/workflows/ci.yml` line 33 (`[ -z "$(git ls-files '*.ts' '*.tsx')" ]`). It is described in `docs/ci.md` (lines 48 and 68), `CLAUDE.md` line 40 and `docs/CONSTITUTION.md` line 86 (section 4), which says: "skipped while git tracks no `.ts` or `.tsx` file". The generic statements "no TypeScript file" (`CLAUDE.md` line 26, constitution line 97) stay true.
- `tsconfig.json` sets `"include": ["apps", "packages"]`. `tsc` checks, by default, the extensions `.ts`, `.tsx`, `.mts`, `.cts` (and `.d.ts`) in those directories.

## Research (2026-11-28, in a throwaway copy of the tracked tree; no repository change)

| #   | Case                                                                                                                                                                    | Condition today                                                                                                         | `bun run typecheck`                                    | Verdict                                                                                    |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| A   | only `packages/x/src/a.mts` with a type error                                                                                                                           | skip                                                                                                                    | exit 1 (the error is found)                            | Bug of issue #3: the hook and CI skip a failing typecheck                                  |
| B   | only `vite.config.ts` at the repository root (a plausible config file)                                                                                                  | run                                                                                                                     | exit 2, TS18003 (no inputs under `apps` or `packages`) | Second bug, not in the issue: the hook and CI would fail although nothing is to be checked |
| C   | only `docs/x/e.ts` (outside `include`)                                                                                                                                  | run                                                                                                                     | exit 2, TS18003                                        | same as B                                                                                  |
| D   | a pathspec that mirrors `include`: `git ls-files 'apps/*.ts' 'apps/*.tsx' 'apps/*.mts' 'apps/*.cts' 'packages/*.ts' 'packages/*.tsx' 'packages/*.mts' 'packages/*.cts'` | skip with none; `run` for an `.mts` under `packages`; skip for a root `.mts`; `run` for a nested `.ts` under `packages` | consistent with `tsc` in every case                    | Works; in a git pathspec `*` also matches across directories                               |

Not tested: the condition inside the hosted workflow run, a `.d.ts` file, a symlink, a project with a `tsconfig` in a workspace.

## Resolved decisions

| #   | Question | Answer | Source | Acceptance impact |
| --- | -------- | ------ | ------ | ----------------- |
