# Task 07: Composer foot

**Origin:** plan
**Status:** done
**Attempts:** 1 / 3
**Complexity:** medium — Many static parts of the composer foot with menus
**Implement tier:** standard (Opus 5.5, `opus`) · **Verify and task review tier:** standard (Opus 5.5, `opus`)
**Common packet:** [00-common.md](00-common.md) (routes, fallbacks, limits, rules verbatim, pattern, commands, commit instructions)

## Goal

Composer foot: the behaviour of AC1 row `Composer` (foot parts); AC5 `Composer` (Stop, attach, pickers, cancel reply, remove attachment) of the approved [spec](../spec.md) holds, built on the pattern of change 034 and the earlier tasks of this change.

## Spec excerpts

Read in `../spec.md`: AC1 row `Composer` (foot parts); AC5 `Composer` (Stop, attach, pickers, cancel reply, remove attachment). Plan: `../plan.md`, section Approach (the bullets that name this task).

## Files to read

- docs/design-system.md section Composer (1026), Menu (`compact`, foot), Badge
- docs/design/bundle.css `hx-chat-foot*`, `hx-chat-status*`, `hx-composer*`, `hx-meter*` rules
- docs/screens/chat.md (bot chat working, permission menu, reply with attachments, team chat, Devices: mobile composer)
- packages/ui/src/components/menu.tsx (Task 02), sidebar-item.tsx, icon.tsx

## Files this task may change

- packages/ui/src/components/composer.tsx (split into more files under the same name prefix if needed) and tests (new)
- packages/ui/src/index.ts
- packages/ui/demo/cases/composer.tsx, demo/cases.ts, demo/matrix.ts (picker menu overlay cases), demo/reference/composer.ts, demo/reference.ts

Any other path is outside the surface; a needed change elsewhere is reported, not made.

## Acceptance criteria

- [x] Parts (AC1, D3): `hx-chat-foot` (and `--team`) > `hx-chat-foot-col`; status line `hx-chat-status[role=status]` (mark, text that shortens with an ellipsis, optional outline badge, Stop with the `stop` icon at 10px); `hx-composer` > `hx-composer-row` (attach button `+` with a `Menu` of items given by the page) and a slot for the field (Task 08 fills it; this task renders a plain `textarea.hx-composer-input` with a required label and placeholder); `hx-composer-tools` > `hx-composer-bar` with picker buttons (`hx-composer-pick` with caret, each opening a `compact` `Menu` with radio rows given by the page; on mobile model and effort share one picker whose menu has a group per setting and a foot "Done"), Send (`hx-composer-send`, primary with icon; icon-only on mobile); context meter `hx-composer-ctx[role=meter]` (`hx-meter` 120×4 with fill and the 60 % limit, value text; on mobile `--inline` with `hx-meter--sm` in the bar; none in the team variant); reply line with the quote and "×" (cancel reply); attachment chips in the field with a remove button (`close` icon at 10px). — tests; drift cases bot foot, team foot, with status, with reply and attachments, mobile.
- [x] Actions (AC5): Stop, attach menu items, picker choices, Send (button), cancel reply and remove attachment report their action; the meter has `aria-valuenow`, min, max and a required label. — tests.
- [x] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [x] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [x] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [x] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [x] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

### Attempt 1/3 (2026-12-01)

Implementer: requested Opus 5.5 (standard), effective `claude-opus-5-5` (self-reported). Verifier and task reviewer: requested Opus 5.5 (standard), effective `claude-opus-5-5`, fresh context, judged from the packet and the diff only.

Surface extension granted by the main session: an additive optional prop `side` (`MenuSide`, `top` or `bottom`, default `bottom`) on `Menu` in `packages/ui/src/components/menu.tsx`, exported from `src/index.ts`, with one added test "Menu side" in `menu.test.tsx` (failing first: `/tmp/t07/menu-side-failing.txt`, 18 pass, 1 fail). The existing `Menu` tests and drift cases are unchanged (the diff of both files only adds). Recorded in E17.

