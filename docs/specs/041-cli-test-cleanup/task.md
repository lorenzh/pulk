# Task 01: Tidy the CLI test temp directory and the write error

**Origin:** minor-lane request (issue #41, https://github.com/lorenzh/pulk/issues/41), the can-fix findings of the branch review of change 037
**Lane triage:** minor lane. One development-tool workspace (`packages/design-export`), no product code, no shared contract outside the tool, no dependency, no protocol, pairing, command approval or agent start. Not the fast path: control flow changes.
**Path:** normal (minor lane, not fast).
**Status:** approved, in implementation
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended up to change 011 (`0405d18`)
**Complexity:** low. Two local fixes with tests, in an existing workspace. The main session rates it.
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row, low)
**Routes:**

- Cold spec challenge: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort.
- Implement: Sonnet 5.5 (`sonnet`).
- One-task verifier: Opus 5.5 (`opus`).
- Branch review (rule 17): Opus 5.5 (`opus`), cold, after the verifier's commit.
- Main session: Opus 5.5.

**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. 3 task attempts, 3 branch cycles, 3 publication attempts; one packet repair and one unusable-output retry per task before the fallback route.
**Recovery:** a failed verify returns the task to a fresh implementer with the verifier's findings, up to 3 attempts; a `fix first` branch review starts a new branch cycle.
**Terminal failure:** the PR stays a draft marked incomplete, with the unmet checks listed; the main session records the state in `log.md` and reports to the owner.

## Goal

A filtered test run of `@pulk/design-export` leaves no temp directory behind, and a failed `--out` write names the output file once with its error code.

## Current state at `0405d18`

Reproduced by the main session on 2026-11-29:

1. **Temp directory.** `src/cli.test.ts:14` calls `mkdtempSync` in the body of `describe("cli read errors")`, which runs when the file loads. `afterAll` (line 16) is skipped when a name filter selects none of the block's tests, so `bun test -t parseValues` leaves one empty `design-export-cli-…` directory in the system temp directory (branch review of 037, finding 1). A probe test showed that Bun 1.4.4 also skips `beforeAll` of a block whose tests are all filtered out, and runs both hooks when one of its tests runs.
2. **Write error.** `write` (`src/cli.ts:46-49`) calls `writeFileSync` without a `catch`.
   - `tokens-css` calls it inside its `try` (`src/cli.ts:54-59`), so the error gets the input prefix plus Bun's message: `error: docs/design/tokens.json: ENOENT: no such file or directory, open '<out>'`, exit 1.
   - `render` calls it outside a `try` (`src/cli.ts:90`), so the error is Bun's bare message: `error: ENOENT: no such file or directory, open '<out>'`, by code reading (the browser path is not run here).
   - `copy` has no `--out`.

## In one minute

