Closes #32

## In one minute

- Zwei Lücken aus dem Review von 026 (#32):
  - Das genaue Format von `docs/design/tokens.css` steht bisher nur in den Änderungsunterlagen von 026. Es kommt in die README von `@pulk/design-export`, dem Werkzeug, das die Datei erzeugt, und `docs/design-system.md` verweist an zwei Stellen dorthin (Schritt 2 von „Changing the design“ und die Dateiliste).
  - Das Beispiel in `docs/screens/README.md` bekommt die Labels **Copy:** und **Markup:**, die die Formatliste in derselben Datei verlangt.
- Nur Text; kein Code, keine Ausgabe ändert sich.
- Bitte prüfen: die Ablage des Formats in der Paket-README (Entscheidung 2) und den eigenen Branch (Entscheidung 3).

## Status

Draft: the contract waits for Spec approval by Lorenz Hilpert. Nothing outside the change folder has changed yet.

- Contract: [docs/specs/032-design-docs-gaps/task.md](https://github.com/lorenzh/pulk/blob/032-design-docs-gaps/docs/specs/032-design-docs-gaps/task.md#minor-lane-approval-contract)
- Log: [docs/specs/032-design-docs-gaps/log.md](https://github.com/lorenzh/pulk/blob/032-design-docs-gaps/docs/specs/032-design-docs-gaps/log.md)

## Checks so far

- Cold spec challenge (Opus 5.5): ready at `1019352`, no blocking findings. Five non-blocking notes worked in.
- Baseline at `0405d18`: check and typecheck pass, 54 tests pass.
- Cross-family rule not met: every worker is an Anthropic model, in separate contexts.

## Execution decisions

1. The code comment at `packages/design-export/src/tokens-css.ts:38` stays as is: the task is documentation only, and the comment is for developers reading the change records.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
