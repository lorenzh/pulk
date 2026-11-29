Closes #41

## In one minute

- Zwei Kleinigkeiten aus dem Review von 037:
  - Der Test der Kommandozeile legt seinen Temp-Ordner erst an, wenn einer seiner Tests läuft. Ein gefilterter Testlauf (`-t`) hinterlässt dann nichts mehr.
  - Kann `--out` nicht geschrieben werden, nennt die Meldung künftig die Ausgabedatei einmal und den Fehlercode: `error: <Ausgabe>: cannot write (ENOENT)`, wie die Lesefehler seit 037. Das gilt für `tokens-css` und `render`.
- Der neue Schreibfehler bekommt zuerst einen fehlschlagenden Test. Für den Temp-Ordner gibt es keinen eigenen Test, weil die Korrektur im Test selbst liegt; Beleg ist ein Lauf vorher (Ordner bleibt) und nachher (keiner bleibt).
- Unverändert: Abhängigkeiten, CI, Coverage-Ausnahmen, alle anderen Meldungen und Ausgaben.
- Bitte prüfen: Entscheidung 3 (kein Test für die Temp-Ordner-Korrektur) und die Form der Schreibfehler (Entscheidung 2).

## Status

Draft: the contract waits for Spec approval by Lorenz Hilpert. Nothing outside the change folder has changed yet.

- Contract: [docs/specs/041-cli-test-cleanup/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/041-cli-test-cleanup/task.md#minor-lane-approval-contract)
- Log: [docs/specs/041-cli-test-cleanup/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/041-cli-test-cleanup/log.md)

## Checks so far

- Cold spec challenge (Opus 5.5): ready at `5bb8399`. It reproduced both findings and Bun's hook behaviour under `-t`, and tried P1 and P2 on a scratch copy. Five non-blocking notes worked in.
- Baseline at `0405d18`: check, typecheck, 54 tests and pre-push pass.
- Cross-family rule not met: every worker is an Anthropic model, in separate contexts.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` (harness); the folder is `docs/specs/041-cli-test-cleanup`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
