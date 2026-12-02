# Task 02: Menu extensions and the listbox

**Origin:** plan
**Status:** done
**Attempts:** 1 / 3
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

- [x] Compatibility (AC4): every existing entry, variant and prop of `Menu` keeps its behaviour; the existing `menu.test.tsx` tests and the existing menu drift cases pass unchanged; the rows now take their classes from the exported `SidebarItem` row classes (Task 01) with the same drift result. — test run and drift before and after.
- [x] New `Menu` parts (AC4): a field entry (`hx-menu-field` with `hx-menu-label` and a control passed by the page, for example a `SegmentedControl`); a foot entry (`hx-menu-foot` with one full-width button); keys (`Keys`) and a side text (`hx-sidebar-item-sub`) on an item row. — tests; drift cases (account menu with the theme field and the keys row; compact menu with the foot).
- [x] Submenu (AC4, AC5): a `menuitem` row with `aria-haspopup="menu"`, its current value as side text and a chevron (`Icon`), opening a `compact` menu of radio rows (Radix `Sub`, `SubTrigger`, `SubContent`; the `container` reaches the sub portal). Enter, Space or ArrowRight opens it with the focus on the checked row (through `onEntryFocus`: prevent the default, focus the checked row); choosing reports the value and closes the submenu; Escape or ArrowLeft closes it and returns the focus to its row. — tests; overlay drift case held open.
- [x] `MenuListbox` (AC1, AC5, D2): an exported listbox with variants `list` (`hx-menu--list`: max 360px, 300px on mobile, scrolls, 6px padding, group labels) and `mention` (`hx-menu--mention`, max 320px wide); controlled by its owner (`groups` or `options`, `activeId`, `onChoose`); rows are `SidebarItem` with `role="option"`, `aria-selected` on the active row and stable ids for `aria-activedescendant`; a click on a row reports the choice; it renders inline (no portal) and does not filter. — tests; inline (non-overlay) drift cases for both variants.
- [x] Drift runner (AC9): `drift/run.ts` handles the new menu cases: listbox cases are not overlays; the submenu case is held open and the focus read targets the root menu's first row; field and foot cases keep a focusable row. — `bun run drift` exit 0 with the new cases; `compare.test.ts` passes.
- [x] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [x] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [x] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [x] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [x] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

### Attempt 1/3 (2026-12-01)

Implementer: requested Opus 5.5 (standard), effective `claude-opus-5-5` (self-reported). Verifier and task reviewer: requested Opus 5.5 (standard), effective `claude-opus-5-5`, fresh context, judged from the packet and the diff only.

**Settlement verdict: pass.**

| Criterion                               | Result | Evidence                                                                                                                                                                                                                                                                                                                     |
| --------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Compatibility (AC4)                     | met    | `git diff menu.test.tsx` removes only the import line; the six original tests run unchanged and pass; `menu.tsx` imports `sidebarItemRow`, `sidebarItemSizes`, `sidebarItemName`, `sidebarItemSub` from `sidebar-item.tsx` (no second copy of the row classes); original `menu/*` drift cases unchanged and at 0 differences |
| New `Menu` parts (AC4)                  | met    | tests "a field shows its label …", "an item row shows its side text and keys …", "the foot is one button …"; drift `menu/account-theme`, `menu/compact-foot`                                                                                                                                                                 |
| Submenu (AC4, AC5)                      | met    | tests: Enter, Space, ArrowRight open with focus on the checked row; choosing reports the value and closes only the submenu, focus on its row; Escape and ArrowLeft close it, focus on its row; drift `menu/account-language` held open                                                                                       |
| `MenuListbox` (AC1, AC5, D2)            | met    | tests: inline named listbox, named groups, `aria-selected`, stable ids; click reports the id, focus stays in the field, rows `tabindex=-1`, no filtering; drift `menu/list`, `menu/mention` (inline, not in `overlays`)                                                                                                      |
| Drift runner (AC9)                      | met    | `drift/run.ts` reads the focused row in the root menu (`rootMenu` selector); `bun test packages/ui/drift` 10 pass                                                                                                                                                                                                            |
| Doc comments, typed props, no text      | met    | doc comments name `hx-menu-field`, `hx-menu-label`, `hx-menu-foot`, `hx-keys`, `hx-sidebar-item-sub`, `hx-menu--list`, `hx-menu--mention`, section Menu; closed unions; texts and names only from props; `@ts-expect-error` checks in `menu.test.tsx` (`missingPartTexts`); `bun run check` pass                             |
| Catalog, reference, failing drift first | met    | `/tmp/t02/drift-failing.txt` (exit 1, `MenuListbox` not exported); `/tmp/t02/drift-1.txt` (138 differences, exit 1); after: see drift below                                                                                                                                                                                  |
| Tests first, rule 19                    | met    | `/tmp/t02/test-failing.txt` (fail: `MenuListbox` not exported, so every new test fails); `/tmp/t02/test-failing-mention.txt` (1 fail on the mention row text); after: all pass                                                                                                                                               |
| No `keydown` on `document`/`window`     | met    | `grep -rn "addEventListener" packages/ui/src` → no output (exit 1); the Tab handling is `onKeyDown` on the menu content                                                                                                                                                                                                      |
| Gates                                   | met    | below                                                                                                                                                                                                                                                                                                                        |

