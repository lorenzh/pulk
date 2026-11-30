# Task 01: Icon, Keys and SidebarItem

**Origin:** plan
**Status:** done
**Attempts:** 1 / 3
**Complexity:** medium — Three components used by every later task; a custom variant for the rail; drift frames
**Implement tier:** standard (Opus 5.5, `opus`) · **Verify and task review tier:** standard (Opus 5.5, `opus`)
**Common packet:** [00-common.md](00-common.md) (routes, fallbacks, limits, rules verbatim, pattern, commands, commit instructions)

## Goal

Icon, Keys and SidebarItem: the behaviour of AC1 rows `Icon`, `Keys`, `SidebarItem`; AC5 `SidebarItem`; AC6; AC7 (rail); D4, D5, D7 of the approved [spec](../spec.md) holds, built on the pattern of change 034 and the earlier tasks of this change.

## Spec excerpts

Read in `../spec.md`: AC1 rows `Icon`, `Keys`, `SidebarItem`; AC5 `SidebarItem`; AC6; AC7 (rail); D4, D5, D7. Plan: `../plan.md`, section Approach (the bullets that name this task).

## Files to read

- docs/design-system.md sections Icons (line 530), KeyboardShortcuts (1295, `hx-keys`, `hx-kbd`), SidebarItem (1668), Menu (1404), CommandMenu (987, hit rows)
- docs/design/bundle.css: `hx-sidebar-*` rules, `hx-team-tile`, `hx-count`, `hx-kbd`/`hx-keys` (475–476), rail and shell-side rules (436–451), size contexts (223–229, 494, 722)
- docs/screens/shell.md (Default, Navigation collapsed, Account menu) for nav rows and the rail
- packages/ui/src/styles.css (custom variants for `data-theme`, `data-device`)
- packages/ui/src/components/menu.tsx lines 71–87 (current row classes)
- packages/ui/src/components/bot-avatar.tsx, state-mark.tsx

## Files this task may change

- packages/ui/src/components/{icon,keys,sidebar-item}.tsx and their tests (new)
- packages/ui/src/styles.css (custom variant for `[data-nav="rail"]`)
- packages/ui/src/index.ts
- packages/ui/demo/cases/{icon,keys,sidebar-item}.tsx, demo/cases.ts, demo/matrix.ts, demo/reference/{icon,keys,sidebar-item}.ts, demo/reference.ts

Any other path is outside the surface; a needed change elsewhere is reported, not made.

## Acceptance criteria

- [x] `Icon`: `name` is a closed union of the 28 names of the table in section Icons with their `viewBox` and path data; `size` 16, 14, 12 or 10; 1.5px stroke in `currentColor`, round caps and joins, no fill except `stop`; always `aria-hidden` (AC6). — test over all 28 names; drift cases per size.
- [x] `Keys`: `span.hx-keys` with one `kbd.hx-kbd` per key; keys are a required array prop (D7). — test; drift.
- [x] `SidebarItem` is a `button` with: place `nav`, `menu` or `option`; size context `nav` (32), `compact` (30), `list` (min 36, auto height, top aligned), `mention` (36), `cmd` (36), each 44 on tablet and mobile as `bundle.css` sets it; leading media avatar (`BotAvatar` `sm`, `static`), glyph (`hx-sidebar-glyph`, an `Icon` at 14 or `+`), team tile, or none; `muted`; name; side text (`hx-sidebar-item-sub`); state (`hx-state`, word before mark in the nav); counter (`hx-count` with a required `aria-label`); keys (`Keys`) (AC1, D5). — tests; drift cases per variant.
- [x] `SidebarItem` roles: `aria-current="page"` when it is the open page (nav); `role="option"` with `aria-selected` (option); `role="menuitem"` (menu) (AC5). — tests by role and name.
- [x] The row classes of `SidebarItem` and the team tile (`hx-team-tile`, two letters on `--pg`) are exported from the module so that `menu.tsx` (Task 02) and `NeedCard` (Task 04) reuse them; `menu.tsx` itself is not changed in this task. — diff review.
- [x] Rail (AC7): a Tailwind custom variant for an ancestor `[data-nav="rail"]` in `styles.css`; in the `nav` place with `data-nav="rail"` the row is centred with no padding or gap, name, word and side text are hidden, the counter sits at the top right; without it the mark on its avatar is hidden. In the `menu` and `option` places the row ignores `data-nav`. Catalog nav cases stand in a flex-column frame 56px (rail) or 280px (open) wide carrying `data-nav`; the reference uses `div.hx-shell[data-nav] > div.hx-shell-side` and records the frame. — drift cases rail and open.
- [x] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [x] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [x] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [x] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [x] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

### Attempt 1/3 (2026-12-01)

Implementer: requested Opus 5.5 (standard), effective `claude-opus-5-5` (self-reported). Verifier and task reviewer: requested Opus 5.5 (standard), effective `claude-opus-5-5`, fresh context, judged from the packet and the diff only.

**Settlement verdict: pass.**

