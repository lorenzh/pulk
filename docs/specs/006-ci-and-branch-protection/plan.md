# Plan: CI and branch protection

**Spec:** [spec.md](spec.md)
**Approved version:** `dbdbef7`, approved by Lorenz Hilpert on 2026-11-28 (log row "Specify approval")
**Execution decisions considered:** None

## In one minute

- **Vorgehen:** Vier Aufgaben nacheinander: Workflows schreiben, auf GitHub beweisen, Constitution ergänzen, Doku zuletzt.
- **Aufgabe 1:** `ci.yml` und `audit.yml` nach dem Wortlaut der Spec; lokal werden alle Befehle der Schritte nachgefahren.
- **Aufgabe 2:** Der Kopf-Commit wird gepusht (das macht die Hauptsitzung), dann beobachtet ein Agent die Läufe im Draft-PR, legt den Wegwerf-Branch `ci-proof` mit der kaputten JSON-Datei über die GitHub-API an (der pre-commit-Hook würde sie lokal ablehnen), öffnet den Wegwerf-PR, schließt ihn und räumt auf.
- **Aufgabe 3:** die zwei Constitution-Ergänzungen K1 und K2, wörtlich.
- **Aufgabe 4 (Doku, zuletzt):** `docs/ci.md` mit dem Schutz-Befehl, eine Zeile in `docs/tech-stack.md` und `docs/README.md`, ein Bullet in `CLAUDE.md`.
- **Berührt:** `.github/workflows/`, `docs/`, `CLAUDE.md`. Kein Code, keine Abhängigkeit, kein `package.json`.
- **Risiko:** Die Workflows laufen erst auf GitHub; ein Tippfehler zeigt sich dort. Dagegen beweist Aufgabe 2 den grünen und den roten Fall.
- **Risiko:** Der Wegwerf-PR bleibt liegen. Dagegen ist das Aufräumen ein eigenes, immer auszuführendes Kriterium.
- **Folge-Issue für den Schutz:** legt die Hauptsitzung vor Aufgabe 4 an, damit die Nummer in `docs/ci.md` steht. Bei der Auslieferung prüft sie den Lauf am endgültigen Kopf-Commit, bevor der PR auf „ready" geht.

## Approach

The change is two workflow files, one proof by observation, two constitution edits and documentation. Task 01 writes the workflows from the approved wording. Task 02 needs the head commit on GitHub: the main session pushes it after task 01 is committed, because pushes of the change branch are made by the main session (constitution §6 cadence), and the task 02 worker only observes and works on a throwaway branch. Task 03 applies K1 and K2 after B1 to B3 exist (B6). Task 04 is the documentation task of rule 12 and runs last. Rule 17 applies: the branch review follows `lorenzh:reviewing-changes`, reviews quote the CI run of the reviewed commit, and the branch is pushed before the review (execution agreement). Rules 16 (competition) and 20 (security review) do not apply: no task is rated high, and no listed trust boundary is touched.

**Hand-off order.** Task 01 verdicts and commit → the main session pushes the change branch → the task 02 worker observes and records, then the task 02 verifier re-reads the recorded run ids and the control PR number with `gh run view`, `gh pr view <n> --json state,mergedAt` and `git ls-remote origin ci-proof` and does not repeat the control → commit → task 03 → the main session files the follow-up issue → task 04 → push before the branch review. No push to the change branch while a run that must be quoted is still running, because a newer push cancels it. If the task 02 worker dies, the main session checks `git ls-remote origin ci-proof` and `gh pr list --head ci-proof` and cleans up before task 03.

**Route back.** A workflow defect that the hosted run shows goes back to task 01 as a `fix`: a new commit, a new push and a new observation. It uses the attempt counter of task 01. An unavailable runner or a delayed run is not-checkable for task 02 and does not consume an attempt.

**Cost.** On the private repository each push to the pull request costs two rounded job minutes, the control PR two more, and after the merge one per push to `main` and one per day for the audit.

## Surface touched

| Component / file                                                   | What changes                                 | Existing tests covering it                                     |
| ------------------------------------------------------------------ | -------------------------------------------- | -------------------------------------------------------------- |
| `.github/workflows/ci.yml`, `.github/workflows/audit.yml`          | new (task 01)                                | none; YAML parse, local step equivalents, hosted run (task 02) |
| `docs/specs/006-ci-and-branch-protection/tasks/02-hosted-proof.md` | observation record (task 02)                 | none                                                           |
| `docs/CONSTITUTION.md`                                             | K1 and K2, section 8 rows (task 03)          | none; `bun run check`                                          |
| `docs/ci.md`, `docs/tech-stack.md`, `docs/README.md`, `CLAUDE.md`  | new document and three small edits (task 04) | none; link check, `docs.mjs`                                   |

## Coverage

