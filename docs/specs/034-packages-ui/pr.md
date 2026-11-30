# packages/ui with the design-system components (first slice)

## In one minute

- **Neu:** Das Paket `packages/ui` entsteht. Es enthält 18 Basiskomponenten des Design Systems als React-Komponenten: Button, Eingabefelder, Auswahl, Checkbox, Schalter, Tabs, Badge, Karte, Dialog, Menü, Zustandszeichen, Avatar und weitere (Liste unten). Das sind 16 der 36 Abschnitte des Design Systems.
- **Umfang:** Nur diese erste Scheibe. Die übrigen 20 Abschnitte (AppShell, Composer, ChatMessage, ApprovalCard, DataTable, Logo, Icons …) folgen in zwei neuen Folge-Issues, die der Abschluss anlegt.
- **Aussehen:** Tailwind v4 und die Design-Tokens. `bundle.css` mit den `hx-`-Klassen bleibt die Referenz, nicht die Laufzeit-CSS. Varianten sind typisierte Props.
- **Verhalten:** Tastatur und Bedienung sind getestet (Dialog fängt den Fokus, Menü und Tabs laufen mit Pfeiltasten), jede Komponente hat einen zugänglichen Namen. Ein Bot-Zustand zeigt immer Zeichen plus festes Wort.
- **Texte:** Komponenten enthalten keinen sichtbaren Text. Feste Texte sind Pflicht-Props. Paraglide kommt nicht ins Paket.
- **Katalog:** Eine Seite `demo/` zeigt jede Komponente in allen Varianten, beiden Themes und den drei Geräten. Sie läuft ohne React Compiler (ADR 0007).
- **Drift-Check:** `bun run drift` vergleicht im Browser die berechneten Styles des Katalogs mit `bundle.css` und prüft sich selbst mit einer absichtlichen Abweichung. Er läuft als Gate am Ende, nicht in CI und nicht in den Hooks. Dafür gibt es eine Ergänzung der Constitution (Amendment K12).
- **Abhängigkeiten:** 13 neue npm-Pakete, alle exakt gepinnt und gegen Regel 13 geprüft (Tabelle unten). Playwright ist schon da (`playwright-core` in `design-export`) und wird wiederverwendet.
- **Außerdem:** Biome lernt Tailwind-Direktiven, im Root ändern sich `tsconfig.json` (DOM-Typen) und `bunfig.toml` (Test-Preload). Dokumente: `tech-stack.md`, `code-conventions.md`, `CLAUDE.md` und die README des Pakets.
- **Unverändert:** Keine App, kein Routing, keine Datenzugriffe, kein Storybook. #57 und #58 bleiben außen vor.
- **Bitte prüfen:** den Zuschnitt der Scheibe und des Avatars (ohne Presets und Teamkachel), Amendment K12 und die Abhängigkeitsliste.

The full behaviour contract is the section [Behaviour after the change](https://github.com/lorenzh/pulk/blob/034-packages-ui/docs/specs/034-packages-ui/spec.md#behaviour-after-the-change) of the spec.

Closes #34. The issue asks for every component; this change delivers the first slice agreed in the interview, and delivery files the follow-up issues for the remaining 20 sections.

## Status

Pending Spec approval by Lorenz Hilpert. This is a draft; no code is written yet. Reviewable artifact: [spec.md](https://github.com/lorenzh/pulk/blob/034-packages-ui/docs/specs/034-packages-ui/spec.md), presented version recorded in [log.md](https://github.com/lorenzh/pulk/blob/034-packages-ui/docs/specs/034-packages-ui/log.md). Approval covers the behaviour, the execution agreement and the constitution amendment K12.

## What changes

After approval: the workspace `@pulk/ui` with 18 base components, a Tailwind v4 theme from the design tokens, a catalog page `demo/`, the drift check `bun run drift`, and the documents named in the spec. Texts are required props; no Paraglide in the package.

## Tasks

Not started. The plan follows Spec approval.

## Execution decisions

None.

## Review

Cold Spec challenge: not-ready in round 1 (14 findings), all resolved; one focused recheck found four regressions, fixed. Reviewer: requested Fable 5.2, dispatch failed on the Fable usage limit, fallback Opus 5.5 (effective model `opus`); the deep-tier challenge therefore ran on the standard tier.

## Run it

Pending technical work.
