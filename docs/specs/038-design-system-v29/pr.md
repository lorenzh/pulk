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

Delivered and marked ready after the local gates and the review (constitution K7). The contract was approved by Lorenz Hilpert on 2026-11-29 at `4aeddc4`. CI runs now; the job `ci` must be green before the merge.

- Contract: [docs/specs/038-design-system-v29/task.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/038-design-system-v29/task.md#minor-lane-approval-contract)
- Review: [docs/specs/038-design-system-v29/review.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/038-design-system-v29/review.md)
- Log: [docs/specs/038-design-system-v29/log.md](https://github.com/lorenzh/pulk/blob/ccr-9773bbea-czu6mt/docs/specs/038-design-system-v29/log.md)

## What changes

- `docs/design/tokens.json`: byte-identical to Design System version `1795917045-e190` (version 30); `body` line height 22px and 15 updated usage notes plus the shadow note.
- `docs/design-system.md`: the matching rows of the color, shadow, type, spacing and radius tables in English; the sections Button, Dialog, Select and Tabs follow their version-30 guides; the version sentence names version 30. Most of the line count is table realignment; `git diff -w` shows 52 changed lines.
- Unchanged: `docs/design/tokens.css` (the `tokens-css` output is `cmp`-equal) and `docs/design/bundle.css` (same sha256 as version 30).

## Tasks

Task 01: done in attempt 1 of 3 (commit `81eeb09`), verified by a separate verifier with its own commands.

- Criteria 1 and 2: `cmp` of `tokens.json` and `bundle.css` against version 30; `tokens-css` output equal to `tokens.css`.
- Criterion 3: every changed note compared with its German source, the four sections sentence by sentence with their guides; none of the ten stale phrases remains.
- Criteria 4 and 5: only the two files changed; `bun run fix` stable; check, typecheck and 44 tests pass.

## Review

Task review: **approve**, 0 needs-fix, 0 should-fix, 2 can-fix, both corrected by the verifier inside the two files:

- the `idle` row now reads "Mark for idle", like the other state rows;
- the Tabs segment example shows the views Overview / Workspace that the guide names. The implementer's "Status: Open / Done" was not in the guide and reused the state word "done"; the old "Effort" example contradicted version 30.

No follow-up issue is needed. Cross-family rule not met: implementer Sonnet 5.5 (route, not self-reported), verifier Opus 5.5, in separate contexts.

Note for the merge: after "ready", delivery pushes no further commit; this head is the one CI tests.

## Execution decisions

1. The branch is `ccr-9773bbea-czu6mt` (harness); the folder is `docs/specs/038-design-system-v29`.
2. The target is version 30; the folder keeps its name.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
