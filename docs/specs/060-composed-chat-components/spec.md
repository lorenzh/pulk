# Spec: composed and chat components in packages/ui

**Change request:** Issue #60, "Add the composed and chat components to packages/ui": the composed and chat components of the design system as React components in `packages/ui`, so that the chat, approval and needs screens are built from the same parts and look like the screens.
**Lane:** full — `packages/ui` is a shared contract that every domain UI builds on; the change also adds a runtime dependency and extends the exported `Menu`.

## In one minute

- **Neu:** `packages/ui` bekommt 14 weitere Exporte: die 10 Komponenten aus dem Issue (ApprovalCard, ChatMessage, Composer, ToolCall, NeedCard, CodeBlock, MemoryEntry, OptionCard, CommandMenu, KeyboardShortcuts), dazu `Icon` (die Icons), `SidebarItem`, `Keys` (Tastenkappen) und `InlineCode`. Große Komponenten dürfen in Teilkomponenten zerfallen.
- **Vorgezogen aus #61:** `Icon` (alle 28 Icons) und `SidebarItem` (auch als Navigationszeile). #61 streicht beide aus seiner Liste.
- **Menu wird erweitert:** Feld mit Steuerelement (Theme im Kontomenü), Fuß mit Knopf ("Done" auf dem Phone), Tasten und Nebentext in einer Zeile, Untermenü (Sprache im Kontomenü) und die Listen nach `/` und `@`. Die bestehende Schnittstelle bleibt gültig.
- **Umfang je Komponente:** jeder Teil ihres Design-System-Abschnitts mit eigener `hx-`-Klasse, z. B. beim Chat Liste, Tagestrenner, Zitat, Anhänge, Schritte und leerer Chat. Was das Design System mit vorhandenen Komponenten löst (Tabs, EmptyState, Callout), baut die Seite.
- **Verhalten:** Die Komponente steuert die Bedienung: Tastatur, Fokus, Öffnen und Schließen, Auf- und Zuklappen, Kopieren mit kurzem "Copied", Enter sendet, Shift+Enter macht eine neue Zeile, `/` und `@` öffnen ihre Liste am Anfang des Felds oder nach einem Leerzeichen; Enter, Tab oder Klick setzt den Befehl bzw. Handle plus Leerzeichen anstelle des Getippten ein; nach dem Senden leert sich das Feld. Inhalte und Ergebnisse kommen von der Seite: Treffer und Filter, Senden, Freigeben, Antworten, Fehlertexte.
- **Texte:** Kein sichtbarer Text im Komponentencode, alle Texte sind Pflicht-Props wie bei 034.
- **Neue Abhängigkeit:** `cmdk` 1.1.1 für das Command-Menü. Das letzte Release ist älter als zwölf Monate. Dafür hast du eine Ausnahme von Regel 13 erteilt. Die `/`- und `@`-Listen im Composer baut das Paket selbst, weil dort der Fokus im Textfeld bleibt.
- **Nachweis:** Katalogfälle für alle Varianten, beide Themes und drei Geräte, Referenz-Markup und ein grüner `bun run drift`, dazu Verhaltenstests mit Testing Library.
- **Unverändert:** keine App, kein Routing, keine Daten, keine globalen Tastenkürzel (⌘K, ?, ⌘B gehören zur AppShell in #61), kein Paraglide.
- **Bitte prüfen:** die vorgezogenen Komponenten (`Icon`, `SidebarItem`, `Keys`), die `cmdk`-Ausnahme, dass die genutzten Screens final sind (auch die #61-Screens für OptionCard und CodeBlock), die deutsche Copy der Screens (vom Exporter übersetzt) und ob ich #61 nach der Freigabe anpassen darf.

## Problem

Domain UIs for chat, approvals and needs cannot be built from `packages/ui`: the composed components are missing, and so are the parts they rest on (icons, the sidebar row, the listbox menus). Each domain UI would otherwise rebuild them and drift from the screens.

## Current behaviour

**Read at:** `20f7a64` (`main`).

- `packages/ui` exports 18 components and `cn` (`packages/ui/src/index.ts`); none of the 10 requested components, `Icons`, `SidebarItem` or `Keys` exists (`ls packages/ui/src/components`).
- `Menu` (`packages/ui/src/components/menu.tsx`) is built on Radix Dropdown Menu with entries `item`, `radio`, `separator`, `label`, `header` and variants `default`, `compact`, `account`, `language`. Its doc comment (lines 180–193) lists what change 034 left out: `hx-menu-field`, `hx-menu-foot`, the listbox with a selected option (`hx-sidebar-item[aria-selected]`), the keys of a row (`hx-keys`), `hx-menu--list` and `hx-menu--mention`. It styles its rows as `hx-sidebar-item` internally (lines 71–74); no `SidebarItem` is exported.
- Design-system sections in `docs/design-system.md`: Icons (line 530, 28 icons), ApprovalCard (645), ChatMessage (893), CodeBlock (963), CommandMenu (987), Composer (1026), KeyboardShortcuts (1295), MemoryEntry (1379), Menu (1404), NeedCard (1461), OptionCard (1501), SidebarItem (1668), ToolCall (1775). Their classes are in `docs/design/bundle.css` (for example `.hx-menu--list` line 225, `.hx-kbd` and `.hx-keys` lines 475–476).
- Screens on `main` (artifact versions `1795984361-438f` and `1796075448-d896`): `docs/screens/chat.md` (bot and team chat, commands, mentions, permission menu, approval, attachments, tool calls), `needs.md` (all kinds of need, done line, empty, loading, error), `shell.md` (command menu, keyboard shortcuts, account menu and its language submenu), `bots.md` (new bot with option cards, memory), `machines.md` (code blocks of the pairing). Their German copy was translated by the exporter and is confirmed at this Spec approval.
- Rules in force: `packages/ui` is presentational, variants are typed props, the doc comment names the `hx-` counterpart and the section (`docs/code-conventions.md` lines 148–157); no visible text in component code (section UI texts); coverage at least 80 % lines and functions per loaded file (`bunfig.toml` line 8); `bun run drift` is a head gate (Constitution section 4).
- The rail of the navigation is scoped in `bundle.css` to `.hx-shell[data-nav="rail"] .hx-shell-side` (lines 445–450), and the avatar mark of a sidebar row is hidden in the open navigation by `.hx-shell:not([data-nav="rail"]) .hx-shell-side .hx-sidebar-item .hx-avatar > .hx-mark` (line 451). `hx-shell` and `hx-shell-side` belong to `AppShell` (#61).
- The "page provides" lines of the sections (for example CommandMenu, Composer, CodeBlock) name the consumer of `bundle.css`; with React components that consumer is the component (D2). The design system itself is not changed by this change.
- `cmdk` 1.1.1 (registry, read 2026-11-30): first release 2020-10-08, 45,136,198 downloads in the week 2026-11-23 to 2026-11-29, license MIT, latest release 2025-03-14, GitHub Advisory Database: 0 advisories. Dependencies: `@radix-ui/react-dialog`, `-id`, `-primitive`, `-compose-refs`; peer `react` and `react-dom` `^18 || ^19`. It fails the rule 13 threshold "a release within the last twelve months".

Already shipped: nothing of the request.

## Behaviour after the change

The numbers are the acceptance criteria AC1–AC12.

### The package

1. **AC1, component list.** `@pulk/ui` additionally exports these components, each with its `hx-` counterpart and design-system section in its doc comment, and its states shown in the named screens:

   | Component           | `hx-` counterpart (with its parts)                                                                                                                                                                                                 | Section           | Screens                             |
   | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ----------------------------------- |
   | `Icon`              | inline SVG of the 28 icons                                                                                                                                                                                                         | Icons             | all                                 |
   | `Keys`              | `hx-keys`, `hx-kbd`                                                                                                                                                                                                                | KeyboardShortcuts | `shell.md`                          |
   | `SidebarItem`       | `hx-sidebar-item` and `-name`, `-sub`, `--muted`, `hx-sidebar-glyph`, `hx-team-tile` (also used by `NeedCard`), `hx-count`                                                                                                         | SidebarItem       | `shell.md`, `chat.md`               |
   | `Menu` (extended)   | `hx-menu-field`, `hx-menu-label`, `hx-menu-foot`, `hx-menu--list`, `hx-menu--mention`, rows with `aria-selected`, `hx-keys` and `-sub`, a submenu                                                                                  | Menu              | `chat.md`, `shell.md`               |
   | `CodeBlock`         | `hx-code`, `hx-code-head`, `hx-code--terminal`, `t-prompt`; `code.hx-code-inline` as the export `InlineCode`                                                                                                                       | CodeBlock         | `machines.md`, `chat.md`            |
   | `ToolCall`          | `hx-tool`, `hx-tool-head`, `-name`, `-arg`, `-meta`, `-chevron`, `hx-terminal` with `t-prompt`, `t-muted`, `t-ok`, `t-err`                                                                                                         | ToolCall          | `chat.md` ("Bot chat – tool calls") |
   | `ApprovalCard`      | `hx-approval`, `-head`, `-text`, `-actions`, `-always`, `-error`                                                                                                                                                                   | ApprovalCard      | `chat.md`, `needs.md`               |
   | `ChatMessage`       | `hx-chat-list` (`--empty`), `hx-chat-col`, `hx-day`, `hx-msg`, `hx-msg-body`, `hx-msg-meta`, `hx-msg--me`, `hx-msg--me-cont`, `hx-bubble`, `hx-quote`, `hx-steps`, `hx-step`, `hx-attachment`, `hx-thumb`, `hx-mention`, `hx-note` | ChatMessage       | `chat.md`                           |
   | `Composer`          | `hx-chat-foot` (`--team`), `hx-chat-foot-col`, `hx-chat-status`, `-text`, `hx-composer`, `-row`, `-input`, `-tools`, `-bar`, `-pick`, `-caret`, `-send`, `-ctx` (`--inline`), `hx-meter` (`--sm`), `-fill`, `-limit`               | Composer          | `chat.md`                           |
   | `NeedCard`          | `hx-need`, `-top`, `-who`, `-time`, `-text`, `-sub`, `-actions`, `-open`, `-reply`, `hx-chips`, `hx-need-done`, `hx-need-list`                                                                                                     | NeedCard          | `needs.md`                          |
   | `MemoryEntry`       | `hx-memory`, `-head`, `-key`, `-text`, `-log`                                                                                                                                                                                      | MemoryEntry       | `bots.md` ("Memory")                |
   | `OptionCard`        | `hx-options` (`hx-grid-3`), `hx-option`, `hx-option-text`, `hx-dot`, `hx-radio`                                                                                                                                                    | OptionCard        | `bots.md` ("New bot" states)        |
   | `CommandMenu`       | `hx-cmd`, `-box`, `-head`, `-input`, `-list`, `-group`, `-empty`, `-foot`, `-hint`; hits as `SidebarItem`                                                                                                                          | CommandMenu       | `shell.md` (command menu states)    |
   | `KeyboardShortcuts` | `hx-shortcuts`, `hx-shortcut-group`, `hx-shortcut-title`, `hx-shortcut` in a `Dialog`                                                                                                                                              | KeyboardShortcuts | `shell.md` ("Keyboard shortcuts")   |

   If the plan finds that a class of this table is named differently in `bundle.css`, it corrects the cell; adding or removing a row needs a new decision. Under a row the plan may split a component into exported subcomponents or slots (code conventions, Composition over configuration) without a new decision. A component covers every part of its section that has its own `hx-` class (D3); what the section solves with existing components (filter tabs, empty, error, loading of a page) stays with the page.
2. **AC2, typed variants and existing rules.** The rules of change 034 hold for every new component: variants, sizes and states are typed props with closed value sets; `className` carries layout only and is merged with `tailwind-merge`; only theme utilities; Biome passes. A bot state uses `StateMark` or its marks, never colour alone.
3. **AC3, no visible text.** No component code contains a user-visible text or an accessible name. Every text is a required prop or `children`: for example "Approval needed", "Approve", "Deny", "Copy", "Copied", "Stop", "Send", the placeholder of the composer, the label of the context meter, the empty text of the command menu, the hints of its footer, the close label of the shortcuts. A component without its required text does not typecheck. Glyphs that the design system fixes as signs (`$`, ✓, ✗, ›, ▾) are not text.
4. **AC4, `Menu` stays compatible.** The existing entries, variants and props of `Menu` keep their behaviour; its existing tests pass unchanged. The new parts are additive: a field entry with a label and a control, a foot entry with one full-width button, keys and a side text (`hx-sidebar-item-sub`) on an item row, a submenu entry (a `menuitem` row with `aria-haspopup="menu"`, its current value as side text and a chevron, opening a `compact` menu of radio rows, as "Account menu – language" in `docs/screens/shell.md`), the variants `list` and `mention`.

### Behaviour of the components (D2: mechanics in the component, data from the page)

5. **AC5, keyboard and focus.** Tests through the public interface prove:
   - `CommandMenu`: opens as a modal dialog with the focus in the search field; typing reports the query to the page (the page filters; the component does not); ArrowUp and ArrowDown move the selected hit (`aria-selected`) across groups; Enter runs the selected hit; Escape closes and returns the focus to the trigger; with no hits it shows the page's empty text in `role="status"`.
   - `Composer`: Enter sends (reports the text), Shift+Enter inserts a line break, Enter during an IME composition does not send; `/` typed at the start of the field or after a space opens the command list; `@` typed at the start or after a space (team chat) opens the mention list; both report the typed query (the text after the sign) to the page; while a list is open the focus stays in the field, ArrowUp and ArrowDown move the selection, Enter, Tab or a click chooses, Escape closes the list without clearing the text; choosing replaces the typed `/…` or `@…` with the chosen command or handle plus one space, with the cursor after it (D9); after Send the component clears the field; the pickers open their menus; Stop, attach, cancel reply and remove attachment report their action.
   - `Menu` lists `list` and `mention`: a listbox with `role="option"` rows and `aria-selected`, used by the composer as above.
   - `Menu` submenu: Enter, Space or ArrowRight on the submenu row opens it with the focus on the checked row; choosing a radio row reports its value and closes the submenu; Escape or ArrowLeft closes the submenu and returns the focus to its row.
   - `ToolCall`: the head is a button with `aria-expanded`; click, Enter or Space toggles the output; a call starts collapsed, and only a failed call (`blocked`) may start open.
   - `MemoryEntry`: the history expands and collapses by a button with `aria-expanded`; Approve and Discard report their action.
   - `OptionCard`: a radio group; ArrowUp, ArrowDown, ArrowLeft and ArrowRight move and select within the group, skipping options with `aria-disabled`; one tab stop.
   - `CodeBlock`: Copy writes the text to the clipboard (`navigator.clipboard.writeText`) and shows the "Copied" text for 2 seconds, then the "Copy" text again; if the clipboard refuses, the label stays "Copy" and nothing throws.
   - `ApprovalCard` and `NeedCard`: Approve, Deny, Always allow, answer chips, Send of the reply (also by Enter in its field), Reply and Open chat report their action; an error text from the page shows below the actions and the buttons stay.
   - `KeyboardShortcuts`: a `Dialog`: the focus is trapped, Escape and the close button close it, the focus returns to the trigger.
   - `ChatMessage`: quote, attachment and thumbnail are buttons that report their action.
   - `SidebarItem`: a button; `aria-current="page"` when it is the open page; `role="option"` with `aria-selected` or `role="menuitem"` when used in a menu.

   Every interactive element has an accessible name. Global shortcuts (⌘K, ?, ⌘B, ⌘.) are not registered by any component.
6. **AC6, icons.** `Icon` renders each of the 28 icons of the table in section Icons with its `viewBox` and path data, 1.5px stroke in `currentColor`, round ends, no fill (except `stop`), always `aria-hidden`, at the sizes 16, 14, 12 and 10 px (10 px: `stop` in the Stop buttons, `close` in attachment chips, as the screens show). The new components take their icons from it.
7. **AC7, theme and device.** The look switches through `data-theme`, the touch rules through `data-device` on an ancestor, as `bundle.css` does. `SidebarItem` in the navigation reads an ancestor with `data-nav`: with `data-nav="rail"` the row is centred, name and word are hidden and the counter sits at the top right; without it the mark on its avatar is hidden. The selector `[data-nav="rail"]` is the contract with `AppShell` (#61), which sets the attribute; in a menu the row ignores it. The touch sizes of the sections (G1, X6) hold on tablet and mobile.

### Catalog, drift check and gates

8. **AC8, catalog.** The catalog `demo/` shows every new component and every new `Menu` part in all variants and states of its section and of its screens, in both themes and on the three devices, each case with a stable `data-case` id, with English sample text.
9. **AC9, reference and drift.** Each new case has reference markup from the section's example or the screen's markup, and `bun run drift` passes for all cases, old and new.
10. **AC10, dependency.** `cmdk` 1.1.1 is added to `packages/ui` as a pinned runtime dependency for `CommandMenu`, with the rule 13 facts above and the exception of D6 recorded. `bun audit` passes. No other dependency is added.
11. **AC11, gates.** `bun run check`, `bun run typecheck`, `bun test` (coverage threshold) and `bun run boundaries` pass. No Playwright end-to-end test is required (rule 10: a library change).
12. **AC12, documentation.** The README of `packages/ui` lists the new components and the new `Menu` parts and keeps its frontmatter; `docs/` is updated where the change made it wrong or incomplete (for example the dependency in `docs/tech-stack.md`).

## Out of scope

The other components of #61 (AppShell, AuthCard, Page, Settings, ItemList, GridList, DataTable, Logo), `apps/web`, domain `-ui` packages, data fetching, routing, the global keyboard shortcuts, Paraglide (#57), the page layouts (`hx-page-col--needs`, the needs filter tabs), changes to `docs/design-system.md` and `docs/design/`, `hx-avatar-stack`, the avatar presets, syntax highlighting (the design system forbids it).

## New dependencies (rule 13)

| Package | Version      | Purpose                                                                                                                                                                 | Built-in or alternative considered                                                                                                                                                                                                                                                                                                                                                        | Rule 13 facts (npm registry and GitHub Advisory Database, 2026-11-30)                                                                                                                                |
| ------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cmdk`  | 1.1.1, exact | `CommandMenu`: dialog, combobox input, grouped listbox with `aria-selected`, keyboard movement across groups, with `shouldFilter={false}` because the page filters (D2) | Radix Dialog plus a hand-built combobox and listbox, the same mechanics the `Composer` lists need. Rejected for `CommandMenu`: `cmdk` brings a tested combobox, grouping and ARIA wiring, and shadcn/ui, which `docs/tech-stack.md` line 87 names as the component source, builds its `Command` on it; the `Composer` lists keep the focus in the textarea and use the hand-built listbox | first release 2020-10-08 (pass); 45,136,198 weekly downloads (pass); last release 2025-03-14 (**fail**, more than twelve months); MIT (pass); 0 advisories (pass). Exception D6 by the Spec approver |

## Proposals to the project documents (rule 15)

None. The documentation task adds `cmdk` to `docs/tech-stack.md` as a description of what was built and updates the README of `packages/ui`.

## Security (rule 20)

No trust boundary of `docs/security.md` is touched. `ApprovalCard` and `NeedCard` only display an approval and report the button pressed to the page; sending, authorising and recording the decision stay in the hub (`docs/architecture.md`, command approval). No security review is required. The components render text as React children, never as HTML.

## Resolved decisions

| #   | Question                                                                                                                                                      | Answer                                                                                                                                                                                                                                                                                  | Source                             | Acceptance impact |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ----------------- |
| D1  | Which screens does the change build against?                                                                                                                  | Export the screens first; they are on `main` (`docs/screens/chat.md`, `needs.md`, `shell.md`, `bots.md`, `machines.md`).                                                                                                                                                                | Owner, 2026-11-30 (PR #64, #65)    | AC1, AC8, AC9     |
| D2  | How much behaviour lives in a component? (The "page provides" lines of the design system name the consumer of `bundle.css`; the design system is not edited.) | Mechanics yes, data no: the component owns keyboard, focus, open and close, expand and collapse, copy with a short "Copied", Enter and Shift+Enter, `/` and `@` opening their lists. The page owns content and results: hits and filtering, sending, approving, answering, error texts. | Owner, 2026-11-30                  | AC5               |
| D3  | Which parts of a design-system section does a component build?                                                                                                | Every part of its section that has its own `hx-` class. What the section solves with existing components (filter tabs = `Tabs`, empty = `EmptyState`, error = `Callout`, loading = `hx-skel`) stays with the page; the page layout (`hx-page-col--needs`) belongs to #61.               | Owner, 2026-11-30                  | AC1, AC8          |
| D4  | How does the change get its icons, while `Icons` is listed in #61?                                                                                            | Pull `Icons` into this change: an exported `Icon` with all 28 icons; the new components use it. #61 drops `Icons` from its list.                                                                                                                                                        | Owner, 2026-11-30                  | AC1, AC6          |
| D5  | Who builds `SidebarItem`, whose row the hits and menu lists use?                                                                                              | Pull `SidebarItem` into this change and export it in full, the navigation row included. `Menu`, `CommandMenu` and `Composer` use it. #61 drops `SidebarItem` from its list.                                                                                                             | Owner, 2026-11-30                  | AC1, AC5, AC7     |
| D6  | May `cmdk` be added although its last release is older than twelve months?                                                                                    | Yes, an explicit exception to rule 13 by the Spec approver, for `cmdk` 1.1.1 in `packages/ui`.                                                                                                                                                                                          | Owner, 2026-11-30                  | AC10              |
| D7  | Is `Keys` its own export?                                                                                                                                     | Yes: `hx-keys` and `hx-kbd` are used by `KeyboardShortcuts`, `CommandMenu`, menu rows and later the app shell; one export avoids copies. Technical decision of the spec author within D3.                                                                                               | Spec author, 2026-11-30            | AC1               |
| D8  | May the agent update issue #61 after approval?                                                                                                                | Proposed: after Spec approval the agent edits #61 once to drop `Icons` and `SidebarItem` and link this spec. Confirmed by the Spec approval.                                                                                                                                            | Spec author; confirmed at approval | Delivery          |
| D9  | How does choosing in the `/` and `@` lists behave?                                                                                                            | `/` and `@` open their list at the start of the field or after a space. Enter, Tab or a click chooses. The component replaces the typed `/…` or `@…` with the chosen command or handle plus one space, the cursor after it. After Send the component clears the field.                  | Owner, 2026-11-30 (two answers)    | AC5               |

**Open questions:** None.

## Execution agreement

**Inherited policy:** `docs/CONSTITUTION.md` section 7 at `20f7a64` (tiers, roles, fallbacks, identity evidence, isolation, decisions, limits, terminal failure, competitions), sections 4 and 6 (gates, delivery, PR mode).
**New policy answers and permanence:** D6 (run-only exception for `cmdk`). No Constitution amendment.

| Surface / provider                       | Model / effort                                                                  | Status and evidence                                                                                    | Access and isolation                                                                        |
| ---------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| Claude Code native Agent tool, Anthropic | `sonnet` (Sonnet 5.5), `opus` (Opus 5.5), `fable` (Fable 5.2); effort inherited | configured: the tool's `model` enum lists them, 2026-11-30; confirmed per worker by its reported model | read/write in a git worktree of this change or a scratch worktree; fresh context per worker |
| Taube (`taube` CLI)                      | —                                                                               | not installed (`command -v taube` exits 1, 2026-11-30); also an external CLI, which needs an amendment | not used                                                                                    |

| Rule                          | Agreed value                                                                                                              | Source                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Change rating                 | medium: many files and new patterns (combobox, listbox in a field), no dependent contract changes; Plan rates each task   | spec author; Constitution section 7 |
| Role bindings and ceiling     | Tier table of section 7: quick Sonnet 5.5, standard Opus 5.5, deep Fable 5.2; Sonnet never above quick                    | Constitution section 7              |
| Requested/effective evidence  | Each worker record states the requested and the effective model                                                           | Constitution section 7              |
| Ordered fallbacks             | Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure                             | Constitution section 7              |
| Cross-provider review         | Not available; fresh context on a different model where the tier allows                                                   | Constitution section 7              |
| Unexpected decisions          | Technical: decide and document under Execution decisions. Observable product behaviour: stop, ask the Spec approver, wait | Constitution section 7              |
| Task attempts / branch cycles | 3 / 3; counters persist                                                                                                   | Constitution section 7              |
| Packet/dispatch recovery      | One packet repair and one unusable-output retry per task before the fallback route                                        | Constitution section 7              |
| Terminal failure disposition  | PR stays a draft marked incomplete with the unmet checks; local branch and failure report if publication is impossible    | Constitution section 7              |
| Required human gates          | Spec only; no human Plan approval                                                                                         | Constitution section 6              |
| Publication                   | Draft PR to `main` before the Spec gate; the same PR is marked ready at delivery; the agent never merges                  | Constitution section 6              |
| Publication attempts          | 3 per checkpoint                                                                                                          | Constitution section 7              |
| Commit/push cadence           | Commit cadence table of section 6; push at each human gate and at delivery                                                | Constitution section 6              |

## Cold spec challenge

**Reviewer:** requested deep tier, Fable 5.2: failed with a rate limit (HTTP 429); fallback per Constitution section 7 to Opus 5.5, effective model Opus 5.5 (self-report), limitation recorded.
**Verdict:** not-ready (3 blocking, 10 non-blocking), all resolved below; after the recheck: ready.
**Focused recheck:** ready; all 13 findings resolved; two regressions of the fixes (the D9 row outside the table, a leftover "Icons") corrected.

| Finding                                                                         | Evidence                                                                     | Resolution                                                                                                     |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| B1 (blocking): the language submenu of the account menu (#60 screen) is missing | `docs/screens/shell.md` "Account menu – language"                            | AC1, AC4 and AC5 add the submenu and the side text on item rows; In one minute updated                         |
| B2 (blocking): rule 13 needs the alternative considered for `cmdk`              | Constitution rule 13; 034 spec precedent                                     | New section "New dependencies (rule 13)"                                                                       |
| B3 (blocking): choosing in the `/` and `@` lists is not settled                 | `docs/screens/chat.md` transitions of "commands and skills" and "mentioning" | Asked the owner: D9; AC5 updated                                                                               |
| N1: 10 px icons                                                                 | `chat.md` (`stop`, `close` at 10 px)                                         | AC6 adds 10 px                                                                                                 |
| N2: `hx-need-list` and the team tile of `NeedCard`                              | `design-system.md` NeedCard; `needs.md`                                      | `hx-need-list` assigned to `NeedCard`; the team tile comes from `SidebarItem`'s part and is used by `NeedCard` |
| N3: In one minute count and names                                               | spec                                                                         | 14 exports named, `Icon` and `InlineCode` included                                                             |
| N4: "page provides" versus D2                                                   | `design-system.md` sections                                                  | D2 and Current behaviour state the reading; out of scope: changes to the design system                         |
| N5: rule 15 and rule 20 statements missing                                      | 034 spec precedent                                                           | Sections added                                                                                                 |
| N6: one export per row blocks a split                                           | code conventions, Composition over configuration                             | AC1 allows subcomponents and slots under a row                                                                 |
| N7: the rail contract with `AppShell`                                           | `bundle.css` lines 445–451                                                   | AC7 fixes `[data-nav="rail"]` as the contract                                                                  |
| N8: duration of "Copied"                                                        | AC5                                                                          | 2 seconds                                                                                                      |
| N9: the screens being final is not in the approval scope                        | `CLAUDE.md`, Design                                                          | Approval scope extended                                                                                        |
| N10: wrong line numbers of `menu.tsx`                                           | `menu.tsx` lines 71–74, 180–193                                              | Corrected                                                                                                      |

## Approval

- Gate state: approved
- Presented version: `spec.md` blob `b2f53a4083be` at commit `c04cabc`
- Publication evidence: draft PR #66 (https://github.com/lorenzh/pulk/pull/66), head `c04cabc`, target `main`, draft; attempt 1/3 (the first push was rejected by the pre-push typecheck because the worktree had no installed dependencies; `bun install`, then pushed)
- Approved by: Lorenz Hilpert on 2026-11-30 ("Approved", in the session)
- Approved version: the presented version (`spec.md` at commit `c04cabc`), unchanged
- Scope: behaviour, resolved decisions (D6 exception and D8 included), execution agreement, the German copy of the screens, and that the screens named in AC1 are final, including the #61 screens used for `OptionCard` (`bots.md`) and `CodeBlock` (`machines.md`).
- Rework rounds: 0

## Execution decisions

None.
