# Require pull requests for main

Closes #19

## In one minute

- Bisher kann ein Commit mit grünem `ci` direkt auf `main` gepusht werden. Künftig geht jede Änderung nur noch über einen Pull Request, auch deine und die jedes Agenten.
- Du hast entschieden: PR für alle, keine Ausnahme für dich. `ci` bleibt Pflicht für alle, Administratoren eingeschlossen. Niemand muss reviewen: Es sind 0 Genehmigungen nötig, also blockiert dich kein Review und du mergst, laut GitHub, deine eigenen PRs.
- Technik (getestet auf einem Wegwerf-Branch): Die klassische Branch-Protection bekommt `required_pull_request_reviews` mit `required_approving_review_count: 0`. Ein Ruleset ist nicht nötig, eine Ausnahmeliste gibt es auf einem persönlichen Repo ohnehin nicht.
- Diese Änderung wendet die Einstellung auf `main` an, schon beim Umsetzen und vor dem Merge, mit dem Befehl aus der Spec (Punkt P1; vollständiger Text, weil der Befehl den ganzen Schutz ersetzt). Vorher wird der heutige Stand festgehalten, nachher zurückgelesen: Nur der PR-Teil darf sich ändern. Zurücksetzen geht mit dem alten Befehl. Scheitert die Änderung endgültig oder wird der PR ohne Merge geschlossen, setzt die Hauptsitzung den alten Zustand zurück, außer du entscheidest ausdrücklich, ihn zu behalten.
- Dokumente: `docs/ci.md` beschreibt den neuen Zustand (neuer Befehl, die Geschichte des Befehls, die Grenze unten); die Constitution bekommt Ergänzung K4 in Abschnitt 6 (Satz „nur über einen Pull Request mit grünem `ci`") plus eine Zeile in Abschnitt 8; `CLAUDE.md` bekommt denselben Satz.
- Grenzen, die dokumentiert werden: Der Schutz regelt nicht, wer mergt: Jeder mit Schreibrecht kann einen PR mit grünem `ci` mergen. Und wer deinen Token hat, kann den Schutz selbst ändern, auch Agenten; keine Einstellung verhindert das. Eine Änderung darf den Schutz nur anfassen, wenn ihr freigegebener Vertrag ihn nennt (Constitution, Abschnitt 7: keine ungenannte Erweiterung des Umfangs). „Der Agent mergt nie" ist ebenfalls eine Regel der Constitution, keine Einstellung.
- Nachweis: Der PR dieser Änderung muss nach „ready" und mit grünem `ci` mergebar sein (`mergeable`, `mergeStateStatus` CLEAN, bei rotem, nicht verpflichtendem `audit` UNSTABLE, keine Review-Pflicht). Dass du deine eigenen PRs mit 0 Genehmigungen mergen kannst, steht in GitHubs Dokumentation, ist aber noch nicht getestet; der Merge dieses PRs ist der erste Beweis und wird als Kommentar am Issue #19 festgehalten. Ein Direkt-Push auf `main` wird nicht versucht, weil ein Erfolg die öffentliche Historie ändern würde; der Test auf dem Wegwerf-Branch gilt als Beleg.
- Unverändert: Workflows, Code, andere Dokumente, die früheren Zeilen in Abschnitt 8.
- Bitte prüfen: dass der Befehl den bestehenden Schutz ersetzt (alle anderen Einstellungen stehen im Befehl), der K4-Satz, und die Einordnung als „kleine Änderung" (Vollspur wäre möglich, siehe Kopf der Spec; sie würde einen Plan und eine getrennte Prüfung ergänzen).

## Status

Pending Spec approval. Nothing here is approved yet.

- Contract: [docs/specs/019-require-pull-requests/task.md](https://github.com/lorenzh/pulk/blob/019-require-pull-requests/docs/specs/019-require-pull-requests/task.md#minor-lane-approval-contract)
- Presented version: see `log.md`.

## What changes

- The protection of `main` gets a required-pull-request rule with 0 approvals, no bypass and no ruleset; `ci` stays mandatory for everyone, administrators included. The setting is applied by this change, with the readback before and after saved.
- `docs/ci.md`: the section on branch protection describes the new state and the new command; the limits (who merges, who can change the protection) are named.
- `docs/CONSTITUTION.md`: one sentence in section 6 (amendment K4) and one row in section 8.
- `CLAUDE.md`: one sentence at the GitHub Actions bullet.
- No workflow, no code.

## Tasks

Not started.

## Execution decisions

None.

## Review

Cold spec challenge (requested Fable 5.2, unavailable because of its usage limit; effective Opus 5.5 as the agreed fallback): not-ready at `aaef379` with 3 blocking and 6 non-blocking findings; all resolved; focused recheck at `3613fff`: not-ready on one regression, corrected afterwards.

## Run it

Pending technical work.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
