# Plan: composed and chat components in packages/ui

**Spec:** [spec.md](spec.md)
**Approved version:** `spec.md` at commit `c04cabc`, approved by Lorenz Hilpert on 2026-11-30 (approval commit `2c7e1c4`, log row "Spec approved")
**Execution decisions considered:** E1 (line break counts like a space; a space after the query closes the list), answered by the Spec approver on 2026-11-30

## In one minute

- **Vorgehen:** Erst die Bausteine (Icon, Keys, SidebarItem), dann die Menü-Erweiterung mit der selbst gebauten Liste für `/` und `@`. Danach die Komponenten von klein nach groß, den Composer in zwei Schritten. Ganz am Ende die Dokumentation.
- **Muster:** Jede Komponente folgt dem Rezept aus 034: Test zuerst, Komponente, Export, Katalogfall, Referenz-Markup, grüner Drift-Check.
- **Betroffen:** `packages/ui`: neue Komponenten, `Menu` und `Dialog` (beide nur additiv erweitert), Katalog, Referenzen, der Drift-Runner für die neuen Menü-Fälle, README. Dazu `bun.lock` für `cmdk` und `docs/tech-stack.md`.
- **Tasks:** Zehn. (1) Icon, Keys, SidebarItem. (2) Menü-Erweiterung und Listbox. (3) CodeBlock, InlineCode, ToolCall. (4) ApprovalCard, NeedCard. (5) MemoryEntry, OptionCard. (6) ChatMessage. (7) Composer-Fuß (Statuszeile, Leiste, Picker, Senden, Meter, Antwort, Anhänge). (8) Composer-Feld mit `/`- und `@`-Liste. (9) CommandMenu und KeyboardShortcuts. (10) Dokumentation.
- **Composer-Logik:** Erkennen von `/` und `@` (auch nach Zeilenumbruch), Schließen beim Leerzeichen, Ersetzen und die Tastenzuordnung stehen in reinen Funktionen. Die sind ohne Browser testbar.
- **CommandMenu:** Der Dialog kommt aus Radix wie bei `Dialog`, `cmdk` liefert nur Suchfeld, Liste, Gruppen und Treffer; die Trefferzeile ist `SidebarItem`.
- **Risiken:** Der Drift-Check braucht passende Rahmen (Rail 56 px, Navigation 280 px) und kennt die neuen Menü-Fälle noch nicht; Task 2 erweitert ihn. happy-dom und Textcursor decken die reinen Funktionen ab.
- **Kosten:** Neun Tasks mittel, die Dokumentation niedrig. Keine Konkurrenz-Implementierung. Fable ist bis 6 Uhr gesperrt; tiefe Prüfungen laufen bis dahin auf Opus mit vermerkter Einschränkung.

## Approach

Build order follows the dependencies between the components: the parts every later component uses come first (`Icon`, `Keys`, `SidebarItem`), then the `Menu` extensions with the listbox that `Composer` needs, then the components from the smallest to the largest. `Composer` is built in two tasks: first its static foot parts, then the field with the lists. `CommandMenu` comes after `Composer` so that the listbox row and `SidebarItem` are proven before `cmdk` is added. Documentation runs last (rule 12).

Chosen patterns, all from change 034 (`packages/ui/README.md`, section "Adding a component"):

