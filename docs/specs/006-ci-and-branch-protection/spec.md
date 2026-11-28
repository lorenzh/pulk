# Spec: CI and branch protection

**Change request:** issue #6, "Add CI and branch protection for main": a GitHub Actions workflow that runs the quality gates, and protection of `main` that requires them. https://github.com/lorenzh/pulk/issues/6
**Lane:** full (draft) — CI settings and branch protection change how every later change is delivered.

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

## Problem

All quality gates run only in local git hooks. A push without hooks or an edit in the GitHub web UI bypasses them, and the branch review finds no CI result to quote.

## Current behaviour

**Read at:** 9c79e77 (origin/main)

- No `.github/workflows/` directory exists; `.github/` holds only `ISSUE_TEMPLATE/`. `gh run list` returns `[]` for every commit.
- The gates run only in local hooks: `pre-commit` runs Biome on staged code, JSON and CSS files; `pre-push` runs the typecheck (skipped while no `.ts` or `.tsx` file is tracked) and `bun test --pass-with-no-tests` (`lefthook.yml`). `bun audit` and the Markdown and YAML check (`bun run check`) run in no hook.
- Scripts: `check`, `fix`, `typecheck`, `test` in `package.json`; Bun 1.4.5 locally; Biome 2.6.9, TypeScript 7.0.2 pinned.
- The repository is private. `gh api repos/lorenzh/pulk/branches/main/protection` and `.../rulesets` answer HTTP 403: "Upgrade to GitHub Pro or make this repository public to enable this feature." The token has `ADMIN` permission. Actions are enabled with `allowed_actions: all` and no SHA pinning requirement.
- The constitution (section 4) says "There is no CI"; head gates are run by the correctness reviewer; rule 20 and rule 17 refer to branch-head gates and a review report; section 6 says the agent never merges and "PR requirements: no required reviewers or hosted checks".
- Issue #6 is the precondition named in `docs/tech-stack.md` for SonarQube (planned) and in issues #9 and #10.

## Behaviour after the change

### B1 · Workflow `CI` (`.github/workflows/ci.yml`)

- `name: CI`. Triggers: `pull_request` and `push` to `main`. Top-level `permissions: contents: read`. A `concurrency` group per workflow and ref that cancels in-progress runs for pull requests only, never for `main`.
- One job with the id and name `ci` on `ubuntu-latest` with `timeout-minutes: 10`. Its steps, in this order: `actions/checkout@v7`; `oven-sh/setup-bun@v2` with `bun-version: 1.4.5`; `bun install --frozen-lockfile`; then three named steps `check`, `typecheck` and `test`.
  - `check` runs `bun run check`.
  - `typecheck` runs `bun run typecheck` only when `git ls-files '*.ts' '*.tsx'` is not empty (the condition of the `pre-push` hook); otherwise the step succeeds and prints why it skipped.
  - `test` runs `bun test --pass-with-no-tests`.
  - The steps `check`, `typecheck` and `test` carry `if: ${{ !cancelled() }}`, so each runs when an earlier one failed. The job fails when any of them fails.
- No job uses a secret, a token other than the default read-only one, a dependency cache, an artifact or a third-party action beyond the two named. The Bun binary cache that `oven-sh/setup-bun@v2` keeps by default for a pinned version is accepted. No step prints environment variables.
- A `pull_request` run builds the merge commit of the PR with its base branch and reports on the head commit; it does not start while the PR has a merge conflict.

### B2 · Workflow `Audit` (`.github/workflows/audit.yml`)

- `name: Audit`. Triggers: `pull_request` and `schedule` (daily; the cron minute is not 0). `permissions: contents: read`.
- One job `audit`, `timeout-minutes: 10`, with the same three setup steps (checkout, setup-bun, frozen install), then `bun audit`. It fails when `bun audit` exits non-zero, which it does for a finding of any severity, and it needs the npm registry.

### B3 · Proof that the workflows work

