## In one minute

- Jede der 29 bereits registrierten Komponenten bekommt eine eigene Seite. Eine filterbare Liste führt zur gewünschten Komponente.
- Ein vorhandenes Beispiel dient als Ausgangspunkt. Änderungen an den Eingaben erscheinen sofort in der Vorschau und im kopierbaren JSX.
- „Copy“ übernimmt auch verschachtelte Inhalte wie die Buttons eines Dialogs. Das kopierte JSX enthält weder Drift-Markierungen noch den Vorschau-Container.
- Der Titel eines geöffneten Dialogs lässt sich im Katalog ändern. F6 wechselt zwischen Dialog und Eingabefeld. Der Dialog bleibt offen und zeigt den neuen Titel sofort.
- Theme und Gerät lassen sich für die Vorschau wählen. Ein geteilter Link stellt dieselbe Ansicht wieder her.
- Fehlt das verlinkte Beispiel, öffnet sich das Standardbeispiel oder der erste Beispiel-Tab. Gültige unabhängige Einstellungen bleiben erhalten. Fehlt die Komponente, hilft die Seitenleiste bei der Auswahl.
- Der Drift-Check erreicht die bisherigen Beispiele unter `#/all`, einschließlich der einzeln geprüften Overlays.
- Alle heute und künftig über Taube erreichbaren Dispatch-Ziele sind dauerhaft zugelassen. Ziel, Modell und Aufwand werden pro Auftrag festgelegt.

- Alle 29 Komponenten bekommen eine Seite. Die bisherigen 185 Beispiele bleiben die Presets und liefern weiterhin die Fälle für den Drift-Check.
- Wir erproben die Story-Definition zuerst an Button, Dialog und Field. Danach migrieren wir die übrigen 26 Gruppen.
- Eine gemeinsame Funktion prüft die URL und liefert die Werte für Eingabefelder, Vorschau und kopierbares JSX.
- Die Vorschau läuft in einem eigenen Dokument. Dadurch kann der Dialog offen bleiben, während sein Titel im Katalog bearbeitet wird. F6 wechselt den Fokus.
- Vier Aufgaben liefern den Story-Vertrag, die Migration, die Bedienoberfläche und zuletzt die Anleitung. Typ- und Komponententests, der Drift-Check und eine manuelle Tastaturprüfung sichern die Übergänge ab.

Closes #70.

## What changes

Filter the sidebar, open a component and start from any of its presets. Its controls update the isolated preview, the copyable JSX and the shareable address together. The preview has its own theme and viewport. On the Dialog page, F6 moves between the open dialog and its title field. Browser Back and Forward restore component navigation. [Approved behavior and acceptance criteria](https://github.com/lorenzh/pulk/blob/070-ui-component-catalog/docs/specs/070-ui-component-catalog/spec.md#requested-behaviour)

## Tasks

All four implementation tasks passed independent verification. They introduced the typed story contract with Button, Field and Dialog, migrated the remaining 26 groups, built the interactive shell and documented how to add a story. Two independent candidates competed on the story contract and the shell. [Plan](https://github.com/lorenzh/pulk/blob/070-ui-component-catalog/docs/specs/070-ui-component-catalog/plan.md) · [Coverage](https://github.com/lorenzh/pulk/blob/070-ui-component-catalog/docs/specs/070-ui-component-catalog/coverage.md) · [Package guide](https://github.com/lorenzh/pulk/blob/070-ui-component-catalog/packages/ui/README.md#catalog)

## Execution decisions

Partially typed invalid input stays visible while the preview, JSX and URL retain the last valid value. Numeric controls serialize small decimals in plain notation. A valid edit replaces the current history entry immediately so reloading keeps the last keystroke. Component navigation still adds a history entry. The preview starts in light theme at desktop width.

The owner also approved amendments K14 and K15 to the execution policy during this issue. All present and future dispatch targets reachable through Taube are permanently permitted. The model and effort are selected for each assignment. [Execution decisions](https://github.com/lorenzh/pulk/blob/070-ui-component-catalog/docs/specs/070-ui-component-catalog/spec.md#execution-decisions) · [Constitution](https://github.com/lorenzh/pulk/blob/070-ui-component-catalog/docs/CONSTITUTION.md#7--execution)

## Review

Two independent branch review cycles concluded clean at `0d7bdf3`. All 500 tests passed. Typecheck, Biome, package boundaries and dependency audit passed. All 185 copied JSX examples compiled against the public package, including 25 standalone modules.

Chromium covered the 29 component pages, clipboard, dialog focus, Back/Forward and live control updates. The drift check compared 1,110 cases and 8,922 parts with zero differences or errors. Its positive self-test detected the injected difference. All 1,110 ordered DOM cases matched the pre-change baseline. [Branch review](https://github.com/lorenzh/pulk/blob/070-ui-component-catalog/docs/specs/070-ui-component-catalog/review.md) · [Baseline](https://github.com/lorenzh/pulk/blob/070-ui-component-catalog/docs/specs/070-ui-component-catalog/baseline.md)

## Run it

From the repository root, with Bun 1.4.5:

```sh
bun install --frozen-lockfile
cd packages/ui
bun run demo
```

Open the address Bun prints. Start at `#/dialog` to try F6, or open `#/all` for the bulk drift page. The frozen install and the demo startup were verified. Run `bun run drift` from the repository root for the full compatibility check.
