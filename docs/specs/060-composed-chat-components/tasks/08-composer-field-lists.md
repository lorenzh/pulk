# Task 08: Composer field and lists

**Origin:** plan
**Status:** done
**Attempts:** 1 / 3
**Complexity:** medium — The text logic of D9 and E1 and a combobox on a textarea
**Implement tier:** standard (Opus 5.5, `opus`) · **Verify and task review tier:** standard (Opus 5.5, `opus`)
**Common packet:** [00-common.md](00-common.md) (routes, fallbacks, limits, rules verbatim, pattern, commands, commit instructions)

## Goal

Composer field and lists: the behaviour of AC5 `Composer` (Enter, Shift+Enter, IME, `/` and `@`, choose, clear after Send); D2, D9, E1 of the approved [spec](../spec.md) holds, built on the pattern of change 034 and the earlier tasks of this change.

## Spec excerpts

Read in `../spec.md`: AC5 `Composer` (Enter, Shift+Enter, IME, `/` and `@`, choose, clear after Send); D2, D9, E1. Plan: `../plan.md`, section Approach (the bullets that name this task).

## Files to read

- spec.md AC5, D9 and Execution decision E1
- docs/design-system.md section Composer (1026) and Menu (`list`, `mention`)
- docs/screens/chat.md "Bot chat – commands and skills", "commands, typed /re", "Team chat – mentioning"
- packages/ui/src/components/composer.tsx (Task 07), menu.tsx `MenuListbox` (Task 02)

## Files this task may change

- packages/ui/src/components/composer-query.ts and composer-query.test.ts (new)
- packages/ui/src/components/composer.tsx and its tests
- packages/ui/src/index.ts
- packages/ui/demo/cases/composer.tsx, demo/reference/composer.ts

Any other path is outside the surface; a needed change elsewhere is reported, not made.

## Acceptance criteria

- [x] `composer-query.ts` (D9, E1): `findQuery(text, caret)` returns the open trigger, its start and the query when `/` or `@` stands at the start of the text, after a space or after a line break, and none once a space follows the query; `@` counts only in the team variant; `insertChoice(text, query, choice)` returns the text with the typed `/…` or `@…` replaced by the choice plus one space and the caret after it; `resolveKey(state)` maps the key, list state, Shift and IME composition to send, newline, move up, move down, choose, close or none. — unit tests: sign inside a word, several signs, caret before the sign, empty query, line break, space after the query, `@` outside a team, IME.
- [x] Field behaviour (AC5): Enter sends (reports the text) and the component then clears the field; Shift+Enter inserts a line break; Enter during an IME composition does not send; with a list open the focus stays in the field (`role=combobox`, `aria-expanded`, `aria-controls`, `aria-activedescendant`), ArrowUp and ArrowDown move the selection, Enter, Tab or a click chooses and inserts per `insertChoice`, Escape closes the list and keeps the text; typing reports the query to the page, which passes the hits (the component does not filter, D2); the key handler stays within cognitive complexity 15 by using `resolveKey`. — component tests with `user-event`.
- [x] The open `/` list (`MenuListbox` `list`, above the field, left-aligned) and `@` list (`mention`) render in the composer cases. — drift cases commands open with the first row selected, mention open.
- [x] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [x] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [x] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [x] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [x] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

### Attempt 1/3 (2026-12-01)

Implementer: requested Opus 5.5 (standard), effective `claude-opus-5-5` (self-reported). Verifier and task reviewer: requested Opus 5.5 (standard), effective `claude-opus-5-5`, fresh context, judged from the packet and the diff only.

Surface extension granted by the main session: `packages/ui/demo/matrix.ts`, only to add `composer/commands`, `composer/commands-typed` and `composer/mention` to `overlays` (the field takes Tab, so the full-page focus sweep would choose a hit and change the case). The diff of `matrix.ts` is exactly these three lines. `spec.md` changes only under `## Execution decisions` (E18 added; the other rows are only re-padded by Biome).

**Settlement verdict: pass.**

