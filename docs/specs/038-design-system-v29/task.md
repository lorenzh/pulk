# Task 01: Sync design system version 30

**Origin:** minor-lane request (issue #38, https://github.com/lorenzh/pulk/issues/38)
**Lane triage:** minor lane. No product code, no dependency, no workflow, no constitution text and no trust boundary changes; two existing documentation files follow a newer artifact version along an existing workflow.
**Path:** normal (minor lane, not fast). Two existing files change; the fast path is for additive changes only.
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27, amended up to change 011 (`b4eca00`)
**Complexity:** low. It is a bounded copy and translation along an existing workflow (the skill `exporting-design`, workflow (b)). The main session rates it.
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row, low)
**Routes:**

- Cold spec challenge: native Agent tool / Anthropic / Opus 5.5 (`opus`, the standard tier of the low rating) / inherited effort.
- Implement: Sonnet 5.5 (`sonnet`).
- One-task verifier: Opus 5.5 (`opus`).
- Main session: Opus 5.5.

**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. 3 task attempts, 3 branch cycles, 3 publication attempts.
**Recovery and terminal failure:** a failed verify returns the task to the implementer with the verifier's findings, up to 3 attempts. After the third failure, or when a limit above is used up, the change stops in terminal failure: the main session records the state in `log.md`, leaves the draft PR open and reports to the owner. Nothing is merged.

## Goal

`docs/design/tokens.json` and `docs/design-system.md` follow Design System version 30, in which `tokens.json` and the component guides no longer contradict the README and `bundle.css`.

## Current state at `b4eca00`

- `docs/design/` and `docs/design-system.md` follow version `1795899304-43e7` (version 28); `docs/design-system.md` line 1540 says so.
- In version 28, `tokens.json` contradicted its README and `bundle.css`, some usage notes described the state before the update to the screens, and four component guides still said the composer has a shadow or that segment tabs replace selects.
- On 2026-11-29 the main session fixed this in the artifact:
  - version `1795916877-a6c8` (version 29) fixed `tokens.json`;
  - version `1795917045-e190` (version 30) fixed the guides of Dialog, Button, Select and Tabs, after the cold spec challenge found the Dialog contradiction.
- Version 30 was read into a folder outside the worktree, `<v30>`. Evidence, sha256:
  - `<v30>/project/tokens.json`: `cd0f50a8c2fc2446523bae5f8efcd3aebe3645154dd67bf524c01b4765c528b5` (same as version 29);
  - `<v30>/project/components/bundle.css`: `25bc16887e9e5e02cc591c7ce1c4e7f15fc4fbfc1fa08bcd073614fd88fe79c0`, identical to `docs/design/bundle.css`. The `bundle.css` copy step of workflow (b) is therefore a no-op.
- `tokens.json`: the only changed value is type style `body`: `lineHeight` `24px` → `22px`. The text changes are in the `usage` of these tokens:
  - color: `border`, `state-idle`, `state-thinking`, `state-working`, `state-waiting`, `state-blocked`, `state-done`, `overlay`;
  - type: `body`;
  - spacing: `space-6`, `space-8`;
  - radius: `radius-lg`, `radius-xl`;
  - shadow: `shadow-popover`, `shadow-dialog`, plus the shadow `note`.
- Guides changed in version 30 (`<v30>/project/components/<Name>/README.md`):
  - Dialog: carries the shadow `shadow-dialog`; inside the app shell the layer sits in `div.hx-shell-layer`.
  - Button: the verb-first examples are "Create bot" / "Bot erstellen" and "Approve" / "Erlauben".
  - Select: machine and harness use `OptionCard`; model, effort and permissions are choice buttons in the chat `Composer`; two or three fixed values without description (theme) use `SegmentedControl`.
  - Tabs: the segment switch is for two to four views; fixed values like the theme use `SegmentedControl`, choices with a description `OptionCard`; `hx-tabs--line` with `hx-need-tabs` filters under "Needs you" (count in `<small>`).
