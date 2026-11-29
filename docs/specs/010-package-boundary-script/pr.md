## In one minute

- Heute prüft Biome nur Pfadtext: ein relativer Import zwischen zwei Workspaces im selben Ordner (`packages/a` importiert `../../b/src/index.ts`) kommt durch, und ein Pfad innerhalb eines Workspace durch einen Ordner namens `packages` oder `apps` wird zu Unrecht abgelehnt. Ob ein `package.json` nur erlaubte Abhängigkeiten deklariert, prüft niemand.
- Neu ist ein Skript im Werkzeug-Paket `packages/check-boundaries` (privat, keine Abhängigkeit zu anderen Workspaces, keine neue Drittbibliothek). `bun run boundaries` startet es; `bun run check` ruft nach Biome auch das Skript auf. Dadurch prüft es die CI (Schritt `check`) und `pre-push` (neuer Eintrag) mit.
- Das Skript liest die erlaubte Matrix aus der Tabelle in `docs/architecture.md`: ein einziger Ort. Es meldet: (1) ein relativer Import verlässt den Workspace; (2) ein `package.json` deklariert einen Workspace, den die Matrix nicht mit `yes` freigibt (Apps und Werkzeuge sind nie erlaubt); (3) ein Workspace hat keine Zeile in der Matrix oder heißt nicht `@pulk/<Ordner>`. Jede Meldung nennt Datei und Ziel; Exit-Code 1.
- Die Biome-Regel `noRestrictedImports` mit ihrem Pfadmuster wird entfernt (das Skript deckt sie ab, ohne die Fehlalarme). `noUndeclaredDependencies` bleibt.
- Weil das eine Prüfregel ersetzt, schreibt dieser Change das ADR `0004` (schon im PR, Status „proposed", mit deiner Freigabe „accepted") und die Constitution-Ergänzung K9 (Abschnitt 4: `check` enthält das Skript).
- Unverändert und ausdrücklich nicht geprüft: Tiefe Importe am `exports`-Feld vorbei (Bun lehnt sie zur Laufzeit ab), Drittanbieter-Abhängigkeiten, nicht-literale dynamische Importe.
- Dokumente, die mitziehen: `docs/architecture.md` (Matrix-Zeile für das neue Werkzeug, Text zur Durchsetzung), `docs/code-conventions.md`, `docs/ci.md`, `docs/tech-stack.md`, `CLAUDE.md`, die Constitution und ein README des Pakets.
- Nicht dabei: Workflows (der Schritt `check` ruft das Skript über `bun run check` auf), Sheriff, Prüfung der Matrix selbst auf Vollständigkeit der Spalten.
- Bitte prüfen: das Entfernen von `noRestrictedImports`, die drei Meldungsarten und dass ein neuer Workspace vor dem ersten Commit eine Matrix-Zeile braucht.

## Status

Delivered and marked ready after the local gates and the review (constitution K7). CI and Audit passed on `aa13034`. The contract was approved by Lorenz Hilpert on 2026-11-29 at `dfea7b2`; ADR 0004 is `accepted`. The job `ci` must be green before the merge.

- Contract: [task.md](https://github.com/lorenzh/pulk/blob/010-package-boundary-script/docs/specs/010-package-boundary-script/task.md#minor-lane-approval-contract)
- Review: [review.md](https://github.com/lorenzh/pulk/blob/010-package-boundary-script/docs/specs/010-package-boundary-script/review.md)
- Log: [log.md](https://github.com/lorenzh/pulk/blob/010-package-boundary-script/docs/specs/010-package-boundary-script/log.md)

## What changes

- New private development-tool workspace `packages/check-boundaries` (no dependency, Bun and Node built-ins only): it reads the import matrix from `docs/architecture.md` and reports (1) a relative, absolute or `file:` import that leaves its workspace, (2) a `@pulk/` declaration the matrix does not mark `yes`, (3) a workspace without a matrix row or with a name other than `@pulk/<directory>`. Exit 0 / 1 / 2 (ok / violations / repository cannot be read).
- `package.json`: script `boundaries`; `check` is now `biome check . && bun run boundaries`, so the CI step `check` runs the script without a workflow change.
- `lefthook.yml`: job `boundaries` in `pre-push`.
- `biome.json`: the rule `noRestrictedImports` and its path pattern are removed; `noUndeclaredDependencies` stays.
- Documents: `docs/architecture.md` (matrix row, development-tool sentence, enforcement paragraph), `docs/code-conventions.md`, `docs/ci.md`, `docs/tech-stack.md`, `docs/README.md`, `CLAUDE.md`, the package README, ADR 0004 and constitution amendment K9 (section 4).

## Checks

Task 01: done in attempt 1 of 3, verified by a separate verifier.

- Criteria 1 to 13 met. 125 tests pass; 13 mutations of rules 1 to 3, the matrix grammar and the sort each make tests fail.
- On a scratch copy of the repository a sibling import and a forbidden declaration each make the script exit 1 with the message of rule 1 and rule 2; the real repository prints `boundaries: ok (2 workspaces, 37 files)`.
- Local gates: `bun run check`, `bun run typecheck`, `bun test`, `bunx lefthook run pre-push --force`, `bun audit`, `bun install --frozen-lockfile`, all exit 0.

## Review

Branch review cycle 1 of 3: **approve with suggestions**, 0 needs fix, 0 should fix, 2 can fix (not blocking):

1. The lexer does not know JSX text: a backtick in JSX text hides a later type-only import, and import-like JSX text is reported.
2. `import type X = require("…")` is not checked, and the README does not list it as unchecked.

CI on the draft was skipped (K7); local gates instead. Cross-family rule not met (Anthropic only).

## Execution decisions

Agent decisions after approval (details in the task file):

- E1: a `file:` URL without a local path counts as leaving the workspace.
- E2: rule 2 is skipped for a workspace without a matrix row (rule 3 reports it).
- E3: exit code 2 also for wrong arguments and unexpected errors.
- E4: the Markdown delimiter rows of the matrix are skipped.
- E5: `node_modules` and dot directories directly under `apps/` and `packages/` are not workspaces.
- E6: `import type X = require("…")` is not checked (not in P5's list).
- E7: `main` (change 022, K10) was merged into the branch with a normal merge; K9 stays the next free number.

Closes #10

🤖 Generated with [Claude Code](https://claude.com/claude-code)