- Zwei Kleinigkeiten aus dem Review von 037 (#41):
  - Der Test der Kommandozeile legt seinen Temp-Ordner erst an, wenn einer seiner Tests läuft. Ein gefilterter Testlauf (`-t`) hinterlässt dann nichts mehr.
  - Kann `--out` nicht geschrieben werden, nennt die Meldung künftig die Ausgabedatei einmal und den Fehlercode: `error: <Ausgabe>: cannot write (ENOENT)`, wie die Lesefehler seit 037. Das gilt für `tokens-css` und `render`.
- Jeder Fall bekommt zuerst einen fehlschlagenden Test; der Browser wird in keinem Test gestartet.
- Unverändert: Abhängigkeiten, CI, Coverage-Ausnahmen, alle anderen Meldungen und Ausgaben.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question     | Answer                                                                                                                                                                                                                                                                                   | Source                                                | Acceptance impact |
| --- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ----------------- |
| 1   | Scope        | The two findings of issue #41                                                                                                                                                                                                                                                            | issue #41; user message 2026-11-29 ("Beginne mit 41") | criteria 1–2      |
| 2   | Message form | `<output path>: cannot write (<code>)`, the pattern of the read errors approved in change 037                                                                                                                                                                                            | issue #41, acceptance criteria; change 037, P3        | criterion 2       |
| 3   | Test for P1  | No unit test: the fix is in the test file itself; a test that runs `bun test` would serve no behaviour of the tool (rule 19). The red/green observation of criterion 1 is the failing-then-passing evidence that rule 9 asks for, by analogy to its exemption for configuration changes. | rule 9, rule 19; cold challenge 2026-11-29            | criterion 1       |

**Author proposals, confirmed by Spec approval:**

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| P1  | `src/cli.test.ts` creates the temp directory in `beforeAll` and removes it in `afterAll`; the paths are derived inside the tests or the hook.                                                                                                                                                                                                                                                                            |
| P2  | `write` in `src/cli.ts` catches the error of `writeFileSync` and throws `Error("<out>: cannot write (<code>)")`, with the code from Node's `ErrnoException` and the message as fallback when there is no code. `runTokensCss` builds the CSS inside its `try` and calls `write` after it, so the write error is not prefixed with the input path. `render` gets the same message through `write` without further change. |
| P3  | Tests, written first and seen failing (rule 9): in `src/cli.test.ts`, `tokens-css <docs/design/tokens.json resolved from import.meta.dir>  --out <tmp>/missing-dir/x.css` exits 1 with exactly `error: <tmp>/missing-dir/x.css: cannot write (ENOENT)\n`. For P1 no test is written (decision 3).                                                                                                                        |
| P4  | `packages/design-export/README.md`: the sentence about errors also names write errors of `--out` (today it covers only invalid input).                                                                                                                                                                                                                                                                                   |

**Open questions:** None.

**New policy answers and permanence:** none. Decision 3 applies rules 9 and 19 to a test-only fix for this change; it sets no general policy.

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `0405d18`, sections 3 to 7. Notably:
  - rule 9: failing-first unit test per criterion; criterion 1 is test infrastructure and uses an executable observation instead;
  - rules 11 and 12: the README is the final criterion;
  - rule 19: test what can fail; `cli.ts` and `sandbox.ts` stay out of coverage;
  - rule 20: no trust boundary is touched.
- **Surface and limitation:** native Agent tool, Anthropic models only, separate contexts.
- **Unexpected decisions:** a change to any other message, output format or file outside the list is product behaviour of the tool: ask and wait.
- **Required human gate:** Spec approval by Lorenz Hilpert.
- **Publication:**
  - A draft PR with `Closes #41` from `ccr-9773bbea-czu6mt` (harness).
  - The verifier commits; a cold branch review follows (rule 17). The main session marks the PR ready after the local gates and the review (K7), then observes CI.
  - The agent does not merge unless the owner asks.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts.

**Cold spec verdict:** ready at `5bb8399` (requested Opus 5.5, effective Opus 5.5); the leak, the write error and Bun's hook behaviour under `-t` reproduced, P1 and P2 tried on a scratch copy. Five non-blocking findings worked in: line numbers, criterion 1 (run from the root, clean before each run, exit codes ignored, red runs recorded), decision 3 for the test-free fix of P1 with rule 19 quoted, the P3 fixture resolved from `import.meta.dir`, P4 unconditional.
**Gate state:** approved
**Presented version:** `5fa3384`
**Publication evidence:** draft PR #42 (https://github.com/lorenzh/pulk/pull/42)
**Approved by:** Lorenz Hilpert, 2026-11-29 ("Spec freigegeben")

## Execution decisions

| #   | Decision                                                                              | Reason                                         | Impact            |
| --- | ------------------------------------------------------------------------------------- | ---------------------------------------------- | ----------------- |
| 1   | The branch is `ccr-9773bbea-czu6mt`; the folder is `docs/specs/041-cli-test-cleanup`. | The harness allows pushes only to that branch. | Links in `pr.md`. |

# Context packet

## Rules in force

| Source             | Rule, verbatim                                                                                                                                                                                                                          |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.5  | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files.                                    |
| Constitution §3.7  | Do not skip git hooks (`--no-verify`).                                                                                                                                                                                                  |
| Constitution §3.9  | Test-driven development: the implementer writes a failing `bun:test` unit test first for each acceptance criterion of the task, not for each function.                                                                                  |
| Constitution §3.19 | Unit tests are written for what can realistically fail. […] Not tested from the start: […] wiring, re-exports, configuration and trivial accessors […]. A test that serves no criterion and no realistic failure fails the task review. |
| Contract           | Never write a local path into a repository file. Anything beyond the listed files is not yours to decide: stop and report.                                                                                                              |

## Files to read

- `packages/design-export/src/cli.ts`, `src/cli.test.ts`
- `packages/design-export/README.md`

## Files this task may change

- `packages/design-export/src/cli.ts`
- `packages/design-export/src/cli.test.ts`
- `packages/design-export/README.md`

**Out of bounds:** everything else, including `bunfig.toml` and the dependencies. **Workspace:** the repository root; do not commit.

## Acceptance criteria

`BASE` is `$(git merge-base HEAD origin/main)`. `T` is the system temp directory (`bun -e 'console.log(require("os").tmpdir())'`).

1. From the repository root, with `rm -rf "$T"/design-export-cli-*` before each run (exit codes of the filtered runs do not count: `-t zzz` matches no test, and a partial run can miss the coverage threshold): `bun test -t parseValues` and `bun test packages/design-export/src/cli.test.ts -t zzz` leave none behind, and a plain `bun test` leaves none behind. At `BASE` the first two leave one each (red observation). The Observation record shows the red runs at `BASE` and the green runs after the fix.
2. `bun packages/design-export/src/cli.ts tokens-css docs/design/tokens.json --out <dir that does not exist>/x.css` exits 1 with standard error exactly `error: <dir that does not exist>/x.css: cannot write (ENOENT)` and a newline; the test of P3 checks this and failed before the fix. `render` reaches the same message through `write` (code reading). Without `--out`, `tokens-css` prints the same CSS as at `BASE` (`cmp` with `docs/design/tokens.css`).
3. `git diff --name-only BASE -- . ':!docs/specs/041-cli-test-cleanup'` lists only files from "Files this task may change", and `git status --porcelain` shows no untracked file outside the change folder.
4. `bun run fix` leaves `git diff` unchanged; `bun run check`, `bun run typecheck`, `bun test` (with the coverage threshold) and `bunx lefthook run pre-push --force` exit 0.
5. Documentation (final criterion): the README's sentence about errors is true for write errors of `--out` (P4).
6. After the PR is marked ready (K7), the job `ci` of its head commit is `success`; observed by delivery.

## Baseline commands for this surface

**Captured at:** `0405d18`, before Spec approval: see `log.md`, row "Baseline".

## On success

The verifier writes the Verify log, Task review and Outcome, and the log row, and commits the files of the task, this task file, `log.md` and `review.md`. The branch review appends its report to `review.md`. The main session delivers.

- **Message:** `041-cli-test-cleanup task 01: Tidy the CLI test temp directory and the write error`

## Observation record

Filled by the implementer.