- **Files:** `src/components/<name>.tsx` with `<name>.test.tsx` next to it; named exports from `src/index.ts`; catalog cases in `demo/cases/<name>.tsx` registered in `demo/cases.ts`; overlay cases listed in `overlays` of `demo/matrix.ts`; reference markup in `demo/reference/<name>.ts` registered in `demo/reference.ts`, taken from the section example or the screen markup in `docs/screens/`, with any deviation recorded in the reference file's comment (as `demo/reference/menu.ts` does).
- **Text and variants:** required text props, typed variant maps merged with `cn`; a test per component checks that its accessible names come from props.
- **Subcomponents:** where a component has more than about five props or exclusive props, it is split into exported subcomponents or slots under its AC1 row (spec AC1). Expected splits: `ChatMessage` into list, column, day separator, bot message, own message, quote, steps, attachment, thumbnail, mention, note and empty chat; `Composer` into foot, status line, field, bar, picker, send, context meter, reply line, attachment chip; `NeedCard` into the card per kind and the done line and list. The task records the exported names.
- **Focus sweep of the drift run:** the full-page sweep stops at the first tab stop without `data-part` (`drift/run.ts` lines 264–271), so every tab stop of a new non-overlay case is a marked part (criterion in every component task).
- **`Icon`:** one component with `name` (a closed union of the 28 names) and `size` (16, 14, 12, 10); the path data is a typed map copied from section Icons of `docs/design-system.md`.
- **`SidebarItem`:** a `button` with variants for the place (`nav`, `menu`, `option`), the size context (`nav` 32, `compact` 30, `list` min-36 auto top-aligned, `mention` 36, `cmd` 36; 44 on tablet and mobile per `bundle.css` lines 223–229, 494, 722), the leading media (avatar, glyph, team tile, none), `muted`, side text, state, counter and keys. Its row classes are one exported source that `menu.tsx` also uses (Task 02 replaces the copy at `menu.tsx` lines 74–87 without changing a drift result). The team tile (`hx-team-tile`) is its own export, because `NeedCard` uses it outside a row. Rail behaviour reads an ancestor `[data-nav="rail"]` through a Tailwind custom variant, as `data-device` does in `src/styles.css`; the open-navigation rule (avatar mark hidden) applies to the `nav` place only.
- **Drift frames for the navigation:** `hx-sidebar-item` is `width: 100%` and the rail and open navigation widths come from `.hx-shell-side` (`bundle.css` lines 436–451). The catalog wraps the nav cases in a frame of the same width (56px rail, 280px open, flex column) carrying `data-nav`; the reference uses `div.hx-shell[data-nav] > div.hx-shell-side`; the frame is recorded in the reference comment.
- **Listbox (`/` and `@`):** an exported `MenuListbox` under the `Menu` row (variants `list` and `mention`): controlled by its owner (`options`, `activeId`, `onChoose`), inline (no portal, so its cases are not overlays), rows are `SidebarItem` with `role="option"`, the owner keeps the focus and sets `aria-activedescendant`. `Menu` keeps Radix Dropdown Menu for the field, the foot, keys and side text on rows, and the submenu (Radix `Sub`, `SubTrigger`, `SubContent`, the `container` passed to its portal). The submenu focuses its checked row on open through `onEntryFocus` (prevent the default, focus the checked row), because Radix roving focus picks the first row (`@radix-ui/react-menu` 2.2.1).
- **Drift runner and menu cases:** `drift/run.ts` (lines 286–336, 477–481) treats every `menu/*` overlay as one `[role=menu]` with menu item rows. Task 02 extends it: listbox cases are inline and leave the overlay path; the submenu case is held open (`Sub open`) and the focus read targets the root menu's first row; field and foot cases keep a focusable row. `compare.ts` is unchanged unless a test proves the need, then `compare.test.ts` changes with it.
- **Composer text logic:** a pure module `src/components/composer-query.ts`: `findQuery(text, caret)` returns the open trigger (`/` or `@`), its start and the query when the sign stands at the start of the text, after a space or after a line break (D9, E1), and none once a space follows the query (E1); `@` is honoured only in the team variant; `insertChoice(text, query, choice)` returns the new text and caret with the typed `/…` or `@…` replaced by the choice plus one space; `resolveKey(event state)` maps a key with list state, Shift and IME composition to an action (send, newline, move, choose, close, none), so the component's handler stays below cognitive complexity 15. The unit tests carry the edge cases (sign inside a word, several signs, caret before the sign, empty query, line break, space after the query, `@` outside a team).
- **`CommandMenu`:** built from the `radix-ui` Dialog as in `dialog.tsx` (Overlay = `hx-cmd` wrapping Content = `hx-cmd-box`, portal into the `container`), with plain `cmdk` 1.1.1 `Command` (`shouldFilter={false}`), `Command.Input`, `Command.List`, `Command.Group` and `Command.Item asChild` with `SidebarItem` as the child and an explicit unique `value` per hit. `Command.Dialog` is not used (it renders overlay and content as siblings), and `Command.Empty` is not used (it forces `role="presentation"`): the component renders the page's empty text in its own `div role="status"` when no group has hits. The footer is hidden by the component on tablet and mobile (no CSS rule hides it); the mobile full-screen rules of `bundle.css` are scoped to `.hx-shell`, so the mobile reference wraps the menu in `.hx-shell[data-device=mobile]` or records the deviation.
- **`KeyboardShortcuts`:** composes `Dialog` with `Keys`. `Dialog` gains two additive options: `description` becomes optional (no `hx-dialog-desc` without it) and a body variant `shortcuts` (`hx-dialog-body.hx-shortcuts`, `bundle.css` line 478); `dialog.test.tsx` and the dialog drift cases pass unchanged.
- **`OptionCard`:** Radix RadioGroup from `radix-ui` 1.8.1 (arrow keys, one tab stop), each item also carries `aria-disabled` for the `hx-option[aria-disabled]` look (`bundle.css` line 550).
- **`CodeBlock` copy:** `navigator.clipboard.writeText` in the click handler; "Copied" for 2 seconds through a timer cleared on unmount; a rejected promise keeps "Copy". Tests stub `navigator.clipboard` and use fake timers.
- **Coverage:** no new ignore pattern is expected; `demo/**` and `drift/run.ts` are already excluded (`bunfig.toml` lines 12, 14).

