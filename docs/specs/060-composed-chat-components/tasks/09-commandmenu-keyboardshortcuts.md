# Task 09: CommandMenu and KeyboardShortcuts

**Origin:** plan
**Status:** ready
**Attempts:** 0 / 3
**Complexity:** medium — Adds `cmdk`, a modal command menu and an additive `Dialog` extension
**Implement tier:** standard (Opus 5.5, `opus`) · **Verify and task review tier:** standard (Opus 5.5, `opus`)
**Common packet:** [00-common.md](00-common.md) (routes, fallbacks, limits, rules verbatim, pattern, commands, commit instructions)

## Goal

CommandMenu and KeyboardShortcuts: the behaviour of AC1 rows `CommandMenu`, `KeyboardShortcuts`; AC5 `CommandMenu`, `KeyboardShortcuts`; AC10; D2, D6 of the approved [spec](../spec.md) holds, built on the pattern of change 034 and the earlier tasks of this change.

## Spec excerpts

Read in `../spec.md`: AC1 rows `CommandMenu`, `KeyboardShortcuts`; AC5 `CommandMenu`, `KeyboardShortcuts`; AC10; D2, D6. Plan: `../plan.md`, section Approach (the bullets that name this task).

## Files to read

- spec.md section "New dependencies (rule 13)" and D6
- docs/design-system.md sections CommandMenu (987), KeyboardShortcuts (1295), Dialog
- docs/design/bundle.css `hx-cmd*` (around 487–501), `hx-shortcut*` (478)
- docs/screens/shell.md command menu states and "Keyboard shortcuts"
- packages/ui/src/components/dialog.tsx, dialog.test.tsx, sidebar-item.tsx, keys.tsx
- cmdk 1.1.1 (`node_modules/cmdk/dist`) after adding it

## Files this task may change

- packages/ui/package.json (add `cmdk` 1.1.1 exact), bun.lock
- packages/ui/src/components/{command-menu,keyboard-shortcuts}.tsx and their tests (new)
- packages/ui/src/components/dialog.tsx and dialog.test.tsx (additive only)
- packages/ui/src/index.ts
- packages/ui/demo/cases/{command-menu,keyboard-shortcuts}.tsx, demo/cases.ts, demo/matrix.ts, demo/reference/{command-menu,keyboard-shortcuts}.ts, demo/reference.ts

Any other path is outside the surface; a needed change elsewhere is reported, not made.

## Acceptance criteria

- [ ] Dependency (AC10, D6): `cmdk` 1.1.1 is added to `packages/ui` dependencies with an exact pin; no other dependency; `bun install --frozen-lockfile` and `bun audit` pass. — commands.
- [ ] `CommandMenu` structure (AC1): the `radix-ui` Dialog as in `dialog.tsx` (Overlay = `hx-cmd` wrapping Content = `hx-cmd-box[role=dialog]` with a required label, portal into the optional `container`), inside plain `cmdk` `Command` with `shouldFilter={false}`: head (`hx-cmd-head`: `search` icon, `Command.Input` as `hx-cmd-input` with required label and placeholder, `Keys` "Esc"), list (`hx-cmd-list`) with groups (`Command.Group` with `hx-cmd-group` names) of hits as `Command.Item asChild` with `SidebarItem` (`cmd` size, explicit unique `value` = hit id, right side state, side text or keys), the empty text in its own `div.hx-cmd-empty[role=status]` when no group has hits (not `Command.Empty`), footer `hx-cmd-foot` with hints (desktop only; the component hides it on tablet and mobile); full screen on mobile (the mobile reference wraps the menu in `.hx-shell` or records the deviation). — tests; overlay drift cases default, typed with results, nothing found, mobile.
- [ ] `CommandMenu` behaviour (AC5, D2): opens with the focus in the search field; typing reports the query (the page filters); ArrowUp and ArrowDown move `aria-selected` across groups; Enter runs the selected hit (callback with its id); Escape closes and the focus returns to the trigger. — tests (stub `scrollIntoView`/`ResizeObserver` in the test file if happy-dom lacks them).
- [ ] `Dialog` extension: `description` becomes optional (without it no `hx-dialog-desc` is rendered) and a body variant `shortcuts` (`hx-dialog-body.hx-shortcuts`); all existing `dialog.test.tsx` tests and dialog drift cases pass unchanged. — test run and drift before and after.
- [ ] `KeyboardShortcuts` (AC1, AC5): a `Dialog` with the close header and no footer and no description, body `shortcuts` with groups (`hx-shortcut-group`, title `h3.hx-shortcut-title`) of rows (`hx-shortcut`: action text, `Keys`); groups and rows are props; focus is trapped, Escape and the close button close it and the focus returns to the trigger; it registers no `?` listener. — tests; overlay drift case.
- [ ] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [ ] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [ ] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [ ] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [ ] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

<The verifier writes the settlement verdict and the task review verdict here, with commands and output, requested and effective models of implementer and verifier, and the attempt number.>
