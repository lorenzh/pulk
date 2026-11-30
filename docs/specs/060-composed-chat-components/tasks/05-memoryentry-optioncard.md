# Task 05: MemoryEntry and OptionCard

**Origin:** plan
**Status:** ready
**Attempts:** 0 / 3
**Complexity:** medium — Two components, one a radio group
**Implement tier:** standard (Opus 5.5, `opus`) · **Verify and task review tier:** standard (Opus 5.5, `opus`)
**Common packet:** [00-common.md](00-common.md) (routes, fallbacks, limits, rules verbatim, pattern, commands, commit instructions)

## Goal

MemoryEntry and OptionCard: the behaviour of AC1 rows `MemoryEntry`, `OptionCard`; AC5 `MemoryEntry`, `OptionCard` of the approved [spec](../spec.md) holds, built on the pattern of change 034 and the earlier tasks of this change.

## Spec excerpts

Read in `../spec.md`: AC1 rows `MemoryEntry`, `OptionCard`; AC5 `MemoryEntry`, `OptionCard`. Plan: `../plan.md`, section Approach (the bullets that name this task).

## Files to read

- docs/design-system.md sections MemoryEntry (1379), OptionCard (1501), Callout
- docs/design/bundle.css `hx-memory*`, `hx-options`, `hx-option*`, `hx-dot`, `hx-radio`, `hx-grid-3` rules (option disabled around 550)
- docs/screens/bots.md "Memory" and the "New bot" states

## Files this task may change

- packages/ui/src/components/{memory-entry,option-card}.tsx and their tests (new)
- packages/ui/src/index.ts
- packages/ui/demo/cases/{memory-entry,option-card}.tsx, demo/cases.ts, demo/reference/{memory-entry,option-card}.ts, demo/reference.ts

Any other path is outside the surface; a needed change elsewhere is reported, not made.

## Acceptance criteria

- [ ] `MemoryEntry` (AC1, AC5): `article.hx-memory` > head (key in mono `hx-memory-key`, `hx-state`, actions on the right) + text (`hx-memory-text`, children, inline code allowed) + optional history `ul.hx-memory-log` (lines date · who · what); a pending entry (`waiting`, "needs approval") shows Approve and Discard, which report their action; the history expands and collapses by a button with `aria-expanded`; entries stand without cards, separated by a fine line. — tests; drift cases approved, pending, history open.
- [ ] `OptionCard` (AC1, AC5): Radix RadioGroup from `radix-ui` 1.8.1 as `div.hx-options[role=radiogroup]` with `aria-labelledby`; each option `button.hx-option[role=radio][aria-checked]` with optional dot (`hx-dot`, online or offline), text (name in `<b>`, one line of side info) and `hx-radio`; a not selectable option carries `aria-disabled="true"` and stays visible with its reason; layout one column or three columns (`hx-grid-3`, stacked on mobile); at least 56px on tablet and mobile. Arrow keys move and select within the group and skip disabled options; one tab stop; the value is controlled by the page. — tests; drift cases machine choice with dots, harness in three columns with a disabled option.
- [ ] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [ ] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [ ] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [ ] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [ ] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

<The verifier writes the settlement verdict and the task review verdict here, with commands and output, requested and effective models of implementer and verifier, and the attempt number.>
