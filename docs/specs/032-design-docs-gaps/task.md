# Task 01: Close two gaps in the design documents

**Origin:** minor-lane request (issue #32, https://github.com/lorenzh/pulk/issues/32), the can-fix findings of the branch review of change 026
**Lane triage:** minor lane. Documentation only: no code, no dependency, no workflow, no constitution text and no trust boundary changes. Not the fast path: three existing files change.
**Path:** normal (minor lane, not fast).
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27, amended up to change 011 (`0405d18`)
**Complexity:** low. Two bounded text additions in existing documents. The main session rates it.
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row, low)
**Routes:**

- Cold spec challenge: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort.
- Implement: Sonnet 5.5 (`sonnet`).
- One-task verifier: Opus 5.5 (`opus`).
- Main session: Opus 5.5.

**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. 3 task attempts, 3 branch cycles, 3 publication attempts; one packet repair and one unusable-output retry per task before the fallback route.
**Recovery:** a failed verify returns the task to a fresh implementer with the verifier's findings, up to 3 attempts.
**Terminal failure:** the PR stays a draft marked incomplete, with the unmet checks listed; the main session records the state in `log.md` and reports to the owner.

## Goal

A reader finds the exact format of `docs/design/tokens.css` without reading `docs/specs/`, and the example state section of `docs/screens/README.md` shows every element of its format list.

## Current state at `0405d18`

1. **`tokens.css` format.**
   - `docs/design-system.md`, section "Changing the design", step 2 (line 1537), names the generator command since change 028, but not the format.
   - `packages/design-export/README.md` (lines 44–47) says `tokens-css` writes "in the format of proposal P1 of change 026" and summarises it in one line.
   - The exact format exists only in `docs/specs/026-design-system-docs/task.md`, proposal P1 (c).
   - `bun packages/design-export/src/cli.ts tokens-css docs/design/tokens.json | cmp - docs/design/tokens.css` passes, so the generator and the committed file agree with P1 (c).
2. **Screens example.** `docs/screens/README.md` lists six elements of a state section (lines 45–50): **Artifact version**, **Issue**, **What shows**, **Transitions**, **Copy**, **Markup**. The example (lines 56–75) has the first four as labelled bullets, then the copy table and the `html` block without the labels **Copy:** and **Markup:**.

## In one minute

