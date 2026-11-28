# Update the documents for the applied branch protection

Closes #17

## In one minute

- Der Branch-Schutz von `main` ist seit dem 2026-11-28 aktiv. `docs/ci.md` und die Constitution sagen noch, er fehle oder werde später angewendet; `CLAUDE.md` erwähnt ihn gar nicht.
- `docs/ci.md`: Der Abschnitt beschreibt den Ist-Zustand, wie GitHub ihn zurückgibt: Pflicht-Check `ci` (an GitHub Actions gebunden, die App-Nummer setzt GitHub selbst), Branch muss aktuell sein, kein Force-Push, kein Löschen, gilt auch für Administratoren. Nicht gesetzt sind Pflicht-Reviews, Push-Beschränkungen, linearer Verlauf, Gespräche-lösen und signierte Commits.
- Wichtige Korrektur gegenüber dem, was bisher dort stand: Der Schutz erzwingt keinen Pull Request. Eine Änderung kommt nur auf `main`, wenn `ci` auf ihrem Commit (Kopf des PRs oder direkt gepushter Commit) grün war und der Branch aktuell ist. Ein direkter Push eines Commits mit grünem `ci` wäre erlaubt; in der Praxis ist das der Kopf eines PRs. Der frühere Satz „direkte Pushes werden abgelehnt, jede Änderung braucht einen PR" war zu stark und fällt weg.
- Der Befehl bleibt im Text Zeichen für Zeichen derselbe, jetzt als „so wurde der Schutz angewendet (damals lief er gegen `pulk-new`) und so stellst du ihn wieder her". „Bis dahin"-Regeln und die Gegenwartsform zu Issue #14 fallen weg; ein Satz „Tracking: Issue #14, geschlossen" bleibt. „Nur der Mensch mergt, ein Agent nie" bleibt als eigener Absatz.
- Constitution, Abschnitt 6, Zeile „PR requirements": Der Satz „wird angewendet, sobald …; bis dahin merged nur der Eigentümer" wird durch eine Aussage über das, was der Schutz garantiert, ersetzt (K3). „Nur der Eigentümer mergt" entfällt dort, weil der Schutz es nicht erzwingt; „Der Agent mergt nie" steht schon in der Zeile „PR mode". Dazu eine Zeile K3 in Abschnitt 8; frühere Zeilen bleiben.
- `CLAUDE.md`: ein Satz am GitHub-Actions-Stichpunkt mit derselben, vorsichtigen Aussage.
- Lieferung: Weil der Schutz „aktuell sein" verlangt, kann der PR nach dem letzten Commit nicht gemergt werden, wenn `main` sich inzwischen bewegt hat; dann aktualisierst du den Branch und wartest auf das neue `ci`. Der Agent aktualisiert ihn nach „ready" nicht.
- Unverändert: Workflows, Code, Einstellungen des Repos, alle anderen Dokumente, die Historie.
- Bitte prüfen: der K3-Satz, der `CLAUDE.md`-Satz und die Korrektur, dass der Schutz keinen PR erzwingt.

## Status

Pending Spec approval. Nothing here is approved yet.

- Contract: [docs/specs/017-branch-protection-docs/task.md](https://github.com/lorenzh/pulk/blob/017-branch-protection-docs/docs/specs/017-branch-protection-docs/task.md#minor-lane-approval-contract)
- Presented version: see `log.md`.

## What changes

- `docs/ci.md`: the section on branch protection describes the applied protection as GitHub reads it back; the command stays unchanged; the statements that a pull request is enforced and that direct pushes are always rejected are corrected.
- `docs/CONSTITUTION.md`: one sentence in section 6 (amendment K3) and one row in section 8.
- `CLAUDE.md`: one sentence at the GitHub Actions bullet.
- No workflow, no code, no repository setting.

## Tasks

Not started.

## Execution decisions

None.

## Review

Cold spec challenge (Opus 5.5, separate context): not-ready at `b31e724` with 2 blocking and 7 non-blocking findings; all resolved; focused recheck at `9a64435`: not-ready on one wording problem, corrected afterwards.

## Run it

Pending technical work.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