## Surface touched

| Component / file                                                                                       | What changes                                                                                                  | Existing tests covering it                   |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `packages/ui/src/components/{icon,keys,sidebar-item}.tsx` (new)                                        | Task 01 (team tile export, shared row classes)                                                                | none (new)                                   |
| `packages/ui/src/components/menu.tsx`                                                                  | Task 02: field, foot, keys and side text on rows, submenu; `MenuListbox`; rows use the `SidebarItem` classes  | `menu.test.tsx` (must pass unchanged)        |
| `packages/ui/drift/run.ts`                                                                             | Task 02: menu cases with listbox, submenu, field and foot                                                     | the drift run itself; `compare.test.ts`      |
| `packages/ui/src/components/{code-block,tool-call}.tsx` (new)                                          | Task 03 (`InlineCode` in `code-block.tsx`)                                                                    | none                                         |
| `packages/ui/src/components/{approval-card,need-card}.tsx` (new)                                       | Task 04                                                                                                       | none                                         |
| `packages/ui/src/components/{memory-entry,option-card}.tsx` (new)                                      | Task 05                                                                                                       | none                                         |
| `packages/ui/src/components/chat-message.tsx` (new)                                                    | Task 06                                                                                                       | none                                         |
| `packages/ui/src/components/composer.tsx` (new)                                                        | Task 07: foot, status line, bar, pickers, send, meter, reply line, attachment chips; Task 08: field and lists | none                                         |
| `packages/ui/src/components/composer-query.ts` (new)                                                   | Task 08                                                                                                       | none                                         |
| `packages/ui/src/components/{command-menu,keyboard-shortcuts}.tsx` (new)                               | Task 09                                                                                                       | none                                         |
| `packages/ui/src/components/dialog.tsx`                                                                | Task 09: optional `description`, body variant `shortcuts` (additive)                                          | `dialog.test.tsx` (must pass unchanged)      |
| `packages/ui/src/index.ts`                                                                             | Each task adds its exports                                                                                    | typecheck                                    |
| `packages/ui/demo/cases/*`, `demo/cases.ts`, `demo/matrix.ts`, `demo/reference/*`, `demo/reference.ts` | Each task adds its cases and reference markup                                                                 | `bun run drift`                              |
| `packages/ui/package.json`, `bun.lock`                                                                 | Task 09: `cmdk` 1.1.1, exact                                                                                  | `bun install --frozen-lockfile`, `bun audit` |
| `packages/ui/src/styles.css`                                                                           | Task 01: custom variant for `[data-nav="rail"]`; later tasks only if a token utility is missing               | `styles.test.ts`, drift                      |
| `packages/ui/README.md`, `docs/tech-stack.md`                                                          | Task 10                                                                                                       | `bun run check`                              |

## Coverage

