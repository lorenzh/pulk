Closes #41

## In one minute

- Zwei Kleinigkeiten aus dem Review von 037:
  - Der Test der Kommandozeile legt seinen Temp-Ordner erst an, wenn einer seiner Tests läuft. Ein gefilterter Testlauf (`-t`) hinterlässt dann nichts mehr.
  - Kann `--out` nicht geschrieben werden, nennt die Meldung künftig die Ausgabedatei einmal und den Fehlercode: `error: <Ausgabe>: cannot write (ENOENT)`, wie die Lesefehler seit 037. Das gilt für `tokens-css` und `render`.
- Der neue Schreibfehler bekommt zuerst einen fehlschlagenden Test. Für den Temp-Ordner gibt es keinen eigenen Test, weil die Korrektur im Test selbst liegt; Beleg ist ein Lauf vorher (Ordner bleibt) und nachher (keiner bleibt).
- Unverändert: Abhängigkeiten, CI, Coverage-Ausnahmen, alle anderen Meldungen und Ausgaben.
- Bitte prüfen: Entscheidung 3 (kein Test für die Temp-Ordner-Korrektur) und die Form der Schreibfehler (Entscheidung 2).

## Status

Delivered and marked ready after the local gates and the review (constitution K7). The contract was approved by Lorenz Hilpert on 2026-11-29 at `5fa3384`. CI runs now; the job `ci` must be green before the merge.

- Contract: [docs/specs/041-cli-test-cleanup/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/041-cli-test-cleanup/task.md#minor-lane-approval-contract)
- Review: [docs/specs/041-cli-test-cleanup/review.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/041-cli-test-cleanup/review.md)
- Log: [docs/specs/041-cli-test-cleanup/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/041-cli-test-cleanup/log.md)

## What changes

- `src/cli.test.ts`: the temp directory is created in `beforeAll`, so a filtered run leaves nothing behind; a new test for the `--out` write error.
- `src/cli.ts`: `write` reports `<out>: cannot write (<code>)`; `tokens-css` writes after its `try`, so the error no longer carries the input path. `render` gets the same message.
- `README.md`: the error sentence names write errors of `--out`.

## Tasks

Task 01: done in attempt 1 of 3 (commit `763829a`), verified by a separate verifier with its own commands.

- Criterion 1: at the base a run with `-t parseValues` and one with `-t zzz` each left one temp directory; after the change none.
- Criterion 2: the new test failed at the base and passes now; the verifier also ran `render` in the real sandbox and tried `EISDIR`.
- Criteria 3–5: only the three allowed files; check, typecheck, 55 tests, pre-push green; README true.

## Review

Branch review cycle 1 of 3: **approve with suggestions**, 0 findings; the "with suggestions" only marks that CI could not run on the draft. Two suspicions without proof discarded. Cross-family rule not met: implementer Sonnet 5.5, verifier and reviewer Opus 5.5 (self-reported), in separate contexts.

- Head gates: `bun run check`, `bun run typecheck`, `bun test` (55 pass), `bunx lefthook run pre-push --force` and `bun audit`, all exit 0.
- Cold spec challenge (Opus 5.5): ready at `5bb8399`, five notes worked in.

Note for the merge: the head CI tests is the delivery commit with the review records; no further commit follows.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` (harness); the folder is `docs/specs/041-cli-test-cleanup`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
