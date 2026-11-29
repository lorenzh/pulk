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

Delivered and marked ready after the local gates and the review (constitution K7). The contract was approved by Lorenz Hilpert on 2026-11-29 at `c977eb6`. CI runs now; the job `ci` must be green before the merge.

- Contract: [docs/specs/037-cli-error-messages/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/037-cli-error-messages/task.md#minor-lane-approval-contract)
- Review: [docs/specs/037-cli-error-messages/review.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/037-cli-error-messages/review.md)
- Log: [docs/specs/037-cli-error-messages/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/037-cli-error-messages/log.md)

## What changes

- `src/serialize-values.ts`: `parseValues` turns the sandbox result into values or throws `renderVals() did not return an object`; exported from `src/index.ts`. `SandboxResult.json` is `string | undefined`.
- `src/cli.ts`: `render` uses `parseValues`; `readInput` reports `<path>: cannot read (<code>)`; `tokens-css` reads before its `try`, so every error names the path once.
- `src/copy.ts`: numeric entities above `0x10FFFF` stay as text.
- Tests: `parseValues` and entity cases, and the new `src/cli.test.ts`, which runs the CLI without a browser (54 tests in total).
- `README.md`: the `copy` item and the export list.

## Tasks

Task 01: done in attempt 1 of 3 (commit `05afb80`), verified by a separate verifier with its own commands.

- Criteria 1–3: the error cases and the regression guard; the verifier also tried hex/decimal edges, `0x10FFFF`, Infinity, `EISDIR`.
- Criterion 4: the new tests run against the base in a scratch worktree failed as expected.
- Criteria 5–7: only the allowed files; check, typecheck, tests, pre-push green; README true.
- The verifier moved the test cleanup to `afterAll` and rewrapped one README line.

## Review

Branch review cycle 1 of 3: **approve with suggestions**, 2 can-fix findings collected in #41: the test temp directory is still created at load time, so a filtered run leaves one empty directory; the `tokens-css --out` write error names the input path (as before 037). The reviewer also ran `render` in the real sandbox: `undefined` and `null` now give the new message. Cross-family rule not met: implementer Sonnet 5.5 (route), verifier and reviewer Opus 5.5, in separate contexts.

- Head gates: `bun run check`, `bun run typecheck`, `bun test` (54 pass), `bunx lefthook run pre-push --force` and `bun audit`, all exit 0.
- Cold spec challenge (Opus 5.5): not-ready at `be82e1d`, resolved; focused recheck at `9317b20`: ready.

Note for the merge: the head CI tests is the delivery commit with the review records; no further commit follows.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` (harness); the folder is `docs/specs/037-cli-error-messages`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
