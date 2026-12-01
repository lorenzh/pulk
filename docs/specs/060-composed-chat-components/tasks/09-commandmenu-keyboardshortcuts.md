# Task 09: CommandMenu and KeyboardShortcuts

**Origin:** plan
**Status:** done
**Attempts:** 1 / 3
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

- [x] Dependency (AC10, D6): `cmdk` 1.1.1 is added to `packages/ui` dependencies with an exact pin; no other dependency; `bun install --frozen-lockfile` and `bun audit` pass. — commands.
- [x] `CommandMenu` structure (AC1): the `radix-ui` Dialog as in `dialog.tsx` (Overlay = `hx-cmd` wrapping Content = `hx-cmd-box[role=dialog]` with a required label, portal into the optional `container`), inside plain `cmdk` `Command` with `shouldFilter={false}`: head (`hx-cmd-head`: `search` icon, `Command.Input` as `hx-cmd-input` with required label and placeholder, `Keys` "Esc"), list (`hx-cmd-list`) with groups (`Command.Group` with `hx-cmd-group` names) of hits as `Command.Item asChild` with `SidebarItem` (`cmd` size, explicit unique `value` = hit id, right side state, side text or keys), the empty text in its own `div.hx-cmd-empty[role=status]` when no group has hits (not `Command.Empty`), footer `hx-cmd-foot` with hints (desktop only; the component hides it on tablet and mobile); full screen on mobile (the mobile reference wraps the menu in `.hx-shell` or records the deviation). — tests; overlay drift cases default, typed with results, nothing found, mobile.
- [x] `CommandMenu` behaviour (AC5, D2): opens with the focus in the search field; typing reports the query (the page filters); ArrowUp and ArrowDown move `aria-selected` across groups; Enter runs the selected hit (callback with its id); Escape closes and the focus returns to the trigger. — tests (stub `scrollIntoView`/`ResizeObserver` in the test file if happy-dom lacks them).
- [x] `Dialog` extension: `description` becomes optional (without it no `hx-dialog-desc` is rendered) and a body variant `shortcuts` (`hx-dialog-body.hx-shortcuts`); all existing `dialog.test.tsx` tests and dialog drift cases pass unchanged. — test run and drift before and after.
- [x] `KeyboardShortcuts` (AC1, AC5): a `Dialog` with the close header and no footer and no description, body `shortcuts` with groups (`hx-shortcut-group`, title `h3.hx-shortcut-title`) of rows (`hx-shortcut`: action text, `Keys`); groups and rows are props; focus is trapped, Escape and the close button close it and the focus returns to the trigger; it registers no `?` listener. — tests; overlay drift case.
- [x] Every new component: doc comment names its `hx-` counterpart and its section in `docs/design-system.md`; variants, sizes and states are typed props with closed sets; no user-visible text or accessible name in component code (required props or `children`); `className` for layout only, merged with `cn` (AC1–AC3). — diff review; a test per component shows the accessible names come from props; `bun run check` → pass.
- [x] Catalog cases for all variants and states of the section and its screens, both themes, three devices, stable `data-case` ids, English sample text; reference markup from the section example or the screen markup, deviations recorded in the reference file's comment; every tab stop of a non-overlay case is a marked part; the drift run fails for the new cases before the component exists (record the raw output) (AC8, AC9). — `bun run drift` → exit 0 after the work, 0 differences, self-test passes.
- [x] Behaviour tests are written first and fail first (record the failing output), per rule 9; tests follow rule 19 (no test without a criterion or a realistic failure). — test run before and after.
- [x] No `keydown` listener on `document` or `window` (AC5). — `grep -rn "addEventListener" packages/ui/src` shows none on `document`/`window`.
- [x] Gates: `bun run typecheck`, `bun test packages/ui` (coverage threshold), `bun run check`, `bun run boundaries`, `bun run drift` pass; existing tests and drift cases unchanged and passing.

## Verify log

### Attempt 1/3 (2026-12-01)

Implementer: requested Opus 5.5 (standard), effective `claude-opus-5-5` (self-reported). Verifier and task reviewer: requested Opus 5.5 (standard), effective `claude-opus-5-5`, fresh context, judged from the packet and the diff only.

