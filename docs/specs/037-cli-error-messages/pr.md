Closes #37

## In one minute

- Drei Fehlermeldungen von `@pulk/design-export` werden klar, wie im Review von 028 gefunden:
  - `render`: Gibt `renderVals()` nichts zurück, heißt es künftig `<Datei>: renderVals() did not return an object` statt eines JSON-Parse-Fehlers.
  - `copy`: Eine Zahl-Entity außerhalb von Unicode (`&#99999999;`) bricht nicht mehr ab, sondern bleibt als Text stehen, wie unbekannte benannte Entities schon heute.
  - Nicht lesbare Datei (alle drei Befehle): Die Meldung nennt den Pfad nur noch einmal und den Fehlercode, z. B. `error: <Pfad>: cannot read (ENOENT)`. Bisher stand der Pfad bei `tokens-css` dreimal da.
- Jeder Fall bekommt zuerst einen fehlschlagenden Test; der Browser wird in keinem Test gestartet.
- Die Zeilenzahlen im Probe-Protokoll von 028 bleiben, wie sie sind; die richtigen Zahlen stehen dort schon im Prüfprotokoll und im Review.
- Unverändert: Abhängigkeiten, CI, Coverage-Ausnahmen, alle anderen Ausgaben.
- Bitte prüfen: die neue Form der Lesefehler (P3) und dass die Entity als Text stehen bleibt (Entscheidung 2).

## Status

Draft: the contract waits for Spec approval by Lorenz Hilpert. Nothing outside the change folder has changed yet.

- Contract: [docs/specs/037-cli-error-messages/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/037-cli-error-messages/task.md#minor-lane-approval-contract)
- Log: [docs/specs/037-cli-error-messages/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/037-cli-error-messages/log.md)

## Checks so far

- Cold spec challenge (Opus 5.5): not-ready at `be82e1d`. Blocking: Bun's read error names the path itself, so "the path once" could not pass. Resolved: P3 reports the error code instead of Bun's message.
- Focused recheck at `9317b20` (Opus 5.5): ready; P3 tried on a scratch copy gave the exact expected message.
- Baseline at `a4d4611`: check, typecheck, 44 tests and pre-push pass.
- Cross-family rule not met: every worker is an Anthropic model, in separate contexts.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` (harness); the folder is `docs/specs/037-cli-error-messages`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