| Contract behavior or execution decision                                                   | Task · criterion that settles it                                                                     |
| ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| AC1 component list, doc comments, subcomponents                                           | 01–09 · one criterion per component: export, doc comment with `hx-` and section                      |
| AC2 typed variants, `className` for layout, theme utilities                               | 01–09 · variant criterion per component; `bun run check`                                             |
| AC3 no visible text                                                                       | 01–09 · text-prop criterion and accessible-name test per component                                   |
| AC4 `Menu` compatible and extended (field, foot, keys, side text, submenu, list, mention) | 02 · existing `menu.test.tsx` and menu drift cases unchanged and passing; one criterion per new part |
| AC5 `SidebarItem` roles and `aria-current`                                                | 01 · behaviour criterion                                                                             |
| AC5 `Menu` lists and submenu keys (checked row focused on open)                           | 02 · behaviour criteria                                                                              |
| AC5 `CodeBlock` copy, `ToolCall` toggle                                                   | 03 · behaviour criteria                                                                              |
| AC5 `ApprovalCard`, `NeedCard` actions and error text                                     | 04 · behaviour criteria                                                                              |
| AC5 `MemoryEntry`, `OptionCard`                                                           | 05 · behaviour criteria                                                                              |
| AC5 `ChatMessage` buttons                                                                 | 06 · behaviour criterion                                                                             |
| AC5 `Composer` Stop, attach, pickers, cancel reply, remove attachment                     | 07 · behaviour criteria                                                                              |
| AC5 `Composer` Enter, Shift+Enter, IME, `/` and `@`, choose, clear after Send             | 08 · behaviour criteria and `composer-query` unit tests                                              |
| AC5 `CommandMenu`, `KeyboardShortcuts`                                                    | 09 · behaviour criteria                                                                              |
| AC5 no global shortcuts                                                                   | 01–09 · review criterion: no `keydown` listener on `document` or `window`                            |
| AC6 `Icon` 28 icons, sizes 16/14/12/10                                                    | 01 · icon criterion                                                                                  |
| AC7 theme, device, rail                                                                   | 01 · rail and open-nav cases in their frames; 01–09 · drift over both themes and three devices       |
| AC8 catalog cases                                                                         | 01–09 · catalog criterion per component; every tab stop of a non-overlay case is a marked part       |
| AC9 reference markup and drift                                                            | 01–09 · reference and `bun run drift` criterion per task; 02 · runner extension                      |
| AC10 `cmdk` 1.1.1 pinned, `bun audit`                                                     | 09 · dependency criterion                                                                            |
| AC11 gates                                                                                | 01–10 · verification commands (table below)                                                          |
| AC12 README and `docs/`                                                                   | 10                                                                                                   |
| D2 mechanics in the component, data from the page                                         | 02, 08, 09 · the component reports queries and choices and does not filter                           |
| D3 parts with own `hx-` class                                                             | 01–09 · parts listed per task from the AC1 row                                                       |
| D4 `Icon`, D5 `SidebarItem`, D7 `Keys`                                                    | 01                                                                                                   |
| D6 `cmdk` exception                                                                       | 09                                                                                                   |
| D8 edit of #61                                                                            | Done after approval (log row); not a task                                                            |
| D9 choosing in the lists                                                                  | 08 · `composer-query` criteria                                                                       |
| E1 line break counts like a space; space after the query closes                           | 08 · `composer-query` criteria                                                                       |
| Rule 20: no security review                                                               | Spec section Security; not a task                                                                    |

**Unmatched rows:** None.

## Execution routing

| Task | Complexity | Why                                                                                    | Implement                    | Verify and task review       |
| ---- | ---------- | -------------------------------------------------------------------------------------- | ---------------------------- | ---------------------------- |
| 01   | medium     | Three components used by every later task; a custom variant for the rail; drift frames | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 02   | medium     | Extends an exported component, introduces the listbox and extends the drift runner     | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 03   | medium     | Two components with clipboard, timer and expand behaviour                              | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 04   | medium     | Two components with several kinds and actions                                          | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 05   | medium     | Two components, one a radio group                                                      | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 06   | medium     | Many parts and subcomponents over the existing pattern                                 | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 07   | medium     | Many static parts of the composer foot with menus                                      | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 08   | medium     | The text logic of D9 and E1 and a combobox on a textarea                               | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 09   | medium     | Adds `cmdk`, a modal command menu and an additive `Dialog` extension                   | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 10   | low        | Documentation of what was built                                                        | quick: Sonnet 5.5 (`sonnet`) | quick: Sonnet 5.5 (`sonnet`) |

No task is rated high and no dependent contract changes (`Menu` and `Dialog` stay compatible), so rule 16 competitions do not apply.

**Verification commands per task** (the verifier runs the rows that apply; deferred rows run at branch head; the drift check runs with `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium`, see baseline):

| Task  | Commands                                                                                                                                         |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 01–08 | `bun run typecheck`, `bun test packages/ui` (coverage), `bun run check`, `bun run boundaries`, `bun run drift`                                   |
| 09    | the rows above, plus `bun install --frozen-lockfile` and `bun audit`                                                                             |
| 10    | `bun run check`; frontmatter and link check of the changed documents; branch head: `bun test`, `bun run typecheck`, `bun audit`, `bun run drift` |

**Branch review:** two or more tasks: comprehension Sonnet 5.5 (`sonnet`, quick) · correctness Opus 5.5 (`opus`, standard; the change is rated medium).
**Allowed fallback:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded (Constitution section 7). Fable is blocked by its usage limit until 06:00 Europe/Berlin; until then "Opus → Fable" is not usable.

## Plan review

