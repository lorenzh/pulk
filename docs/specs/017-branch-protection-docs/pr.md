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

Delivered, ready for the owner's merge. The minor contract was approved by Lorenz Hilpert on 2026-11-28 at `641527d`.

- Contract: [docs/specs/017-branch-protection-docs/task.md](https://github.com/lorenzh/pulk/blob/017-branch-protection-docs/docs/specs/017-branch-protection-docs/task.md#minor-lane-approval-contract)
- Review: [docs/specs/017-branch-protection-docs/review.md](https://github.com/lorenzh/pulk/blob/017-branch-protection-docs/docs/specs/017-branch-protection-docs/review.md)
- Log: [docs/specs/017-branch-protection-docs/log.md](https://github.com/lorenzh/pulk/blob/017-branch-protection-docs/docs/specs/017-branch-protection-docs/log.md)

## What changes

- `docs/ci.md`: the section "Branch protection of `main`" describes the applied protection as GitHub reads it back (required check `ci` bound to GitHub Actions, `app_id` 15368 set by GitHub; branches up to date; no force push, no deletion; binds administrators) and lists the settings that are not set. The statements that a pull request is enforced and that direct pushes are always rejected are corrected: a direct push is rejected unless `ci` already passed on that exact commit. The command stays character for character, now as the record of the run on 2026-11-28 (against `pulk-new`) and as the restore step. A sentence on delivery says that a pull request whose `main` has moved merges only after the owner updates the branch and the new `ci` is green. The frontmatter `description`, the job `ci` sentence and the audit section no longer call the protection future.
- `docs/CONSTITUTION.md`: the "PR requirements" row of section 6 states what the protection guarantees (amendment K3); section 8 gains the K3 row.
- `CLAUDE.md`: one sentence at the GitHub Actions bullet with the same guarantee.
- No workflow, no code, no repository setting, no other document.

## Tasks

Task 01, Update the documents for the applied branch protection: done in attempt 1 of 3, commit `ac7dd0b`; verify met, task review clean.

| #   | Criterion                                        | Evidence                                                                                                                                                                                                                                                  |
| --- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Stale statements gone                            | stale-phrase grep over `docs/ci.md` and `CLAUDE.md` finds nothing; unwrapped checks print 0; the two known false positives unchanged                                                                                                                      |
| 2   | `docs/ci.md` matches the live settings           | `gh api repos/lorenzh/pulk/branches/main/protection`: check `ci` with `app_id` 15368, strict, enforce_admins, no force push, no deletion, no linear history, no conversation resolution, no signatures, reviews and restrictions null; P3 and P6 verbatim |
| 3   | Command body unchanged                           | JSON line `cmp` against `e52a092` exit 0; command line and readback command unchanged                                                                                                                                                                     |
| 4   | Frontmatter                                      | only `description` changed; tag and keyword queries return the file; `Status: current` kept                                                                                                                                                               |
| 5   | Constitution                                     | word diff: P1 sentence, Source cell, K3 row, table re-alignment; K2 row unchanged                                                                                                                                                                         |
| 6   | `CLAUDE.md`                                      | one added sentence, P2 verbatim; no document says a pull request is enforced                                                                                                                                                                              |
| 7   | No other document says the protection is missing | `git grep -n -i 'protect'` and the stale-phrase grep outside `docs/specs/` recorded in the task file                                                                                                                                                      |
| 8   | Formatting and links                             | `bun run fix` no change; `bun run check` exit 0; all relative links resolve                                                                                                                                                                               |
| 9   | Only three files outside the change folder       | `M CLAUDE.md`, `M docs/CONSTITUTION.md`, `M docs/ci.md`                                                                                                                                                                                                   |
| 10  | Job `ci` green on the head                       | CI run 46148924250 on `ac7dd0b`: job `ci` success (check, typecheck, test)                                                                                                                                                                                |

## Execution decisions

None.

## Review

- Outcome: clean, verdict `approve`, cycle 1 of 3, checked head `ac7dd0b0e82c205a797b06add56429a1057a7121`; 0 findings.
- CI on the checked head: CI run 46148924250, job `ci` success; Audit run 46148924214, job `audit` success.
- Head gates: `bun run check` exit 0; `bun install --frozen-lockfile` exit 0, no change; pre-push hook exit 0; `bun audit` exit 0, no vulnerabilities. `bun run typecheck` and `bun test` by hand are known-red (no TypeScript file, no test file yet), as in the baseline.
- Limits: all agents are Anthropic models, so there is no cross-provider review (author, challenger, implementer and verifier ran in separate contexts). The statement of what the protection guarantees rests on GitHub's documentation of protected branches and the live readback; no direct push to `main` was tried.
- Merge: `main` is protected, so this PR merges only after the job `ci` of its head is green and its branch is up to date with `main`. The record-only commit that delivery pushes after "ready" starts a new run; wait for it. If `main` has moved, update the branch ("Update branch") and wait for the new `ci` run. The agent does not update the branch and never merges.

## Run it

From the repository root:

```sh
bun install
bun run check
```

Both exit 0. There is no app to start yet.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