All edits are in the task surface. `spec.md` changes only under `## Execution decisions`: E19 and E20 (this task), E21 (added by the main session: the Spec approver's confirmation of task 08 details); the other rows are only re-padded by Biome.

**Settlement verdict: pass.**

| Criterion                           | Result | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Dependency (AC10, D6)               | met    | `git diff packages/ui/package.json` adds only `"cmdk": "1.1.1"`; `bun.lock` adds only `cmdk@1.1.1` (its `@radix-ui/*` dependencies resolve to packages already present). `bun install --frozen-lockfile` → `no changes`, exit 0; `bun audit` → `No vulnerabilities found (checked 220 packages)`                                                                                                                                                                                                                                                                                                                                                             |
| `CommandMenu` structure (AC1)       | met    | Radix Root, Portal into `container`, Overlay (`hx-cmd`) around Content `asChild` on cmdk's `Command` (`hx-cmd-box[role=dialog]`, named by the required `aria-label`), `shouldFilter={false}`, `vimBindings={false}`; head with `search` icon, `Command.Input` (label and placeholder required), `Keys`; `Command.List`, `Command.Group` with the group name; `Command.Item asChild` with `SidebarItem` (`size="cmd"`, `value={hit.id}`); own `div[role=status]` for the empty text; neither `Command.Dialog` nor `Command.Empty`; footer `tablet:hidden mobile:hidden`; phone rules as `mobile:` variants. Content `asChild` on `Command` is recorded in E19 |
| `CommandMenu` behaviour (AC5, D2)   | met    | `command-menu.test.tsx`: focus in the combobox on open, `aria-modal`; typing reports `"re"` and all 4 hits stay (no filter); ArrowDown/ArrowUp move `aria-selected` across groups with `aria-activedescendant` and the focus in the field; Enter runs `action-new-bot`; click runs; Escape closes, `onOpenChange(false)`, focus back on the trigger; empty text in `role="status"`. No `scrollIntoView`/`ResizeObserver` stub was needed                                                                                                                                                                                                                     |
| `Dialog` extension                  | met    | `description?` (no `RadixDialog.Description` and `aria-describedby` undefined without it) and `body="shortcuts"` (`px-6 pt-5 pb-6 gap-5`); the existing runtime tests of `dialog.test.tsx` are byte-for-byte unchanged, one test is added. The `@ts-expect-error` line that asserted a required description is removed: with the approved optional `description` it would be an unused directive and fail the typecheck, so it is a consequence of the additive change, not an edit of a runtime test (E19). Dialog drift cases: 0 differences                                                                                                               |
| `KeyboardShortcuts` (AC1, AC5)      | met    | `Dialog` with `body="shortcuts"`, no `description` prop, no footer; groups `h3` titles and rows with `Keys` from props; tests: named by title, no `aria-describedby`, focus trapped on the close button (Tab and Shift+Tab), Escape and Close close and return the focus, `?` does not open it                                                                                                                                                                                                                                                                                                                                                               |
| Doc comments, typed props, no text  | met    | both doc comments name the `hx-` classes and section; hit `state`/`media` reuse `SidebarItem` types; every text is a prop (tests find dialog, field, listbox, groups and options by the prop names); no `className` prop on the new components                                                                                                                                                                                                                                                                                                                                                                                                               |
| Catalog, reference, failing drift   | met    | cases `command-menu/{default,typed,empty}` and `keyboard-shortcuts/default`, overlay cases, both themes, three devices (24 frames); the phone state is the `mobile` device of each command menu case, with the reference wrapped in `.hx-shell[data-device="mobile"]` (`ReferenceMarkup` per device in `demo/reference.ts`, E19); deviations recorded in the comments of `demo/reference/command-menu.ts` and `keyboard-shortcuts.ts`. Failing first: `/tmp/t09/drift-red.txt` (`468 differences, 24 errors`, exit 1)                                                                                                                                        |
| Tests first, rule 19                | met    | `/tmp/t09/tests-red.txt`: 15 fail (all 9 `CommandMenu`, 5 `KeyboardShortcuts`, the new `Dialog` test), 5 pass (existing dialog tests); after: all pass. Each test serves a criterion                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| No `keydown` on `document`/`window` | met    | `grep -rn "addEventListener" packages/ui/src` → no output                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Gates                               | met    | below                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

Commands (run by the verifier):

- `bun install --frozen-lockfile` → `Checked 150 installs across 224 packages (no changes)`, exit 0
- `bun audit` → `No vulnerabilities found (checked 220 packages)`, exit 0
- `bun run typecheck` → exit 0
- `bun test packages/ui` (coverage) → `219 pass, 0 fail` (204 after task 08 + 15 new); `command-menu.tsx`, `keyboard-shortcuts.tsx`, `dialog.tsx` 100 % funcs, 100 % lines; all files 99.74 % funcs, 99.88 % lines; exit 0
- `bun run check` → `Checked 376 files in 2s. No fixes applied.`, `boundaries: ok (3 workspaces, 177 files)`, exit 0
- `bun run boundaries` → `boundaries: ok (3 workspaces, 177 files)`, exit 0
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift` → `1110 cases, 8922 parts, 7050 parts with reduced motion, 990 focused parts, 42 focused menu rows; 0 differences, 0 errors`; `self-test named the injected deviation`; exit 0. 1110 = 1086 after task 08 + 24 new overlay frames.

Nothing green at baseline turned red.

**Task review verdict: pass.** Rules 1, 5, 6, 7, 9, 13 (only `cmdk` 1.1.1, named by the spec, exact pin), 19 and the code conventions obeyed; edits only in the task surface; work finished; diff legible. The device-aware `ReferenceMarkup` in `demo/reference.ts` is in the surface, small (a union type and one `typeof` branch) and documented. Checking the phone through the `mobile` device of each command menu case meets the criterion's "mobile" drift case: the full-screen menu is compared in three states instead of one. E19 and E20 are technical or apply E15.

- Info: `CommandMenu` selects the first hit through `defaultValue` (uncontrolled); after the page changes the hits, cmdk's own reselection applies.
- Info: groups and rows are keyed by their label, title or action; the page must keep them unique within the menu or overview.
