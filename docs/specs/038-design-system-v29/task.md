# Task 01: Sync design system version 29

**Origin:** minor-lane request (issue #38, https://github.com/lorenzh/pulk/issues/38)
**Path:** normal (minor lane, not fast). Two existing files change; the fast path is for additive changes only.
**Status:** spec in preparation
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended up to change 011 (`b4eca00`)
**Complexity:** low. It is a bounded copy and text update along an existing workflow (the skill `exporting-design`, workflow (b)). The main session rates it.
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row, low)
**Routes:**

- Cold spec challenge: native Agent tool / Anthropic / Opus 5.5 (`opus`, the standard tier of the low rating) / inherited effort.
- Implement: Sonnet 5.5 (`sonnet`).
- One-task verifier: Opus 5.5 (`opus`).
- Main session: Opus 5.5.

**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. 3 task attempts, 3 branch cycles, 3 publication attempts.

## Goal

`docs/design/tokens.json` and `docs/design-system.md` follow Design System version 29, in which `tokens.json` no longer contradicts the README and `bundle.css`.

## Current state at `b4eca00`

- `docs/design/` and `docs/design-system.md` follow version `1795899304-43e7` (version 28); `docs/design-system.md` line 1540 says so.
- In version 28, `tokens.json` contradicted its README and `bundle.css`, and some usage notes described the state before the update to the screens.
- On 2026-11-29 the main session fixed this in the artifact. The result is version `1795916877-a6c8` (version 29), read into a folder outside the worktree, `<v29>`. Its `project/tokens.json` has sha256 `cd0f50a8c2fc2446523bae5f8efcd3aebe3645154dd67bf524c01b4765c528b5`.
- The only changed value is type style `body`: `lineHeight` `24px` → `22px`.
- The text changes are in the `usage` of these tokens:
  - color: `border`, `state-idle`, `state-thinking`, `state-working`, `state-waiting`, `state-blocked`, `state-done`, `overlay`;
  - type: `body`;
  - spacing: `space-6`, `space-8`;
  - radius: `radius-lg`, `radius-xl`;
  - shadow: `shadow-popover`, `shadow-dialog`, plus the shadow `note`.
- `bundle.css`, the README and the component guides are unchanged in version 29.
- `bun packages/design-export/src/cli.ts tokens-css <v29>/project/tokens.json` is byte-identical to `docs/design/tokens.css` (checked 2026-11-29), so `tokens.css` does not change.
- `docs/design-system.md` takes these notes into English in five places:
  - the color table (lines 349–361, 359 for `overlay`, and the `border` row);
  - the shadow note and table (lines 376–381);
  - the type table (line 413);
  - the spacing table (lines 433–434);
  - the radius table (lines 443–444).

## In one minute

- Die Widersprüche sind im Design System behoben (Version 29). Diese Änderung holt die Fassung ins Repo, mit dem Sync-Ablauf des neuen Skills.
- Einziger geänderter Wert: Zeilenhöhe von `body` 24 → 22 px, wie im Chat und in `bundle.css`.
- Der Rest sind Nutzungshinweise:
  - die Formen der Zustands-Marken (`idle` ist ein großer grauer Punkt, kein Cursor-Strich; kein pulsierender Rahmen mehr);
  - Abstände (Chat-Nachrichten 22 px, Formularfelder 18 px, Abschnitte mit Linie);
  - der Composer hat Radius 8 und keinen Schatten;
  - wo Linien und Schatten vorkommen.
- `docs/design/tokens.json` wird Byte für Byte ersetzt. `tokens.css` bleibt gleich; der Befehl `tokens-css` hat das schon bestätigt. `docs/design-system.md` übernimmt die neuen Hinweise auf Englisch und nennt Version 29.
- Unverändert: `bundle.css`, `tokens.css`, alle Komponenten, alle anderen Dokumente.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question                  | Answer                                                                                    | Source                                                                                        | Acceptance impact |
| --- | ------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ----------------- |
| 1   | Fix in the artifact first | Yes, version 29; then copy to the repository                                              | `CLAUDE.md`, section Design; user message 2026-11-29 ("Take care of the contradiction first") | criteria 1–3      |
| 2   | Which value wins          | The README and `bundle.css` (the state of the screens): `body` 14/22, messages 22px apart | user decision 2026-11-28 ("Die screens sind aktueller")                                       | criterion 3       |

