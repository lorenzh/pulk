# Task 05: MemoryEntry and OptionCard

**Origin:** plan
**Status:** done
**Attempts:** 1 / 3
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

- [x] `MemoryEntry` (AC1, AC5): `article.hx-memory` > head (key in mono `hx-memory-key`, `hx-state`, actions on the right) + text (`hx-memory-text`, children, inline code allowed) + optional history `ul.hx-memory-log` (lines date · who · what); a pending entry (`waiting`, "needs approval") shows Approve and Discard, which report their action; the history expands and collapses by a button with `aria-expanded`; entries stand without cards, separated by a fine line. — tests; drift cases approved, pending, history open.
- [x] `OptionCard` (AC1, AC5): Radix RadioGroup from `radix-ui` 1.8.1 as `div.hx-options[role=radiogroup]` with `aria-labelledby`; each option `button.hx-option[role=radio][aria-checked]` with optional dot (`hx-dot`, online or offline), text (name in `<b>`, one line of side info) and `hx-radio`; a not selectable option carries `aria-disabled="true"` and stays visible with its reason; layout one column or three columns (`hx-grid-3`, stacked on mobile); at least 56px on tablet and mobile. Arrow keys move and select within the group and skip disabled options; one tab stop; the value is controlled by the page. — tests; drift cases machine choice with dots, harness in three columns with a disabled option.
- [x] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [x] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [x] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [x] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [x] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

### Attempt 1/3 (2026-12-01)

Implementer: requested Opus 5.5 (standard), effective `claude-opus-5-5` (self-reported). Verifier and task reviewer: requested Opus 5.5 (standard), effective `claude-opus-5-5`, fresh context, judged from the packet and the diff only.

**Settlement verdict: pass.**

| Criterion                               | Result | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MemoryEntry` (AC1, AC5)                | met    | tests "an approved entry shows its key, its text with inline code and only the history button", "a pending entry shows the waiting state, and Approve and Discard report their action" (`onDecide` approve, discard), "the history button expands and collapses … by click, Enter and Space" (`aria-expanded`, `aria-controls` names the list, lines date · who · what), "the history may start expanded"; drift `memory-entry/pending`, `approved`, `history-open`, `list` (fine line between entries)                      |
| `OptionCard` (AC1, AC5)                 | met    | Radix RadioGroup (`radix-ui` 1.8.1) as the plan names; tests: radiogroup named by `aria-labelledby`, radios with `aria-checked`, name in `<b>`; disabled option visible with reason, `aria-disabled="true"`, click reports nothing; dots `data-on` true/false; value controlled by the page; one tab stop, ArrowDown/Up/Right/Left move and select and skip the disabled option; drift `option-card/machine`, `machine-offline`, `harness`, `harness-disabled` (three columns, stacked on mobile, 56px on tablet and mobile) |
| Doc comments, typed props, no text      | met    | both doc comments name the `hx-` counterparts and the section; closed unions (`dot`, `columns`, `MemoryDecision`); tests use German prop texts and the page's label for names; `className` merged with `cn`; `bun run check` pass                                                                                                                                                                                                                                                                                            |
| Catalog, reference, failing drift first | met    | `/tmp/t05/drift-failing.txt` (exit 1, new parts missing); after: 0 differences; deviations recorded in the comments of `demo/reference/memory-entry.ts` and `option-card.ts`; case and reference values match `docs/screens/bots.md` "Memory", "New bot" and "New bot – machine offline"                                                                                                                                                                                                                                     |
| Tests first, rule 19                    | met    | `/tmp/t05/tests-failing.txt` (0 pass, 9 fail, against stubs), `/tmp/t05/tests-failing-optioncard-rerun.txt` (0 pass, 5 fail); after: all pass; every test serves a criterion                                                                                                                                                                                                                                                                                                                                                 |
| No `keydown` on `document`/`window`     | met    | `grep -rn "addEventListener" packages/ui/src` → no output (see carry C1 on Radix)                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Gates                                   | met    | below                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

Commands (run by the verifier):

- `bun run typecheck` → exit 0
- `bun test packages/ui` (coverage) → `149 pass, 0 fail`; `memory-entry.tsx` and `option-card.tsx` 100 % funcs, 100 % lines; exit 0
- `bun run check` → `Checked 354 files in 5s. No fixes applied.`, exit 0
- `bun run boundaries` → `boundaries: ok (3 workspaces, 155 files)`, exit 0
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` → `936 cases, 5712 parts, 5028 parts with reduced motion, 678 focused parts, 42 focused menu rows; 0 differences, 0 errors`; `self-test named the injected deviation`; exit 0. 936 = 888 after Task 04 + 48 new (8 cases × 6 frames).

Nothing green at baseline turned red.

**Task review verdict: pass.** Rules 1, 5, 6, 7, 9, 13, 19 and the code conventions obeyed; edits only in the task surface, `spec.md` only under `## Execution decisions` (E13 added); work finished; diff legible. `Button`, `StateMark` and Radix are reused, no new dependency.

- Carry C1 (branch review, not blocking): `@radix-ui/react-radio-group` 1.5.1 (`dist/index.mjs` lines 356–357) adds `keydown`/`keyup` listeners on `document` while a radio item is mounted; they only track whether an arrow key is held, so that the focused radio is checked. No shortcut runs, so AC5's intent (no global shortcuts) holds, and the packet's check (`packages/ui/src`) passes. Against the literal wording of the common packet ("No component registers a `keydown` listener on `document` or `window`") it is a library-internal mismatch; the approved plan prescribes Radix RadioGroup, and E13 records it.
- Info: the separator `·` of a history line is a sign: the design system fixes the line as "date · who · what", it is the same in English and German (`bots.md` copy table), and AC3's sign list is given "for example". Each part is a prop.
- Info: the collapsed history stays in the page with `hidden` so that `aria-controls` names an element; the screen omits the collapsed list. Recorded in E13 and the reference comment; no visible difference.
