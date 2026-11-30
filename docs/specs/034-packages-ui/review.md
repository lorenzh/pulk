# Review — cycle 3

**Branch:** 034-packages-ui **Head:** 2ede3dc89ed8004a4859cb952b4a4e1c41a283c1 (cycle 2: bcf8c74b6ffec1253c08973b7c453384a2ee17b5; cycle 1: e708b1de4bed714668afe5b62730413cb1130cc7) **Baseline:** 0d2ea41958cad6a55a9264030abc876141647dc8 (= `origin/main`, merge base)
**Scope:** cycle 1: all tasks; cycle 2: fixes and their regressions (4b0a4ad, 1126a7b, bcf8c74); cycle 3: the restored spec (ad2ce0b) and the comment-only commit 2ede3dc
**Passes:** comprehension Sonnet 5.5 (requested and effective, per the coordinator) · correctness requested Fable 5.2, effective Opus 5.5 (Fable usage limit until 2026-12-01 06:00 Europe/Berlin; fallback per Constitution section 7, limitation recorded; same model family as the authors)
**Contract:** spec approved at `e206108` (approval commit 9c383b2), with amendment K12; Execution decisions 1–11 under `## Execution decisions` since ad2ce0b

CI: no run for any reviewed head. PR #59 is a draft, and `gh run list --commit <head>` returned no runs.

## Gate re-run

Correctness ran each command once per cycle at the branch head. `bun run drift` used `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium` in the reviewer's shell only. In C1, drift ran twice, plus a third time under load (6 busy loops on 4 cores).

| Command                                                                                        | Relevance | Baseline result                   | Now                                                                                                                                                                                                                                                                                                                                                                                 | Verdict |
| ---------------------------------------------------------------------------------------------- | --------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `bun install --frozen-lockfile`                                                                | relevant  | pass (12 packages)                | C1, C2, C3: exit 0, "Checked 149 installs across 223 packages (no changes)"                                                                                                                                                                                                                                                                                                         | held    |
| `bun run check`                                                                                | relevant  | pass (189 files)                  | C1: 281 files; C2: 282; C3: 283 (including the untracked `review.md`). "No fixes applied", boundaries ok, exit 0                                                                                                                                                                                                                                                                    | held    |
| `bun run check` with `demo/styles.out.css` and `demo/reference.html` present after a drift run | relevant  | not applicable                    | C1, C2, C3: exit 0; `git status --short` shows only `review.md`                                                                                                                                                                                                                                                                                                                     | held    |
| `bun run typecheck`                                                                            | relevant  | pass                              | C1, C2, C3: exit 0                                                                                                                                                                                                                                                                                                                                                                  | held    |
| `bun test`                                                                                     | relevant  | 126 pass, 13 files, threshold met | C1, C2, C3: 221 pass, 0 fail, 35 files; All files 100.00 % functions, 99.77 % lines; thresholds 0.8 and 0.8 in `bunfig.toml` unchanged                                                                                                                                                                                                                                              | held    |
| `bun test packages/design-export`                                                              | relevant  | pass                              | C1: 56 pass, 0 fail; C3: contained in the full run                                                                                                                                                                                                                                                                                                                                  | held    |
| `bun run boundaries`                                                                           | relevant  | ok (2 workspaces, 37 files)       | C1, C2, C3: "ok (3 workspaces, 118 files)"                                                                                                                                                                                                                                                                                                                                          | held    |
| `bun audit`                                                                                    | relevant  | no vulnerabilities (50 packages)  | C1, C2, C3: "No vulnerabilities found (checked 219 packages)"                                                                                                                                                                                                                                                                                                                       | held    |
| `bun run drift`                                                                                | relevant  | not applicable (did not exist)    | C1 (×2): "564 cases, 3516 parts, 2784 parts with reduced motion, 222 focused parts; 0 differences, 0 errors", self-test ok, exit 0; under load exit 0 in 444 s. C2: "564 cases, 1992 parts, 1626 parts with reduced motion, 222 focused parts, 24 focused menu rows; 0 differences, 0 errors", exit 0, 211 s. C3: same counts, 0 differences, 0 errors, self-test ok, exit 0, 203 s | held    |
| `bun run demo` (C2)                                                                            | relevant  | not applicable                    | `http://localhost:3000/` answered 200; the `tailwindcss … --watch=always` process was still alive after 62 s; the process group was stopped by PGID                                                                                                                                                                                                                                 | held    |

