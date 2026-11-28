# Fix the condition that skips the typecheck

Closes #3

## In one minute

- Der Typecheck wird in `pre-push` und in CI übersprungen, solange Git keine TypeScript-Datei kennt. Die Bedingung hat zwei Fehler: Eine `.mts`- oder `.cts`-Datei mit Typfehler wird übersprungen (Fehler aus Issue #3). Und eine einzelne `.ts`-Datei im Wurzelverzeichnis, etwa `vite.config.ts`, startet den Typecheck, der dann mit TS18003 scheitert, weil `tsconfig.json` nur `apps` und `packages` einbezieht.
- Neu: Der Typecheck läuft genau dann, wenn Git unter `apps/` oder `packages/` eine `.ts`-, `.tsx`-, `.mts`- oder `.cts`-Datei kennt. Das ist dieselbe Menge, die `tsc` prüft. Dateien außerhalb von `apps/` und `packages/` (etwa `vite.config.ts` im Wurzelverzeichnis) prüft der Typecheck weiterhin nicht; das folgt aus `include` und bleibt so. Die Bedingung steht wörtlich gleich in `lefthook.yml` und in `.github/workflows/ci.yml`.
- Die Bedingung gehört zu `include` in `tsconfig.json`: Ändert sich `include`, muss sie mit. Das steht im Kommentar beider Dateien und in `docs/ci.md`.
- Nachweis: Die vier Fälle A bis D der Recherche laufen in einem Wegwerf-Verzeichnis mit dem echten Hook. Danach laufen zwei Wegwerf-PRs in CI: einer mit einer `.mts`-Datei mit Typfehler (der Schritt `typecheck` muss rot werden) und einer mit einer `.ts`-Datei im Wurzelverzeichnis (der Schritt muss überspringen und grün bleiben). Beide PRs werden danach geschlossen, ihre Branches gelöscht.
- Dokumente: `docs/ci.md` (zwei Stellen), `CLAUDE.md` (ein Satz) und die Constitution (Abschnitt 4, Ergänzung K5 mit einer Zeile in Abschnitt 8) nennen die neue Bedingung.
- Aus Issue #3: Befund 2 ist durch Änderung 004 schon erledigt. Befund 3 (falsche Zeilennummern in einem alten Prüfprotokoll) bleibt unverändert, weil das Protokoll Geschichte ist. Der PR schließt Issue #3, und ein Kommentar am Issue hält fest, wie die drei Befunde behandelt wurden. Ein Folge-Issue (#22) hält fest, dass das pre-commit-Muster von Biome `.mts` und `.cts` nicht abdeckt; das gehört nicht in diese Änderung.
- Unverändert: alle anderen Workflows und Hooks, `tsconfig.json`, Code.
- Bitte prüfen: der neue Constitution-Satz (K5), dass Befund 3 nicht geändert wird, und dass der Nachweis zwei Wegwerf-PRs braucht.

## Status

Delivered, ready for the owner's merge. The contract was approved by Lorenz Hilpert on 2026-11-28 at `4a746f9`.

- Contract: [docs/specs/003-typecheck-skip-condition/task.md](https://github.com/lorenzh/pulk/blob/003-typecheck-skip-condition/docs/specs/003-typecheck-skip-condition/task.md#minor-lane-approval-contract)
- Review: [docs/specs/003-typecheck-skip-condition/review.md](https://github.com/lorenzh/pulk/blob/003-typecheck-skip-condition/docs/specs/003-typecheck-skip-condition/review.md)
- Log: [docs/specs/003-typecheck-skip-condition/log.md](https://github.com/lorenzh/pulk/blob/003-typecheck-skip-condition/docs/specs/003-typecheck-skip-condition/log.md)

## What changes

- `lefthook.yml` and `.github/workflows/ci.yml`: the typecheck runs exactly when git tracks a `.ts`, `.tsx`, `.mts` or `.cts` file under `apps/` or `packages/`, the directories of `include` in `tsconfig.json`. The pathspec is byte-identical in both files: `git ls-files 'apps/*.ts' 'apps/*.tsx' 'apps/*.mts' 'apps/*.cts' 'packages/*.ts' 'packages/*.tsx' 'packages/*.mts' 'packages/*.cts'`.
- A broken `.mts` or `.cts` file under `apps` or `packages` now fails the hook and the step `typecheck` (the bug of issue #3). A `.ts` file outside `apps` and `packages`, such as a root `vite.config.ts`, no longer starts a typecheck that fails with TS18003.
- The comments in both files and the CI skip message name the new condition and say that it must change with `include`.
- `docs/ci.md` (step table, local table, one sentence), `CLAUDE.md` (the `pre-push` sentence) and `docs/CONSTITUTION.md` (section 4 sentence, amendment K5 in section 8) describe the new condition.
- No other hook, workflow step, `tsconfig.json` or code.

## Tasks

Task 01, Fix the condition that skips the typecheck: done in attempt 1 of 3 (commit `2af9f41`), verified by a separate verifier with its own commands.

- Criteria 1 and 2: in a throwaway copy, the real hook and the step's `run:` block from the parsed workflow agree for every case: no TypeScript file skip (exit 0); `packages/x/src/a.mts` with a type error exit 1; root `vite.config.ts` skip (exit 0); `docs/x/e.ts` skip (exit 0); valid `packages/x/src/b.ts` runs, exit 0; `.cts` with a type error exit 1. The pathspecs are `cmp`-equal; the parsed files differ only in the condition.
- Criterion 3: `include` is `["apps","packages"]`; the pathspec has the two directories and four extensions.
- Criterion 4, hosted proof: throwaway draft PR #24 (`packages/x/src/proof.mts` with a type error): CI run 46188200537, step `typecheck` failure (TS2322), steps `check` and `test` success, job `ci` failure. Throwaway draft PR #25 (root `proof.config.ts`): CI run 46188207277, step `typecheck` success with the skip message in its log, job `ci` success. Both were closed without a merge and their branches deleted; only `main` and this branch remain.
- Criteria 5 to 7: the documents state the new condition; `docs/ci.md` keeps its frontmatter and is found by tag and keyword; the constitution diff is the sentence and the K5 row; no document outside `docs/specs/` states the old condition.
- Criteria 8 and 9: `bun run fix` changes nothing, `bun run check` exit 0, the hook exits 0, links resolve; only the five files changed outside the change folder.
- Criterion 10: job `ci` success on the task head (run 46188152474).

## Execution decisions

None.

## Review

Branch review cycle 1 of 3 at `2af9f41d527f5a5d9da3a61c6259f0ad94f55995`: **approve with suggestions**, 0 findings of this branch, 1 legacy item, 4 suspicions without proof discarded. Comprehension clear, correctness clean: the five files agree and both conditions are identical. Cross-family rule not met: every worker is an Anthropic model (verifier Opus 5.5, self-reported), in separate contexts.

- CI at the reviewed head: `ci` success (run 46188152474), `audit` success (run 46188152470).
- Head gates: `bun audit` exit 0; `bunx lefthook run pre-push --force` exit 0; `bun run check` exit 0; `bun run typecheck` (TS18003) and `bun test` (0 test files) by hand are known-red, as in the baseline.
- Cold spec challenge (Opus 5.5; Fable 5.2 was unavailable): not-ready at `27fca30` with 1 blocking and 9 non-blocking findings, all resolved; focused recheck at `1d1cfe3`: ready.

Limits:

- Legacy item (older than this change, does not block): `tsc` skips directories whose names start with a dot, git does not. A tree whose only TypeScript file is in such a directory under `apps` or `packages` (for example `packages/x/.cache/h.ts`) still fails with TS18003. The old condition had the same defect.
- Accepted in the contract: `GIT_GLOB_PATHSPECS` and `GIT_LITERAL_PATHSPECS` change how git reads the pathspec; a TypeScript file tracked inside `node_modules` makes the condition say "run". Not tested: a symlink, a workspace with its own `tsconfig`.
- Follow-up #22: the `pre-commit` Biome glob does not cover `.mts` and `.cts`.

## Run it

Nothing to install or start: the change is a hook, a workflow step and documentation. From the repository root:

- `bun install` and `bun run check` pass.
- `bunx lefthook run pre-push --force` exits 0 and shows `typecheck (skip) by condition` while no TypeScript file exists under `apps` or `packages`.

Notes for the merge:

- Branches must be up to date. If `main` moves, the owner updates the branch and waits for the new `ci` run; the agent does not update it after "ready".
- After "ready", delivery pushes one record-only commit (the Delivery row of `log.md`). It starts a new run; wait for it before merging. The CI results above belong to the reviewed head.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