**Settlement verdict: pass.**

| Criterion                           | Result | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ----------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Parts (AC1, D3)                     | met    | Exports (E17): `ComposerFoot`, `ComposerStatus`, `Composer`, `ComposerRow`, `ComposerField`, `ComposerTools`, `ComposerBar`, `ComposerHint`, `ComposerSend`, `ComposerMeter` (`composer.tsx`), `ComposerAttach`, `ComposerPicker`, `ComposerReply`, `ComposerChip` (`composer-parts.tsx`). Tests in `composer.test.tsx`, `composer-parts.test.tsx`; drift `composer/bot`, `status`, `waiting`, `reply`, `team`, `mobile`, `permission-menu`, `model-effort-menu`, `attach-menu`. Checked against `docs/screens/chat.md` subject to E15/E16 (wrapper `<div>`s dropped, `hx-grow` before Send, reply line and hint classes). |
| Actions (AC5)                       | met    | tests: Stop, attach item, picker choice, phone "Done", Send (text and icon), Cancel reply and Remove report their action; meter has `aria-valuenow`, min 0, max 100 and the page's required label                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Doc comments, typed props, no text  | met    | every component's doc comment names its `hx-` counterpart and section Composer (and Menu); closed unions (`ComposerFootVariant`, `ComposerSendVariant`, `ComposerMeterVariant`, `ComposerChipIcon`, `MenuSide`); every text and name comes from props (tests use German prop texts); the only literal is the `aria-hidden` caret "▾" of the screens; `className` merged with `cn`; `bun run check` pass                                                                                                                                                                                                                    |
| Catalog, reference, failing drift   | met    | `/tmp/t07/drift-failing.txt` (exit 1, composer parts not rendered); after: 0 differences; 9 cases × 6 frames = 54 new; deviations recorded in the comment of `demo/reference/composer.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Tests first, rule 19                | met    | `/tmp/t07/tests-failing.txt` (0 pass, 13 fail); after: all pass; each test serves a criterion                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| No `keydown` on `document`/`window` | met    | `grep -rn "addEventListener" packages/ui/src` filtered for `document`/`window` → no output                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Gates                               | met    | below                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

Commands (run by the verifier):

- `bun run typecheck` → exit 0
- `bun test packages/ui` (coverage) → `174 pass, 0 fail, 732 expect() calls`; `composer.tsx` and `composer-parts.tsx` 100 % funcs, 100 % lines; exit 0
- `bun run check` → `Checked 366 files in 2s. No fixes applied.`, `boundaries: ok (3 workspaces, 167 files)`, exit 0
- `bun run boundaries` → `boundaries: ok (3 workspaces, 167 files)`, exit 0
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` → `1068 cases, 7896 parts, 7050 parts with reduced motion, 990 focused parts, 42 focused menu rows; 0 differences, 0 errors`; `self-test named the injected deviation`; exit 0. 1068 = 1014 after Task 06 + 54 new.

Nothing green at baseline turned red.

**Task review verdict: pass.** Rules 1, 5, 6, 7, 9, 13, 19 and the code conventions obeyed; edits only in the task surface plus the granted `Menu` `side` extension; `spec.md` only under `## Execution decisions` (E16, E17); work finished; diff legible. `Button`, `Menu`, `Badge`, `Icon` and the state mark helpers (`markClassName`, `markMotion`) are imported, not copied; the cases compose `ChatAttachments` from Task 06. `ComposerField` passes other textarea props through, so Task 08 can extend the field slot additively.

- Info: `ComposerChip` repeats the class string of `ChatAttachment` (`hx-attachment`), because `ChatAttachment` has no slot for the remove icon and `chat-message-parts.tsx` is outside this task's surface; a shared base is a candidate for the branch review.
- Info: one `biome-ignore` with reason (`useSemanticElements` on the `div[role=meter]`, as the section names it).
