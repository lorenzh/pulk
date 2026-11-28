# Task 01: Fix the condition that skips the typecheck

**Origin:** minor-lane request (issue #3, https://github.com/lorenzh/pulk/issues/3)
**Path:** normal (minor lane, not fast) — five files change and a gate condition is rewritten, so the additive fast path does not apply. Lane triage (constitution section 5): no public or shared contract, auth, data, migration, concurrency or money is touched; the condition makes the typecheck stricter for `.mts` and `.cts` files and removes a false failure, it neither weakens nor disables a gate (rule 14 needs no ADR)
**Status:** open
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by changes 004, 006, 017 and 019 (`44cb59e`)
**Complexity:** low — one condition in two files and four sentences; the main session rates it, because the minor lane has no plan
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row of the role table, low)
**Routes:** cold spec challenge and one-task verifier: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort. Implement: native Agent tool / Anthropic / Sonnet 5.5 (`sonnet`) / inherited effort. Main session (author, preparation): Sonnet 5.5.
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable (unavailable until 2026-12-01 because of its usage limit); Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 task attempts, 3 branch cycles, 3 publication attempts per checkpoint. Terminal failure: the PR stays a draft marked incomplete; local branch and failure report if publication is impossible.

## Goal

The typecheck runs exactly when `tsc` has something to check, in the `pre-push` hook and in CI, with the same condition in both, and every document says so.

## Current state at `44cb59e`

- Issue #3 lists three findings. Finding 2 (the source of "tests next to the code") was resolved by change 004: the source cell of the constitution row "Source and tests" cites `docs/code-conventions.md` (`docs/CONSTITUTION.md` line 25). Finding 3 asks to correct line numbers in the verification record `docs/specs/001-constitution/task.md` line 187; that record is history, written about a state of `CLAUDE.md` that no longer exists, and is not changed. Finding 1 is open and is the subject of this change.
- The skip condition exists twice with the same text: `lefthook.yml` line 14 (`test -z "$(git ls-files '*.ts' '*.tsx')"`) and `.github/workflows/ci.yml` line 33 (`[ -z "$(git ls-files '*.ts' '*.tsx')" ]`, with the message "Skipped: git tracks no .ts or .tsx file, so there is nothing to typecheck." and a comment). It is described in `docs/ci.md` (line 48 in the table of steps, line 68 in the table of local commands), in `CLAUDE.md` line 40 and in `docs/CONSTITUTION.md` line 86 (section 4: "skipped while git tracks no `.ts` or `.tsx` file"). The generic statements "no TypeScript file" (`CLAUDE.md` line 26, constitution line 97) stay true.
- `tsconfig.json` sets `"include": ["apps", "packages"]`. `tsc` checks by default the extensions `.ts`, `.tsx`, `.mts`, `.cts` (and `.d.ts`) in those directories.

## Research (2026-11-28, in a throwaway copy of the tracked tree; no repository change)

| #   | Case                                                                                                                                                                    | Condition today                                                                                                     | `bun run typecheck`                                    | Verdict                                                                                    |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| A   | only `packages/x/src/a.mts` with a type error                                                                                                                           | skip                                                                                                                | exit 1 (the error is found)                            | Bug of issue #3: the hook and CI skip a failing typecheck                                  |
| B   | only `vite.config.ts` at the repository root (a plausible config file)                                                                                                  | run                                                                                                                 | exit 2, TS18003 (no inputs under `apps` or `packages`) | Second bug, not in the issue: the hook and CI would fail although nothing is to be checked |
| C   | only `docs/x/e.ts` (outside `include`)                                                                                                                                  | run                                                                                                                 | exit 2, TS18003                                        | same as B                                                                                  |
| D   | a pathspec that mirrors `include`: `git ls-files 'apps/*.ts' 'apps/*.tsx' 'apps/*.mts' 'apps/*.cts' 'packages/*.ts' 'packages/*.tsx' 'packages/*.mts' 'packages/*.cts'` | skip with none; run for an `.mts` under `packages`; skip for a root `.mts`; run for a nested `.ts` under `packages` | consistent with `tsc` in every case                    | Works; in a git pathspec `*` also matches across directories                               |

Accepted limits of the condition: the environment variables `GIT_GLOB_PATHSPECS` and `GIT_LITERAL_PATHSPECS` change how git reads the pathspec (an unusual setup); a TypeScript file that is tracked inside a `node_modules` directory (it needs `git add -f`) makes the condition say "run" while `tsc` excludes it (the old condition had the same defect). Not tested: the condition inside the hosted workflow run (criterion 4 does it), a symlink, a workspace with its own `tsconfig`. Checked by the cold challenger: `.d.ts` and `.d.mts` files, a path with spaces, `apps/x.ts` without a subdirectory, a deep path, `.js`-only and `.json`-only trees, upper-case extensions.

