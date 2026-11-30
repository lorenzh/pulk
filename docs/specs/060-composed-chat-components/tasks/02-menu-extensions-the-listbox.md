# Task 02: Menu extensions and the listbox

**Origin:** plan
**Status:** ready
**Attempts:** 0 / 3
**Complexity:** medium — Extends an exported component, introduces the listbox and extends the drift runner
**Implement tier:** standard (Opus 5.5, `opus`) · **Verify and task review tier:** standard (Opus 5.5, `opus`)
**Common packet:** [00-common.md](00-common.md) (routes, fallbacks, limits, rules verbatim, pattern, commands, commit instructions)

## Goal

Menu extensions and the listbox: the behaviour of AC1 row `Menu` (extended); AC4; AC5 `Menu` lists and submenu; D2 of the approved [spec](../spec.md) holds, built on the pattern of change 034 and the earlier tasks of this change.

## Spec excerpts

Read in `../spec.md`: AC1 row `Menu` (extended); AC4; AC5 `Menu` lists and submenu; D2. Plan: `../plan.md`, section Approach (the bullets that name this task).

## Files to read

- docs/design-system.md section Menu (1404) and Composer (1026, the `/` and `@` popovers)
- docs/design/bundle.css `hx-menu*` rules (around 200–232)
- docs/screens/shell.md "Account menu" (784) and "Account menu – language" (2315); docs/screens/chat.md "Bot chat – commands and skills", "Team chat – mentioning", "Bot chat – permission menu"
- packages/ui/src/components/menu.tsx, menu.test.tsx, demo/cases/menu.tsx, demo/reference/menu.ts
- packages/ui/drift/run.ts (lines 260–340, 470–490), drift/compare.ts, compare.test.ts
- packages/ui/src/components/sidebar-item.tsx (Task 01)

## Files this task may change

- packages/ui/src/components/menu.tsx, menu.test.tsx (additive tests only; existing tests unchanged)
- packages/ui/src/index.ts
- packages/ui/demo/cases/menu.tsx, demo/matrix.ts, demo/reference/menu.ts
- packages/ui/drift/run.ts; drift/compare.ts and compare.test.ts only if a test proves the need

Any other path is outside the surface; a needed change elsewhere is reported, not made.

## Acceptance criteria

- [ ] Compatibility (AC4): every existing entry, variant and prop of `Menu` keeps its behaviour; the existing `menu.test.tsx` tests and the existing menu drift cases pass unchanged; the rows now take their classes from the exported `SidebarItem` row classes (Task 01) with the same drift result. — test run and drift before and after.
- [ ] New `Menu` parts (AC4): a field entry (`hx-menu-field` with `hx-menu-label` and a control passed by the page, for example a `SegmentedControl`); a foot entry (`hx-menu-foot` with one full-width button); keys (`Keys`) and a side text (`hx-sidebar-item-sub`) on an item row. — tests; drift cases (account menu with the theme field and the keys row; compact menu with the foot).
- [ ] Submenu (AC4, AC5): a `menuitem` row with `aria-haspopup="menu"`, its current value as side text and a chevron (`Icon`), opening a `compact` menu of radio rows (Radix `Sub`, `SubTrigger`, `SubContent`; the `container` reaches the sub portal). Enter, Space or ArrowRight opens it with the focus on the checked row (through `onEntryFocus`: prevent the default, focus the checked row); choosing reports the value and closes the submenu; Escape or ArrowLeft closes it and returns the focus to its row. — tests; overlay drift case held open.
- [ ] `MenuListbox` (AC1, AC5, D2): an exported listbox with variants `list` (`hx-menu--list`: max 360px, 300px on mobile, scrolls, 6px padding, group labels) and `mention` (`hx-menu--mention`, max 320px wide); controlled by its owner (`groups` or `options`, `activeId`, `onChoose`); rows are `SidebarItem` with `role="option"`, `aria-selected` on the active row and stable ids for `aria-activedescendant`; a click on a row reports the choice; it renders inline (no portal) and does not filter. — tests; inline (non-overlay) drift cases for both variants.
- [ ] Drift runner (AC9): `drift/run.ts` handles the new menu cases: listbox cases are not overlays; the submenu case is held open and the focus read targets the root menu's first row; field and foot cases keep a focusable row. — `bun run drift` exit 0 with the new cases; `compare.test.ts` passes.
- [ ] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [ ] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [ ] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [ ] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [ ] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

<The verifier writes the settlement verdict and the task review verdict here, with commands and output, requested and effective models of implementer and verifier, and the attempt number.>
