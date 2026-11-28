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

Delivered, ready for the owner's merge. The contract was approved by Lorenz Hilpert on 2026-11-28 at `57a6761`.

- Contract: [docs/specs/019-require-pull-requests/task.md](https://github.com/lorenzh/pulk/blob/019-require-pull-requests/docs/specs/019-require-pull-requests/task.md#minor-lane-approval-contract)
- Review: [docs/specs/019-require-pull-requests/review.md](https://github.com/lorenzh/pulk/blob/019-require-pull-requests/docs/specs/019-require-pull-requests/review.md)
- Log: [docs/specs/019-require-pull-requests/log.md](https://github.com/lorenzh/pulk/blob/019-require-pull-requests/docs/specs/019-require-pull-requests/log.md)

## What changes

- **The setting is already live on `main`.** The protection of `main` now has a pull request rule with 0 required approvals (`required_approving_review_count` 0, no dismissal of stale reviews, no code-owner review, no last-push approval), no bypass and no ruleset. `ci` stays required for everyone, administrators included; branches must be up to date; force pushes and deletion stay blocked. Every other setting equals the readback before the change.
- It was applied before the merge with the one command of P1. The readback before, the command and the readback after are in the [observation record](https://github.com/lorenzh/pulk/blob/019-require-pull-requests/docs/specs/019-require-pull-requests/task.md#observation-record).
- To restore the previous state, run the P5 command: the `gh api -X PUT` command of `docs/ci.md` at `e5cbf88`, with the body saved as "Restore body of P5" in the observation record (`required_pull_request_reviews` null). If this PR is closed without a merge, the main session runs that restore unless the Spec approver decides to keep the setting.
- `docs/ci.md`: the section on branch protection describes the new state, the new command (the only JSON body in the document), the history of the command, and the limits: the protection does not decide who merges, and the owner's token, which agents also use, can change the protection.
- `docs/CONSTITUTION.md`: amendment K4, the new sentence in section 6 "PR requirements", and one row in section 8.
- `CLAUDE.md`: the protection sentence at the GitHub Actions bullet.
- No workflow, no code, no other setting.

## Tasks

Task 01, Require pull requests for main: done in attempt 1 of 3 (commit `8c0d934`), verified by a separate verifier with its own commands.

- Criterion 1: the verifier's own live readback, with `required_pull_request_reviews` removed, is `cmp`-equal to the saved baseline; the review part has count 0 and no `bypass_pull_request_allowances`; rulesets `[]`; the saved P5 body equals the body at `e5cbf88`.
- Criterion 2: the one JSON body in `docs/ci.md` is `cmp`-equal to P1; every P4 statement is present; frontmatter unchanged; `managing-docs` finds the file by tag and keyword.
- Criteria 3 and 4: the constitution diff is the K4 sentence, the Source suffix and the K4 row (plus Biome table re-alignment); `CLAUDE.md` changes in one line, the P3 sentence.
- Criteria 6 and 7: no bypass or exemption anywhere except the expected rule 9 match; no document says a direct push is possible.
- Criteria 8 and 9: `bun run fix` changes nothing, `bun run check` exit 0, links resolve; only the three documents changed outside the change folder.
- Criterion 10: job `ci` success on the task head (run 46163092390).
- Criterion 5: checked after this PR is marked ready; the result is in the task `## Outcome` and the Delivery row of `log.md`.

## Execution decisions

None.

## Review

Branch review cycle 1 of 3 at `8c0d934778c7db38cc97b04eecf491d4848c3ffc`: **approve with suggestions**, 0 findings, 4 suspicions without proof discarded; the only open item is criterion 5, which can run only after "ready". Comprehension clear, correctness clean. Cross-family rule not met: every worker is an Anthropic model (verifier Opus 5.5, self-reported), in separate contexts.

- CI at the reviewed head: `ci` success (run 46163092390), `audit` success (run 46163092388).
- Head gates: `bun audit` exit 0; `bunx lefthook run pre-push --force` exit 0; `bun run typecheck` (TS18003) and `bun test` (0 test files) by hand are known-red, as in the baseline.
- Cold spec challenge (requested Fable 5.2, unavailable; effective Opus 5.5 as the agreed fallback): not-ready at `aaef379`, all findings resolved; focused recheck at `3613fff`, the regression corrected.

Limits: the merge without an approval is documented by GitHub but not yet tested; the merge of this PR is the first proof and the main session records it on issue #19. A direct push to `main` was not tried, because a success would change the public history; experiment 1 on a throwaway branch is the evidence.

## Run it

Nothing to install or start: the change is documentation and a repository setting. From the repository root:

- `gh api repos/lorenzh/pulk/branches/main/protection` shows the protection, including `required_pull_request_reviews` with `required_approving_review_count` 0.
- `gh api repos/lorenzh/pulk/rulesets` returns `[]`.
- `bun install` and `bun run check` pass.

Notes for the merge:

- Branches must be up to date. If `main` moves, the owner updates the branch and waits for the new `ci` run; the agent does not update it after "ready".
- After "ready", delivery pushes one record-only commit (the Delivery row of `log.md`). It starts a new run; wait for it before merging. The CI results above belong to the reviewed head.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
