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

Delivered, ready for the owner's merge. The minor contract was approved by Lorenz Hilpert on 2026-11-28 at `5a0375f`.

- Contract: [docs/specs/029-no-ci-on-draft-prs/task.md](https://github.com/lorenzh/pulk/blob/029-no-ci-on-draft-prs/docs/specs/029-no-ci-on-draft-prs/task.md#minor-lane-approval-contract)
- Review: [review.md](https://github.com/lorenzh/pulk/blob/029-no-ci-on-draft-prs/docs/specs/029-no-ci-on-draft-prs/review.md)
- The hosted proof after "ready" (criteria 4 and 10) is recorded by the delivery step in `## Outcome` of `task.md` and in the Delivery row of `log.md`.

## What changes

- `.github/workflows/ci.yml` and `.github/workflows/audit.yml`: `pull_request` lists the events `opened`, `synchronize`, `reopened` and `ready_for_review`, and the job runs only if the event is not a draft pull request (`if: ${{ github.event_name != 'pull_request' || !github.event.pull_request.draft }}`). A draft pull request gets skipped runs; marking it ready starts both workflows. `push` to `main` and the daily audit run as before.
- `docs/ci.md`: the triggers table, two notes on pull request runs, the effect on the concurrency group, and a new section "Draft pull requests".
- `CLAUDE.md`: one sentence: draft pull requests are not tested.
- `docs/CONSTITUTION.md`, amendment K7: section 4 (twice), the rows "PR mode", "PR requirements" and "Delivery preparation", and the K7 row in section 8. The pull request is marked ready first; `ci` is green before the merge; a red `ci` sends it back to draft.
- A draft cannot be merged, administrators included. This is GitHub's behaviour; it is documented, not configured.
- No other trigger, job, step or permission, and no change to the branch protection.

## Tasks

Task 01, "Do not run CI on draft pull requests": criteria 1 to 3 and 5 to 9 met (verify attempts 2 / 3; attempt 1 met them too and stopped at the hosted observation, see Execution decisions).

- 1, 2: each workflow gains exactly the `types` line and the job condition; `Bun.YAML.parse` shows the rest unchanged and no `workflow_dispatch`.
- 3: the expression gives draft skipped, not draft runs, `push` and `schedule` run.
- 4 (delivery): as a draft, the head `e79ebf6` showed CI run 46195815162 and Audit run 46195815114 as `skipped` (`gh pr checks`: `skipping`). The result after "ready" is in `task.md`.
- 5: `docs/ci.md` states every point of P3 and stays findable by tag and keyword.
- 6: the constitution word diff shows only the P2 sentences and the K7 row; `CLAUDE.md` gains only the P4 sentence.
- 7: the grep finds only the new rule and the history row K2.
- 8: `bun run fix` changes nothing; `bun run check` and `bunx lefthook run pre-push --force` exit 0; links resolve.
- 9: exactly the five files changed outside the spec folder.
- 10 (delivery): measured after both runs concluded, recorded in `task.md`.

## Execution decisions

- E1: `main` was merged into the draft branch (merge commit `e79ebf6`, no rebase, no force-push). Pull request #27 (change 026) had been merged as `621ddb4` and appended its row K6 where this change appends K7. The conflict stopped GitHub from starting any run, so verify attempt 1 stopped. Both rows are kept, K6 before K7. The changed lines of the five files are the same before and after the merge. Details: [task.md, Execution decisions](https://github.com/lorenzh/pulk/blob/029-no-ci-on-draft-prs/docs/specs/029-no-ci-on-draft-prs/task.md#execution-decisions).
- Order of delivery (P7): this pull request is marked ready before its hosted CI result exists. The constitution of this repository (K7) wins over the default order of the SDD plugin.

## Review

Branch review cycle 1 at `e79ebf68878ef13dde5af5b8e78dbc4e9999fa03`: `approve with suggestions`, 0 findings.

- CI result of the reviewed commit: the local gates. `bun run check` 0, `bunx lefthook run pre-push --force` 0, `bun audit` 0. `bun run typecheck` and `bun test` by hand are known-red until the first package exists. The hosted draft runs 46195815162 (CI) and 46195815114 (Audit) are `skipped`, as intended.
- Not checked: the hosted result after "ready" (recorded by delivery); `push` and `schedule` (they fire only after the merge); whether E1 agrees with the sentence of the execution agreement that the owner updates the branch (for the Spec approver).
- Limits: all workers are Anthropic models, so the cross-family rule is not met. The reviewer and the verifier are the same Opus 5.5 context, separate from the author and the implementer.

## Run it

From the repository root: `bun install`, then `bun run check` and `bunx lefthook run pre-push --force`. There is no app to run. The workflows show their effect on GitHub: a draft pull request shows `ci` and `audit` as skipped; marking it ready starts them.

## Notes

- `main` requires an up-to-date branch. If `main` moves before the merge, the owner updates the branch and waits for the new `ci` run.
- The record-only commit of the delivery is pushed after "ready" and starts a new run. The owner waits for that run before merging. The delivery log quotes the runs of the head commit at "ready".
- Pull request #27 is already merged (`621ddb4`), so the earlier note that its draft runs would be skipped is moot. From the merge of this change on, every draft pull request gets skipped runs, and its verifier marks it ready first.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