| Criterion                                              | Result | Evidence                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Icon                                                   | met    | `icon.test.tsx` reads the 28 rows of section Icons and compares viewBox, path data, 1.5 round strokes in `currentColor`, `fill="none"`, `aria-hidden` and sizes 16/14/12/10; `@ts-expect-error` for an unknown name and size 18; drift cases `icon/16`, `/14`, `/12`, `/10` |
| Keys                                                   | met    | `keys.test.tsx`: one `kbd` per key in one `span`; `@ts-expect-error` for a missing `keys`; drift `keys/single`, `combo`, `word`                                                                                                                                             |
| SidebarItem variants                                   | met    | tests for name, state word before mark, counter label, hidden media; drift 21 cases over places, five sizes, every media kind, `muted`, `sub`, state, count, keys                                                                                                           |
| SidebarItem roles                                      | met    | tests by role: `aria-current="page"` (nav), `option` with `aria-selected` true/false, `menuitem`                                                                                                                                                                            |
| Row classes and team tile exported                     | met    | `sidebarItemRow`, `sidebarItemStates`, `sidebarItemSizes`, `sidebarItemMuted`, `sidebarItemName`, `sidebarItemSub`, `sidebarGlyph`, `teamTileClassName`, `TeamTile` exported from `sidebar-item.tsx` (E3); `menu.tsx` unchanged                                             |
| Rail (AC7)                                             | met    | `@custom-variant rail` in `styles.css`; rail classes applied only when `place` is `nav`; catalog frames 56px/280px flex columns with `data-nav`; reference `div.hx-shell[data-nav] > div.hx-shell-side`; drift `nav-rail-*` and `nav-open-*` pass                           |
| Doc comments, typed props, no text, `className` layout | met    | doc comments name `hx-keys`/`hx-kbd`, `hx-sidebar-item` (and parts), `hx-team-tile`, Icons; closed unions; texts only from props; `cn` merge; `bun run check` pass                                                                                                          |
| Catalog, reference, failing drift first                | met    | `/tmp/t01/fail-2-drift.txt` (exit 1, all 28 new case ids missing parts); after: see drift below                                                                                                                                                                             |
| Tests first, rule 19                                   | met    | `/tmp/t01/fail-0-noexport.txt` (3 files fail: exports missing), `/tmp/t01/fail-1-tests.txt` (1 pass, 11 fail); after: all pass                                                                                                                                              |
| No `keydown` on `document`/`window`                    | met    | `grep -rn "addEventListener" packages/ui/src` → no output                                                                                                                                                                                                                   |
| Gates                                                  | met    | below; no existing test or drift case changed                                                                                                                                                                                                                               |

Commands (run by the verifier):

- `bun run typecheck` → `tsc --noEmit`, exit 0
- `bun test packages/ui` → `107 pass, 0 fail, 484 expect() calls`; `icon.tsx`, `keys.tsx`, `sidebar-item.tsx` 100 % funcs and lines; exit 0
- `bun run check` → `Checked 330 files ... No fixes applied.`, `boundaries: ok (3 workspaces, 131 files)`, exit 0
- `bun run boundaries` → `boundaries: ok (3 workspaces, 131 files)`, exit 0
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` → `732 cases, 3318 parts, ... 0 differences, 0 errors`; `self-test named the injected deviation`; exit 0. 732 = 564 baseline + 168 new (4 icon, 3 keys, 21 sidebar-item cases × 6 theme/device frames), so every baseline case still runs and passes.

Nothing green at baseline turned red.

**Task review verdict: pass.**

- Rules obeyed: rule 1 (English comments), 3 (Bun only), 5 (`bun run check` pass), 6 (`hx-` counterparts, mark plus word), 9 (failing-first evidence above), 10 (library only, unit tests plus drift), 13 (no new dependency), 19 (each test serves a criterion; the 28-row guard protects the table parser). Code conventions: no user-visible text, typed variants, named function components with `<Name>Props`, no global listener.
- Surface: changed paths are `packages/ui/src/components/{icon,keys,sidebar-item}.tsx` and tests, `src/styles.css`, `src/index.ts`, `demo/cases/{icon,keys,sidebar-item}.tsx`, `demo/cases.ts`, `demo/reference/{icon,keys,sidebar-item}.ts`, `demo/reference.ts`; `spec.md` only under `## Execution decisions` (E2–E4 added, E1 re-padded by the formatter, text unchanged). All within the packet.
- Execution decisions: E2 (keys hidden in the rail) follows the approved screens (`docs/screens/shell.md` lines 110, 292 mark the keys `hx-shell-x`; `bundle.css` line 446 hides `hx-shell-x` in the rail), so it implements approved behaviour, not a product change. E3 and E4 are technical and within scope.
- Work finished: no stubs or TODOs. Diff legible.
- info: `teamColors` in `sidebar-item.tsx` repeats the eight `--pg` values of the private `colors` map in `bot-avatar.tsx`. Not a rule violation (the values are the avatar palette of section Avatars, not theme tokens, as `bot-avatar.tsx` states; `bot-avatar.tsx` is outside this task's surface, so it could not export its map). A later change may share one map.
- info: "menu and option ignore `data-nav`" is shown by diff review (rail classes gated on `place === "nav"`); no drift case puts a menu row inside a `data-nav="rail"` frame.
- carry: `Menu` (Task 02) and `NeedCard` (Task 04) import the row classes from `sidebar-item.tsx`; the branch review checks that they do.