Commands (run by the verifier):

- `bun run typecheck` → `tsc --noEmit`, exit 0
- `bun test packages/ui` → `118 pass, 0 fail`, `menu.tsx` 96.43 % funcs, 99.71 % lines, `sidebar-item.tsx` 100 %; exit 0
- `bun run check` → `Checked 330 files in 3s. No fixes applied.`, exit 0
- `bun run boundaries` → `boundaries: ok (3 workspaces, 131 files)`, exit 0
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` → `762 cases, 3726 parts, 3042 parts with reduced motion, 348 focused parts, 42 focused menu rows; 0 differences, 0 errors`; `self-test named the injected deviation`; exit 0. 762 = 732 after Task 01 + 30 new (5 cases × 6 frames), so every earlier case still runs and passes.

Nothing green at baseline turned red.

**Task review verdict: pass.**

- Rules obeyed: rule 1 (English), 3 (Bun only), 5 (`bun run check` pass), 6 (`hx-` counterparts, section Menu), 7 (hooks run on commit), 9 (failing-first evidence above), 10 (library only), 13 (no new dependency), 19 (each new test serves a criterion of this packet). Code conventions: no user-visible text, typed variants, named function components with `<Name>Props`, no global listener.
- Surface: changed paths are `packages/ui/src/components/menu.tsx`, `menu.test.tsx` (additive, import line only changed), `src/index.ts`, `demo/cases/menu.tsx`, `demo/matrix.ts`, `demo/reference/menu.ts`, `drift/run.ts`; `spec.md` only under `## Execution decisions` (E5–E8 added, E1–E4 re-padded by the formatter, text unchanged). All within the packet; `compare.ts` not touched.
- E5 (Tab on the menu content): within scope; the code conventions require the field's control to be reachable by keyboard, Radix prevents Tab, and the handler sits on the content (`onKeyDown`), not on `document`. Legible and tested. carry: it also makes Tab move between rows in menus without a field (Radix alone does nothing there); the main session may ask the Spec approver to confirm, or narrow the handler to menus with a field.
- E6 (untyped spread of `onEntryFocus` and `align` to `SubContent`): the packet prescribes `onEntryFocus` on Radix `SubContent`, whose types omit it; the runtime of `@radix-ui/react-menu` 2.2.1 passes both on (`MenuSubContent` destructures `align`, spreads the rest into `MenuContentImpl`, which composes `onEntryFocus`). `radix-ui` is pinned at 1.8.1; the submenu tests guard `onEntryFocus`, drift `menu/account-language` guards `align`. Commented at the spread. Acceptable, not a hack to replace. info: re-check both on a Radix upgrade.
- E7, E8: technical, within scope.
- Work finished: no stubs or TODOs. Diff legible.
- info: the doc comment of `Menu` has one line over the wrap width (`menu.tsx` line 462).
- info: the catalog renders each listbox case in six frames with the same option ids, so the full catalog page repeats ids that `MenuListboxOption` documents as unique in the page; no check reads them.
- info: `side()` styles the `sub` slot of `SidebarItem` from outside through an arbitrary child selector (E8); acceptable inside `packages/ui`, a second side slot on `SidebarItem` would be cleaner later.

### Follow-up to attempt 1/3 (2026-12-01): carry E5 resolved

The implementer (requested Opus 5.5, self-reported `claude-opus-5-5`) narrowed the Tab handler. `Menu` sets `onKeyDown={moveByTab}` only when `entries` contain a `field`. A new test, "a menu without a field keeps Tab from moving the focus, as Radix does", failed first (`/tmp/t02/test-failing-tab.txt`: 17 pass, 1 fail) and passes now. E5 in `spec.md` is updated, and the doc comments are wrapped. The verifier is the same as above (requested Opus 5.5, effective `claude-opus-5-5`). The task stays at attempt 1/3.

- `bun run typecheck`: exit 0.
- `bun test packages/ui`: 119 pass, 0 fail, exit 0. `menu.tsx` has 96.55 % funcs and 99.71 % lines.
- `bun run check`: `Checked 330 files … No fixes applied.`, exit 0.
- `bun run boundaries`: ok, exit 0.
- Drift: 762 cases, 0 differences, 0 errors, and the self-test named the injected deviation. Exit 0.
- `grep -rn addEventListener packages/ui/src`: no output.

The changes touch only `menu.tsx`, `menu.test.tsx` (one test added) and `spec.md` (the E5 row), all within the packet. The original tests are unchanged.

**Verdicts: settlement pass, task review pass.** One line of the `Menu` doc comment is still over the wrap width (info).