The part counts fell in C2, and no own part was lost. In C1, every part had a `::before` sample, so 3516 = 2 × 1758 own parts. Since C2, a pseudo-element is sampled only when it is drawn: 1992 = 1758 + 234, and 1626 = 1392 + 234. A pseudo-element drawn on one side only is still reported as a missing part.

## Comprehension pass

Input: diff and acceptance criteria only. No gate commands or other review reports.

**Verdict (cycle 2, fresh Sonnet 5.5, diff e708b1d..1126a7b):** could not tell, for AC8 and AC10. The fix diff alone does not show the clean pass, the self-test, `compare` and its unit test, the Chromium launch, or the assertion tail of the token test.

The reviewer found the changed code readable. It named these places as unclear:

- in `drift/run.ts`: the `content: none` skip in `readStyles` for stand-ins, the exclusion of stand-ins in `ownSelector`, the error text and case filter of `readFocused`, and the explicit focus in `focusCatalogMenuRow`;
- in `styles.test.ts`: the `TokensJson` shape, the dark-side expectation and the cut-off assertion tail.

Commit 2ede3dc answers these places with comments. Correctness checked those comments in cycle 3 (finding 7). The coordinator appends the cycle-3 comprehension result for 2ede3dc.

## Correctness pass

Input: approved contract, Execution decisions, coverage, baseline, carry notes, and diff.

**Verdict:** fix. Findings 1–6 are resolved, each with proof. One comment of 2ede3dc is false (finding 7).

**Acceptance criteria.** Each was judged at C1 and holds at C3 unless a later cycle is noted.

- **AC1:** met. The package exports `.` and `./styles.css`. `docs/architecture.md` is unchanged (`git diff --quiet`). The README has frontmatter.
- **AC2:** met. `Object.keys(await import("src/index.ts"))` lists the 18 components plus `cn`. Since C2, the doc comments and the README name the omitted classes.
- **AC3:** met.
- **AC4:** met. Greps found no JSX text and no literal `aria-label`, `title`, `alt`, `placeholder` or `label` in the non-test `components/*.tsx`, and no `paraglide` or `i18n`.
- **AC5:** met since C2. Menu rows are focus-compared (finding 2).
- **AC6–AC9:** met.
- **AC10:** met since C2 (findings 1–3).
- **AC11:** met locally. The CI job `ci` has not run on the draft.
- **AC12:** met.

**Other checks.**

- **Rule 13:** the dependencies match the table, with exact pins. The frozen install passes. No dependency was added after C1.
- **Rule 20:** no secrets.
- **Carry notes:** the 5 s wait passed under load, and the drift run prints the count of focused parts (222). Neither was kept as a finding.

**Cycle 3: finding 6.** `diff <(git show e708b1d:spec.md) spec.md` shows two hunks only:

- line 206: `$V` became `e2061085ac402873a0e1888910b00c6cdbc94ff1`. This is the presented version, which the approved text names as "unchanged".
- line 212: "None." became the decisions table.

The count of the three headings (`## Approval`, `## Execution decisions`, `## Cold spec challenge`) is 3. The count of the seven agreement rows is 7. The decision rows 1–11 are the same as in bcf8c74. Resolved.

**Cycle 3: comment commit.** `git diff HEAD~1 -U0 -- packages | grep '^[+-]' | grep -v '^+++\|^---'` shows 17 added lines and no removed line, and every added line is a comment. Each comment was read against the code:

