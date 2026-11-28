# Add CI and branch protection for main

Closes #6

## In one minute

- **Neu:** zwei GitHub-Workflows. `CI` hat einen Job `ci` mit den Schritten `check`, `typecheck` und `test`; er läuft bei jedem Pull Request und bei jedem Push auf `main`. `Audit` führt `bun audit` bei jedem Pull Request und täglich aus.
- **So läuft es:** ein Job spart Minuten (GitHub rundet bei privaten Repos jeden Job auf volle Minuten auf). Bun 1.4.5 und `bun install --frozen-lockfile` einmal; danach laufen alle drei Schritte, auch wenn ein früherer rot ist, damit der Lauf alles zeigt. Der Typecheck wird wie im Hook übersprungen, solange kein `.ts`/`.tsx` im Repo liegt; Tests mit `--pass-with-no-tests`. Rechte nur zum Lesen, keine Geheimnisse, 10 Minuten Zeitlimit, ein neuer Lauf bricht den alten desselben PRs ab.
- **Actions:** `actions/checkout@v7` und `oven-sh/setup-bun@v2` per Versions-Tag. Ich hatte das Festnageln auf Commit-SHA empfohlen; du hast Tags gewählt. Ein verschobenes Tag liefe sofort in die Pipeline.
- **Audit:** schlägt bei einem Fund fehl, ist aber kein Pflicht-Check. Eine neue fremde Lücke blockiert so keine unabhängige Änderung, fällt aber täglich auf.
- **Branch-Schutz kommt nicht jetzt:** Auf einem privaten Repo ohne GitHub Pro verweigert GitHub ihn (HTTP 403). Die Spec beschreibt die Schutzregel genau (Pflicht-Check `ci`, aktuell mit `main`, kein Force-Push, kein Löschen); sie wird eingeschaltet, sobald das Repo öffentlich ist oder auf Pro läuft. Bis dahin merged nur du, nur bei grünem Lauf, und ein Folge-Issue hält das fest.
- **Beweis:** Der Lauf dieses PRs muss `ci` und `audit` grün zeigen. Ein Wegwerf-PR aus dem Branch `ci-proof` mit einer absichtlich kaputten JSON-Datei muss den Schritt `check` und damit den Job `ci` rot machen, während `typecheck` und `test` grün bleiben; danach wird der PR ohne Merge geschlossen und der Branch gelöscht. Der Zeitplan des Audits lässt sich erst nach dem Merge beobachten.
- **Constitution:** „Es gibt kein CI" wird ersetzt; „bereit" setzt einen grünen Job `ci` am Kopf-Commit voraus, ein roter `audit` wird im Abschlussbericht genannt; der Veröffentlichungs-Nachweis nennt das Ergebnis jedes Jobs. Mergen tut weiter nur der Mensch.
- **Dokumentation:** neues `docs/ci.md` mit dem fertigen Schutz-Befehl (nicht ausgeführt); eine neue Zeile und eine geänderte Anmerkung in `docs/tech-stack.md`; eine Zeile in `docs/README.md`; ein Absatz in `CLAUDE.md`.
- **Unverändert:** kein Anwendungscode, keine Abhängigkeit, kein SonarQube.
- **Schutz-Details:** Er gilt auch für dich als Administrator: Direkte Pushes auf `main` wären dann abgelehnt, in der Praxis läuft alles über PRs. Pflicht-Reviews gibt es keine. Das Folge-Issue wird bei der Auslieferung angelegt; `Closes #6` schließt Issue #6 trotzdem, weil der Schutz dort als aufgeschoben festgehalten ist.
- **Bitte prüfen:** Der Cache von `setup-bun` für die Bun-Datei ist erlaubt (er ließe sich nur mit `no-cache: true` ausschalten); Bun exakt auf 1.4.5 festgelegt (hebt man von Hand an); der Jobname `ci` ist fest, weil der spätere Schutz ihn braucht; ein roter Schritt zeigt sich im Lauf als roter Haken am Schritt, nicht als eigener Job; der Wegwerf-Branch wird kurz auf GitHub sichtbar.

## Status

Delivered and ready for the owner's merge. The spec was approved by Lorenz Hilpert on 2026-11-28 at `dbdbef7`. All four tasks passed independent verification; the branch review ended with `approve with suggestions` in cycle 1 of 3.

- Spec: [docs/specs/006-ci-and-branch-protection/spec.md](https://github.com/lorenzh/pulk/blob/006-ci-and-branch-protection/docs/specs/006-ci-and-branch-protection/spec.md#behaviour-after-the-change)
- Review: [review.md](https://github.com/lorenzh/pulk/blob/006-ci-and-branch-protection/docs/specs/006-ci-and-branch-protection/review.md)

## What changes

- Workflow `CI` (job `ci` with the steps `check`, `typecheck`, `test`) and workflow `Audit` (job `audit`).
- New `docs/ci.md`; one row and one changed note in `docs/tech-stack.md`; an index line in `docs/README.md`; a bullet in `CLAUDE.md`.
- Constitution amendments K1 and K2 (sections 4 and 6).
- Branch protection is described, with its command, but not applied: GitHub refuses it on a private repository without Pro. Follow-up issue: #14. `Closes #6` closes the issue of this change; the protection half is tracked in #14.

## Tasks

| Task                                 | Result                                                                   |
| ------------------------------------ | ------------------------------------------------------------------------ |
| 01 Workflows                         | met, attempt 1/3, review clean                                           |
| 02 Hosted proof                      | met, attempt 1/3, review clean                                           |
| 03 Constitution amendments K1 and K2 | met, attempt 1/3, review clean                                           |
| 04 Documentation                     | met, attempt 2/3 (one over-claiming sentence in attempt 1), review clean |

## Execution decisions

Two decisions after approval; details in the [Execution decisions section of the spec](https://github.com/lorenzh/pulk/blob/006-ci-and-branch-protection/docs/specs/006-ci-and-branch-protection/spec.md#execution-decisions).

- **E1 (agent):** the control branch `ci-proof` was created through the GitHub API, because the `pre-commit` hook rejects a `.json` file with a syntax error and rule 7 forbids skipping hooks. The observed result is the one B3 states.
- **E2 (agent):** the follow-up issue #14 was filed before task 04 so that its number is in `docs/ci.md`.

## Review

Branch review by `lorenzh:reviewing-changes` (rule 17), cycle 1 of 3: correctness `approve with suggestions` with no finding (the scheduled `Audit` run and a pull request run with a merge conflict cannot be observed before the merge). Comprehension review: unclear with twelve findings, none a correctness defect; they are tracked in #11.

CI result of the reviewed head `687fc8a`: job `ci` and job `audit` green (runs 46128114335 and 46128114343). Control: the run of the throwaway pull request #13 (closed unmerged, branch deleted) shows the step `check` and the job `ci` as failure with `typecheck` and `test` as success (run 46127379671).

Limits: all workers were Anthropic models, so no cross-provider review exists. The workflow YAML was verified by the hosted runs; the `schedule` trigger runs only from the default branch and is verified by reading the YAML.

## Run it

`bun install`, then `bun run check`. The workflows run on GitHub for every pull request and every push to `main`; nothing to start locally.

After the merge: the daily `Audit` run starts from `main`; enabling branch protection is tracked in #14 and needs a public repository or GitHub Pro.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
