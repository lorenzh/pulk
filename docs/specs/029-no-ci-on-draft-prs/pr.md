# Do not run CI on draft pull requests

Closes #29

## In one minute

- Heute starten `ci` und `audit` bei jedem Push auf einen Draft-PR. Künftig überspringen beide Workflows die Jobs, solange der PR ein Draft ist, und laufen sofort los, wenn du ihn auf „ready" setzt. Beides ist getestet, ebenso für `audit`.
- Die Frage, ob man Drafts am Mergen hindern kann: Das ist in GitHub schon so, auch für Administratoren (`--admin` hilft nicht): „Pull Request is still a draft". Das ist getestet, es braucht keine Einstellung und wird in `docs/ci.md` festgehalten.
- Kein Schlupfloch: Direkt nach „ready" ist der Pflicht-Check `ci` „queued", und der Merge wird abgelehnt, bis der Lauf grün ist. Ein übersprungener Draft-Lauf zählt zwar als Erfolg, reicht aber nicht aus. Ein kurzes „CLEAN" nach „ready" in `mergeStateStatus` ist nicht verlässlich; maßgeblich ist der Lauf.
- Der Ablauf ändert sich: Bisher stand in der Constitution „`ci` ist grün, bevor der PR auf ready gesetzt wird". Künftig setzt der Verifizierer den PR zuerst auf ready, wartet auf den Lauf und hält das Ergebnis fest; ist `ci` rot, geht der PR zurück auf Draft. Das Review läuft bis dahin mit den lokalen Gates. Neue Constitution-Ergänzung K7 (K6 gehört der Design-System-Änderung).
- Weitere Dateien: `docs/ci.md` (Trigger-Tabelle, Abschnitt zu Drafts, zur Reihenfolge und zum Zusammenspiel mit dem Abbrechen älterer Läufe) und ein Satz in `CLAUDE.md`. Die Constitution wird an fünf Stellen angepasst: Abschnitt 4, die Zeilen „PR mode" (ready bei Übergabe, wenn lokale Gates und Review bestanden haben) und „PR requirements", dazu die Zeile „Delivery preparation" und eine Zeile K7 in Abschnitt 8.
- Beweis an diesem PR selbst: Nach dem Push läuft der Draft-PR mit den neuen Workflows und die Läufe sind „skipped"; nach „ready" laufen beide und werden grün. Kein Wegwerf-PR nötig, und es wird nie versucht, zu mergen. Der Befund „grün nach ready" wird erst bei der Lieferung festgehalten; wird `ci` dort rot, geht der PR zurück auf Draft und das zählt als fehlgeschlagene Prüfung. Das weicht von der Standard-Reihenfolge des SDD-Plugins ab (erst grün, dann ready): Die Regel dieses Repos gilt.
- Kein manueller Trigger (`workflow_dispatch`) wird ergänzt. Die offene Draft-PR #27 der anderen Sitzung wird nicht angefasst; sie bekommt ab dem Merge übersprungene Läufe, und ihr Verifizierer muss zuerst auf ready setzen.
- Unverändert: `push` auf `main`, der tägliche Audit, Berechtigungen, alle Schritte der Jobs, der Branch-Schutz.
- Bitte prüfen: die neue Reihenfolge (ready, dann CI abwarten, rot heißt zurück auf Draft) und dass auch `audit` Drafts überspringt.

## Status

Pending Spec approval. Nothing here is approved yet.

- Contract: [docs/specs/029-no-ci-on-draft-prs/task.md](https://github.com/lorenzh/pulk/blob/029-no-ci-on-draft-prs/docs/specs/029-no-ci-on-draft-prs/task.md#minor-lane-approval-contract)
- Presented version: see `log.md`.

## What changes

- `.github/workflows/ci.yml` and `.github/workflows/audit.yml`: the jobs are skipped while a pull request is a draft; the runs start when it is marked ready.
- `docs/ci.md`, `CLAUDE.md` and the constitution (sections 4 and 6, amendment K7 and one row in section 8) describe the new order: mark the pull request ready first, then wait for the run; a red `ci` sends it back to draft.
- A draft cannot be merged, administrators included; this is GitHub's behaviour and is documented, not configured.
- No other trigger, job, step or permission.

## Tasks

Not started.

## Execution decisions

None.

## Review

Cold spec challenge (Opus 5.5, separate context; Fable 5.2 was unavailable): not-ready at `d7806d1` with 3 blocking and 10 non-blocking findings; all resolved; focused recheck at `b4bd9ca`: ready, five small regressions corrected afterwards.

## Run it

Pending technical work.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
