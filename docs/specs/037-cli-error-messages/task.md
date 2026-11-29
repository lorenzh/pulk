# Task 01: Sharpen three error messages of the design export CLI

**Origin:** minor-lane request (issue #37, https://github.com/lorenzh/pulk/issues/37), the can-fix findings of the branch review of change 028
**Lane triage:** minor lane. One development-tool workspace (`packages/design-export`), no product code, no dependency, no protocol, pairing, command approval or agent start, no shared contract outside the tool. Not the fast path: control flow changes.
**Path:** normal (minor lane, not fast).
**Status:** approved, in implementation
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended up to change 011 (`a4d4611`)
**Complexity:** low. Three local fixes with a unit test each, in an existing workspace. The main session rates it.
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

Every error of `@pulk/design-export` named in issue #37 names the input file and the cause once, and the package README says so.

## Current state at `a4d4611`

Reproduced by the main session on 2026-11-29:

1. **`render`, `renderVals()` returns `undefined`.** `src/sandbox.ts:42` returns `JSON.stringify(...)`, which is `undefined` for an `undefined` value, although `SandboxResult.json` is typed `string` (`src/sandbox.ts:12`). `src/cli.ts:68` then calls `JSON.parse(undefined)`, which throws before the check at `src/cli.ts:69-70`. The output is `error: JSON Parse error: Unexpected identifier "undefined"`: no file, no cause.
2. **`copy`, numeric entity outside the Unicode range.** `src/copy.ts:16` and `:18` call `String.fromCodePoint` without a range check. `copy` on `<p>a &#99999999; b</p>` prints `error: Arguments contain a value that is out of range of code points` and exits 1, without the file.
3. **Unreadable input.** `readInput` (`src/cli.ts:41`) prefixes the path and appends Bun's error message, which names the path again (`open '<path>'`). The `catch` in `runTokensCss` (`src/cli.ts:57`) prefixes it a third time: `error: <path>: <path>: cannot read: ENOENT: no such file or directory, open '<path>'`. `render` and `copy` on a missing file name it twice for the same reason.
4. **Record note.** The trial record of 028 says "10, 11 and 7 rows" where the data rows are 9, 10 and 7. The 028 verify log (task.md, criterion 7) and `review.md` (finding 4) already record the correct counts.

`src/cli.ts` and `src/sandbox.ts` are left out of coverage as wiring (`bunfig.toml`). The README says every command "exits 1 with a message that names the file and the cause on invalid input" (`packages/design-export/README.md`, after the command list); cases 1 to 3 break that sentence.

## In one minute

- Drei Fehlermeldungen von `@pulk/design-export` werden klar, wie im Review von 028 gefunden (#37):
  - `render`: Gibt `renderVals()` nichts zurück, heißt es künftig `<Datei>: renderVals() did not return an object` statt eines JSON-Parse-Fehlers.
  - `copy`: Eine Zahl-Entity außerhalb von Unicode (`&#99999999;`) bricht nicht mehr ab, sondern bleibt als Text stehen, wie unbekannte benannte Entities schon heute.
  - Nicht lesbare Datei (alle drei Befehle): Die Meldung nennt den Pfad nur noch einmal und den Fehlercode, z. B. `error: <Pfad>: cannot read (ENOENT)`. Bisher nannte Bun den Pfad zusätzlich selbst, bei `tokens-css` stand er dreimal da.
- Jeder Fall bekommt zuerst einen fehlschlagenden Test.
- Die Zeilenzahlen im Probe-Protokoll von 028 werden nicht nachträglich geändert; die richtigen Zahlen stehen dort schon im Prüfprotokoll und im Review.
- Unverändert: Abhängigkeiten, CI, Coverage-Ausnahmen, alle anderen Befehle und Ausgaben.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question                         | Answer                                                                                          | Source                                                | Acceptance impact |
| --- | -------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ----------------- |
| 1   | Scope                            | The three findings of issue #37; the record note needs no file change                           | issue #37; user message 2026-11-29 ("Beginne mit 37") | criteria 1–4      |
| 2   | `copy` on an out-of-range entity | Keep the entity as text (the first option the issue allows), like an unknown named entity today | issue #37, acceptance criteria; `src/copy.ts:19`      | criterion 2       |

**Author proposals, confirmed by Spec approval:**

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | `src/serialize-values.ts` gets `parseValues(json: string \| undefined)`. It returns the values when `json` is a string that parses to a value the existing `valuesSchema` accepts, and otherwise throws `Error("renderVals() did not return an object")`; a `JSON.parse` failure is caught and reported the same way. `SandboxResult.json` becomes `string \| undefined`. `src/cli.ts` calls `parseValues` and prefixes the input path, as it does for the other errors. `src/index.ts` exports `parseValues`. |
| P2  | `decode` in `src/copy.ts` keeps a numeric entity (decimal or hex) whose value is above `0x10FFFF` unchanged as text. Valid entities decode as before.                                                                                                                                                                                                                                                                                                                                                          |
| P3  | `readInput` in `src/cli.ts` reports a read error as `<path>: cannot read (<code>)`, with the error code from Node's `ErrnoException` (`ENOENT`, `EACCES`, `EISDIR` …), and falls back to the message only when there is no code. `runTokensCss` reads the input before its `try`, so the prefix is not added again; JSON and schema errors keep their one prefix. This also shortens the read errors of `render` and `copy` to one path.                                                                       |
| P4  | Tests: a unit test per proposal, written first and seen failing (rule 9). P1 and P2 in `src/serialize-values.test.ts` and `src/copy.test.ts`. P3 is observable only through the CLI: a new `src/cli.test.ts` runs the CLI with `Bun.spawnSync([process.execPath, <cli.ts resolved from import.meta.dir>, …])`, so the working directory does not matter, for `tokens-css` and `copy` on a missing file, and checks exit code 1 and the message. No test starts the browser.                                    |
| P5  | `packages/design-export/README.md`: the `copy` item says that a numeric entity outside Unicode stays as text; the export list names `parseValues`. Frontmatter unchanged except where rule 18 requires.                                                                                                                                                                                                                                                                                                        |

**Open questions:** None.

**New policy answers and permanence:** none.

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `a4d4611`, sections 3 to 7. Notably:
  - rule 9: failing-first unit test per criterion;
  - rule 11 and 12: the README is the final criterion;
  - rule 19: test what can fail; `cli.ts` and `sandbox.ts` stay out of coverage;
  - rule 20: no trust boundary is touched; the sandbox settings do not change.
- **Surface and limitation:** native Agent tool, Anthropic models only, separate contexts.
- **Unexpected decisions:** a change to any other message, output format or file outside the list is product behaviour of the tool: ask and wait.
- **Required human gate:** Spec approval by Lorenz Hilpert.
- **Publication:**
  - A draft PR with `Closes #37` from `ccr-9773bbea-czu6mt` (harness).
  - The verifier commits; a cold branch review follows (rule 17). The main session marks the PR ready after the local gates and the review (K7), then observes CI.
  - The agent does not merge unless the owner asks.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts.

**Cold spec verdict:** not-ready at `be82e1d` (requested Opus 5.5, effective Opus 5.5). Blocking: criterion 3 could not pass, because Bun's read error names the path itself. Resolved by P3 (error code instead of the message) and the reworded criterion 3. Non-blocking: `parseValues("null")` added to criterion 1; the spawn test resolves the CLI from `import.meta.dir` with `process.execPath`; lone surrogates and `&#0;` decode without throwing and are accepted as they are; a Recovery line added. Focused recheck at `9317b20` (Opus 5.5): ready; P3 tried on a scratch copy gave the exact expected message for `tokens-css` and `copy`; two nits worked in (the surrogate note moved to criterion 2; the one-prefix check marked as a regression guard).
**Gate state:** approved
**Presented version:** `c977eb6`
**Publication evidence:** draft PR #40 (https://github.com/lorenzh/pulk/pull/40)
**Approved by:** Lorenz Hilpert, 2026-11-29 ("Approved")

## Execution decisions

| #   | Decision                                                                                | Reason                                         | Impact            |
| --- | --------------------------------------------------------------------------------------- | ---------------------------------------------- | ----------------- |
| 1   | The branch is `ccr-9773bbea-czu6mt`; the folder is `docs/specs/037-cli-error-messages`. | The harness allows pushes only to that branch. | Links in `pr.md`. |

# Context packet

## Rules in force

| Source            | Rule, verbatim                                                                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.5 | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files. |
| Constitution §3.7 | Do not skip git hooks (`--no-verify`).                                                                                                                                                               |
| Constitution §3.9 | Test-driven development: the implementer writes a failing `bun:test` unit test first for each acceptance criterion of the task, not for each function.                                               |
| Contract          | Never write a local path into a repository file. Anything beyond the listed files is not yours to decide: stop and report.                                                                           |

## Files to read

- `packages/design-export/src/cli.ts`, `src/copy.ts`, `src/serialize-values.ts`, `src/sandbox.ts` (lines 12 and 36–44), `src/index.ts`
- `packages/design-export/src/copy.test.ts`, `src/serialize-values.test.ts`
- `packages/design-export/README.md`
- `bunfig.toml`

## Files this task may change

- `packages/design-export/src/cli.ts`
- `packages/design-export/src/copy.ts`, `src/copy.test.ts`
- `packages/design-export/src/serialize-values.ts`, `src/serialize-values.test.ts`
- `packages/design-export/src/sandbox.ts` (the type of `SandboxResult.json` only)
- `packages/design-export/src/index.ts`
- `packages/design-export/src/cli.test.ts` (new)
- `packages/design-export/README.md`

**Out of bounds:** everything else, including `bunfig.toml`, the dependencies and the records of change 028. **Workspace:** the repository root; do not commit.

## Acceptance criteria

`BASE` is `$(git merge-base HEAD origin/main)`.

1. `parseValues(undefined)`, `parseValues("undefined")`, `parseValues("null")`, `parseValues("[1]")` and `parseValues("not json")` throw an error whose message is `renderVals() did not return an object`; `parseValues('{"a":1}')` returns `{ a: 1 }`. `src/cli.ts` reports it as `error: <input>: renderVals() did not return an object` (code reading; the browser path is not run in tests).
2. `listCopy("<p>a &#99999999; b &#x110000; c &#x2192;</p>")` returns `["a &#99999999; b &#x110000; c →"]` without throwing. Lone surrogates and `&#0;` are out of scope: they decode without throwing.
3. `tokens-css` and `copy` on a missing file exit 1, and standard error is exactly `error: <path>: cannot read (ENOENT)` followed by a newline: the path once. An invalid `tokens.json` still fails with its Zod path, once prefixed.
4. Each of criteria 1–3 has a test that failed before the fix and passes after it; the Observation record shows both runs. The check that an invalid `tokens.json` keeps one prefix already passes today and is a regression guard, not a failing-first test.
5. `git diff --name-only BASE -- . ':!docs/specs/037-cli-error-messages'` lists only files from "Files this task may change", and `git status --porcelain` shows no untracked file outside them and the change folder.
6. `bun run fix` leaves `git diff` unchanged; `bun run check`, `bun run typecheck` and `bun test` (with the coverage threshold) exit 0; `bunx lefthook run pre-push --force` exits 0.
7. Documentation (final criterion): the README states P5, and its sentence about errors naming the file and the cause is true for the three cases.
8. After the PR is marked ready (K7), the job `ci` of its head commit is `success`; observed by delivery.

## Baseline commands for this surface

**Captured at:** `a4d4611`, before Spec approval: see `log.md`, row "Baseline".

## On success

The verifier writes the Verify log, Task review and Outcome, and the log row, and commits the files of the task, this task file, `log.md` and `review.md`. The branch review appends its report to `review.md`. The main session delivers.

- **Message:** `037-cli-error-messages task 01: Sharpen three error messages of the design export CLI`

## Observation record

Filled by the implementer.
