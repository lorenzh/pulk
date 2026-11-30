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

Full behaviour contract: [spec.md](https://github.com/lorenzh/pulk/blob/060-composed-chat-components/docs/specs/060-composed-chat-components/spec.md#behaviour-after-the-change).

Closes #60

## Status

Pending Spec approval. Reviewable artifact: [`docs/specs/060-composed-chat-components/spec.md`](https://github.com/lorenzh/pulk/blob/060-composed-chat-components/docs/specs/060-composed-chat-components/spec.md). The presented version is the head commit of this pull request.

## What changes

Nothing is implemented yet. After approval, `@pulk/ui` gains `Icon`, `Keys`, `SidebarItem`, `InlineCode`, `CodeBlock`, `ToolCall`, `ApprovalCard`, `ChatMessage`, `Composer`, `NeedCard`, `MemoryEntry`, `OptionCard`, `CommandMenu` and `KeyboardShortcuts`, and `Menu` gains a field, a foot, keys and side text on rows, a submenu and the `list` and `mention` variants (acceptance criteria AC1–AC12). The runtime dependency `cmdk` 1.1.1 is added under an exception to rule 13.

## Tasks

Not started.

## Execution decisions

None.

## Review

Cold spec challenge: not-ready (3 blocking, 10 non-blocking findings), all resolved; the focused recheck says ready. The challenge ran on Opus 5.5 instead of the deep tier (Fable 5.2 hit a rate limit); the fallback follows Constitution section 7 and is recorded.

## Run it

Pending technical work.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