- The PR of this change shows the checks `ci` and `audit` as successful for its head commit (`gh pr checks <pr>`; `gh run list --commit <head> --json name,conclusion` lists the workflows `CI` and `Audit`), and the job `ci` lists the steps `check`, `typecheck` and `test` as `success` (`gh run view <id> --json jobs`). A failing `audit` is accepted when the delivery report names it (decision 4).
- Control: a throwaway branch `ci-proof` from the PR head with one file that Biome rejects and that is not a `.ts` or `.tsx` file (a `.json` file with a syntax error) is pushed and a draft PR from it to the change branch is opened. The run of that PR concludes with the step `check` and the job `ci` as `failure` while the steps `typecheck` and `test` are `success`. Then the PR is closed without merging and the branch is deleted (`git push origin --delete ci-proof`). The observation is recorded in the task file. No `workflow_dispatch` trigger is added.
- The `schedule` trigger runs only from the default branch and is not observable before the merge; it is verified by reading the YAML.
- Both workflow files parse as YAML and `bun run check` exits 0.

### B4 · Branch protection (described now, applied later)

`docs/ci.md` states the protection that applies once GitHub allows it:

- Required status check `ci`; branches must be up to date before merging; force pushes and deletion of `main` blocked; no required pull request reviews; applies to administrators, so direct pushes to `main` are rejected for the owner too and, in effect, every change needs a pull request, because `ci` runs only there. `audit` is not required. The check name `ci` is the job name; B1 fixes it.
- The command, with this body verbatim (marked in the document as "not executed: HTTP 403 on 2026-11-28"):

  ```text
  gh api -X PUT repos/lorenzh/pulk/branches/main/protection --input - <<'JSON'
  {"required_status_checks":{"strict":true,"checks":[{"context":"ci"}]},"enforce_admins":true,"required_pull_request_reviews":null,"restrictions":null,"allow_force_pushes":false,"allow_deletions":false}
  JSON
  ```

  The document says the command is run by the owner, or by an agent the owner instructs, as soon as the repository is public or on GitHub Pro, and that the first run must be checked with `gh api repos/lorenzh/pulk/branches/main/protection`.
- Until then: the owner merges only when the job `ci` is green, and only the human merges.
- At delivery the agent files the follow-up issue "Enable branch protection for main" with the headings of the planned-work form (constitution rule 8). It carries the command, the trigger condition (public repository or Pro) and the dependency on #6; its number is recorded in `docs/ci.md` and in `pr.md`. `Closes #6` closes the issue of this change; the protection half is tracked in the follow-up.

### B5 · `docs/ci.md` and documentation updates (documentation task, last)

- New `docs/ci.md` with the frontmatter block of constitution rule 18 (tags reused from `list-tags`, 3 to 6; keywords 5 to 10): the two workflows with their triggers, the job `ci` with its three steps, and the job `audit`; how to run each job locally (`bun run check`, `bun run typecheck`, `bun test --pass-with-no-tests`, `bun audit`); that the audit is not a required check and why; the action references and the tag risk of decision 3; B4 and the follow-up issue; how to read a red run; that a pull request run tests the merge with the base branch and does not start on a merge conflict; that the record-only commit that delivery pushes after "ready" starts a new run, so the owner waits for it before merging, while the logged conclusions are those of the delivered head; that `bun audit` fails for a finding of any severity and needs the network.
- `docs/tech-stack.md`: one row "GitHub Actions" (status `in use`) with the two actions; the SonarQube note changes from "After CI and a server exist" to "After a server exists". These changes are proposed under constitution rule 15: they follow from this spec (reason: CI exists after this change) and replace or remove no choice, so rule 14 requires no ADR.
- `docs/README.md`: one index line for `ci.md`.
- `CLAUDE.md`: a bullet in "Formatting and hooks" that names the two workflows and links `docs/ci.md`.

### B6 · Constitution amendments

Applied verbatim by one task after B1 to B3 exist and before the documentation task (B4 and B5). The Source cell of each changed row appends `; interview 2026-11-28, change 006` (K1) or `; proposal approved with change 006` (K2). Section 8 gets two rows (date 2026-11-28, approver Lorenz Hilpert).

