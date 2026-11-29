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

Ready for review: tasks 01–04 are done and both artifacts are published.

- **Design System artifact:** version 31, `1795973506-2e88` (from version 30, `1795917045-e190`).
- **Screens artifact:** `1795984361-438f` (version 44; from `1795806652-dbb4`), published in four steps: `ds/pulk/` (version 41 `1795984145-a860`), 196 artboards (version 42 `1795984242-9f07`), 143 artboards (version 43 `1795984320-aad5`), `ds/horst/` removed (version 44).
- **Repository:** `docs/design/` and `docs/design-system.md` follow version 31; class map `ch-ctx-s` → `hx-composer-ctx hx-composer-ctx--inline`; `render` writes each class once; the skill `exporting-design` refreshes `ds/pulk/` in the Screens artifact on every sync.
- **Follow-up issue:** FOLLOWUP (the 2,389 remaining unclassed inline styles in 90 patterns, page content outside table U, and two pre-existing local rules that differ beyond notation).
- Spec: [docs/specs/047-design-system-components/spec.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/047-design-system-components/spec.md)
- Plan: [docs/specs/047-design-system-components/plan.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/047-design-system-components/plan.md)
- Review: [docs/specs/047-design-system-components/review.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/047-design-system-components/review.md)
- Log: [docs/specs/047-design-system-components/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/047-design-system-components/log.md)

## Checks

- **Spec criteria 1–14** pass at the head (branch review, cycle 1 and recheck); criteria 6–8 under owner decision E18. Criterion 15 is this PR's `ci` run.
- **Design System version 31:** 73 new classes defined; tokens change only T1–T3; stylesheet probe 38 of 38 checks before the publish; downloaded version byte-identical to the approved copy.
- **Screens:** 339 artboards; `violations 0` on design-system elements; table U `PASS`; all renders exit 0 without new warnings and with unchanged copy (except the random avatar label, R1); computed check `checks 100, failed 0`; live comparison `differences 0`; touch audit `rows 0, elements 0`; `tools/apply` reproduces the copy byte for byte; the published version is byte-identical to the winner's copy.
- **Repository:** `bun run check`, `bun run typecheck` exit 0; `bun test` 126 pass, 0 fail (125 + 1).
- **Competitions (rule 16):** plan, task 01, task 02 and task 03 each with two cold competitors, a blind judge, one fix round and a re-review (APPROVE): `competition-plan.md`, `competition-01.md` (A 17:15), `competition-02.md` (A 19:16), `competition-03.md` (B 16:15). Losers deleted.
- **Limitation:** Fable 5.2 is unavailable until 2026-12-01; every deep role ran on Opus 5.5, so every competition compared two contexts of one model. The cross-family rule is not met: every worker is an Anthropic model, in separate cold contexts.

## Execution decisions

The full table is in the spec, `## Execution decisions`.

1. The branch is `ccr-9773bbea-czu6mt` (harness); the folder is `docs/specs/047-design-system-components`.
2. E1–E3, E5–E10, E12–E14, E16 (plan): version sentence by task 02; German artifact text; spec ranges in the packets; reproducible screens scripts; 24 sample diffs before the first Screens publish; 73 new classes as one list; merges of `main`; four Screens batches; verification before the Design System publish; judging by the competition skill; git folders with a `base` commit; read before every publish; size-dependent blind export.
3. **Owner decisions (source: Lorenz Hilpert, 2026-11-29):**
   - E4: competitors of tasks 01 and 03 hold the Artifact tool under a no-call rule; only the winner publishes.
   - E11, E15: if a winner cannot be resumed, a fresh publisher re-builds its result byte for byte, reads its scripts and the 24 sample diffs, and publishes only with every checker green.
   - E18: accepted the differences both task-03 competitors found outside E0–E6 and R1 (rail group shift of 8px in tablet bots, machines and settings; 68px loading rows on tablet and phone; X1 on the Shuffle button; phone language menu 16px; invisible nowrap and font differences; chevron centring) and the corrections of K8, K25, K45 and of criterion 6's copy check for the random avatar label.
4. E17: two rules in `bundle.css` beyond the wording of B1 keep spec values (code input 20px under X1, team chat foot 16px on the phone).

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