## In one minute

- Der Typecheck wird in `pre-push` und in CI übersprungen, solange Git keine TypeScript-Datei kennt. Die Bedingung hat zwei Fehler: Eine `.mts`- oder `.cts`-Datei mit Typfehler wird übersprungen (Fehler aus Issue #3). Und eine einzelne `.ts`-Datei im Wurzelverzeichnis, etwa `vite.config.ts`, startet den Typecheck, der dann mit TS18003 scheitert, weil `tsconfig.json` nur `apps` und `packages` einbezieht.
- Neu: Der Typecheck läuft genau dann, wenn Git unter `apps/` oder `packages/` eine `.ts`-, `.tsx`-, `.mts`- oder `.cts`-Datei kennt. Das ist dieselbe Menge, die `tsc` prüft. Dateien außerhalb von `apps/` und `packages/` (etwa `vite.config.ts` im Wurzelverzeichnis) prüft der Typecheck weiterhin nicht; das folgt aus `include` und bleibt so. Die Bedingung steht wörtlich gleich in `lefthook.yml` und in `.github/workflows/ci.yml`.
- Die Bedingung gehört zu `include` in `tsconfig.json`: Ändert sich `include`, muss sie mit. Das steht im Kommentar beider Dateien und in `docs/ci.md`.
- Nachweis: Die vier Fälle A bis D der Recherche laufen in einem Wegwerf-Verzeichnis mit dem echten Hook. Danach laufen zwei Wegwerf-PRs in CI: einer mit einer `.mts`-Datei mit Typfehler (der Schritt `typecheck` muss rot werden) und einer mit einer `.ts`-Datei im Wurzelverzeichnis (der Schritt muss überspringen und grün bleiben). Beide PRs werden danach geschlossen, ihre Branches gelöscht.
- Dokumente: `docs/ci.md` (zwei Stellen), `CLAUDE.md` (ein Satz) und die Constitution (Abschnitt 4, Ergänzung K5 mit einer Zeile in Abschnitt 8) nennen die neue Bedingung.
- Aus Issue #3: Befund 2 ist durch Änderung 004 schon erledigt. Befund 3 (falsche Zeilennummern in einem alten Prüfprotokoll) bleibt unverändert, weil das Protokoll Geschichte ist. Der PR schließt Issue #3, und ein Kommentar am Issue hält fest, wie die drei Befunde behandelt wurden. Ein Folge-Issue (#22) hält fest, dass das pre-commit-Muster von Biome `.mts` und `.cts` nicht abdeckt; das gehört nicht in diese Änderung.
- Unverändert: alle anderen Workflows und Hooks, `tsconfig.json`, Code.
- Bitte prüfen: der neue Constitution-Satz (K5), dass Befund 3 nicht geändert wird, und dass der Nachweis zwei Wegwerf-PRs braucht.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question                       | Answer                                                                                                                                                                     | Source                                                   | Acceptance impact      |
| --- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ---------------------- |
| 1   | How the condition reads        | The typecheck runs exactly when git tracks a `.ts`, `.tsx`, `.mts` or `.cts` file under `apps/` or `packages/`, mirroring `include` of `tsconfig.json`; fixes both defects | user answer 2026-11-28 (option "An tsconfig angleichen") | criteria 1, 2, 3       |
| 2   | Finding 2 of issue #3          | Already resolved by change 004; recorded here, no change                                                                                                                   | `docs/CONSTITUTION.md` line 25 at `44cb59e`              | none                   |
| 3   | Finding 3 of issue #3          | Not changed: the verification record is history                                                                                                                            | author's decision, confirmed by Spec approval            | none                   |
| 4   | Where the condition is written | Identically in `lefthook.yml` and `ci.yml`; described in `docs/ci.md`, `CLAUDE.md` and the constitution                                                                    | research                                                 | criteria 1, 2, 4, 5, 6 |

**Author proposals, confirmed by Spec approval** (not individually asked):

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| P1  | The pathspec is `'apps/*.ts' 'apps/*.tsx' 'apps/*.mts' 'apps/*.cts' 'packages/*.ts' 'packages/*.tsx' 'packages/*.mts' 'packages/*.cts'`; the hook line becomes `- run: test -z "$(git ls-files <pathspec>)"` and the CI test becomes `if [ -z "$(git ls-files <pathspec>)" ]; then` with the same pathspec                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| P2  | The CI message becomes "Skipped: git tracks no .ts, .tsx, .mts or .cts file under apps or packages, so there is nothing to typecheck." and the comments above the condition in both files replace the old wording ("while git tracks no TypeScript file", "when the repo has no TypeScript file yet"): they say that the condition mirrors `include` in `tsconfig.json` and must change with it                                                                                                                                                                                                                                                                                                                                                                                                                                |
| P3  | `docs/ci.md` line 48: "only when git tracks a `.ts`, `.tsx`, `.mts` or `.cts` file under `apps` or `packages` (the condition of the `pre-push` hook, which mirrors `include` in `tsconfig.json`); otherwise the step succeeds and prints why it skipped"; line 68: "Only when git tracks such a file; otherwise `tsc` fails with TS18003" with the same extension list; a sentence that the condition changes together with `include`                                                                                                                                                                                                                                                                                                                                                                                          |
| P4  | `CLAUDE.md` line 40: "It skips the typecheck while git tracks no `.ts`, `.tsx`, `.mts` or `.cts` file under `apps` or `packages`."                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| P5  | K5, constitution section 4: "skipped while git tracks no `.ts` or `.tsx` file" becomes "skipped while git tracks no `.ts`, `.tsx`, `.mts` or `.cts` file under `apps` or `packages`"; section 8 gets one row (K5) dated 2026-11-28 with the approver Lorenz Hilpert; earlier rows stay                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| P6  | The hosted proof uses two throwaway branches created through the GitHub API, `003-proof-mts` and `003-proof-root-ts` (a git ref at the head commit of the change branch, then one file through the contents API with `branch` set to the throwaway branch; the `.mts` case cannot be pushed from a clone without `--no-verify`, which rule 7 forbids, and the API creates the commits server-side). The files are exactly `packages/x/src/proof.mts` with the content `export const n: number = "x";` plus a final newline, and `proof.config.ts` at the root with the content `export const ok: number = 1;` plus a final newline (without the newline Biome's format check fails and the `check` step would fail too). Each branch gets a draft pull request to `main`, closed without a merge, and the branches are deleted |

**Open questions:** None.

**Execution agreement:** **Inherited policy:** `docs/CONSTITUTION.md` at `44cb59e`, sections 3 to 7; all rules of section 3 apply, notably: rule 12 (documentation is the final criterion), rule 14 (no ADR: the gate is not lowered or disabled), rule 17 (the review follows `lorenzh:reviewing-changes`; the report is saved as `review.md` and `## Outcome` summarises it), rule 18 (`docs/ci.md` keeps its frontmatter), rule 19 (configuration and documentation: executable observations replace tests), rule 20 (no listed boundary). Surface: native Agent tool, confirmed in changes 001 to 019 (models `sonnet`, `opus`; fresh context per worker; shared worktree; effective model self-reported). Limitation: all workers are Anthropic models, so there is no cross-provider review; author, challenger, implementer and verifier are separate contexts. Unexpected decisions: anything that changes another gate, hook or workflow step, `tsconfig.json`, or constitution text other than the K5 sentence is product behaviour: ask the Spec approver and wait; wording of the comments and of `docs/ci.md` is technical. Required human gate: Spec approval by Lorenz Hilpert; no Plan. Publication: draft PR to `main` before the Spec gate with `Closes #3`; the main session (or the verifier) comments on issue #3 with how findings 1 to 3 were handled (finding 1 fixed, finding 2 resolved by change 004, finding 3 left unchanged because the record is history); the one-task verifier delivers (including the hosted proof of criterion 4) and marks the same PR ready after the job `ci` of the head commit is green; a red `audit` job is named in the delivery report and does not block; `main` is protected (a pull request with a green `ci` and an up-to-date branch is required, no approval); the record-only commit after "ready" starts a new run that the owner waits for; if `main` moved the owner updates the branch and the agent does not; the agent never merges. If the permission layer refuses the verifier a push of a throwaway branch or a draft PR, the main session performs the hosted proof and records the limitation. Limits: 3 attempts, 3 branch cycles, 3 publication attempts; terminal failure as in the header.
**New policy answers and permanence:** K5 (proposal P5) is permanent constitution text once approved.
**Cold spec verdict:** not-ready at `27fca30` (Opus 5.5, native Agent tool, cold context; 1 blocking, 9 non-blocking findings; the research cases A to D and 11 more cases were reproduced). Resolutions:

| #   | Finding                                                             | Resolution                                                     |
| --- | ------------------------------------------------------------------- | -------------------------------------------------------------- |
| 1   | Cleanup check of criterion 4 could not pass (hidden pull refs stay) | `git ls-remote --heads` and the state of both pull requests    |
| 2   | Exact bytes and branch names of the proof files missing             | P6 gives both                                                  |
| 3   | P6's reason for the API was wrong                                   | P6 reworded: `--no-verify` is forbidden                        |
| 4   | Criterion 7 grep missed the plain wording and the old comments      | Pattern extended; P2 says the comments replace the old wording |
| 5   | Git environment variables change pathspec reading                   | Accepted and recorded                                          |
| 6   | A tracked file in `node_modules` makes hook and tsc disagree        | Accepted and recorded; the old condition had it too            |
| 7   | #3 closes with finding 3 unfixed                                    | A comment on #3 is part of the execution agreement             |
| 8   | Summary lacked the effect on files outside `apps` and `packages`    | Added                                                          |
| 9   | Header listed change 007 as an amendment                            | Corrected                                                      |
| 10  | The pre-commit Biome glob skips some extensions                     | Follow-up issue #22                                            |

**Focused spec recheck:** unused
**Gate state:** approved
**Presented version:** `4a746f9`
**Publication evidence:** draft https://github.com/lorenzh/pulk/pull/23, head `4a746f9`, target `main`, draft; `gh pr view`; 0/3 failed attempts
**Approved by:** Lorenz Hilpert on 2026-11-28, version `4a746f9`.

## Execution decisions

None.

# Context packet

## Rules in force

| Source             | Rule, verbatim                                                                                                                                                                                                                                                                                 |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.1  | Code comments, commit messages, branches, PR title, body and comments use English.                                                                                                                                                                                                             |
| Constitution §3.3  | Use Bun for install, scripts and tests. Do not use npm, pnpm or yarn.                                                                                                                                                                                                                          |
| Constitution §3.5  | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files.                                                                                           |
| Constitution §3.7  | Do not skip git hooks (`--no-verify`).                                                                                                                                                                                                                                                         |
| Constitution §3.18 | Project documents are found and written with the `managing-docs` skill where it is installed. Every Markdown document under `docs/` except `docs/specs/`, and every package `README.md`, opens with a frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10). |
| Contract           | Anything beyond the lines and sentences named in this contract is not yours to decide: stop and report it. Never write a local machine path or a company name into a file.                                                                                                                     |

## Files to read

| Path                                              | Why                            |
| ------------------------------------------------- | ------------------------------ |
| `lefthook.yml`, `.github/workflows/ci.yml`        | The condition, twice           |
| `docs/ci.md`, `CLAUDE.md`, `docs/CONSTITUTION.md` | The sentences that describe it |
| `tsconfig.json`                                   | `include`                      |

## Files this task may change

- `lefthook.yml`
- `.github/workflows/ci.yml`
- `docs/ci.md`
- `CLAUDE.md`
- `docs/CONSTITUTION.md`

**Out of bounds:** every other file, every other hook or workflow step, `tsconfig.json`.
**Workspace:** the repository root of the worktree on branch `003-typecheck-skip-condition`. Do not commit; leave edits in the working tree. Experiments happen in a throwaway copy of the tracked tree under `/tmp` (`git archive HEAD | tar -x -C <dir>`, then `git init`, add and commit, `bun install --frozen-lockfile`), never in the worktree.

## Acceptance criteria

- [ ] 1. `lefthook.yml`: only the condition line and its comment change, as P1 and P2 state; in a throwaway copy with the changed file, `bunx lefthook run pre-push --force` gives: no TypeScript file → typecheck skipped, exit 0; case A (`packages/x/src/a.mts` with `export const n: number = "x";` tracked) → typecheck runs and the hook exits non-zero; case B (a root `vite.config.ts` with a valid declaration) → skipped, exit 0; case C (`docs/x/e.ts`) → skipped, exit 0; a valid nested `packages/x/src/b.ts` → typecheck runs and exits 0; commands and outputs recorded
- [ ] 2. `.github/workflows/ci.yml`: only the comment, the condition and the message of the step `typecheck` change, as P1 and P2 state; the file parses as YAML; the step names, the `if: ${{ !cancelled() }}` conditions, triggers, permissions and every other step are unchanged (`git diff` shows only those lines); the pathspec string in `ci.yml` equals the one in `lefthook.yml` (extract both and `cmp`); the step's shell code run in a throwaway copy gives the same results for cases A to C as the hook
- [ ] 3. The pathspec equals `include` of `tsconfig.json`: `bun -e` reads `tsconfig.json` and prints `["apps","packages"]`; the pathspec names exactly these two directories and the four extensions
- [ ] 4. Hosted proof (verifier, after the push of the task commit, as P6 states): for each of the two throwaway branches a draft pull request to `main` is opened and its runs are observed. The `.mts` case: the step `typecheck` of the job `ci` concludes `failure`, the steps `check` and `test` conclude `success`. The root `.ts` case: the step `typecheck` concludes `success` and its log shows the skip message of P2; the job `ci` concludes `success`. Commands, run ids and outputs are recorded in `## Outcome`. Cleanup, always: both pull requests are closed without a merge (`gh api repos/lorenzh/pulk/pulls/<n> -q '.state+" merged="+(.merged|tostring)'` prints `closed merged=false` for both) and both branches deleted (`git ls-remote --heads origin` lists exactly `refs/heads/main` and `refs/heads/003-typecheck-skip-condition`; the hidden `refs/pull/<n>/head` refs of the closed pull requests cannot be deleted and are expected); `gh pr list --state open` shows only the pull request of the change. If a runner problem delays a run, retry once, else report not-checkable
- [ ] 5. `docs/ci.md` states the condition as P3 says (lines 48 and 68 and one sentence that it changes together with `include`); frontmatter unchanged; `Status: current` kept; one tag and one keyword each still return the file with the `managing-docs` script (`query -t`, `query -k`, `--limit 1000`)
- [ ] 6. `CLAUDE.md` line 40 and the constitution section 4 sentence are changed exactly as P4 and P5 state; section 8 gains one K5 row dated 2026-11-28 with approver Lorenz Hilpert and a short Change and Reason text that states only what K5 does; every hunk of `git diff -w --word-diff $(git merge-base HEAD origin/main) -- docs/CONSTITUTION.md` maps to the sentence, the row or Biome table re-alignment; the frontmatter of the constitution is unchanged
- [ ] 7. Documentation (constitution rule 12; the final criterion): no document outside `docs/specs/` still states the old condition: `git grep -n -E "'\*\.ts' '\*\.tsx'|no \`\.ts\` or \`\.tsx\`|\.ts. or .\.tsx|\.ts or \.tsx|no TypeScript file yet|git tracks no TypeScript file" -- . ':!docs/specs'`finds nothing except the generic sentence in`docs/code-conventions.md` line 28 ("Relative imports carry the`.ts`or`.tsx` extension", which is about imports and is correct); the generic "no TypeScript file" sentences (`CLAUDE.md` line 26, constitution line 97) are judged and may stay
- [ ] 8. `bun run fix` leaves `git diff` unchanged, `bun run check` exits 0, `bunx lefthook run pre-push --force` exits 0 in the worktree, and every relative link of the changed Markdown files resolves
- [ ] 9. Outside `docs/specs/003-typecheck-skip-condition/` only these five files changed: after `git add -A` (or on the committed head) `git diff --cached --name-status $(git merge-base HEAD origin/main) -- . ':!docs/specs/003-typecheck-skip-condition'` lists exactly `M .github/workflows/ci.yml`, `M CLAUDE.md`, `M docs/CONSTITUTION.md`, `M docs/ci.md` and `M lefthook.yml`, and `git status --porcelain --untracked-files=all -- . ':!docs/specs/003-typecheck-skip-condition'` shows no other file
- [ ] 10. After the push, the job `ci` of the head commit of the pull request is `success` (`gh pr checks <n>`, `gh run view <id> --json jobs`); recorded in `## Outcome`; a red `audit` job is named in the delivery report and does not block

## Baseline commands for this surface

**Captured at:** `44cb59e` — Merge pull request #21

| Command                                 | Can this task break it?                       | Baseline result                        |
| --------------------------------------- | --------------------------------------------- | -------------------------------------- |
| `bunx lefthook run pre-push --force`    | yes — the condition changes                   | exit 0; typecheck skipped by condition |
| `bun run check`                         | yes — Biome formats the YAML and the Markdown | exit 0                                 |
| `bun audit`                             | no — no dependency change; head gate          | exit 0                                 |
| `bun run typecheck`, `bun test` by hand | no                                            | known-red: TS18003, 0 test files       |
| the cases A to D of the research        | yes                                           | A: wrongly skipped; B, C: wrongly run  |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

The verifier writes both verdicts after independent reports exist, appends the log row, commits the five files, this task file, `log.md`, `review.md` and `pr.md`, and delivers (one-task lane), including the hosted proof.

- **Message:** `003-typecheck-skip-condition task 01: Fix the condition that skips the typecheck`

## Verify log

| Attempt | Criteria met | Baseline held | Notes |
| ------- | ------------ | ------------- | ----- |

**Verifier:** pending
**Verdict:** pending

## Task review

Pending.

## Outcome

Pending.