- **K1 · Section 4.** The paragraph "There is no CI. Lefthook runs Biome on `pre-commit` (not on Markdown). On `pre-push` it runs `bun run typecheck`, skipped while git tracks no `.ts` or `.tsx` file, and `bun test --pass-with-no-tests`." becomes: "CI runs on GitHub Actions: the workflow `CI` runs the job `ci` with the steps `check`, `typecheck` and `test` on every pull request and every push to `main`; the workflow `Audit` runs the job `audit` on every pull request and daily. Lefthook runs Biome on `pre-commit` (not on Markdown). On `pre-push` it runs `bun run typecheck`, skipped while git tracks no `.ts` or `.tsx` file, and `bun test --pass-with-no-tests`."
- **K2 · Section 6.** In the "PR requirements" row, "No required reviewers or hosted checks." becomes "No required reviewers. The job `ci` of the head commit is green before the PR is marked ready; a red `audit` job is named in the delivery report and does not block. Branch protection on `main` is applied as soon as the repository is public or on a plan that offers it; until then only the owner merges, and only on green." In the cadence table, the cell of "Publication verified" gains ", and the conclusion of each CI job" after "readiness".

No other constitution text changes.

### Failure and boundary cases

- A workflow that needs a secret, a permission above `contents: read`, or a third action fails the change.
- A job id or name other than `ci` and `audit` fails the change (the later protection refers to them). A step name other than `check`, `typecheck` and `test` in the job `ci` fails the change.
- A document that claims branch protection is active fails the change.
- A workflow with a dependency cache, an artifact or a trigger other than those named fails the change.

## Out of scope

