# 060: Add the composed and chat components to packages/ui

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

### Plan

- **Vorgehen:** Erst die Bausteine (Icon, Keys, SidebarItem), dann die Menü-Erweiterung mit der selbst gebauten Liste für `/` und `@`. Danach die Komponenten von klein nach groß, den Composer in zwei Schritten. Ganz am Ende die Dokumentation.
- **Muster:** Jede Komponente folgt dem Rezept aus 034: Test zuerst, Komponente, Export, Katalogfall, Referenz-Markup, grüner Drift-Check.
- **Betroffen:** `packages/ui`: neue Komponenten, `Menu` und `Dialog` (beide nur additiv erweitert), Katalog, Referenzen, der Drift-Runner für die neuen Menü-Fälle, README. Dazu `bun.lock` für `cmdk` und `docs/tech-stack.md`.
- **Tasks:** Zehn. (1) Icon, Keys, SidebarItem. (2) Menü-Erweiterung und Listbox. (3) CodeBlock, InlineCode, ToolCall. (4) ApprovalCard, NeedCard. (5) MemoryEntry, OptionCard. (6) ChatMessage. (7) Composer-Fuß (Statuszeile, Leiste, Picker, Senden, Meter, Antwort, Anhänge). (8) Composer-Feld mit `/`- und `@`-Liste. (9) CommandMenu und KeyboardShortcuts. (10) Dokumentation.
- **Composer-Logik:** Erkennen von `/` und `@` (auch nach Zeilenumbruch), Schließen beim Leerzeichen, Ersetzen und die Tastenzuordnung stehen in reinen Funktionen. Die sind ohne Browser testbar.
- **CommandMenu:** Der Dialog kommt aus Radix wie bei `Dialog`, `cmdk` liefert nur Suchfeld, Liste, Gruppen und Treffer; die Trefferzeile ist `SidebarItem`.
- **Risiken:** Der Drift-Check braucht passende Rahmen (Rail 56 px, Navigation 280 px) und kennt die neuen Menü-Fälle noch nicht; Task 2 erweitert ihn. happy-dom und Textcursor decken die reinen Funktionen ab.
- **Kosten:** Neun Tasks mittel, die Dokumentation niedrig. Keine Konkurrenz-Implementierung. Fable ist bis 6 Uhr gesperrt; tiefe Prüfungen laufen bis dahin auf Opus mit vermerkter Einschränkung.

Full behaviour contract: [spec.md](https://github.com/lorenzh/pulk/blob/060-composed-chat-components/docs/specs/060-composed-chat-components/spec.md#behaviour-after-the-change). Plan: [plan.md](https://github.com/lorenzh/pulk/blob/060-composed-chat-components/docs/specs/060-composed-chat-components/plan.md).

Closes #60

## Status

Ready for review. All ten tasks passed implementation, independent verification and task review on their first attempt; the branch review (cycle 1 of 3) is clean.

## What changes

`@pulk/ui` gains `Icon` (28 icons), `Keys`, `SidebarItem`, `CodeBlock` and `InlineCode`, `ToolCall`, `ApprovalCard`, the `Need*` parts, `MemoryEntry`, `OptionCard`, the `Chat*` parts, the `Composer*` parts with the `/` and `@` lists, `CommandMenu` and `KeyboardShortcuts`. `Menu` gains a field, a foot, keys and side text on rows, a submenu, `side`, and `MenuListbox` (`list`, `mention`); `Dialog` gains an optional `description` and the body `shortcuts`. Both stay compatible. The runtime dependency `cmdk` 1.1.1 is added under the rule 13 exception D6. The README of `packages/ui` and `docs/tech-stack.md` are updated.

## Tasks

| Task                               | Result                                                                                 |
| ---------------------------------- | -------------------------------------------------------------------------------------- |
| 01 Icon, Keys, SidebarItem         | passed, attempt 1/3                                                                    |
| 02 Menu extensions and the listbox | passed, attempt 1/3 (plus a follow-up keeping Tab with Radix in menus without a field) |
| 03 CodeBlock, InlineCode, ToolCall | passed, attempt 1/3                                                                    |
| 04 ApprovalCard, NeedCard          | passed, attempt 1/3                                                                    |
| 05 MemoryEntry, OptionCard         | passed, attempt 1/3                                                                    |
| 06 ChatMessage                     | passed, attempt 1/3                                                                    |
| 07 Composer foot                   | passed, attempt 1/3                                                                    |
| 08 Composer field and lists        | passed, attempt 1/3                                                                    |
| 09 CommandMenu, KeyboardShortcuts  | passed, attempt 1/3                                                                    |
| 10 Documentation                   | passed, attempt 1/3                                                                    |

Each task record in [`tasks/`](https://github.com/lorenzh/pulk/blob/060-composed-chat-components/docs/specs/060-composed-chat-components/tasks) holds the failing-first evidence and both verdicts.

## Execution decisions

21 decisions after approval are recorded in [spec.md, Execution decisions](https://github.com/lorenzh/pulk/blob/060-composed-chat-components/docs/specs/060-composed-chat-components/spec.md#execution-decisions). Answers of the Spec approver: E1 (line break counts like a space; a space after the query closes the list), E9 confirmation (Copy without `$`), E12 and E15 (where screen markup and the design system differ, the design system wins), E21 (four composer details confirmed). The other rows are technical agent decisions inside the approved scope, among them two granted surface extensions (`Menu` `side`, three overlay cases in `demo/matrix.ts`).

## Review

Branch review cycle 1 of 3: clean (approve with suggestions), recorded in [review.md](https://github.com/lorenzh/pulk/blob/060-composed-chat-components/docs/specs/060-composed-chat-components/review.md). Comprehension: Sonnet 5.5; correctness: Opus 5.5 (same model family as the authors; cross-provider review is not available). No fix, gap or respec. Nine can-fix findings are collected for one follow-up issue, among them `NeedQuestion` sending on a Safari IME Enter (`keyCode` 229).

Gates at the branch head, local: `bun run check`, `bun run typecheck`, `bun test` (367 pass), `bun run boundaries`, `bun audit` (no vulnerabilities), `bun run drift` (1110 cases, 0 differences). The spec challenge, plan review and branch correctness review ran on Opus 5.5 instead of Fable 5.2, which was blocked by its usage limit; the fallback follows Constitution section 7.

## Run it

From the repository root: `bun install`, then `bun run --cwd packages/ui demo` for the catalog. The drift check needs Chromium: `PLAYWRIGHT_CHROMIUM_EXECUTABLE=<path to chromium> bun run drift`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