**Author proposals, confirmed by Spec approval:**

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                  |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | Follow workflow (b) of `.claude/skills/exporting-design/SKILL.md`. Copy `<v29>/project/tokens.json` byte for byte to `docs/design/tokens.json`, and run `tokens-css` into `docs/design/tokens.css`; no change is expected there.                                                                                                                                          |
| P2  | `docs/design-system.md`:<br>• replace the English usage notes of the tokens listed in "Current state" with translations of their version-29 notes;<br>• change the `body` row to `22px`;<br>• replace the version sentence in "Changing the design" by `1795916877-a6c8` (version 29).<br>Translate the notes, do not rewrite them; nothing else in the document changes. |

**Open questions:** None.

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `b4eca00`, sections 3 to 7. Notably:
  - rule 12: documentation is the final criterion;
  - rule 18: frontmatter unchanged;
  - rule 19: documentation only, so executable observations replace tests;
  - rule 20: no trust boundary.
- **Surface and limitation:** native Agent tool, Anthropic models only, separate contexts.
- **Inputs:** `<v29>` is given to the workers by the main session; no repository file names it.
- **Unexpected decisions:** any change to a value other than `body` line height, or to a file other than the two, is product behaviour: ask and wait.
- **Required human gate:** Spec approval by Lorenz Hilpert.
- **Publication:**
  - A draft PR with `Closes #38` from `ccr-9773bbea-czu6mt` (harness, as in changes 026 and 028).
  - The verifier commits. The main session marks the PR ready after the local gates and the review (K7), then observes CI.
  - The agent does not merge unless the owner asks.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts.

**Cold spec verdict:** pending.
**Gate state:** pending
**Presented version:** pending
**Publication evidence:** pending
**Approved by:** pending

## Execution decisions

| #   | Decision                                                                               | Reason                                         | Impact            |
| --- | -------------------------------------------------------------------------------------- | ---------------------------------------------- | ----------------- |
| 1   | The branch is `ccr-9773bbea-czu6mt`; the folder is `docs/specs/038-design-system-v29`. | The harness allows pushes only to that branch. | Links in `pr.md`. |

# Context packet

## Rules in force

| Source            | Rule, verbatim                                                                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.5 | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files. |
| Constitution §3.7 | Do not skip git hooks (`--no-verify`).                                                                                                                                                               |
| Contract          | Translate, do not redesign. Never write a local path into a repository file. Anything beyond the two files is not yours to decide: stop and report.                                                  |

## Files to read

- `.claude/skills/exporting-design/SKILL.md` (workflow (b))
- `docs/design-system.md`, the lines named in "Current state"
- `<v29>/project/tokens.json`

## Files this task may change

- `docs/design/tokens.json`
- `docs/design-system.md`

**Out of bounds:** everything else. **Workspace:** the repository root; do not commit.

## Acceptance criteria

`BASE` is `$(git merge-base HEAD origin/main)`.

1. `docs/design/tokens.json` is byte-identical to `<v29>/project/tokens.json` (`cmp`; sha256 as in "Current state").
2. `bun packages/design-export/src/cli.ts tokens-css docs/design/tokens.json | cmp - docs/design/tokens.css` passes, and `docs/design/tokens.css` is unchanged against `BASE`.
3. `docs/design-system.md`:
   - every token listed in "Current state" has a usage note in its table that translates its version-29 note;
   - the `body` row shows `22px`;
   - the document contains none of "cursor bar", "pulsing", "Composer, menus", "Dialog, composer" and "replaces the dividing line" (grep);
   - the version sentence names `1795916877-a6c8` (version 29);
   - `git diff -w BASE -- docs/design-system.md` shows changes only in those rows, the shadow note and the version sentence.
4. Only the two files changed outside `docs/specs/038-design-system-v29/`: `git diff --name-only BASE -- . ':!docs/specs/038-design-system-v29'`.
5. `bun run fix` leaves `git diff` unchanged; `bun run check`, `bun run typecheck` and `bun test` exit 0.
6. After the PR is marked ready (K7), the job `ci` of its head commit is `success`; observed by delivery.

## Baseline commands for this surface

**Captured at:** `b4eca00`. To be captured in preparation: `bun run check`, `bun run typecheck`, `bun test`.

## On success

The verifier writes the verdicts and the log row, and commits the two files, this task file, `log.md` and `review.md`. The main session delivers.

- **Message:** `038-design-system-v29 task 01: Sync design system version 29`

## Observation record

Filled by the implementer.
