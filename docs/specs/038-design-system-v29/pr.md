Closes #38

## In one minute

- Die Widersprüche im Design System sind im Artifact behoben: Version 29 für die Tokens, Version 30 (`1795917045-e190`) für die Anleitungen von Dialog, Button, Select und Tabs. Diese Änderung holt die Fassung mit dem Sync-Ablauf des Skills `exporting-design` ins Repo.
- Einziger geänderter Wert: Zeilenhöhe von `body` 24 → 22 px, wie im Chat und in `bundle.css`.
- Der Rest sind Hinweise:
  - die Formen der Zustands-Marken (`idle` großer grauer Punkt, `waiting` Raute, `blocked` gedrehtes Quadrat, `done` grüner Punkt; kein pulsierender Rahmen);
  - Abstände: Chat-Nachrichten 22 px, Formularfelder 18 px, Abschnitte mit Linie und 28 px Rand;
  - der Composer hat Radius 8 und keinen Schatten; der Dialog trägt `shadow-dialog`;
  - Select und Tabs: Maschine und Harness als `OptionCard`, Modell, Effort und Rechte im Composer, Theme als `SegmentedControl`.
- Geändert werden nur `docs/design/tokens.json` (Byte für Byte) und `docs/design-system.md` (Übersetzung, Version 30). `tokens.css` und `bundle.css` bleiben gleich, per Befehl bzw. Prüfsumme bestätigt.
- Bitte prüfen: die Einordnung als kleine Änderung und dass Version 30 im Artifact so stimmt.

## Status

Draft: the contract waits for Spec approval by Lorenz Hilpert. Nothing outside the change folder has changed yet.

- Contract: [docs/specs/038-design-system-v29/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/038-design-system-v29/task.md#minor-lane-approval-contract)
- Log: [docs/specs/038-design-system-v29/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/038-design-system-v29/log.md)

## Checks so far

- Cold spec challenge (Opus 5.5): not-ready at `c0b4e0f`. Blocking: the Dialog guide still named a composer shadow; the commit message lacked the artifact version. Resolved by Design System version 30 and the retargeted contract.
- Focused recheck at `0bbfbf8` (Opus 5.5): ready; two non-blocking findings worked in.
- Baseline at `b4eca00`: check, typecheck and 44 tests pass.
- Cross-family rule not met: every worker is an Anthropic model, in separate contexts.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` (harness); the folder is `docs/specs/038-design-system-v29`.
2. The target is version 30; the folder keeps its name.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