- The README of the design system is unchanged since version 28.
- `bun packages/design-export/src/cli.ts tokens-css <v30>/project/tokens.json` is byte-identical to `docs/design/tokens.css` (checked 2026-11-29), so `tokens.css` does not change.
- `docs/design-system.md` places that change:
  - the color table: `border` (line 327), the state rows (lines 349–359), `overlay` (line 363);
  - the shadow note and table (lines 376–381);
  - the type table, `body` (line 413);
  - the spacing table (lines 433–434);
  - the radius table (lines 443–444);
  - the component sections Button (line 753), Dialog (line 1036, the sentence at 1038), Select (line 1352), Tabs (line 1463);
  - the version sentence (line 1540).

## In one minute

- Die Widersprüche sind im Design System behoben (Version 29 für die Tokens, Version 30 für vier Komponenten-Anleitungen). Diese Änderung holt die Fassung ins Repo, mit dem Sync-Ablauf des neuen Skills.
- Einziger geänderter Wert: Zeilenhöhe von `body` 24 → 22 px, wie im Chat und in `bundle.css`.
- Der Rest sind Hinweise:
  - die Formen der Zustands-Marken: `idle` großer grauer Punkt (kein Cursor-Strich), `thinking` pendelnder kleiner Punkt, `working` Punkt, der klein und groß wird, `waiting` Raute (Freigabe oder Frage), `blocked` gedrehtes Quadrat, `done` grüner Punkt; kein pulsierender Rahmen mehr;
  - Abstände: Chat-Nachrichten 22 px, Formularfelder 18 px, Abschnitte mit Linie und 28 px Rand;
  - der Composer hat Radius 8 und keinen Schatten; Schatten tragen nur Menüs, Popover, Dialog, Command-Menü und die überlagernde Navigation;
  - Dialog: Schatten `shadow-dialog`, Ebene in `hx-shell-layer`;
  - Select und Tabs: Maschine und Harness als `OptionCard`, Modell, Effort und Rechte im Composer, Theme als `SegmentedControl`; Tabs filtern unter „Braucht dich“;
  - Button: Beispiele „Create bot“ und „Approve“.
- `docs/design/tokens.json` wird Byte für Byte ersetzt. `tokens.css` und `bundle.css` bleiben gleich (per Befehl bzw. Prüfsumme bestätigt). `docs/design-system.md` übernimmt die neuen Hinweise auf Englisch und nennt Version 30.
- Unverändert: `bundle.css`, `tokens.css`, alle anderen Dokumente.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question                  | Answer                                                                                    | Source                                                                                        | Acceptance impact |
| --- | ------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ----------------- |
| 1   | Fix in the artifact first | Yes, versions 29 and 30; then copy to the repository                                      | `CLAUDE.md`, section Design; user message 2026-11-29 ("Take care of the contradiction first") | criteria 1–3      |
| 2   | Which value wins          | The README and `bundle.css` (the state of the screens): `body` 14/22, messages 22px apart | user decision 2026-11-28 ("Die screens sind aktueller")                                       | criterion 3       |

**Author proposals, confirmed by Spec approval:**

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | Follow workflow (b) of `.claude/skills/exporting-design/SKILL.md`. Copy `<v30>/project/tokens.json` byte for byte to `docs/design/tokens.json`. The `bundle.css` copy is a no-op (same sha256). Run `tokens-css` into `docs/design/tokens.css`; no change is expected there.                                                                                                                                                                                                                                                                                                                                                              |
| P2  | `docs/design-system.md`:<br>• replace the English usage notes of the tokens listed in "Current state" with translations of their version-30 notes;<br>• change the `body` row to `22px`;<br>• bring the sections Button, Dialog, Select and Tabs in line with their version-30 guides, including their do-and-don't lines and HTML examples; in the Button example the label "Allow once" becomes "Approve";<br>• replace the version sentence in "Changing the design" by `1795917045-e190` (version 30).<br>Translate the notes, do not rewrite them; English UI words follow the language rules of the document. Nothing else changes. |

**Open questions:** None.

**New policy answers and permanence:** none. The change applies existing rules (K6, `CLAUDE.md` section Design, skill workflow (b)).

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `b4eca00`, sections 3 to 7. Notably:
  - rule 12: documentation is the final criterion;
  - rule 18: frontmatter unchanged;
  - rule 19: documentation only, so executable observations replace tests;
  - rule 20: no trust boundary.