- the `readStyles` skip applies to real pseudo-elements only: true;
- `ownSelector` leaves out stand-ins: true;
- `readFocused` runs on both pages and filters by case: true;
- the token groups: true. The 82 custom properties derived from `tokens.json` equal the 82 of `tokens.css`, and `type.groups` and `type.fonts` define no custom property;
- the dark-side expectation and the `missing` assertion: true;
- the `focusCatalogMenuRow` comment: false (finding 7).

## Pre-existing, not this branch

None. The baseline was green on every gate (`baseline.md`).

## Findings

| #   | From           | Label | Finding                                                                                                                                                                                                                                                                                                                           | Evidence                                                                                                                                                                                                                                                                         | Destination                                                                                                                        |
| --- | -------------- | ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | correctness C1 | fix   | Drift compared neither the switch knob nor the checkbox check mark (both `::after` in bundle.css). **[RESOLVED C2]**                                                                                                                                                                                                              | C1 probe: knob `bg-destructive` and check mark `--destructive` gave 0 differences, exit 0. C2 probe (throwaway worktree at bcf8c74): exit 1, 18× `switch/… · switch::after · background-color`, 6× `checkbox/… · box::after · border-left-color`                                 | 03 (done in fix cycle 1)                                                                                                           |
| 2   | correctness C1 | fix   | The focus ring of menu rows was not compared; AC5 gives its proof to drift. **[RESOLVED C2]**                                                                                                                                                                                                                                     | C1 probe: `focus-visible:outline-destructive` in `menu.tsx` gave 0 differences. C2 probe: 18× `menu/… · <row>:focus · outline-color · expected oklch(0.505 0.155 261) · actual oklch(0.53 0.2 27)`                                                                               | 04 (done in fix cycle 1)                                                                                                           |
| 3   | correctness C1 | gap   | The motion of the marks was not covered. **[RESOLVED C2]**                                                                                                                                                                                                                                                                        | C1 probe: `pulk-mark-phase_1.2s` → `_9s` gave 0 differences. C2 probe: 132× `state-mark/… · mark::before · animation-duration · expected 1.2s · actual 9s`                                                                                                                       | 05 (done in fix cycle 1)                                                                                                           |
| 4   | correctness C1 | fix   | The `Menu` doc comment and the README did not name the left-out `hx-menu-field` and `hx-menu-foot`. **[RESOLVED C2]**                                                                                                                                                                                                             | `menu.tsx:189-190` and the README Menu row name both, plus `hx-menu-label`, the listbox, `hx-keys` and `hx-auth-tools`                                                                                                                                                           | 04, 06 (done in fix cycle 1)                                                                                                       |
| 5   | correctness C1 | fix   | Execution decisions read "None." although the task records held departures. **[RESOLVED C2]**                                                                                                                                                                                                                                     | Decisions 1–11 cover the departures of task 01 (biome override), task 04 (i)–(iv), task 05 (i)–(ii) and the fix cycle. No departure of a task record is missing                                                                                                                  | orchestrator                                                                                                                       |
| 6   | correctness C2 | fix   | Commit bcf8c74 deleted approved spec content. It removed the `## Execution decisions` heading, 7 execution-agreement rows, `## Cold spec challenge` and `## Approval`, and it truncated the "Unexpected decisions" cell. **[RESOLVED C3]**                                                                                        | At bcf8c74 the heading count was 0 and the row count 0 (e708b1d: 3 and 7). At 2ede3dc they are 3 and 7, and the `diff` against e708b1d differs only in `$V` and the decisions table                                                                                              | orchestrator (done in ad2ce0b)                                                                                                     |
| 7   | correctness C3 | fix   | A new comment in `focusCatalogMenuRow` (`drift/run.ts`, above `page.focus(...)`) is false. It says: "Without this focus the page has no focused element inside the menu, so ArrowDown has no menu to move in and no row gets focus". In fact, the open Radix menu already holds the focus, so the explicit focus is only a guard. | Throwaway worktree at 2ede3dc: the `page.focus` line was replaced by a log of `document.activeElement`. Drift logged `DIV role=menu inMenu=true` for all 24 menu cases, read "24 focused menu rows; 0 differences, 0 errors", printed no "no marked menu row" error and exited 0 | orchestrator (comment-only wording: the menu already has the focus on open; the explicit focus keeps the read independent of that) |

