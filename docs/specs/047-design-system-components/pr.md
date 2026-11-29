Closes #47

## In one minute

- **Ziel:** Jede Komponente, die die Screens in mehreren Bereichen teilen, hat eine `hx-`-Klasse mit den Werten der Screens. Die Screens tragen für diese Komponenten keine Inline-Styles mehr. `packages/ui` (#34) baut die Komponenten mit shadcn/ui und Tailwind und prüft sie gegen diese Klassen als Referenz.
- **Grundlage:** Das Audit vom 29.11. (Screens-Version `1795806652-dbb4`, Design System Version 30) und deine Entscheidungen vom selben Tag.
- **Deine Entscheidungen, umgesetzt:**
  - Fokusring überall Primärblau. Chat- und Shell-Screens werden korrigiert, `--sidebar-ring` auch.
  - Eine Komponente `EmptyState` mit fester Struktur: Bild (optional), Titel und Text, Aktionen (optional). Linksbündig; nur „Braucht dich“ bleibt zentriert, als Modifier `hx-empty--center`.
  - Eine allgemeine Touch-Regel über `data-device`: auf Tablet und Handy ist jedes Touch-Ziel mindestens 44 px groß, ohne Ausnahme; 44 px ist das Minimum, nichts wird kleiner. Composer, Segmente, Zeilenaktionen und der Chat-Knopf der Need-Karte wachsen dafür auf 44 px.
  - Der Kontext-Zähler im Handy-Composer bekommt die Klasse `hx-composer-ctx--inline`.
  - Die Anmelde-Screens nutzen die `hx-auth*`-Klassen statt Inline-Styles.
- **Neu im Design System (Version 31):**
  - drei Komponenten: `Menu` (Kopf, Trenner, Gruppen, Sprachmenü-Eintrag), `KeyboardShortcuts` und `EmptyState`;
  - Klassen für den 56-px-Kopf der Navigation, die Kontozeile, Titel und Abstände des Seitenkopfs (24/16 px), Kopf, Fuß und Leerzustand des Command-Menüs und die Fehlerbox der Anmeldung;
  - dazu einige Modifier: Liste, Seiten-Spalte, Composer, Dialog.
- **Korrigiert:**
  - Einstellungen 640 px breit;
  - Anmeldung auf dem Tablet: Wortmarke 30 px, Felder 15 px;
  - Links in der Anmeldung 13/20;
  - Typo-Token `label` 400 statt 500, `heading` 15/20 (der Seitentitel im Kopf), `mono-sm` 12/16;
  - Dialog: „Abbrechen“ als `--outline`.
- **Screens:** Der alte Stylesheet-Ordner `ds/horst/` fliegt raus. Alle 339 Artboards laden die echten Dateien des Design Systems aus `ds/pulk/` und nutzen `data-device` statt `data-dev`. Das behebt nebenbei den gelben Fokusring und den alten Schatten. Wo eine neue Regel über eine Eltern-Klasse greift, bekommt das Element seine `hx-`-Klasse neben die lokale; widersprechende lokale Regeln fallen weg. Veröffentlicht wird in Schritten: erst `ds/pulk/`, dann die Artboards in Paketen, zuletzt wird `ds/horst/` gelöscht.
- **Repo:** `docs/design/` und `docs/design-system.md` folgen Version 31. Die Klassen-Liste des Exporters bekommt `ch-ctx-s` → `hx-composer-ctx hx-composer-ctx--inline` und nennt Version 31; der Exporter schreibt eine Klasse nur einmal.
- **Prüfung:**
  - ein Skript über alle 339 Artboards: keine Inline-Styles mehr an Design-System-Klassen außer Platzierung (heute 8.607 Elemente in 133 Mustern; jedes Muster hat sein Ziel in Tabelle I);
  - alle Renders des Exporters ohne neue Warnung und mit unverändertem Text;
  - die gerenderten Seiten mit nur `bundle.css` geladen: die Werte dieser Spec;
  - die echten Screens vorher und nachher per Skript verglichen: berechnete Stile gleich, außer den erwarteten Änderungen; kein Touch-Ziel unter 44 px.
- **Sichtbare Änderungen an den Screens:**
  - Leerzustände nach einem Muster (Maschinen und Chat linksbündig, „Braucht dich“ zentriert);
  - Kopf der Shell-Seiten 10 statt 12 px Abstand;
  - auf Tablet und Handy 44 px statt kleiner: Composer-Knöpfe (40, „Antwort abbrechen“ 28), Segmente (40), Zeilenaktionen (36), Chat-Knopf der Need-Karte (28), Anhänge (36), Zitate (40), Checkboxen der Registrierung auf dem Tablet (40), sichtbar in 67 Artboards; Schalter, Breadcrumb-Links und Textlinks im Satz bekommen eine unsichtbare 44-px-Trefffläche, der Text bleibt gleich (42 Artboards, 31 davon ohne sichtbare Änderung); größere Ziele (Anmeldung auf dem Handy 48, Optionen 56, Tabellenzeilen 68 px) bleiben;
  - Fokusring blau.
- **Bewertung:** hoch (die Klassen sind ein gemeinsamer Vertrag). Darum Plan und die Aufgaben 01–03 als Wettbewerb, in der Reihenfolge Design System, Repository, Screens, Doku. Fable 5.2 ist bis 1.12. nicht verfügbar; bis dahin übernimmt Opus 5.5 die tiefen Rollen, mit vermerkter Einschränkung.
- **Nicht dabei:**
  - die React-Komponenten (#34);
  - der Export von Feature-Screens;
  - Inline-Styles von Seiteninhalten, die nur ein Bereich hat. Sie werden gezählt und kommen in ein Folge-Issue.

- Bitte prüfen: die neuen Komponenten und Klassen (Version 31), die Liste der sichtbaren Änderungen an den Screens, die Einstufung „hoch“ mit Wettbewerb, und dass der Gewinner des Wettbewerbs die Screens veröffentlicht.

## Status

Draft: the spec waits for Spec approval by Lorenz Hilpert. Nothing outside the change folder has changed yet; the artifacts are unchanged.

- Spec: [docs/specs/047-design-system-components/spec.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/047-design-system-components/spec.md)
- Log: [docs/specs/047-design-system-components/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/047-design-system-components/log.md)

## Checks so far

- Audit of the screens (Screens `1795806652-dbb4`) against Design System version 30: every `hx-` class defined; gaps in inline styles, touch sizes, empty states, command menu, menus; the focus ring contradiction.
- Cold spec challenge (requested Fable 5.2, unavailable until 2026-12-01; effective Opus 5.5): not ready at `cda102e` (rules not reaching the live screens, an unpassable warning criterion, the rating). Resolved; owner decisions on empty states and touch sizes worked in. A first revision attempt ended without output (model safeguard stop).
- Focused recheck at `fa967cf`: not ready (task order, missing `computed.ts`). Resolved.
- Second focused recheck at `0fa1a2d`: ready.
- Baseline at `a25b236`: check (156 files plus boundaries), typecheck and 125 tests pass.
- Cross-family rule not met: every worker is an Anthropic model, in separate contexts.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` (harness); the folder is `docs/specs/047-design-system-components`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