| Contract behaviour                                              | Task · criterion that settles it                                                                                                                                                        |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1 workflow `CI`                                                | 01 · criteria 1, 2, 4; 02 · criterion 2                                                                                                                                                 |
| B2 workflow `Audit`                                             | 01 · criteria 3, 4; 02 · criterion 2                                                                                                                                                    |
| B3 proof (hosted run, control PR, cleanup, schedule by reading) | 02 · criteria 1 to 7; delivery (main session): `gh pr checks 12` and `gh run view <id> --json jobs` on the final head before "ready", conclusions in the "Publication verified" log row |
| B3 "both files parse as YAML and `bun run check` exits 0"       | 01 · criteria 1, 3 and 7                                                                                                                                                                |
| B4 protection described; command                                | 04 · criteria 2, 3                                                                                                                                                                      |
| B4 follow-up issue and its number in `docs/ci.md` and `pr.md`   | main session: file the issue before task 04 (decision E2), write the number into the packet and into `pr.md` at delivery; 04 · criterion 2 checks `docs/ci.md`                          |
| B5 `docs/ci.md` and documentation updates                       | 04 · criteria 1 to 7                                                                                                                                                                    |
| B6 constitution amendments K1, K2                               | 03 · criteria 1 to 5                                                                                                                                                                    |
| Failure and boundary cases                                      | 01 · criteria 4 and 6; 03 · criterion 4; 04 · criterion 6                                                                                                                               |
| Execution agreement: push before the branch review              | main session, before the review                                                                                                                                                         |

**Unmatched rows:** None.

## Execution routing

| Task | Complexity | Why                                                                                                     | Implement           | Verify and task review |
| ---- | ---------- | ------------------------------------------------------------------------------------------------------- | ------------------- | ---------------------- |
| 01   | medium     | first workflows of the repository; mistakes show only on GitHub                                         | standard — Opus 5.5 | standard — Opus 5.5    |
| 02   | medium     | the only task with outward side effects (a branch and a pull request on GitHub) and a mandatory cleanup | standard — Opus 5.5 | quick — Sonnet 5.5     |
| 03   | low        | two verbatim edits                                                                                      | quick — Sonnet 5.5  | quick — Sonnet 5.5     |
| 04   | medium     | one new document with precise statements and four small edits                                           | standard — Opus 5.5 | standard — Opus 5.5    |

**Branch review:** two or more tasks: comprehension quick — Sonnet 5.5 · correctness standard — Opus 5.5, following `lorenzh:reviewing-changes` (rule 17), report in `review.md`.
**Allowed fallback:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure.

## Plan review

**Reviewer:** requested `fable`, effective Fable 5.2 (self-reported), native Agent tool
**Independent context:** cold context; same provider as the planner, no cross-provider route exists

| Question                                                  | Finding                                                                                                                                                                      | Resolution                                                                                                                                                          |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Does the approach deliver every behaviour?                | The `pre-commit` hook rejects the control commit; three spec sentences had no owner (follow-up issue number, green `ci` at the delivered head, YAML parse of the workflows)  | Decision E1 (the control branch is created through the GitHub API); decision E2 and delivery steps in the coverage table; criteria of task 01 settle the YAML parse |
| Are callers and consumers covered, is the order workable? | Order workable. Missing: an unfiltered `pull_request`, no route back from task 02, hand-off order, a push cancelling a run, permission fallback                              | All added to task 01 criterion 1, the plan text and task 02 criteria                                                                                                |
| Can commands settle the criteria?                         | Wrong commands: `grep -cF` on wrapped text, `git ls-remote` against a sha, `git status --short`, a foreground polling loop; weak greps; "`bun run fix` was run" unmeasurable | Commands corrected in all four packets                                                                                                                              |
| Are the risks covered?                                    | Missing: cancelled runs, private-repo minutes, runner delays, audit red, worker death                                                                                        | Plan text and task 02 criteria                                                                                                                                      |
| Does a simpler decomposition suffice?                     | No; four tasks is the minimum. Task 02 is better rated medium                                                                                                                | Task 02 rated medium (Opus implements, Sonnet verifies)                                                                                                             |

## Risks

- A workflow has a mistake that only GitHub shows. Task 02 observes the green and the red case.
- The throwaway PR stays open. Cleanup is a criterion that always runs.
- `bun audit` fails for a reason outside the change. Decision 4 accepts it if the delivery report names it.
- The spec's protection command is untested (HTTP 403). `docs/ci.md` marks it "not executed".
- Task 02 depends on a push by the main session. Its first criterion stops the worker when the push is missing.

## Technical completion

**Status:** done
**Owner:** main session (planner)
**Checked version:** plan at `e4ca663` reviewed; corrections in the following commits
**Review disposition:** needs correction; all findings resolved as recorded above
**Next:** Preparation

## Human Plan approval

**Requirement:** Not required (constitution section 6).