**Reviewer:** requested deep tier, Fable 5.2 (blocked by its usage limit until 06:00 Europe/Berlin); fallback per Constitution section 7: Opus 5.5, effective Opus 5.5 (self-report), limitation recorded.
**Independent context:** a fresh worker in its own worktree with the approved spec, the plan and the repository, not the planner's reasoning. All permitted workers are Anthropic models.

| Question                                  | Finding                                                                                                                                                                                                                 | Resolution                                                                                                                                                 |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Does the approach deliver every behavior? | Gaps in AC5: `Command.Empty` forces `role="presentation"`; the Radix submenu focuses its first row, not the checked one; line break and space after the query open (N2)                                                 | `CommandMenu` renders its own `role="status"`; submenu focuses the checked row through `onEntryFocus`; N2 escalated to the Spec approver and answered (E1) |
| Are callers and consumers covered?        | `dialog.tsx` must change for `KeyboardShortcuts`; `drift/run.ts` breaks on the new menu cases                                                                                                                           | Both added to the surface with additive changes and their existing tests and drift cases unchanged                                                         |
| Can commands settle the decomposition?    | Tasks 04 (~1,600 lines) and 06 (~1,400) too large                                                                                                                                                                       | 04 split into 04 and 05; the composer split into 07 (foot) and 08 (field and lists); now ten tasks                                                         |
| Are the risks covered?                    | Missing: `Command.Dialog` structure, rail and nav frame widths, `.hx-shell`-scoped mobile command menu rules, menu focus logic of the runner, focus sweep stopping at unmarked tab stops, complexity of the key handler | `CommandMenu` on Radix Dialog with plain `Command`; drift frames; mobile reference wrapping; runner extension; marked tab stops; pure key resolver         |
| Does a simpler existing solution suffice? | Yes: Radix Dialog for the command menu, Radix RadioGroup for `OptionCard`, one source for the row classes, `Command.Item asChild`                                                                                       | All taken                                                                                                                                                  |

One independent review round: 4 blocking and 8 non-blocking findings, all taken.

## Risks

| Risk                                                                                  | Covered by                                                                                                                                                           |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cmdk` markup and the `hx-cmd` structure                                              | Radix Dialog with plain `Command`; `Command.Item asChild` with `SidebarItem`; explicit unique `value` per hit; own `role="status"` empty text                        |
| `cmdk` under happy-dom (`scrollIntoView`, `ResizeObserver`)                           | Task 09 stubs missing browser APIs in its test file only; a failing happy-dom behaviour that Chromium passes moves to the drift run as a recorded execution decision |
| Caret and selection of a textarea in happy-dom                                        | The D9 and E1 logic and the key mapping are pure functions with their own unit tests; the component test checks the wiring through `user-event`                      |
| `Menu` or `Dialog` extension breaks existing behaviour                                | `menu.test.tsx`, `dialog.test.tsx` and their drift cases run unchanged before and after                                                                              |
| The drift runner treats every `menu/*` overlay as one `role=menu`                     | Task 02 extends `run.ts`: listbox cases inline, submenu held open, focus read on the root menu                                                                       |
| Radix submenu in a portal leaves the case wrapper                                     | The `container` of `Menu` reaches `SubContent`; the submenu case is an overlay case                                                                                  |
| Rail and open-navigation rules need `.hx-shell-side` widths                           | Frames of 56px and 280px in the catalog; `hx-shell` and `hx-shell-side` in the reference                                                                             |
| Mobile command menu rules are scoped to `.hx-shell`                                   | Mobile reference wrapped in `.hx-shell` or the deviation recorded                                                                                                    |
| The focus sweep stops at an unmarked tab stop                                         | Criterion: every tab stop of a new non-overlay case is a marked part                                                                                                 |
| Complexity limit 15 and coverage 80 %                                                 | Pure helpers (`composer-query`), subcomponents per file group; both are task criteria                                                                                |
| The screens show page context (layout, inline styles) that is not part of a component | Reference markup takes only the component's region; deviations recorded in the reference file                                                                        |
| Fable unavailable until 06:00                                                         | Fallbacks of the execution agreement; limitation recorded in each worker record                                                                                      |

## Technical completion

**Status:** done
**Owner:** main session (planner)
**Checked version:** this file at the commit that records the log row "Plan technically complete"
**Review disposition:** 12 findings (4 blocking), all taken; N2 escalated and answered (E1); one review round, no recheck
**Next:** Preparation (no human Plan approval is required)

This technical completion marker does not supply human approval.

## Human Plan approval

**Requirement:** Not required (Constitution section 6, "Human Plan approval").
