# Task 01: Close two gaps in the design documents

**Origin:** minor-lane request (issue #32, https://github.com/lorenzh/pulk/issues/32), the can-fix findings of the branch review of change 026
**Lane triage:** minor lane. Documentation only: no code, no dependency, no workflow, no constitution text and no trust boundary changes. Not the fast path: three existing files change.
**Path:** normal (minor lane, not fast).
**Status:** approved, in implementation
**Verify attempts:** 0 / 3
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

Filled by the implementer.
