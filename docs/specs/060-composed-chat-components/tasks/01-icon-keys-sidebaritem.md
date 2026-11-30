# Task 01: Icon, Keys and SidebarItem

**Origin:** plan
**Status:** ready
**Attempts:** 0 / 3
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

- [ ] `Icon`: `name` is a closed union of the 28 names of the table in section Icons with their `viewBox` and path data; `size` 16, 14, 12 or 10; 1.5px stroke in `currentColor`, round caps and joins, no fill except `stop`; always `aria-hidden` (AC6). — test over all 28 names; drift cases per size.
- [ ] `Keys`: `span.hx-keys` with one `kbd.hx-kbd` per key; keys are a required array prop (D7). — test; drift.
- [ ] `SidebarItem` is a `button` with: place `nav`, `menu` or `option`; size context `nav` (32), `compact` (30), `list` (min 36, auto height, top aligned), `mention` (36), `cmd` (36), each 44 on tablet and mobile as `bundle.css` sets it; leading media avatar (`BotAvatar` `sm`, `static`), glyph (`hx-sidebar-glyph`, an `Icon` at 14 or `+`), team tile, or none; `muted`; name; side text (`hx-sidebar-item-sub`); state (`hx-state`, word before mark in the nav); counter (`hx-count` with a required `aria-label`); keys (`Keys`) (AC1, D5). — tests; drift cases per variant.
- [ ] `SidebarItem` roles: `aria-current="page"` when it is the open page (nav); `role="option"` with `aria-selected` (option); `role="menuitem"` (menu) (AC5). — tests by role and name.
- [ ] The row classes of `SidebarItem` and the team tile (`hx-team-tile`, two letters on `--pg`) are exported from the module so that `menu.tsx` (Task 02) and `NeedCard` (Task 04) reuse them; `menu.tsx` itself is not changed in this task. — diff review.
- [ ] Rail (AC7): a Tailwind custom variant for an ancestor `[data-nav="rail"]` in `styles.css`; in the `nav` place with `data-nav="rail"` the row is centred with no padding or gap, name, word and side text are hidden, the counter sits at the top right; without it the mark on its avatar is hidden. In the `menu` and `option` places the row ignores `data-nav`. Catalog nav cases stand in a flex-column frame 56px (rail) or 280px (open) wide carrying `data-nav`; the reference uses `div.hx-shell[data-nav] > div.hx-shell-side` and records the frame. — drift cases rail and open.
- [ ] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [ ] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [ ] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [ ] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [ ] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

<The verifier writes the settlement verdict and the task review verdict here, with commands and output, requested and effective models of implementer and verifier, and the attempt number.>
