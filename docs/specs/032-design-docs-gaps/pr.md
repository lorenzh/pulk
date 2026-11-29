Closes #32

## In one minute

- Zwei Lücken aus dem Review von 026 (#32):
  - Das genaue Format von `docs/design/tokens.css` steht bisher nur in den Änderungsunterlagen von 026. Es kommt in die README von `@pulk/design-export`, dem Werkzeug, das die Datei erzeugt, und `docs/design-system.md` verweist an zwei Stellen dorthin (Schritt 2 von „Changing the design“ und die Dateiliste).
  - Das Beispiel in `docs/screens/README.md` bekommt die Labels **Copy:** und **Markup:**, die die Formatliste in derselben Datei verlangt.
- Nur Text; kein Code, keine Ausgabe ändert sich.
- Bitte prüfen: die Ablage des Formats in der Paket-README (Entscheidung 2) und den eigenen Branch (Entscheidung 3).

## Status

Delivered and marked ready after the local gates and the review (constitution K7). The contract was approved by Lorenz Hilpert on 2026-11-29 at `8c97e94`. CI runs now; the job `ci` must be green before the merge.

- Contract: [docs/specs/032-design-docs-gaps/task.md](https://github.com/lorenzh/pulk/blob/032-design-docs-gaps/docs/specs/032-design-docs-gaps/task.md#minor-lane-approval-contract)
- Review: [docs/specs/032-design-docs-gaps/review.md](https://github.com/lorenzh/pulk/blob/032-design-docs-gaps/docs/specs/032-design-docs-gaps/review.md)
- Log: [docs/specs/032-design-docs-gaps/log.md](https://github.com/lorenzh/pulk/blob/032-design-docs-gaps/docs/specs/032-design-docs-gaps/log.md)

## What changes

- `packages/design-export/README.md`: the `tokens-css` item states the exact format of `tokens.css` (encoding and whitespace, header line, the three blocks and their order, raw values, the first lines as an example) instead of pointing to change 026.
- `docs/design-system.md`: the file list and step 2 of "Changing the design" link to that README.
- `docs/screens/README.md`: the example state section shows all six labels, including **Copy:** and **Markup:**.

## Tasks

Task 01: done in attempt 1 of 3 (commit `a1922b9`), verified by a separate verifier with its own commands.

- Criterion 1: every point of the README text checked against the generator and `docs/design/tokens.css` (block lines, 148 entry lines, decoded escapes, final newline); `cmp` of the generator output passes; both links resolve.
- Criterion 2: the six labels in order, the four-backtick fence unchanged; rendered with Bun's Markdown renderer as intended.
- Criteria 3 and 4: only the three files, frontmatter unchanged; check, typecheck and 54 tests pass.

## Review

Task review: **approve**, 2 can-fix notes, no follow-up issue: the Observation record table was unformatted (fixed by `bun run fix`); the blank lines around the README's `css` example make that command list a loose list, which Biome enforces and which renders correctly. Documentation only, so no branch review beyond the task review, as in change 038. Cross-family rule not met: implementer Sonnet 5.5, verifier Opus 5.5 (self-reported), in separate contexts.

- Cold spec challenge (Opus 5.5): ready at `1019352`, five notes worked in.

Note for the merge: the head CI tests is the delivery commit; no further commit follows.

## Execution decisions

1. The code comment at `packages/design-export/src/tokens-css.ts:38` stays as is: the task is documentation only, and the comment is for developers reading the change records.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
