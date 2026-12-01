## In one minute

- Jede der 29 bereits registrierten Komponenten bekommt eine eigene Seite. Eine filterbare Liste führt zur gewünschten Komponente.
- Ein vorhandenes Beispiel dient als Ausgangspunkt. Änderungen an den Eingaben erscheinen sofort in der Vorschau und im kopierbaren JSX.
- „Copy“ übernimmt auch verschachtelte Inhalte wie die Buttons eines Dialogs. Das kopierte JSX enthält weder Drift-Markierungen noch den Vorschau-Container.
- Der Titel eines geöffneten Dialogs lässt sich im Katalog ändern. F6 wechselt zwischen Dialog und Eingabefeld. Der Dialog bleibt offen und zeigt den neuen Titel sofort.
- Theme und Gerät lassen sich für die Vorschau wählen. Ein geteilter Link stellt dieselbe Ansicht wieder her.
- Fehlt das verlinkte Beispiel, öffnet sich das Standardbeispiel oder der erste Beispiel-Tab. Gültige unabhängige Einstellungen bleiben erhalten. Fehlt die Komponente, hilft die Seitenleiste bei der Auswahl.
- Der Drift-Check erreicht die bisherigen Beispiele unter `#/all`, einschließlich der einzeln geprüften Overlays.
- Taube soll GPT-Worker auch für künftige Issues starten dürfen. Modell und Aufwand werden pro Auftrag festgelegt.

## Status

Spec approval requested after publication. This draft covers issue #70 and the proposed permanent Taube Codex route. Implementation awaits approval.

## What changes

The interactive catalog gives 29 component groups their own pages. The existing all-cases markup and IDs remain available to the drift runner. The Spec records overlay focus, copied JSX and recovery for stale links. [Behavior and acceptance criteria](https://github.com/lorenzh/pulk/blob/070-ui-component-catalog/docs/specs/070-ui-component-catalog/spec.md#requested-behaviour)

## Execution and review

The cold challenge raised four findings. Its focused recheck on Taube Codex, GPT-6.2 Astra at high effort, resolved all four and returned ready for presentation. The change is rated high. [Review](https://github.com/lorenzh/pulk/blob/070-ui-component-catalog/docs/specs/070-ui-component-catalog/spec.md#independent-spec-challenge) · [Constitution amendment](https://github.com/lorenzh/pulk/blob/070-ui-component-catalog/docs/CONSTITUTION.md#7--execution)

## Tasks and verification

Implementation and runtime verification follow Spec approval. No post-approval decisions have been made.