- **Surface and limitation:** native Agent tool, Anthropic models only, separate contexts.
- **Inputs:** `<v30>` is given to the workers by the main session; no repository file names it.
- **Unexpected decisions:** any change to a value other than `body` line height, or to a file other than the two, is product behaviour: ask and wait.
- **Required human gate:** Spec approval by Lorenz Hilpert.
- **Publication:**
  - A draft PR with `Closes #38` from `ccr-9773bbea-czu6mt` (harness, as in changes 026 and 028).
  - The verifier commits. The main session marks the PR ready after the local gates and the review (K7), then observes CI.
  - The agent does not merge unless the owner asks.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts.

**Cold spec verdict:** not-ready at `c0b4e0f` (requested Opus 5.5, effective Opus 5.5). Blocking: the Dialog guide still said the composer has a shadow, and the commit message lacked the artifact version. Both resolved: version 30 fixes the guides, the message names the version. Non-blocking findings (line numbers, case-insensitive grep, table realignment, `bundle.css` evidence, missing contract items, untracked files, the German summary) are worked in. Focused recheck at `0bbfbf8` (Opus 5.5): ready; all claims of "Current state" reproduced; two non-blocking findings worked in (the stale Select and Tabs advice added to the grep list; the Button example label named).
**Gate state:** approved
**Presented version:** `4aeddc4`
**Publication evidence:** draft PR #39 (https://github.com/lorenzh/pulk/pull/39)
**Approved by:** Lorenz Hilpert, 2026-11-29 ("Freigegeben")

## Execution decisions

| #   | Decision                                                                               | Reason                                                                                                              | Impact            |
| --- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------- |
| 1   | The branch is `ccr-9773bbea-czu6mt`; the folder is `docs/specs/038-design-system-v29`. | The harness allows pushes only to that branch.                                                                      | Links in `pr.md`. |
| 2   | The target is version 30, the folder keeps the name `038-design-system-v29`.           | The challenge found a guide contradiction that version 30 fixes; renaming the folder would break the issue's links. | None.             |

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
- `<v30>/project/tokens.json`
- `<v30>/project/components/{Button,Dialog,Select,Tabs}/README.md`

## Files this task may change

- `docs/design/tokens.json`
- `docs/design-system.md`

**Out of bounds:** everything else. **Workspace:** the repository root; do not commit.

## Acceptance criteria

`BASE` is `$(git merge-base HEAD origin/main)`.

1. `docs/design/tokens.json` is byte-identical to `<v30>/project/tokens.json` (`cmp`; sha256 as in "Current state"), and `docs/design/bundle.css` is byte-identical to `<v30>/project/components/bundle.css` and unchanged against `BASE`.
2. `bun packages/design-export/src/cli.ts tokens-css docs/design/tokens.json | cmp - docs/design/tokens.css` passes, and `docs/design/tokens.css` is unchanged against `BASE`.
3. `docs/design-system.md`:
   - every token listed in "Current state" has a usage note in its table that translates its version-30 note;
   - the `body` row shows `22px`;
   - the sections Button, Dialog, Select and Tabs say what their version-30 guides say: Dialog names `shadow-dialog` and `hx-shell-layer`; Button names "Create bot" and "Approve"; Select names `OptionCard`, `Composer` and `SegmentedControl`; Tabs names `SegmentedControl`, `OptionCard` and `hx-need-tabs`;
   - `grep -inF` finds none of "cursor bar", "pulsing", "Composer, menus", "Dialog, composer", "replaces the dividing line", "besides the composer", "Allow once", "instead of a `Select`", "machine, harness, model of a harness" and "(effort, model, machine)" in the document;
   - the version sentence names `1795917045-e190` (version 30);
   - `git diff -w BASE -- docs/design-system.md` shows changes only in those rows, the shadow note, those four sections and the version sentence; separator and header lines of a changed table may change only by realignment.