| Criterion                           | Result | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `composer-query.ts` (D9, E1)        | met    | `findQuery`, `insertChoice`, `resolveKey`; `composer-query.test.ts` covers sign inside a word, several signs, caret before the sign, empty query, line break, space after the query (also `\n`), `@` outside a team, IME (15 tests)                                                                                                                                                                                                                                                                                                                                               |
| Field behaviour (AC5, D2)           | met    | `composer.test.tsx` with `user-event`: Enter sends and clears, Send button sends and clears, Shift+Enter breaks the line, IME Enter does not send, combobox with `aria-expanded`, `aria-controls`, `aria-activedescendant`, focus stays in the field, arrows, Enter, Tab and click choose per `insertChoice`, Escape closes and keeps the text, query reported. D2: the test page passes 3 unfiltered hits for `/re` and all 3 render; the component has no filter code. `handleKeyDown` maps through `resolveKey`; Biome `noExcessiveCognitiveComplexity` (max 15, error) passes |
| Open lists in the catalog           | met    | drift cases `composer/commands` (first row selected), `composer/commands-typed`, `composer/mention`, both themes, three devices (18 frames)                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Doc comments, typed props, no text  | met    | `ComposerField` doc comment names `textarea.hx-composer-input`, `hx-menu--list`, `hx-menu--mention`, sections Composer and Menu; closed unions `ComposerFieldVariant`, `ComposerTrigger`; list name from `hits["aria-label"]` (test finds the listbox by the German prop name); `className` merged with `cn`                                                                                                                                                                                                                                                                      |
| Catalog, reference, failing drift   | met    | `/tmp/t08/05-drift-fail.txt` (exit 1, 258 differences on the three new cases); after: 0 differences; deviations recorded in the comment of `demo/reference/composer.ts` (list position by E15, row classes, combobox field)                                                                                                                                                                                                                                                                                                                                                       |
| Tests first, rule 19                | met    | `/tmp/t08/01`–`02` (module missing, then stub: 4 pass, 11 fail), `/tmp/t08/04-component-test-fail.txt` (8 pass, 12 fail; the 8 are task 07 tests); after: all pass. Three component tests were added after the code ("without onSend, Enter breaks the line", "moving the caret before the sign closes the list", "a start text with a sign opens the list"): rule 9 asks for a failing test per criterion, which both criteria have; the three guard realistic failures (task 07 compatibility, caret move, start text)                                                          |
| No `keydown` on `document`/`window` | met    | `grep -rn "addEventListener" packages/ui/src` → no output (exit 1); the handler is the textarea's React `onKeyDown`                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Gates                               | met    | below                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

Commands (run by the verifier):

- `bun run typecheck` → exit 0
- `bun test packages/ui` (coverage) → `204 pass, 0 fail` (174 after task 07 + 30 new); `composer.tsx`, `composer-query.ts` 100 % funcs, 100 % lines; all files 99.72 % funcs, 99.87 % lines; exit 0
- `bun run check` → `Checked 368 files in 2s. No fixes applied.`, `boundaries: ok (3 workspaces, 169 files)`, exit 0
- `bun run boundaries` → `boundaries: ok (3 workspaces, 169 files)`, exit 0
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` → `1086 cases, 8454 parts, 7050 parts with reduced motion, 990 focused parts, 42 focused menu rows; 0 differences, 0 errors`; `self-test named the injected deviation`; exit 0. 1086 = 1068 after task 07 + 18 new overlay frames.

Nothing green at baseline turned red. The task 07 tests are unchanged (the diff of `composer.test.tsx` only adds).

**Task review verdict: pass.** Rules 1, 5, 6, 7, 9, 13, 19 and the code conventions obeyed; edits only in the task surface plus the granted `matrix.ts` extension; work finished; diff legible. `MenuListbox` is reused, not copied. Dropping the `value` pass-through of task 07's `ComposerField` is acceptable: the API is unreleased and introduced in this change, nothing outside `packages/ui/src/components/composer*` uses `ComposerField`, the task 07 tests pass unchanged, and E18 records it (the field owns its text so that it can clear after Send).

E18, judged per detail: technical within scope: the query runs to the caret (follows from E1), choosing reports `null`, a following space is the one space of D9, Shift+Enter breaks the line with a list open (AC5 states it without a condition), Shift+Tab keeps its focus move, IME as `isComposing` or key code 229, `ComposerSend` sends the field's text (AC5 "after Send the component clears the field"), the list position (E15). Observable product behaviour for the Spec approver to confirm (not blocking, conventional and easy to change): Enter in a field holding only spaces or line breaks sends nothing and inserts nothing; no list (and no "no hits" text) opens when the page passes no hit; the arrows stop at the first and last row (no wrap); after Escape the list of that sign stays closed until the sign is gone or another sign is typed.

- Info: a start text with a sign (`defaultValue="/re"`) opens the list with the passed hits but does not report the query to the page through `onQuery` at mount (`composer.tsx`, the first `update` runs only on change or select).
- Info: `ComposerField` now has seven own props (`aria-label`, `placeholder`, `variant`, `onQuery`, `hits`, `onSend`, `className`) besides the textarea props; the code convention says "about five". A candidate for the branch review.
- Info: the consumer's `onKeyDown` runs first, but its `preventDefault` does not stop the field's own action; Escape with an open list is prevented, not stopped from propagating.
- Info: the three new overlay cases get no reduced-motion and focus sweep (as every overlay case); their focus look is the field's, already swept in the other composer cases.