- Zwei Lücken aus dem Review von 026 (#32):
  - Das genaue Format von `docs/design/tokens.css` steht bisher nur in den Änderungsunterlagen von 026. Es kommt in die README von `@pulk/design-export`, dem Werkzeug, das die Datei erzeugt, und `docs/design-system.md` verweist an zwei Stellen dorthin (Schritt 2 von „Changing the design“ und die Dateiliste).
  - Das Beispiel in `docs/screens/README.md` bekommt die Labels **Copy:** und **Markup:**, die die Formatliste in derselben Datei verlangt.
- Nur Text; kein Code, keine Ausgabe ändert sich.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question               | Answer                                                                                                          | Source                                                              | Acceptance impact |
| --- | ---------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ----------------- |
| 1   | Scope                  | The two gaps of issue #32                                                                                       | issue #32; user message 2026-11-29 ("Starte issue 32")              | criteria 1–2      |
| 2   | Where the format lives | In the README of `@pulk/design-export`, next to the command that writes it; `docs/design-system.md` links to it | issue #32, proposal ("#28 may take over the generator"); change 028 | criterion 1       |
| 3   | Branch                 | `032-design-docs-gaps`, its own branch, because the harness branch carries the draft PR of change 041           | user decision 2026-11-29 ("Eigener Branch für 032")                 | publication       |

**Author proposals, confirmed by Spec approval:**

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| P1  | `packages/design-export/README.md`, the `tokens-css` item: replace "in the format of proposal P1 of change 026" and the one-line summary by the exact format of 026 P1 (c), as a nested list: encoding and whitespace, the header line, the three blocks with their selectors and the order of their entries, raw values with decoded JSON escapes, and the first lines as an example. Keep the sentences about `--out` and invalid input. |
| P2  | `docs/design-system.md`, "Changing the design", step 2: add one sentence that the format of `tokens.css` is described in the README of `@pulk/design-export`, with a relative link to `../packages/design-export/README.md`, and in the file list (line 20) so that both places point to the README.                                                                                                                                       |
| P3  | `docs/screens/README.md`, the example: put `- **Copy:**` before the table and `- **Markup:**` before the `html` block, so that the example shows all six elements in the order of the list. The table and block stay as they are, indented as Markdown needs under a list item.                                                                                                                                                            |

**Open questions:** None.

**New policy answers and permanence:** none.

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `0405d18`, sections 3 to 7. Notably:
  - rule 9: documentation only, so executable observations replace tests;
  - rule 12: documentation is the final criterion; this change is it;
  - rule 18: frontmatter unchanged;
  - rule 20: no trust boundary.
- **Surface and limitation:** native Agent tool, Anthropic models only, separate contexts.
- **Unexpected decisions:** any change beyond the three passages, or one that alters what the format says compared with 026 P1 (c), is not yours to decide: ask and wait.
- **Required human gate:** Spec approval by Lorenz Hilpert.
- **Publication:**
  - A draft PR with `Closes #32` from `032-design-docs-gaps` (decision 3).
  - The verifier commits. The main session marks the PR ready after the local gates and the review (K7), then observes CI.
  - The agent does not merge unless the owner asks.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts.

**Cold spec verdict:** ready at `1019352` (requested Opus 5.5, effective Opus 5.5); no blocking findings; N1–N5 worked in (line numbers, criterion 2 wording, criterion 1 checklist with `cmp`, decision on the code comment, second link).
**Gate state:** approved
**Presented version:** `8c97e94`
**Publication evidence:** draft PR #43 (https://github.com/lorenzh/pulk/pull/43)
**Approved by:** Lorenz Hilpert, 2026-11-29 ("Approved")

## Execution decisions

1. The code comment at `packages/design-export/src/tokens-css.ts:38` ("defined in proposal P1 of change 026") stays as is. The task is documentation only, and that comment is for developers reading the change records; it is not a finding.

# Context packet

## Rules in force

| Source            | Rule, verbatim                                                                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.5 | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files. |
| Constitution §3.7 | Do not skip git hooks (`--no-verify`).                                                                                                                                                               |
| Contract          | Describe, do not redesign: the README states the format the generator writes today. Never write a local path into a repository file.                                                                 |

## Files to read

- `docs/specs/026-design-system-docs/task.md`, proposal P1 (c) (the source of the format)
- `packages/design-export/src/tokens-css.ts` and `docs/design/tokens.css` (what the generator writes)
- `packages/design-export/README.md`, `docs/design-system.md` (section "Changing the design"), `docs/screens/README.md`

## Files this task may change

- `packages/design-export/README.md`
- `docs/design-system.md`
- `docs/screens/README.md`

**Out of bounds:** everything else. **Workspace:** the repository root of the `032-design-docs-gaps` worktree; do not commit.

## Acceptance criteria

`BASE` is `$(git merge-base HEAD origin/main)`.

1. `tokens.css` format:
   - `packages/design-export/README.md` states every point of 026 P1 (c) except the last sentence about the script, and each point agrees with `docs/design/tokens.css` and `src/tokens-css.ts`. Checklist:
     - encoding and whitespace: UTF-8, `\n` line ends, two-space indent, one blank line between blocks, one final newline, no trailing spaces;
     - the header line;
     - the three selectors;
     - colors, then shadows, in blocks 1 and 2;
     - spacing, radius (first `--radius: 0.5rem;`), then `--font-sans` and `--font-mono` in block 3;
     - raw values with decoded JSON escapes;
     - the first lines as an example;
   - `bun packages/design-export/src/cli.ts tokens-css docs/design/tokens.json | cmp - docs/design/tokens.css` exits 0, as evidence that the generator still writes that format;
   - `grep -n "proposal P1" packages/design-export/README.md` finds nothing;
   - `docs/design-system.md`, step 2 of "Changing the design", links to the README, and the link resolves.
2. `docs/screens/README.md`: the example contains the six labels `**Artifact version:**`, `**Issue:**`, `**What shows:**`, `**Transitions:**`, `**Copy:**` and `**Markup:**` in this order. The table rows and the `html` fence lines are indented two spaces under `- **Copy:**` and `- **Markup:**`, with a blank line after each label. The outer fence still opens with four backticks and `markdown` and closes with four backticks. Checkable with `sed -n '/^````markdown/,/^````$/p' docs/screens/README.md`.
3. `git diff -w BASE --stat -- . ':!docs/specs/032-design-docs-gaps'` lists only the three files; their frontmatter is unchanged (`git diff BASE` shows no change in the first `---` block of each); `git status --porcelain` shows no untracked file outside the change folder.
4. `bun run fix` leaves `git diff` unchanged; `bun run check`, `bun run typecheck` and `bun test` exit 0.
5. After the PR is marked ready (K7), the job `ci` of its head commit is `success`; observed by delivery.

## Baseline commands for this surface

**Captured at:** `0405d18`, before Spec approval: see `log.md`, row "Baseline".

## On success

The verifier writes the Verify log, Task review and Outcome, and the log row, and commits the three files, this task file, `log.md` and `review.md`. The main session delivers.

- **Message:** `032-design-docs-gaps task 01: Close two gaps in the design documents`

## Observation record

Filled by the implementer (Sonnet 5.5, `claude-sonnet-5-5`).

| Criterion | Command                                                                                                        | Result                                                                                                              |
| --------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 1         | `bun packages/design-export/src/cli.ts tokens-css docs/design/tokens.json \| cmp - docs/design/tokens.css`     | exit 0                                                                                                              |
| 1         | `grep -n "proposal P1" packages/design-export/README.md`                                                       | no match (exit 1)                                                                                                   |
| 1         | README `tokens-css` item read against the checklist and `src/tokens-css.ts`                                    | all seven points present and equal                                                                                  |
| 1         | link `../packages/design-export/README.md` in step 2 and in the file list; `test -f` from `docs/`              | resolves                                                                                                            |
| 2         | `sed -n '/^````markdown/,/^````$/p' docs/screens/README.md`                                                    | six labels in order; table and `html` fence indented two spaces; blank line after each label; outer fence unchanged |
| 3         | `git diff -w BASE --stat -- . ':!docs/specs/032-design-docs-gaps'`; frontmatter diff; `git status --porcelain` | three files only; no frontmatter change; no untracked file                                                          |
| 4         | `bun run fix` (second run leaves the diff stable), `bun run check`, `bun run typecheck`, `bun test`            | all exit 0                                                                                                          |

Judgement calls:

- The example first lines in the README are a fenced `css` block nested in the list item, closed after the two `--` lines, as 026 P1 (c) shows them.
- `bun run fix` (Biome) added a blank line between the Transitions list and `- **Copy:**` in the screens example; kept.

## Verify log

Attempt 1, 2026-11-29. Checked head `50519b9a3b9c0c89a59fedbeeb2d5e5f5bc8fded` plus the uncommitted implementation; final blobs `packages/design-export/README.md` `da920c5e4f92`, `docs/design-system.md` `5029f8994639`, `docs/screens/README.md` `ecdf44faab64` (none changed by the verifier). BASE `0405d18eaeff5aa7b8e9a96f796488e94d6a0eec` (`git merge-base HEAD origin/main`). The Observation record was not relied on; every row below was run again.

| #   | Met     | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | yes     | Each point of the README's format list compared with 026 P1 (c), `src/tokens-css.ts` and `docs/design/tokens.css`: header line (`lines` starts with it and `""`; `tokens.css` line 1, line 2 blank); block 1 `:root, [data-theme="light"] {` with `[...color.tokens, ...shadow.tokens]` light values (line 3), block 2 `[data-theme="dark"], .dark {` with dark values (line 72), `""` after each, block 3 `:root {` (line 141) with `[...spacing.tokens, ...radius.tokens]`, then `--font-sans`, `--font-mono`, `}`, joined with `\n` plus one final `\n`; 148 entry lines = 2 × (64 + 2) + 9 + 5 + 2; first block-3 radius line `--radius: 0.5rem;`; `--font-mono: "Geist Mono", …` (escapes decoded by `JSON.parse` in `cli.ts`); `grep -c ' $'` 0, no `\r`, `file` reports UTF-8, last bytes `}\n`; `writeFileSync`/`stdout.write` of a string write UTF-8. The example block equals lines 1–5 of `tokens.css`. Nothing in the README that the generator does not do; nothing of P1 (c) left out except the script sentence. `bun packages/design-export/src/cli.ts tokens-css docs/design/tokens.json \| cmp - docs/design/tokens.css` exit 0. `grep -n "proposal P1" packages/design-export/README.md` exit 1. `docs/design-system.md` links `../packages/design-export/README.md` in step 2 (line 1537) and in the file list (line 20); the target exists. |
| 2   | yes     | `sed -n '/^````markdown/,/^````$/p' docs/screens/README.md`: the six labels in order; table rows and the `html` fence lines indented two spaces under `- **Copy:**` and `- **Markup:**`, a blank line after each label; the outer fence still opens with four backticks and `markdown` and closes with four backticks (lines 56 and 79).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 3   | yes     | `git diff -w BASE --stat -- . ':!docs/specs/032-design-docs-gaps'` lists the three files (34 insertions, 6 deletions); hunks only at `docs/design-system.md` lines 20 and 1537, `docs/screens/README.md` 67–78, `packages/design-export/README.md` 44–71; the first `---` block of each file equals BASE; `git status --porcelain --untracked-files=all` shows no untracked file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 4   | yes     | First `bun run fix` reformatted the Observation record table of this file ("Fixed 1 file"; finding 1) and left the three files unchanged; a second run "No fixes applied", `git diff` byte-equal between the runs. `bun run check` exit 0 (116 files); `bun run typecheck` exit 0; `bun test` exit 0, 54 pass, 0 fail.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 5   | pending | observed at delivery after ready (K7).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

Markdown rendering checked with `Bun.markdown.html`: the nested format list, the block-3 sub-list and the `css` block (inside the last item) render as intended; the screens example stays one code block. Privacy: `git diff BASE` and the three files contain no local path (`/tmp/`, `/home/`, `/root/`, scratchpad).

Verifier corrections: none in the three files. Running `bun run fix` aligned the Observation record table (finding 1). A tried correction of finding 2 (dropping the blank lines around the `css` block) was undone by `bun run fix`, so the README is as the implementer left it.

**Verifier:** requested `opus` (native Agent tool, Anthropic, inherited effort); effective Opus 5.5 (`claude-opus-5-5`), self-reported
**Verdict:** met (criteria 1–4; 5 pending at delivery)

## Task review

| #   | Question                               | Answer | Evidence                                                                                                                                                                                                                   |
| --- | -------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Rules in force obeyed?                 | yes    | §3.5 check exit 0 and `fix` idempotent after finding 1; §3.7 hooks run at commit; contract: the README describes what the generator writes, no redesign; rule 18 frontmatter unchanged; no local path in a repository file |
| 2   | Stayed inside the surface?             | yes    | criterion 3                                                                                                                                                                                                                |
| 3   | Work finished?                         | yes    | criteria 1–4 met; 5 is observed after ready by contract                                                                                                                                                                    |
| 4   | Diff legible without author reasoning? | yes    | each hunk maps to P1, P2 or P3                                                                                                                                                                                             |

**Verdict:** clean

| Note                                                                                     | Mark      | Why                                                                             |
| ---------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------- |
| Observation record table left unformatted; the record claimed `fix` left the diff stable | fixed     | review.md finding 1; `bun run fix` aligned it                                   |
| The blank lines around the `css` block make the command list loose (paragraph spacing)   | not fixed | review.md finding 2; Biome restores the blank lines, the text renders correctly |

## Outcome

Branch review cycle 1, full report in [review.md](review.md).

**Verdict:** clean (review verdict `approve`: 0 needs fix, 0 should fix, 2 can fix, one corrected, one left because the formatter requires it)
**Cycle count:** 1 of 3
**Checked state:** head `50519b9a3b9c0c89a59fedbeeb2d5e5f5bc8fded` plus the implementation (blobs in the Verify log); committed as the task commit
**Passes:** criteria 1–4 met in attempt 1 of 3
**Head gates:** `bun run check` exit 0; `bun run typecheck` exit 0; `bun test` exit 0 (54 pass)
**Criterion 5:** pending; observed by delivery after ready (K7)