4. Only the two files changed outside `docs/specs/038-design-system-v29/`: `git diff --name-only BASE -- . ':!docs/specs/038-design-system-v29'` lists exactly them, and `git status --porcelain` shows no untracked file outside the change folder.
5. `bun run fix` leaves `git diff` unchanged; `bun run check`, `bun run typecheck` and `bun test` exit 0.
6. After the PR is marked ready (K7), the job `ci` of its head commit is `success`; observed by delivery.

## Baseline commands for this surface

**Captured at:** `b4eca00`, before Spec approval: see `log.md`, row "Baseline".

## On success

The verifier writes the verdicts and the log row, and commits the two files, this task file, `log.md` and `review.md`. The main session delivers.

- **Message:** `038-design-system-v29 task 01: Sync design system version 30 (1795917045-e190)`

## Observation record

- P1: `cp` of version-30 `tokens.json`; `tokens-css ... --out docs/design/tokens.css` left `tokens.css` unchanged in git.
- Criterion 1: `cmp docs/design/tokens.json <v30>/project/tokens.json` passes, sha256 `cd0f50a8...28b5`; `cmp` of `bundle.css` against `<v30>/project/components/bundle.css` passes; `git diff BASE -- docs/design/bundle.css` empty.
- Criterion 2: `tokens-css docs/design/tokens.json | cmp - docs/design/tokens.css` passes; `tokens.css` unchanged against BASE.
- Criterion 3: all 15 listed tokens plus the shadow note translated; `body` row `22px`; Button, Dialog, Select, Tabs sections updated (names `Approve`, `shadow-dialog`, `hx-shell-layer`, `OptionCard`, `Composer`, `SegmentedControl`, `hx-need-tabs`); `grep -inF` for the ten stale phrases finds nothing; version sentence names `1795917045-e190` (version 30); `git diff -w BASE` shows only those rows, the shadow note, the four sections, the version sentence and realigned separator lines.
- Criterion 4: `git diff --name-only BASE -- . ':!docs/specs/038-design-system-v29'` lists exactly `docs/design-system.md` and `docs/design/tokens.json`; `git status --porcelain` shows no untracked file.
- Criterion 5: `bun run fix` leaves the diff unchanged (second run: no fixes); `bun run check`, `bun run typecheck` exit 0; `bun test`: 44 pass, 0 fail.
- Judgement calls: (1) the Tabs segment HTML example used aria-label "Effort" (Low/Medium/High), which contradicts the new guide (effort is in the Composer); replaced by a neutral two-view segment, "Status" with Open / Done. (2) The guide's Button, Dialog, Select and Tabs wording was translated; the Select and Tabs do-and-don't lines were rewritten from the new guide bullets. (3) The `space-8` and `space-6` notes widened the spacing table, so Biome realigned that table's separator line. (4) The state table in "Bot states" already had the version-30 marks; left untouched.

## Verify log

Attempt 1, 2026-11-29. Checked head `1c4b9249352612eadbf0bd23e115e73d695708ba` plus the uncommitted implementation, then two verifier corrections (below); final blobs `docs/design-system.md` `706d294487e1`, `docs/design/tokens.json` `e851ce72ec3a`. BASE `b4eca0059f3a7f769189aecc87928b647f93ba87` after `git fetch origin main`. `<v30>` read as data.

