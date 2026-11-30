# Task 07: Composer foot

**Origin:** plan
**Status:** ready
**Attempts:** 0 / 3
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

- [ ] Parts (AC1, D3): `hx-chat-foot` (and `--team`) > `hx-chat-foot-col`; status line `hx-chat-status[role=status]` (mark, text that shortens with an ellipsis, optional outline badge, Stop with the `stop` icon at 10px); `hx-composer` > `hx-composer-row` (attach button `+` with a `Menu` of items given by the page) and a slot for the field (Task 08 fills it; this task renders a plain `textarea.hx-composer-input` with a required label and placeholder); `hx-composer-tools` > `hx-composer-bar` with picker buttons (`hx-composer-pick` with caret, each opening a `compact` `Menu` with radio rows given by the page; on mobile model and effort share one picker whose menu has a group per setting and a foot "Done"), Send (`hx-composer-send`, primary with icon; icon-only on mobile); context meter `hx-composer-ctx[role=meter]` (`hx-meter` 120×4 with fill and the 60 % limit, value text; on mobile `--inline` with `hx-meter--sm` in the bar; none in the team variant); reply line with the quote and "×" (cancel reply); attachment chips in the field with a remove button (`close` icon at 10px). — tests; drift cases bot foot, team foot, with status, with reply and attachments, mobile.
- [ ] Actions (AC5): Stop, attach menu items, picker choices, Send (button), cancel reply and remove attachment report their action; the meter has `aria-valuenow`, min, max and a required label. — tests.
- [ ] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [ ] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [ ] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [ ] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [ ] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

<The verifier writes the settlement verdict and the task review verdict here, with commands and output, requested and effective models of implementer and verifier, and the attempt number.>
