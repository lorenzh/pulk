# Plan: Cut workspaces by domain

**Spec:** [spec.md](spec.md)
**Approved version:** `67ee9fe`, approved by Lorenz Hilpert on 2026-11-29 (log row "Spec approval"); ADR 0005 set to `accepted` at `0a2151d`
**Execution decisions considered:** None in the spec; this plan proposes E1 (below)

## In one minute

- **Vorgehen:** Eine einzige Aufgabe, die Doku-Aufgabe (Regel 12), weil die Änderung nur Dokumente betrifft und Regel 15 die Vorschläge B2 bis B4 der Doku-Aufgabe zuweist. Danach das Pflicht-Security-Review (Regel 20), das Branch-Review, die Auslieferung.
- **Aufgabe 01 (mittel):** `docs/architecture.md` nach B2 (neue Matrix, Rollentabelle, C1–C5, neun Regeln, Prüftabelle, Kits, Verbindung, Daten, offener Punkt), `CLAUDE.md` nach B3, `docs/tech-stack.md`, `docs/code-conventions.md`, `docs/README.md` nach B4. ADR 0005 und `docs/security.md` bleiben unverändert.
- **Vor Aufgabe 01:** Die Hauptsitzung legt das Folge-Issue „Check domain packages against the role table" an (B5) und trägt die Nummer ins Paket ein.
- **Bei der Auslieferung:** Die Hauptsitzung kommentiert #34, #49 und #50 (B5) und prüft Kriterium 10, bevor der PR auf „ready" geht.
- **Bewertung:** mittel, nicht hoch: Die Matrix behält das Format, das das Grenz-Skript liest; ein Probelauf mit der neuen Matrix gab `boundaries: ok` und keinen Diff (Kriterium 3). Keine Konkurrenz.
- **Modelle:** Umsetzen und Prüfen Opus 5.5; Plan-Review und Security-Review verlangen Fable 5.2, das bis 2026-12-01 nicht verfügbar ist, also Opus 5.5 als Ersatz mit vermerkter Einschränkung. Alle Rollen laufen damit auf demselben Modell in getrennten kalten Kontexten.
- **Parallele Änderungen:** 049 und 050 ändern dieselben Dokumente und können zuerst auf `main` landen. Die Hauptsitzung merged `main` vor Aufgabe 01 und vor der Auslieferung in den Branch; die Kriterien vergleichen mit `HEAD`, der Prüfer wiederholt sie nach jedem Merge.
- **Router:** ADR 0005 bleibt, wie es ist. `docs/architecture.md` nennt keinen Router („code-based route tree"). Wird ADR 0007 (050) vor der Auslieferung angenommen, fragt die Hauptsitzung den Spec-Freigeber nach dem Wortlaut des Kommentars zu #50 und nach `grep -c 'TanStack Router'` in Kriterium 10.
- **Fallen:** Die Rollentabelle darf nie die erste Tabelle unter `## Dependency rules` sein; `docs/architecture.md` darf `daemon-kit`, `<domain>-daemon` und `DaemonModule` auch verneint nicht nennen (Kriterium 5).

## Approach

The change is documentation only. ADR 0005 (B1) was written in Specify and is `accepted`; nothing in it changes. What remains is B2 to B4, which rule 15 gives to the documentation task, and B5, which the spec gives to the main session. So the plan has one task, task 01, the documentation task of rule 12, which is also the last task. Splitting `docs/architecture.md` from the other four documents would make two documentation tasks, which rule 12 does not foresee, and would let the branch review see a state in which `CLAUDE.md` and `docs/architecture.md` disagree.

Rule 20 applies (spec, execution agreement): the change moves where the messages of the pulk protocol are defined and dispatched and where authentication and the approval gate are wired. The security review runs after task 01 and before the branch review. Rule 17 applies to the branch review. Rule 16 does not apply: no task is rated high.

**Hand-off order.**

1. Plan review (cold), resolutions, commit "Plan technically complete".
2. Preparation (main session): merge `main` into the branch with a normal merge if it moved (the PR is a draft, constitution §6 "PR mode"), resolving conflicts in the documents of task 01 by keeping both sides' text (none of them is touched by 048 yet); re-run the baseline at the resulting commit (`bun run check`, `bun run typecheck`, `bun test`; expected exit 0, exit 0, 125 pass). File the follow-up issue of B5 with the headings of the planned-work form (constitution rule 8) and the content B5 lists; write its number on the line `ISSUE-NUMBER:` of task 01. Commit "Packets ready".
3. Task 01: the implementer works in the change's worktree and leaves its edits uncommitted; the one-task verifier, in a cold context without the implementer's reasoning, runs criteria 1 to 17, fills the verify log and the task review. Commit on a clean verdict.
4. Security review (cold, deep tier), saved as `security-review.md`. Commit.
5. Push the branch (the PR stays a draft; CI does not run on a draft, K7).
6. Branch review by the one-task verifier (rule 17), saved as `review.md`, cycle 1. Commit.
7. Delivery (main session, E1): if `main` moved since the branch review, merge it into the branch, resolve conflicts in the task 01 documents so that both sides' text stays, and have the one-task verifier re-run task 01's criteria and the head gates at the new head, with `git merge-base origin/main HEAD` instead of `HEAD` as the base of criteria 9 and 10 because the edits are committed by then (a conflict that touches B2 to B4 in substance is a `fix` for task 01); the B5 comments on #34, #49 and #50; final `pr.md` (the `In one minute` summary without "Status `proposed`", the follow-up number, the review outcomes); local gates; mark ready; observe the job `ci` on the head commit; run spec criterion 10; log row "Publication verified".

**Route back.** A criterion that the verifier finds unmet goes back to task 01 as a new attempt (3 at most). A proven finding of the security review blocks like a `fix` finding (rule 20): it goes back to task 01 as a new attempt, and the security reviewer re-checks that finding in its report under a new heading before the branch review starts. A `fix` or `gap` of the branch review goes back to task 01 and starts the next branch cycle (3 at most). A finding that needs a change to ADR 0005 or to the spec in substance is not fixed by any worker: it goes to the Spec approver (execution agreement, "Unexpected decisions").

**Evidence for the rating.** The planner replaced the matrix in a scratch copy of `docs/architecture.md` with the table of B2 and ran the script on that copy: `boundaries: ok (2 workspaces, 37 files)`, exit 0, and the `diff` of spec criterion 3 printed nothing. The new columns `hub-kit` and `web-kit` and the rows of workspaces that do not exist are accepted by the parser of `packages/check-boundaries/src/matrix.ts`. The role table becomes a contract read by code only with the follow-up of B5, which is its own change.

## Execution decisions proposed by the plan

The main session records E1 in `## Execution decisions` of the spec after the plan review accepts it. The approved contract is unchanged by it.

| #   | Decision                                                                                                                                                                                                                                                                                                                                                                                                                                   | Source                                                      | Reason                                                                                                                                                                                                                                  | Impact                                                                        |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| E1  | Departure from constitution §7, which gives the delivery of a one-task change to the one-task verifier: the main session performs every GitHub write of the change (the follow-up issue before task 01, the comments on #34, #49 and #50, pushes, marking the PR ready) and writes the final `pr.md`. The one-task verifier owns the task verdicts, the branch review and the head gates, and its gate evidence is quoted in the delivery. | spec B5 (approved at `67ee9fe`); agent decision, 2026-11-29 | Spec B5 names these writes "requests for the main session", while §7 gives delivery of a one-task change to the verifier. Keeping outward actions in the main session follows B5 and keeps cold workers without write access to GitHub. | B5; spec criterion 10 is settled at delivery, after the branch review (below) |

## Surface touched

| Component / file                                                          | What changes                                                                                                     | Existing tests covering it                                        |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `docs/architecture.md`                                                    | B2: overview, components, matrix, role table, domain rules, check table, connection, data, open points (task 01) | `bun run boundaries` reads the matrix; spec criteria 3 to 5, 7, 9 |
| `CLAUDE.md`                                                               | B3: one Layout bullet, the development-tool sentence (task 01)                                                   | spec criteria 6, 7                                                |
| `docs/tech-stack.md`, `docs/code-conventions.md`, `docs/README.md`        | B4: one row, one bullet, one index line and two glossary terms (task 01)                                         | spec criteria 6, 7, 9                                             |
| `packages/check-boundaries/README.md`, `packages/design-export/README.md` | read for rule 12; changed only where the change made a statement wrong (task 01)                                 | none                                                              |
| `docs/adr/0005-cut-workspaces-by-domain.md`, `docs/security.md`           | unchanged                                                                                                        | spec criteria 1, 2; task 01 criterion 15                          |
| GitHub: follow-up issue, comments on #34, #49, #50                        | main session (B5, E1)                                                                                            | spec criterion 10                                                 |
| `docs/specs/048-domain-packages/`                                         | plan, task, `security-review.md`, `review.md`, `pr.md`, `log.md`                                                 | `bun run check`                                                   |

## Coverage

| Contract behaviour                                         | Task · criterion that settles it                                                                                                                            |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1 ADR 0005 sections, status, C1 to C5, alternatives       | done in Specify; spec criteria 1 and 2 re-run by the branch review at head; task 01 · 15 keeps the ADR unchanged                                            |
| B2 Overview and Components                                 | 01 · 7                                                                                                                                                      |
| B2 Dependency rules: matrix                                | 01 · 1 (spec criterion 3)                                                                                                                                   |
| B2 Dependency rules: role table, domain rules, check table | 01 · 2 (spec criterion 4), 3, 4, 5                                                                                                                          |
| B2 Development tools with the follow-up number             | 01 · 6; main session files the issue in Preparation                                                                                                         |
| B2 Daemon–hub connection, Live updates, Data, Open points  | 01 · 4, 8                                                                                                                                                   |
| B3 `CLAUDE.md`                                             | 01 · 9, 11                                                                                                                                                  |
| B4 tech stack, code conventions, documentation index       | 01 · 10, 11                                                                                                                                                 |
| B5 follow-up issue                                         | Preparation (main session); spec criterion 10, first part, at delivery                                                                                      |
| B5 comments on #34, #49, #50                               | delivery (main session, E1); spec criterion 10, run by the main session after the comments and before "ready", output in the log row "Publication verified" |
| Failure and boundary cases                                 | 01 · 1 (role table not first), 2 (role table equal), 4 and 14 (no daemon packages, no false claims), 15 (ADR unchanged)                                     |
| Spec criterion 7 (links), 8 (gates), 9 (frontmatter)       | 01 · 12, 17, 13; head gates in the branch review                                                                                                            |
| Trust boundaries (rule 20)                                 | security review; 01 · 7 and 8 READ the approval gate, authentication and dispatch text                                                                      |
| Rule 12 (package READMEs)                                  | 01 · 16                                                                                                                                                     |

**Unmatched rows:** None.

## Execution routing

| Step            | Complexity | Why                                                                                                                                                                                                                                                         | Implement / run                                                                                          | Verify and task review                 |
| --------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Task 01         | medium     | spans five documents and introduces a pattern (domain cut, role table); two tables must match cell for cell and one is read by the script; not high, because the matrix keeps the format the script reads and no code consumes the tables or the interfaces | standard — Opus 5.5                                                                                      | one-task verifier, standard — Opus 5.5 |
| Plan review     | —          | change rated medium                                                                                                                                                                                                                                         | deep — requested Fable 5.2; effective Opus 5.5 as fallback while Fable is unavailable (until 2026-12-01) | —                                      |
| Security review | —          | required by rule 20 and the execution agreement                                                                                                                                                                                                             | deep — requested Fable 5.2; effective Opus 5.5 as fallback while Fable is unavailable (until 2026-12-01) | —                                      |
| Branch review   | —          | one task: the one-task verifier owns correctness (§7, rule 17)                                                                                                                                                                                              | one-task verifier, standard — Opus 5.5, following `lorenzh:reviewing-changes`, report in `review.md`     | —                                      |

**Branch review:** one task, so no separate comprehension and correctness workers: the one-task verifier of task 01 runs it in a fresh cold context, follows `lorenzh:reviewing-changes` (rule 17), re-runs spec criteria 1 to 9 at head and marks criterion 10 "pending, at delivery". The draft has no CI run (K7); the report quotes the local gates of the reviewed commit and names `ci` as observed after ready.
**Allowed fallback:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. If a deep-tier step starts on or after 2026-12-01, it requests Fable 5.2 again and records the effective model.
**Limitation:** every worker is an Anthropic model, and while Fable is unavailable the planner, the implementer, the verifier, the plan reviewer and the security reviewer all run on Opus 5.5. Isolation rests on separate cold contexts only. Each worker record states the requested and the effective model.

## Security review

**When:** after the commit of task 01, before the branch review.
**Worker:** cold context, deep tier (see routing), following the `security-review` skill on the branch diff from the merge base with `main` to `HEAD` (`git diff $(git merge-base origin/main HEAD)..HEAD`; `a25b236..HEAD` only while no merge from `main` has happened), which holds ADR 0005 and the documents of task 01 without the text of other changes. It does not receive the implementer's or the verifier's reasoning.
**Output:** `security-review.md` in the change folder, each finding with proof (file, line, quoted text, and the fixed rule or trust boundary it breaks); an unproven suspicion is discarded; a verdict "no proven finding" or the list of proven findings.

Questions, from the spec's "Trust boundaries" and `docs/security.md`:

1. Approval gate (rule 1): do ADR 0005 and `docs/architecture.md` place exactly one component that answers an agent's permission request (the approval module of `apps/daemon`), say that it answers "allow" only after the hub's record has arrived, and leave no path in which an adapter in `packages/acp`, a missing or undelivered message, or a module other than `approvals-api` produces "allow"?
2. Authorization (rule 2): do routes sit behind the authenticator unless marked public, does every query filter by the owner from the `Context`, does `send(machineId, message)` require the owner check first, and does a cross-domain owner check fail closed?
3. Browser–hub (rules 6, 8, 9): are CSRF and the `Origin` check applied by `hub-kit` to every module, and can no browser message reach a handler (the WebSocket carries only hub-to-browser updates)?
4. Hub–daemon (rule 6): one owner per message type with a start-time stop on duplicates, the owning `-core` schema parses before the handler, the envelope keeps the version check and the size limit.
5. Authenticators: exactly one module provides the browser authenticator and one the daemon authenticator; nothing lets a second module register one.
6. Does any changed document weaken or contradict a fixed rule of `docs/security.md`, which must stay unchanged?

## Delivery checks for spec criterion 10

Run by the main session after the comments, before marking the PR ready; the output goes into the log row "Publication verified":

```sh
gh api repos/lorenzh/pulk/issues/<n> -q .title    # Check domain packages against the role table
grep -c '#<n>' docs/architecture.md                # at least 1
for i in 34 49 50; do gh api repos/lorenzh/pulk/issues/$i/comments -q '.[].body' | grep -c '0005-cut-workspaces-by-domain'; done   # each at least 1
gh api repos/lorenzh/pulk/issues/50/comments -q '.[].body' | grep -c 'hono/client'      # at least 1
gh api repos/lorenzh/pulk/issues/50/comments -q '.[].body' | grep -c 'TanStack Router'  # at least 1
```

**Router wording.** ADR 0005 is accepted and stays as it is; 048 does not change it. Change 050 proposes ADR 0007 (at `d139127`), which states that it replaces the ADR's words on TanStack Router. If ADR 0007 is accepted before delivery, the main session does not post the #50 comment as B5 words it: it asks the Spec approver about the wording of that comment and about the `grep -c 'TanStack Router'` line of criterion 10, because both are B5 substance, and records the answer in `## Execution decisions` of the spec.

The comments link the ADR by its path on `main` (`https://github.com/lorenzh/pulk/blob/main/docs/adr/0005-cut-workspaces-by-domain.md`), which resolves once the PR is merged and contains the string the criterion greps for.

## Plan review

**Reviewer:** requested `fable`, effective Opus 5.5 (fallback while Fable is unavailable; same model as the planner), native Agent tool
**Independent context:** cold context; same provider as the planner, no cross-provider route exists

| Question                                                  | Finding                                                                                                                                                                                                  | Resolution                                                                                                                                                                                      |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Does the approach deliver every behaviour?                | Blocking: ADR 0005 names TanStack Router; change 050's ADR 0007 replaces those words, so a router in `docs/architecture.md` and the #50 comment of B5 can go stale                                       | ADR 0005 stays as it is; task 01 names no router in the text it adds (trap, criterion 8); "Router wording" makes the main session ask the Spec approver if ADR 0007 is accepted before delivery |
| Are callers and consumers covered, is the order workable? | Blocking: criteria 9, 10 and 15 compared with `0a2151d`, which fails wrongly after a merge of 049 or 050 from `main`. Non-blocking: the security review range must start at the merge base after a merge | Criteria compare with `HEAD`; merges by the main session before task 01 and before delivery, verifier re-runs; risk row added; security review range is the merge base with `main`              |
| Can commands settle the criteria?                         | Non-blocking: criterion 5 and the heading trap disagreed (the heading text was left open)                                                                                                                | Heading texts fixed in the trap; criterion 5 checks exactly those headings                                                                                                                      |
| Are the risks covered?                                    | Missing the expected conflicts with 049 and 050                                                                                                                                                          | Risk rows added                                                                                                                                                                                 |
| Does a simpler decomposition suffice?                     | Non-blocking: E1 should name spec B5 as its source and record the departure from §7                                                                                                                      | E1 reworded                                                                                                                                                                                     |

## Risks

- The role table placed first under `## Dependency rules` breaks `bun run check` (exit 2). Task 01 names the trap; criteria 1 and 5 catch it.
- `docs/architecture.md` names a daemon package in a negation and fails spec criterion 5. Task 01 names the trap; criterion 4 catches it.
- The nine rules or the check table drift from the ADR in wording that changes their meaning. Criterion 3 diffs the check table; criterion 5 reads the rules against the ADR; anything that would change the ADR's substance goes to the Spec approver.
- A keyword added to a document that already has ten fails spec criterion 9. Task 01 names it; criterion 13 catches it.
- The follow-up issue is not filed before task 01, so the number is missing. Criterion 6 fails without it; the main session files it in Preparation.
- Every role runs on Opus 5.5 while Fable is unavailable. Recorded as a limitation; cold contexts and the verifier's command-based criteria keep the checks independent of the author's reasoning.
- Changes 049 (`CLAUDE.md`, `docs/code-conventions.md` "Files and names" and frontmatter, `docs/tech-stack.md`, the `packages/ui` section of `docs/architecture.md`) and 050 (rows in the founding decisions of `docs/tech-stack.md` next to "Fine package cut", the `apps/web` section and the UI-texts open point of `docs/architecture.md`, the `CLAUDE.md` Layout bullet) may reach `main` first and conflict with task 01. The main session merges `main` into the branch before task 01 starts and again before delivery, and resolves conflicts by keeping both sides' text; task 01's criteria compare with `HEAD`, not a fixed commit, and the verifier re-runs them after each merge. A merge also changes the baseline of `bun test`; Preparation re-runs it and records it in the log.
- ADR 0007 of change 050 may be accepted before delivery and replace ADR 0005's words on TanStack Router. Task 01 names no router; the main session asks the Spec approver about the #50 comment and criterion 10 (see "Router wording").

## Technical completion

**Status:** done
**Owner:** main session
**Checked version:** plan at `260d54d` reviewed; corrections in the working tree after it
**Review disposition:** not-ready (2 blocking, 3 non-blocking); all findings resolved as recorded above
**Next:** Preparation

## Human Plan approval

**Requirement:** Not required (constitution section 6).