Findings are the union. After approval, respec follows the agreed decision policy and
updates Execution decisions, coverage, and tasks. It does not reopen a human gate.

## Interactions between tasks

- **Cycle 1:** the runner changes of tasks 03–05 kept every earlier case green: 564 cases, 0 differences, and the self-test named the injected deviation.
- **Cycle 2:**
  - The rewritten pseudo-element read keeps all 1758 own parts.
  - The switch knob change gives 0 differences against `.hx-switch::after`.
  - The menu-row read cannot pass with nothing read: it reads 24 rows, and a row without focus is an error.
  - `grep -rn "Task 0" packages/ui` finds nothing.
  - No new dependency was added.
  - `demo:watch` serves the page, and its watcher stays alive.
- **Cycle 3:** the comment commit changes no code, and every gate holds.

## Outcome

**Verdict:** clean
**Cycle count:** 4 of 4. The limit of 3 was raised once by the owner (Lorenz Hilpert, 2026-11-30) for the focused fourth pass below.
**Delivery disposition:** ready.

## Correction after cycle 3 (not reviewed again)

After the cycle 3 report the main session corrected the two comments the passes named: the comment of `focusCatalogMenuRow` in `packages/ui/drift/run.ts` (finding 7, false: an open menu already holds the focus, the explicit focus is a guard) and the placement of the token-group comment in `packages/ui/src/styles.test.ts` (comprehension note, unclear placement). The change is comment lines only (`git diff -U0` shows no other change). After it `bun run check`, `bun run typecheck` and `bun test` (221 pass, 0 fail) pass; `bun run drift` was not repeated, because no code changed. No fourth review cycle exists: this correction has no independent verdict. The owner decides whether it is accepted as it stands (Constitution section 7, cycle limit 3).

## Cycle 4 (focused pass on the comment correction)

**Head:** `aa6784c` **Scope:** the correction after cycle 3 (`git diff 2ede3dc..aa6784c -- packages`) and the gate table.
**Passes:** comprehension Sonnet 5.5 (requested; the Agent tool selects the model) · correctness requested Fable 5.2, effective Opus 5.5 (Fable usage limit until 2026-12-01 06:00 Europe/Berlin). Both are Anthropic models, so the cross-family rule is not met.

**Correctness verdict:** clean. The diff changes comment lines only. In a throwaway worktree the reviewer logged `document.activeElement` in all 24 menu cases: the open menu holds the focus before the explicit `page.focus`, the result is the same with that call skipped, and ArrowDown moves to the first row. The corrected comment is true. The moved comment in `styles.test.ts` sits above the array it describes and is true. Its 62 added comment lines in `drift/run.ts` were read against the code; none is false. Findings 1, 2, 3, 6 and 7 are fixed with evidence.

| Command                         | Now                                                                                     |
| ------------------------------- | --------------------------------------------------------------------------------------- |
| `bun install --frozen-lockfile` | exit 0, no changes                                                                      |
| `bun run check`                 | 283 files, no fixes, boundaries ok                                                      |
| `bun run typecheck`             | exit 0                                                                                  |
| `bun test`                      | 221 pass, 0 fail, 35 files; 100.00 % functions, 99.77 % lines                           |
| `bun run boundaries`            | ok (3 workspaces, 118 files)                                                            |
| `bun audit`                     | no vulnerabilities (219 packages)                                                       |
| `bun run drift`                 | 564 cases, 1992 parts, 222 focused, 24 menu rows; 0 differences, 0 errors; self-test ok |

**Comprehension verdict:** clear for both corrected comments. One vagueness ("even if that changes") was not counted as unclear.
**Note (not a finding):** the comment in `open()` says a status-500 load "is reported". That is true, through the error "no part rendered within 5 s"; Playwright's `goto` does not reject on HTTP 500.
**CI:** none for this head (draft pull request); the job `ci` runs when the pull request is marked ready.
