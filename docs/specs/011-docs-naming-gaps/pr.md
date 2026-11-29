# Clarify naming and small gaps in the project documentation

## In one minute

- Das Issue #11 sammelt 18 kleine Punkte aus zwei Reviews und einer Klarstellung. Zwei sind längst erledigt, 16 sind offen. Alles sind Texte, keine Logik: Namen vereinheitlichen, Lücken in Regeln schließen, Doku erklären.
- Ein Begriff pro Ding: Die Verbindung zwischen Daemon und Hub heißt künftig überall „pulk protocol" (im Paket `@pulk/protocol`). „Workspace" ist jedes Verzeichnis unter `apps/*` und `packages/*`, „app" nur unter `apps/*`, „library" nur unter `packages/*`; „package" heißt künftig nur ein npm-Paket.
- Regel 13 (Pakete): Die Schwellen gelten beim Aufnehmen und Anheben. Wird ein eingesetztes Paket später auffällig, blockiert das nichts. Der tägliche `audit` zeigt neue Lücken, behoben wird in einer eigenen Änderung. Das ist deine Entscheidung von heute.
- Regel 14 (ADR) nennt künftig auch die offenen Punkte der Sicherheitsdoku. Regel 9 wird verständlich umformuliert, ohne ihren Sinn zu ändern.
- Neu in „PR mode": Solange der PR Draft ist, aktualisiert der Agent den Branch von `main`; nach „ready" nur du. Das ist die Klarstellung von heute.
- Kleinkram: ein Satz zum Frontmatter im ADR-README; Pflichtfelder in den Formularen für Fehler und Feedback; kein Standard-Label für geplante Arbeit (ein Formular kann keine Wahl anbieten, der Autor setzt es); die CI-Doku erklärt Issue-Nummern, „Lieferprotokoll", „record-only commit", Schrittnamen und `TS18003`; ein Kommentar zu `!cancelled()` in `ci.yml`; ein Zeilenumbruch in Abschnitt 4 und ein Satz zu den Kürzeln A und K in Abschnitt 8.
- Neue Constitution-Ergänzung K8 (Regel 9, 13, 14, 20, „PR mode", Abschnitt 4, Abschnitt 5 Disqualifiers, Abschnitt 8).
- Unverändert: alle Gates, Workflows (bis auf einen Kommentar), Verhalten von CI und Schutz. Der feste Name `lorenzh/pulk` in den Befehlen bleibt, mit einem Hinweis, dass ein Umbenennen ihn ändert.
- Bitte prüfen: der Wortlaut von Regel 13, die Pflichtfelder der Formulare und die Begriffe aus Punkt 1 und 2.

## Status

Delivered, ready for the owner's merge. The minor contract was approved by Lorenz Hilpert on 2026-11-28 at `dc878bf`.

- Contract: [docs/specs/011-docs-naming-gaps/task.md](https://github.com/lorenzh/pulk/blob/011-docs-naming-gaps/docs/specs/011-docs-naming-gaps/task.md#minor-lane-approval-contract)
- Review: [review.md](https://github.com/lorenzh/pulk/blob/011-docs-naming-gaps/docs/specs/011-docs-naming-gaps/review.md)
- After "ready", head `47c3310f1bc6b9bd7d32e85fc3992880097bf1ce`: CI run 46198693032 job `ci` `success`, Audit run 46198693010 job `audit` `success` (delivery row of `log.md`).

## What changes

- One name per thing: "pulk protocol" is the message set between daemon and hub, implemented in `@pulk/protocol` (`docs/architecture.md`, `docs/adr/README.md`, constitution rules 14 and 20 and the section 5 disqualifiers line). The section title "Daemon–hub connection" stays.
- Terms: `docs/architecture.md` defines workspace, app, library and package once; `CLAUDE.md` and `docs/code-conventions.md` use "workspace" and "library" where they mean those units.
- `docs/adr/README.md`: a sentence on the frontmatter block of rule 18; the quotation of rule 14 follows the new text.
- Constitution, amendment K8: rule 9 reworded with the same meaning; rule 13 says the thresholds apply when a package is added or raised; rule 14 names the open points of `docs/security.md`; "PR mode" says who updates a pull request's branch (the agent while it is a draft, only the owner after "ready"); section 4 splits the CI and Lefthook sentences; section 8 explains the prefixes A and K.
- Issue forms: `bug_report.yml` requires "What happened" and "Steps to reproduce"; `feedback.yml` requires "Your feedback". `planned_work.yml` is unchanged.
- `docs/ci.md`: a "Step" column in the local-run table; the check name of `audit`; `TS18003`; "delivery report", "delivery log" and "record-only commit"; one sentence on issues #6, #14 and #19; a note that a rename of the repository changes `lorenzh/pulk` in the commands; the owner updates the branch after the pull request is ready.
- `.github/workflows/ci.yml`: one comment on `if: ${{ !cancelled() }}`; nothing else changes.

## Checks

Task 01: criteria 1 to 13 met at verify attempt 1 of 3 (details in the Verify log of `task.md`).

- Rules 9, 13, 14, 20 and "PR mode" were compared word by word with `ee296b2` plus the approved proposals; all other rule cells are unchanged.
- The forms parse with `Bun.YAML.parse`; the parsed `ci.yml` equals the old file.
- 19 relative links of the changed Markdown files resolve; `docs/ci.md` is still found by tag and keyword.
- `bun run fix` changes nothing; `bun run check`, `bunx lefthook run pre-push --force` and `bun audit` exit 0.

## Review

Task review: pass. Branch review cycle 1: `approve`, 0 findings, 0 discarded. The CI result of the head was not available for a draft (runs skipped by K7); the local gates stand in until the hosted runs after "ready". No wording changes a rule beyond the approved contract. All workers are Anthropic models, so the cross-family rule is not met.

## Execution decisions

None. The verifier made one fix that P2 demands: `CLAUDE.md` now reads "Every workspace has a developer `README.md`".

Closes #11

🤖 Generated with [Claude Code](https://claude.com/claude-code)
