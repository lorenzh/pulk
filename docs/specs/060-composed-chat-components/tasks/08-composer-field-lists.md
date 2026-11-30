# Task 08: Composer field and lists

**Origin:** plan
**Status:** ready
**Attempts:** 0 / 3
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

- [ ] `composer-query.ts` (D9, E1): `findQuery(text, caret)` returns the open trigger, its start and the query when `/` or `@` stands at the start of the text, after a space or after a line break, and none once a space follows the query; `@` counts only in the team variant; `insertChoice(text, query, choice)` returns the text with the typed `/…` or `@…` replaced by the choice plus one space and the caret after it; `resolveKey(state)` maps the key, list state, Shift and IME composition to send, newline, move up, move down, choose, close or none. — unit tests: sign inside a word, several signs, caret before the sign, empty query, line break, space after the query, `@` outside a team, IME.
- [ ] Field behaviour (AC5): Enter sends (reports the text) and the component then clears the field; Shift+Enter inserts a line break; Enter during an IME composition does not send; with a list open the focus stays in the field (`role=combobox`, `aria-expanded`, `aria-controls`, `aria-activedescendant`), ArrowUp and ArrowDown move the selection, Enter, Tab or a click chooses and inserts per `insertChoice`, Escape closes the list and keeps the text; typing reports the query to the page, which passes the hits (the component does not filter, D2); the key handler stays within cognitive complexity 15 by using `resolveKey`. — component tests with `user-event`.
- [ ] The open `/` list (`MenuListbox` `list`, above the field, left-aligned) and `@` list (`mention`) render in the composer cases. — drift cases commands open with the first row selected, mention open.
- [ ] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [ ] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [ ] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [ ] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [ ] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

<The verifier writes the settlement verdict and the task review verdict here, with commands and output, requested and effective models of implementer and verifier, and the attempt number.>
