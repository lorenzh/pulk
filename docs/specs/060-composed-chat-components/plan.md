# Plan: composed and chat components in packages/ui

**Spec:** [spec.md](spec.md)
**Approved version:** `spec.md` at commit `c04cabc`, approved by Lorenz Hilpert on 2026-11-30 (approval commit `2c7e1c4`, log row "Spec approved")
**Execution decisions considered:** None (the spec's Execution decisions section holds none)

## In one minute

- **Vorgehen:** Erst die Bausteine (Icon, Keys, SidebarItem), dann die Menü-Erweiterung mit der selbst gebauten Liste für `/` und `@`. Danach die Komponenten von klein nach groß. Ganz am Ende die Dokumentation.
- **Muster:** Jede Komponente folgt dem Rezept aus 034: Test zuerst, Komponente, Export, Katalogfall, Referenz-Markup, grüner Drift-Check.
- **Betroffen:** Nur `packages/ui` (Komponenten, Katalog, Referenzen, README), dazu `bun.lock` für `cmdk` und `docs/tech-stack.md`.
- **Tasks:** Acht. (1) Icon, Keys, SidebarItem. (2) Menü-Erweiterung und Listbox. (3) CodeBlock, InlineCode, ToolCall. (4) ApprovalCard, NeedCard, MemoryEntry, OptionCard. (5) ChatMessage. (6) Composer. (7) CommandMenu mit `cmdk` und KeyboardShortcuts. (8) Dokumentation.
- **Composer-Logik:** Die Erkennung von `/` und `@`, das Ersetzen und das Leeren nach dem Senden stehen in einer reinen Funktion. Die ist ohne Browser testbar.
- **Risiken:** `cmdk` rendert seine Zeilen als `div`. Damit der Drift-Check passt, nutzt die Treffer-Zeile die Darstellung von SidebarItem. Wo das nicht geht, wird es als Entscheidung festgehalten. Zweites Risiko: happy-dom und Textcursor. Das deckt die reine Funktion ab.
- **Kosten:** Sieben Tasks mittel, die Dokumentation niedrig. Keine Konkurrenz-Implementierung. Fable ist bis 6 Uhr gesperrt; tiefe Prüfungen laufen bis dahin auf Opus mit vermerkter Einschränkung.

## Approach

Build order follows the dependencies between the components: the parts every later component uses come first (`Icon`, `Keys`, `SidebarItem`), then the `Menu` extensions with the listbox that `Composer` needs, then the components from the smallest to the largest. `CommandMenu` comes after `Composer` so that the listbox row and `SidebarItem` are proven before `cmdk` is added. Documentation runs last (rule 12).

Chosen patterns, all from change 034 (`packages/ui/README.md`, section "Adding a component"):

- **Files:** `src/components/<name>.tsx` with `<name>.test.tsx` next to it; named exports from `src/index.ts`; catalog cases in `demo/cases/<name>.tsx` registered in `demo/cases.ts`; overlay cases listed in `overlays` of `demo/matrix.ts`; reference markup in `demo/reference/<name>.ts` registered in `demo/reference.ts`, taken from the section example or the screen markup in `docs/screens/`, with any deviation recorded in the reference file's comment (as `demo/reference/menu.ts` does).
- **Text and variants:** required text props, typed variant maps merged with `cn`; a test per component checks that its accessible names come from props.
- **Subcomponents:** where a component has more than about five props or exclusive props, it is split into exported subcomponents or slots under its AC1 row (spec AC1). Expected splits: `ChatMessage` into list, column, day separator, bot message, own message, quote, steps, attachment, thumbnail, mention, note and empty chat; `Composer` into foot, status line, field, bar, picker, send, context meter, reply line, attachment chip; `NeedCard` into the card per kind and the done line and list. The task records the exported names.
- **`Icon`:** one component with `name` (a closed union of the 28 names) and `size` (16, 14, 12, 10); the path data is a typed map copied from section Icons of `docs/design-system.md`.
- **`SidebarItem`:** a `button` with variants for the place (`nav`, `menu`, `option`), the leading media (avatar, glyph, team tile, none), `muted`, side text, state, counter and keys. Rail behaviour reads an ancestor `[data-nav="rail"]` through a Tailwind custom variant, as `data-device` does in `src/styles.css`.
- **Listbox (`/` and `@`):** an exported `MenuListbox` under the `Menu` row (variants `list` and `mention`): controlled by its owner (`options`, `activeId`, `onChoose`), rows are `SidebarItem` with `role="option"`, the owner keeps the focus and sets `aria-activedescendant`. `Menu` keeps Radix Dropdown Menu for the field, the foot, keys and side text on rows, and the submenu (Radix `Sub`, `SubTrigger`, `SubContent`).
- **Composer text logic:** a pure module `src/components/composer-query.ts` with two functions: `findQuery(text, caret)` returns the open trigger (`/` or `@`), its start and the query when the sign stands at the start of the text or after a space (D9); `insertChoice(text, query, choice)` returns the new text and caret with the typed `/…` or `@…` replaced by the choice plus one space. The component wires them to the textarea; the unit tests of the module carry the edge cases (sign in the middle of a word, several signs, caret before the sign, empty query).
- **`CommandMenu`:** `cmdk` 1.1.1 (`Command.Dialog`, `Command.Input`, `Command.List`, `Command.Group`, `Command.Item`, `Command.Empty`) with `shouldFilter={false}`; the page passes the query back and the groups of hits; hits render the `SidebarItem` look (`asChild` where `cmdk` allows it, otherwise the `SidebarItem` classes on `Command.Item`); its portal goes into the case container like `Dialog`.
- **`KeyboardShortcuts`:** composes `Dialog` (034) with `Keys`.
- **`CodeBlock` copy:** `navigator.clipboard.writeText` in the click handler; "Copied" for 2 seconds through a timer cleared on unmount; a rejected promise keeps "Copy". Tests stub `navigator.clipboard` and use fake timers.
- **Coverage:** no new ignore pattern is expected; `demo/**` is already excluded (`bunfig.toml` line 12).

## Surface touched

| Component / file                                                                                       | What changes                                                                                    | Existing tests covering it                   |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `packages/ui/src/components/{icon,keys,sidebar-item}.tsx` (new)                                        | Task 01                                                                                         | none (new)                                   |
| `packages/ui/src/components/menu.tsx`                                                                  | Task 02: field, foot, keys and side text on rows, submenu; `MenuListbox`                        | `menu.test.tsx` (must pass unchanged)        |
| `packages/ui/src/components/{code-block,tool-call}.tsx` (new)                                          | Task 03 (`InlineCode` in `code-block.tsx`)                                                      | none                                         |
| `packages/ui/src/components/{approval-card,need-card,memory-entry,option-card}.tsx` (new)              | Task 04                                                                                         | none                                         |
| `packages/ui/src/components/chat-message.tsx` (new)                                                    | Task 05                                                                                         | none                                         |
| `packages/ui/src/components/{composer,composer-query}.ts(x)` (new)                                     | Task 06                                                                                         | none                                         |
| `packages/ui/src/components/{command-menu,keyboard-shortcuts}.tsx` (new)                               | Task 07                                                                                         | none                                         |
| `packages/ui/src/index.ts`                                                                             | Each task adds its exports                                                                      | typecheck                                    |
| `packages/ui/demo/cases/*`, `demo/cases.ts`, `demo/matrix.ts`, `demo/reference/*`, `demo/reference.ts` | Each task adds its cases and reference markup                                                   | `bun run drift`                              |
| `packages/ui/package.json`, `bun.lock`                                                                 | Task 07: `cmdk` 1.1.1, exact                                                                    | `bun install --frozen-lockfile`, `bun audit` |
| `packages/ui/src/styles.css`                                                                           | Task 01: custom variant for `[data-nav="rail"]`; later tasks only if a token utility is missing | `styles.test.ts`, drift                      |
| `packages/ui/README.md`, `docs/tech-stack.md`                                                          | Task 08                                                                                         | `bun run check`                              |

## Coverage

| Contract behavior or execution decision                                                         | Task · criterion that settles it                                                |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| AC1 component list, doc comments, subcomponents                                                 | 01–07 · one criterion per component: export, doc comment with `hx-` and section |
| AC2 typed variants, `className` for layout, theme utilities                                     | 01–07 · variant criterion per component; `bun run check`                        |
| AC3 no visible text                                                                             | 01–07 · text-prop criterion and accessible-name test per component              |
| AC4 `Menu` compatible and extended (field, foot, keys, side text, submenu, list, mention)       | 02 · existing `menu.test.tsx` unchanged and passing; one criterion per new part |
| AC5 `SidebarItem` roles and `aria-current`                                                      | 01 · behaviour criterion                                                        |
| AC5 `Menu` lists and submenu keys                                                               | 02 · behaviour criteria                                                         |
| AC5 `CodeBlock` copy, `ToolCall` toggle                                                         | 03 · behaviour criteria                                                         |
| AC5 `ApprovalCard`, `NeedCard`, `MemoryEntry`, `OptionCard`                                     | 04 · behaviour criteria                                                         |
| AC5 `ChatMessage` buttons                                                                       | 05 · behaviour criterion                                                        |
| AC5 `Composer` (Enter, Shift+Enter, IME, `/` and `@` per D9, choose, clear after Send, actions) | 06 · behaviour criteria and `composer-query` unit tests                         |
| AC5 `CommandMenu`, `KeyboardShortcuts`                                                          | 07 · behaviour criteria                                                         |
| AC5 no global shortcuts                                                                         | 01–07 · review criterion: no `keydown` listener on `document` or `window`       |
| AC6 `Icon` 28 icons, sizes 16/14/12/10                                                          | 01 · icon criterion                                                             |
| AC7 theme, device, rail                                                                         | 01 · rail cases; 01–07 · drift over both themes and three devices               |
| AC8 catalog cases                                                                               | 01–07 · catalog criterion per component                                         |
| AC9 reference markup and drift                                                                  | 01–07 · reference and `bun run drift` criterion per task                        |
| AC10 `cmdk` 1.1.1 pinned, `bun audit`                                                           | 07 · dependency criterion                                                       |
| AC11 gates                                                                                      | 01–08 · verification commands (table below)                                     |
| AC12 README and `docs/`                                                                         | 08                                                                              |
| D2 mechanics in the component, data from the page                                               | 02, 06, 07 · the component reports queries and choices and does not filter      |
| D3 parts with own `hx-` class                                                                   | 01–07 · parts listed per task from the AC1 row                                  |
| D4 `Icon`, D5 `SidebarItem`, D7 `Keys`                                                          | 01                                                                              |
| D6 `cmdk` exception                                                                             | 07                                                                              |
| D8 edit of #61                                                                                  | Done after approval (log row); not a task                                       |
| D9 choosing in the lists                                                                        | 06 · `composer-query` criteria                                                  |
| Rule 20: no security review                                                                     | Spec section Security; not a task                                               |

**Unmatched rows:** None.

## Execution routing

| Task | Complexity | Why                                                                          | Implement                    | Verify and task review       |
| ---- | ---------- | ---------------------------------------------------------------------------- | ---------------------------- | ---------------------------- |
| 01   | medium     | Three components used by every later task; a new custom variant for the rail | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 02   | medium     | Extends an exported component and introduces the listbox pattern             | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 03   | medium     | Two components with clipboard, timer and expand behaviour                    | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 04   | medium     | Four components, a radio group with arrow keys                               | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 05   | medium     | Many parts and subcomponents over the existing pattern                       | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 06   | medium     | The text logic of D9 and a combobox on a textarea                            | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 07   | medium     | Adds `cmdk` and a modal command menu                                         | standard: Opus 5.5 (`opus`)  | standard: Opus 5.5 (`opus`)  |
| 08   | low        | Documentation of what was built                                              | quick: Sonnet 5.5 (`sonnet`) | quick: Sonnet 5.5 (`sonnet`) |

No task is rated high and no dependent contract changes (`Menu` stays compatible), so rule 16 competitions do not apply.

**Verification commands per task** (the verifier runs the rows that apply; deferred rows run at branch head):

| Task  | Commands                                                                                                                                         |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 01–06 | `bun run typecheck`, `bun test packages/ui` (coverage), `bun run check`, `bun run boundaries`, `bun run drift`                                   |
| 07    | the rows above, plus `bun install --frozen-lockfile` and `bun audit`                                                                             |
| 08    | `bun run check`; frontmatter and link check of the changed documents; branch head: `bun test`, `bun run typecheck`, `bun audit`, `bun run drift` |

**Branch review:** two or more tasks: comprehension Sonnet 5.5 (`sonnet`, quick) · correctness Opus 5.5 (`opus`, standard; the change is rated medium).
**Allowed fallback:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded (Constitution section 7). Fable is blocked by its usage limit until 06:00 Europe/Berlin; until then "Opus → Fable" is not usable, and the deep-tier plan review runs on Opus with the limitation recorded.

## Plan review

Pending.

## Risks

| Risk                                                                                                           | Covered by                                                                                                                                                                                                 |
| -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cmdk` renders items as `div[role=option]`, the reference as `button.hx-sidebar-item`, so the drift may differ | Task 07 compares computed styles per `data-part` (element type is not compared); it uses `asChild` if `cmdk` 1.1.1 supports it; otherwise records the markup deviation in `demo/reference/command-menu.ts` |
| `cmdk` under happy-dom (scrolling into view, `ResizeObserver`)                                                 | Task 07 stubs missing browser APIs in the test file only; a failing happy-dom behaviour that Chromium passes moves to the drift run as a recorded execution decision                                       |
| Caret and selection of a textarea in happy-dom                                                                 | The D9 logic is in the pure `composer-query` module with its own unit tests; the component test checks the wiring through `user-event`                                                                     |
| `Menu` extension breaks existing behaviour                                                                     | Task 02: `menu.test.tsx` and the existing menu drift cases run unchanged before and after                                                                                                                  |
| Radix submenu in a portal leaves the case wrapper                                                              | The `container` prop of `Menu` also reaches `SubContent`; the submenu case is an overlay case                                                                                                              |
| Rail rules need `.hx-shell` from #61                                                                           | The rail case wraps the row in a minimal `div` with `data-nav="rail"` in both pages; the reference uses `hx-shell` and `hx-shell-side` to hit the `bundle.css` selectors                                   |
| Many subcomponents push files over the complexity limit or below the coverage threshold                        | Biome cognitive complexity 15 and the 80 % threshold are task criteria; split files per component group                                                                                                    |
| The screens show page context (layout, inline styles) that is not part of a component                          | Reference markup takes only the component's region; deviations recorded in the reference file                                                                                                              |
| Fable unavailable until 06:00                                                                                  | Fallbacks of the execution agreement; limitation recorded in each worker record                                                                                                                            |

## Technical completion

**Status:** incomplete (plan review pending)

## Human Plan approval

**Requirement:** Not required (Constitution section 6, "Human Plan approval").