- Application code, dependencies (`package.json` and `bun.lock` stay unchanged), SonarQube, deployment, releases (#9), the boundary check script (#10), coverage reports as artifacts.
- Applying branch protection (B4 describes it).
- Dependabot, caching, a matrix of operating systems or Bun versions.

## Resolved decisions

| #   | Question                                                                    | Answer                                                                                                                                                                                                                                                             | Source                                                            | Acceptance impact                                                                      |
| --- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 1   | Branch protection is unavailable on a private repository without GitHub Pro | This change delivers the workflow only. Protection of `main` is described exactly in the spec but applied in a later step, when the repository is public or the account is on Pro. Until then the maintainer merges only on a green run and the agent never merges | interview 2026-11-28; `gh api .../branches/main/protection` → 403 | workflow criteria; deferred protection recorded as an open point and a follow-up issue |
| 2   | How the workflow runs the checks                                            | First answer: several parallel jobs. Revised on 2026-11-28 after the minute rounding of private repositories was named: one job `ci` with the steps `check`, `typecheck` and `test`; the audit stays a separate workflow                                           | interview 2026-11-28 (two answers; the second counts)             | B1, B2                                                                                 |
| 3   | How the two actions are referenced                                          | By version tag: `actions/checkout@v7` and `oven-sh/setup-bun@v2`. The agent recommended pinning by commit SHA; the user chose tags. Consequence recorded: a moved or compromised tag runs in the pipeline at once                                                  | interview 2026-11-28                                              | workflow criteria; docs/security.md is not changed                                     |
| 4   | Does a red `bun audit` fail the run                                         | The audit is its own job in its own workflow. It runs on every pull request and daily, and fails on a finding. It is not a required check once protection is possible; the job `ci` is                                                                             | interview 2026-11-28                                              | audit criteria; protection rule                                                        |
| 5   | Issue #6 asked for one workflow with all steps                              | The change delivers two workflows and two jobs, as decisions 2 and 4 say                                                                                                                                                                                           | issue #6; interview 2026-11-28                                    | B1, B2                                                                                 |

**Author proposals, confirmed by Spec approval** (not individually asked):

| #   | Proposal                                                                                                                                                  | Where  |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| P1  | Two workflow files, `CI` and `Audit`, with the job ids `ci` and `audit`                                                                                   | B1, B2 |
| P2  | Triggers: pull requests and pushes to `main`; the audit also daily                                                                                        | B1, B2 |
| P3  | `bun-version: 1.4.5`, exact like the other tool pins                                                                                                      | B1     |
| P4  | `permissions: contents: read`, 10-minute limit, cancel superseded pull request runs, `--frozen-lockfile`, the steps run even after an earlier step failed | B1, B2 |
| P5  | The typecheck skip condition is copied from the hook, including its gap for `.mts` and `.cts` files (issue #3)                                            | B1     |
| P6  | The protection settings and the command body of B4, including the application to administrators                                                           | B4     |
| P7  | The throwaway pull request observation (a `.json` file with a syntax error, draft PR from `ci-proof`, closed without merge)                               | B3     |
| P8  | `docs/ci.md`, the documentation updates and the follow-up issue                                                                                           | B4, B5 |
| P9  | Constitution amendments K1 and K2, including "ready only on green"                                                                                        | B6     |

**Open questions:** None.

## Execution agreement

**Inherited policy:** `docs/CONSTITUTION.md` at 9c79e77 (ratified 2026-11-27, amended by change 004), sections 3 to 7. Rules 13 to 20 apply to this change. Rule 13 does not apply to the two GitHub Actions (they are not npm packages); decision 3 records the reference by tag. Rule 14: no ADR, because one row is added and one note changes in `docs/tech-stack.md` and no choice is replaced or removed. Rule 16: the tasks are rated below high, so no competition. Rule 19: configuration and documentation only; executable observations (B3) replace tests. Rule 20: no listed boundary is touched; the pipeline's supply chain is not in `docs/security.md`, and decision 3 carries its tag risk.
**New policy answers and permanence:** K1 and K2 of B6 are permanent constitution policy: K1 states a fact, K2 comes from the issue and the maintainer's choice on protection (decision 1) and from proposal P9.

| Surface / provider            | Model / effort                                                            | Status and evidence                                       | Access and isolation                                      |
| ----------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| Native Agent tool / Anthropic | Sonnet 5.5 (`sonnet`), Opus 5.5 (`opus`), Fable 5.2 (`fable`) / inherited | confirmed: each answered as itself in changes 001 and 004 | fresh context per worker, shared worktree, read and write |

| Rule                           | Agreed value                                                                                                                                                                                                                                                                                                          | Source          |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| Role bindings and ceiling      | quick = Sonnet 5.5, standard = Opus 5.5, deep = Fable 5.2, by the constitution's role table. The medium rating of this change, used for the cold challenge, is provisional; Plan rates the tasks                                                                                                                      | Constitution §7 |
| Requested/effective evidence   | Requested model and self-reported effective model in each worker record                                                                                                                                                                                                                                               | Constitution §7 |
| Ordered fallbacks              | Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure                                                                                                                                                                                                                         | Constitution §7 |
| Unexpected decisions           | Anything that contradicts or goes beyond B1 to B6, decisions 1 to 5, P1 to P9 or K1 and K2 in substance (a trigger, a permission, a job or step, an action, a protection setting, constitution wording) is product behaviour: ask the Spec approver and wait. Wording and structure inside `docs/ci.md` are technical | Constitution §7 |
| Task attempts / branch cycles  | 3 / 3                                                                                                                                                                                                                                                                                                                 | Constitution §7 |
| Packet/dispatch recovery bound | One packet repair and one unusable-output retry per task before the fallback                                                                                                                                                                                                                                          | Constitution §7 |
| Terminal failure disposition   | PR stays a draft marked incomplete; local branch and failure report if publication is impossible                                                                                                                                                                                                                      | Constitution §7 |
| Required human gates           | Spec approval by Lorenz Hilpert. No human Plan approval                                                                                                                                                                                                                                                               | Constitution §6 |
| Publication                    | Draft PR to `main` before the Spec gate, body from `pr.md` with `Closes #6`; ready at delivery after the CI jobs of the head commit are green; the agent never merges                                                                                                                                                 | Constitution §6 |
| Publication attempts           | 3 per checkpoint                                                                                                                                                                                                                                                                                                      | Constitution §7 |
| Commit/push cadence            | The constitution's commit cadence table. Review commits use an imperative sentence (`Record branch review cycle N of 006-ci-and-branch-protection`)                                                                                                                                                                   | Constitution §6 |

Run-only for this change: the branch is pushed before the branch review so that the review can quote the CI run of the reviewed commit (constitution §6 makes intermediate pushes optional). Limitations: all workers are Anthropic models, so no cross-provider review exists; the author and the cold challenger are both in the Anthropic family, in separate contexts. The workflows run for the first time on GitHub when the draft PR is pushed; the Spec approval therefore covers files that have not run yet, and B3 settles it at delivery. One job instead of three means one required check and one rounded minute, but a failing step is visible as a failing step, not as a failing job. The throwaway branch and draft PR from `ci-proof` are visible on GitHub for a short time.

## Cold spec challenge

**Reviewer:** requested `fable`, effective Fable 5.2 (self-reported), native Agent tool, cold context
**Verdict:** not-ready at `db10110` — 3 blocking, 8 non-blocking findings; the workflow design itself was found sound
**Focused recheck:** at `5d7cbe3`: ready; findings 1 to 11 resolved; three non-blocking wording regressions (base branch instead of `main`, "in effect" every change needs a pull request, a circular sentence in the summary) corrected afterwards. The one permitted recheck is used.

| #   | Finding                                                                               | Resolution                                                                                                     |
| --- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 1   | The throwaway branch triggers no run; the rejected file must not be a `.ts` file      | B3: draft PR from `ci-proof`, a `.json` file with a syntax error, closed without merge; no `workflow_dispatch` |
| 2   | "No cache" contradicts the default cache of `setup-bun@v2`                            | B1: the Bun binary cache is accepted; named under "Bitte prüfen"                                               |
| 3   | "The agent does not merge unless the owner asks" contradicts constitution §6          | Changed to "the agent never merges"                                                                            |
| 4   | Task order of B6 impossible                                                           | B6: after B1 to B3, before the documentation task                                                              |
| 5   | Decision 4 still named three required checks                                          | Now "the job `ci`"                                                                                             |
| 6   | The B4 command body was missing                                                       | Body verbatim in B4, marked "not executed", consequence for administrators stated                              |
| 7   | The follow-up issue was loose                                                         | B4: filed at delivery with the planned-work headings; number recorded; `Closes #6` explained                   |
| 8   | Rule 15 formality and rule 14 sentence                                                | B5 names the proposal under rule 15; the rule 14 sentence corrected                                            |
| 9   | Merge commit, record-only successor, push before review                               | `docs/ci.md` and B1 say it; run-only push before the review in the execution agreement                         |
| 10  | B3 wording: workflow against job names, the schedule trigger, audit outcome, severity | B3 and B2 reworded                                                                                             |
| 11  | Summary gaps                                                                          | Summary updated                                                                                                |

## Approval

- Gate state: approved
- Presented version: `dbdbef7`
- Publication evidence: draft https://github.com/lorenzh/pulk/pull/12, head `dbdbef7`, target `main`, draft; `gh pr view`; 0/3 failed attempts
- Approved by: Lorenz Hilpert on 2026-11-28
- Approved version: `dbdbef7`
- Scope: behaviour B1 to B6, resolved decisions, author proposals P1 to P9, the execution agreement, and constitution amendments K1 and K2.
- Rework rounds: 0

## Execution decisions

Decisions after the Spec approval of `dbdbef7`. The approved contract above is unchanged.

| #   | Decision                                                                                                                                                                                                            | Source                                              | Reason                                                                                                                                                                                                                                    | Impact                                                                 |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| E1  | The control branch `ci-proof` and its broken `ci-proof.json` are created on GitHub with `gh api` (create the ref at the head commit, then add the file through the contents API) instead of a local commit and push | agent decision, 2026-11-28 (plan review, finding A) | The `pre-commit` hook runs Biome on staged `*.json` files and rejects a file with a syntax error; rule 7 forbids `--no-verify`. The observable result of B3 (a `.json` file with a syntax error on a branch with a draft PR) is unchanged | Task 02 criterion 3; the shared worktree never switches branch         |
| E2  | The follow-up issue "Enable branch protection for main" is filed by the main session before task 04, not at delivery, so that its number is in `docs/ci.md` when the documentation task writes it                   | agent decision, 2026-11-28 (plan review, finding B) | The documentation task must be last (rule 12) and the branch review must see the final text of `docs/ci.md`; B4 asks only that the number is recorded in `docs/ci.md` and `pr.md`                                                         | Task 04 criterion 2 (the line carries the number); `pr.md` at delivery |