| #   | Met     | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | yes     | `cmp docs/design/tokens.json <v30>/project/tokens.json` exit 0, sha256 `cd0f50a8c2fc2446523bae5f8efcd3aebe3645154dd67bf524c01b4765c528b5`; `cmp docs/design/bundle.css <v30>/project/components/bundle.css` exit 0; `git diff --quiet BASE -- docs/design/bundle.css docs/design/tokens.css` exit 0.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2   | yes     | `bun packages/design-export/src/cli.ts tokens-css docs/design/tokens.json \| cmp - docs/design/tokens.css` exit 0; `tokens.css` unchanged against BASE (same command as criterion 1).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 3   | yes     | `git diff -U0 BASE -- docs/design/tokens.json` lists exactly the 15 usages, the shadow `note` and `lineHeight` 24px → 22px of "Current state". Each English note compared with its German version-30 usage: same content, no addition, no omission (after correction 1). `body` row `22px`. Sections compared line by line with `<v30>/project/components/{Button,Dialog,Select,Tabs}/README.md`: Dialog names `shadow-dialog` and `div.hx-shell-layer`; Button "Create bot" / "Approve" in the sentence and the example; Select names `OptionCard`, `Composer`, `SegmentedControl`; Tabs names `SegmentedControl`, `OptionCard`, `hx-need-tabs` and "two to four views". `grep -icF` of the ten stale phrases: 0 each. Version sentence names `1795917045-e190` (version 30). `git diff -w BASE -- docs/design-system.md`: 52 changed lines, all in the listed rows, the shadow note, the four sections, the version sentence and the separator lines of the color, shadow and spacing tables. |
| 4   | yes     | `git diff --name-only BASE -- . ':!docs/specs/038-design-system-v29'` → `docs/design-system.md`, `docs/design/tokens.json`; `git status --porcelain` shows no untracked file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 5   | yes     | `bun run fix` run twice after the corrections, `git diff` byte-equal between runs; `bun run check` exit 0 (107 files, no fixes); `bun run typecheck` exit 0; `bun test` exit 0, 44 pass, 0 fail.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 6   | pending | observed at delivery after ready (K7).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

Verifier corrections, inside the two allowed files:

1. `state-idle` row: "Mark for the state idle" → "Mark for idle". Version 30 dropped "Zustand" ("Marke für idle"), and the other state rows read "Mark for thinking", "Mark for working".
2. Tabs segment example (implementer judgement call 1): "Status" with Open / Done → "View" with Overview / Workspace. The old "Effort" example contradicts version 30 and had to go, but Open / Done is not in the guide, reuses the fixed bot-state word "done", and is a filter, which version 30 gives to line tabs with `hx-need-tabs`. The guide names Overview / Workspace ("Übersicht / Workspace") as views of the same thing; the segment form shows the same two views.

Not changed: the Select example (a "Model" select depending on the harness) stays, because the version-30 guide keeps "the model depends on the harness" as its dependent-list example. The Dialog line on `hx-popover` and the do-and-don't lines of Button and Dialog are unchanged from BASE.

Privacy: no local path (`/tmp/`, `/home/`, `/root/`) in the two files.

**Verifier:** requested `opus` (native Agent tool, Anthropic, inherited effort); effective Opus 5.5 (`claude-opus-5-5`), self-reported
**Verdict:** met (criteria 1–5; 6 pending at delivery)

## Task review

| #   | Question                               | Answer | Evidence                                                                                                                                                        |
| --- | -------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Rules in force obeyed?                 | yes    | §3.5 check exit 0, `fix` idempotent; §3.7 hooks run at commit; contract: translated, not redesigned (after two corrections); no local path in a repository file |
| 2   | Stayed inside the surface?             | yes    | criterion 4                                                                                                                                                     |
| 3   | Work finished?                         | yes    | criteria 1–5 met; 6 is observed after ready by contract                                                                                                         |
| 4   | Diff legible without author reasoning? | yes    | every changed line maps to a token usage or guide sentence of version 30                                                                                        |

**Verdict:** clean

| Note                                                       | Mark  | Why                                        |
| ---------------------------------------------------------- | ----- | ------------------------------------------ |
| `state-idle` note kept "the state" that version 30 dropped | fixed | review.md finding 1, verifier correction 1 |
| Tabs segment example invented Open / Done                  | fixed | review.md finding 2, verifier correction 2 |

## Outcome

Branch review cycle 1, full report in [review.md](review.md).

**Verdict:** clean (review verdict `approve`: 0 needs fix, 0 should fix, 2 can fix, both corrected by the verifier)
**Cycle count:** 1 of 3
**Checked state:** head `1c4b9249352612eadbf0bd23e115e73d695708ba` plus the implementation and the two corrections (blobs in the Verify log); committed as the task commit
**Passes:** criteria 1–5 met in attempt 1 of 3
**Head gates:** `bun run check` exit 0; `bun run typecheck` exit 0; `bun test` exit 0 (44 pass)
**Criterion 6:** pending; observed by delivery after ready (K7)
