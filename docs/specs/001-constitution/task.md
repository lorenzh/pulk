# Task 01: Ratify the project constitution

**Origin:** minor-lane request (issue #1)
**Path:** normal (minor lane, not fast) — three product files change (`docs/CONSTITUTION.md`, `CLAUDE.md`, `lefthook.yml`) and the hook gains a condition
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** none yet; this change ratifies it
**Complexity:** low — bounded documentation edit plus one hook condition
**Implement tier:** quick · **Verify and task review tier:** standard
**Routes:** cold spec challenge and one-task verifier: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort. Implement: native Agent tool / Anthropic / Sonnet 5.5 (`sonnet`) / inherited effort. Main session (author, preparation): Fable 5.2.
**Fallbacks and limits:** Sonnet 5.5 → Opus 5.5; Opus 5.5 → Fable 5.2; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 task attempts, 3 branch cycles, 3 publication attempts per checkpoint. Terminal failure: PR stays draft, marked incomplete; local failure report if publication is impossible.

## Goal

pulk has a ratified constitution at `docs/CONSTITUTION.md`, `CLAUDE.md` points to it,
and a branch can be pushed while the repo has no TypeScript file.

**Current state at `f98e03a`:** `origin/main` holds 9 files, none a constitution
(`git ls-tree -r --name-only origin/main`). `CLAUDE.md` names no constitution path.
No CI (`.github/` absent). The `pre-push` hook runs `bun run typecheck`, which exits 2
(TS18003, no inputs), so `git push --dry-run` fails for every branch. `gh` is
authenticated for `lorenzh/pulk`; the repo had no issue and no PR before issue #1.
No grok CLI, configuration or key exists on this machine (checked 2026-11-27).

## In one minute

- pulk bekommt eine Constitution: `docs/CONSTITUTION.md`. Sie regelt, wie Änderungen per Spec geplant, gebaut und ausgeliefert werden.
- Jede Arbeit braucht ein GitHub-Issue. Gibt es keins, wird zuerst eins angelegt. Die Issue-Nummer ist die Nummer der Änderung (mindestens dreistellig, z. B. 001).
- Artefakte liegen in `docs/specs/<Nummer>-<name>/`, der Branch heißt genauso, Ziel ist `main`.
- Artefakte, Code-Kommentare, Commits und PRs sind englisch. Diese Zusammenfassung und das Gespräch bleiben deutsch.
- Du gibst nur die Spec frei. Den Plan prüft ein unabhängiger Agent. Der PR ist erst ein Draft, am Ende "ready". Mergen tust immer du.
- Nach der Freigabe entscheiden Agenten technische Fragen selbst und schreiben sie auf. Fragen zum sichtbaren Verhalten gehen an dich; die Arbeit wartet ohne Frist und ohne einen Versuch zu verbrauchen.
- Grenzen: 3 Versuche je Task, 3 Review-Runden je Branch. Danach bleibt der PR ein unvollständig markierter Draft. Geht kein Push, bleibt der Stand lokal mit Fehlerbericht.
- Modelle: Sonnet 5.5 für einfache Aufgaben, Opus 5.5 als Standard, Fable 5.2 für Schwieriges. Grok ist gestrichen, weil es hier nicht nutzbar ist. Ein Review durch einen anderen Anbieter gibt es damit nicht.
- TDD ist Pflicht: erst ein fehlschlagender Unit-Test mit `bun:test`, dann die Korrektur; ohne diesen Nachweis gilt ein Task nicht als erfüllt. Ausnahme: reine Doku und Konfiguration.
- E2E mit Playwright ist Pflicht für jeden sichtbaren Nutzerpfad der Web-UI und für das Zusammenspiel Hub–Daemon. Es läuft am Branch-Kopf, nicht bei jedem Push. Reine Bibliotheks-Änderungen brauchen nur Unit-Tests.
- Jedes Paket (`apps/*` und `packages/*`) bekommt eine README für Entwickler, die die Nutzung dokumentiert.
- Der letzte Task jeder Änderung ist Dokumentation, vor dem Review: betroffene READMEs und `docs/` werden aktualisiert. Bei Mini-Änderungen mit nur einem Task ist Doku dessen letztes Kriterium.
- Immer volle Spur (Spec, Plan, mehrere Prüfungen): Daemon-Hub-Protokoll, Pairing, Befehlsfreigabe, alles, was Agent-Prozesse startet oder steuert.
- `lefthook.yml`: Der Typecheck vor dem Push wird übersprungen, solange git keine `.ts`/`.tsx`-Datei kennt. Bisher blockiert er jeden Push. Diese Änderung ist schon im Branch, damit der Draft-PR überhaupt möglich ist.
- `CLAUDE.md` bekommt einen Abschnitt, der auf die Constitution und die Issue-Regel zeigt, und wird von Biome formatiert (nur Tabellen-Abstände). Sonst ändert sich nichts: kein Anwendungscode, kein CI, keine Abhängigkeiten.
- Bitte prüfen: die mit "default" markierten Regeln der Constitution (Liste unten). Die hast du nicht einzeln beantwortet; sie gelten dauerhaft mit deiner Freigabe.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question                                 | Answer                                                                                                                                                                                                                                                          | Source                                                              | Affects                  |
| --- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------ |
| 1   | Location of constitution and artifacts   | `docs/CONSTITUTION.md`, `docs/specs/<NNN>-<slug>/`                                                                                                                                                                                                              | interview 2026-11-27                                                | §1                       |
| 2   | Language                                 | English artifacts, comments, commits, branches, PRs; summary and conversation in the user's language                                                                                                                                                            | interview                                                           | §3 rules 1–2             |
| 3   | Unexpected decisions after approval      | Technical: decide and document. Observable product behaviour: escalate and wait                                                                                                                                                                                 | interview                                                           | §7 policy                |
| 4   | Retry limits and terminal failure        | 3 task attempts, 3 branch cycles; then incomplete draft PR; local failure report if publication is impossible                                                                                                                                                   | interview                                                           | §7 policy                |
| 5   | Human gates                              | Spec approval only, no human Plan approval; the human always merges                                                                                                                                                                                             | interview                                                           | §6                       |
| 6   | Worker models                            | Opus 5.5 base, Fable 5.2 for hard work, Grok 4.7 through the grok CLI for small tasks if available                                                                                                                                                              | interview                                                           | superseded by 9 for Grok |
| 7   | Branch naming                            | `<NNN>-<slug>`, target `main`, draft then ready, never merged by the agent                                                                                                                                                                                      | interview                                                           | §6                       |
| 8   | Change number                            | `<NNN>` is the GitHub issue number; every change requires an issue, created if absent; PR links it                                                                                                                                                              | user message 2026-11-27                                             | §1, §3 rule 8, §6        |
| 9   | Grok and simple tasks                    | Test whether Grok is usable, otherwise strike it; add Sonnet for simple tasks. Test result: not usable, so Grok is struck and quick = Sonnet 5.5                                                                                                                | user message 2026-11-27; `command -v grok` empty, no config, no key | §7 tiers, surfaces       |
| 10  | Push blocked by the `pre-push` typecheck | Repair the hook: skip the typecheck while git tracks no `.ts`/`.tsx` file                                                                                                                                                                                       | interview 2026-11-27                                                | `lefthook.yml`, §4       |
| 11  | Test-driven development                  | Failing test first, failure recorded, then the fix; a task without this evidence is not met; documentation and configuration exempt                                                                                                                             | user message and interview 2026-11-27                               | §3 rule 9, §4            |
| 12  | End-to-end tests                         | Playwright, required per user-visible path in the web UI and for the interplay of hub and daemon; library changes need unit tests only; runs at branch head                                                                                                     | interview 2026-11-27                                                | §3 rule 10, §4           |
| 13  | Unit test runner                         | Unit tests use `bun:test`; no other unit test runner                                                                                                                                                                                                            | user message 2026-11-27                                             | §3 rule 9, §4            |
| 14  | Package READMEs                          | Every package has a developer README that documents its use                                                                                                                                                                                                     | user message 2026-11-27                                             | §3 rule 11               |
| 15  | Documentation task                       | The last task of every change is documentation, before the review; it covers package READMEs and `docs/`. Author's reading, to confirm: "package" means `apps/*` and `packages/*`; on a one-task minor change documentation is the final criterion of that task | user message 2026-11-27                                             | §3 rule 12               |

**Open questions:** None.

**Execution agreement:** No inherited constitution. Surface: native Agent tool, confirmed
by the runtime tool schema (models `sonnet`, `opus`, `fable`; fresh context per worker;
shared worktree filesystem; effective model self-reported by the worker, because the surface returns no model field; recorded as a limitation).
Limitation: all workers are Anthropic models, so there is no cross-provider review; the
author is Fable 5.2, challenger and verifier are Opus 5.5, the implementer is Sonnet 5.5,
each in a separate cold context. Limits and terminal failure as in the header. Unexpected
decisions per decision 3. Target `main`, draft PR at the Spec gate, same PR ready at
handover, no merge. Cadence: the constitution's commit cadence table.
The `lefthook.yml` change of decision 10 was made by the main session before approval,
on the user's explicit instruction, because no draft can be pushed without it. The
verifier still judges it against the criteria below.

**New policy answers and permanence:** Decisions 1–15 are permanent constitution policy,
because the change itself is the constitution. The rules marked `default` in
`docs/CONSTITUTION.md` were proposed, not individually answered; Spec approval confirms
them as permanent: rule 7 (no hook skipping), the flaky-test policy, PR requirements
other than the issue link, intermediate pushes, "push without PR" as publication
fallback, the commit cadence, the fallback chain, cross-provider review, identity
evidence, isolation, task order, the decision record format, the publication attempt
limit, recovery limits, and "no permitted isolated workers".

**Cold spec verdict:** not-ready at `c1e4c74` (Opus 5.5, native Agent tool; 3 blocking, 6 non-blocking findings). Resolutions:

| #   | Finding                                     | Resolution                                                   |
| --- | ------------------------------------------- | ------------------------------------------------------------ |
| 1   | `grep -ci pending` criterion unreachable    | Criterion now targets the Ratified line and the §8 row       |
| 2   | `pre-push` hook blocks the gate push        | Decision 10; `lefthook.yml` repaired and tested both ways    |
| 3   | Default list did not match the markings     | Markings corrected; list above rebuilt from them             |
| 4   | `interview` sources without a decision      | Re-marked `default`, or covered by decisions 5, 8, 9         |
| 5   | `established` sources overstated            | Sources corrected; Markdown and `--pass-with-no-tests` noted |
| 6   | Fast-path claim did not hold                | Path is now minor, not fast                                  |
| 7   | Undefined approved commit                   | Criteria name the log row that holds it                      |
| 8   | Summary left out behaviour                  | Summary extended                                             |
| 9   | Padding, fallback chain, waiting escalation | All three stated explicitly in the constitution              |

**Focused spec recheck:** ready at `c2b7a34` (same challenger, Opus 5.5 self-reported). All nine findings resolved; five non-blocking regressions R1–R5 (stale baseline note, known-red wording, hook scope, outdated rule quote, identity source) corrected in the next commit. Decisions 11 to 15 were added after the recheck at the user's request and were not challenged again; the one permitted recheck is used.
**Gate state:** approved
**Presented version:** `3ba2f75` (earlier: `961bbef`, `5029707`, `2ad4b39`)
**Publication evidence:** draft https://github.com/lorenzh/pulk/pull/2, head `3ba2f75`, target `main`, draft; `gh pr view`; 0/3 failed attempts
**Approved by:** Lorenz Hilpert on 2026-11-27, version `3ba2f75`, including the three author readings of decision 15 and the rules marked `default`.

## Execution decisions

None.

# Context packet

## Rules in force

| §                 | Rule, verbatim                                                                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.1 | Code comments, commit messages, branches, PR title, body and comments use English.                                                                                                                   |
| Constitution §3.5 | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files. |
| Constitution §3.7 | Do not skip git hooks (`--no-verify`).                                                                                                                                                               |
| `CLAUDE.md`       | The runtime and package manager is Bun (1.4.x). Do not use npm, pnpm or yarn.                                                                                                                        |

## Files to read

| Path                   | Why                          |
| ---------------------- | ---------------------------- |
| `docs/CONSTITUTION.md` | The approved draft to ratify |
| `CLAUDE.md`            | Receives the pointer section |

## Files this task may change

- `docs/CONSTITUTION.md` — only the `**Ratified:**` line and the row of the §8 table
- `CLAUDE.md` — one new section `## Constitution and issues`, the sentences about hooks and failing commands that the hook change makes wrong, plus Biome formatting of the file
- `lefthook.yml` — already changed before approval; this task must not change it

**Out of bounds:** every other file; any other rule text in `docs/CONSTITUTION.md`.
**Workspace:** `<worktree>`, branch `001-constitution`.

## Acceptance criteria

`<approved>` is the commit named in the `Specify approval` row of `log.md`. A missing row fails criteria 3 and 4.

- [x] 1. The constitution names its ratification — `grep -c '^\*\*Ratified:\*\* 20[0-9-]* by Lorenz Hilpert' docs/CONSTITUTION.md` → 1
- [x] 2. The §8 table has one dated row — `grep -c 'Initial ratification' docs/CONSTITUTION.md` → 1, and `grep 'Initial ratification' docs/CONSTITUTION.md | grep -c pending` → 0
- [x] 3. The rule text is unchanged — `git diff <approved> -- docs/CONSTITUTION.md` shows only the Ratified line (with its parenthesis removed) and the §8 row
- [x] 4. The hook is unchanged since approval — `git diff <approved> -- lefthook.yml` is empty
- [x] 5. `CLAUDE.md` has a section `## Constitution and issues` that names `docs/CONSTITUTION.md`, `docs/specs/<NNN>-<slug>/`, and the rule that every change needs a GitHub issue whose number is `<NNN>` — read by the verifier
- [x] 6. `CLAUDE.md` says that the `pre-push` hook skips the typecheck while git tracks no `.ts`/`.tsx` file, and still says that `bun run typecheck` and `bun test` fail by hand on the empty repo — read by the verifier
- [x] 7. Formatting holds — `bun run check` → exit 0
- [x] 8. The hook skips without TypeScript — `bunx lefthook run pre-push` → exit 0, summary lists `test` only
- [x] 9. The hook runs with TypeScript — after `touch packages/x.ts && git add -N packages/x.ts`, `bunx lefthook run pre-push` lists `typecheck`; then `git rm --cached packages/x.ts && rm packages/x.ts` leaves `git status` clean
- [x] 10. No other file changed — `git diff --name-only origin/main` lists only `CLAUDE.md`, `lefthook.yml` and paths under `docs/`

## Baseline commands for this surface

**Captured at:** f98e03a — Set up Bun monorepo with Biome and Lefthook

| Command                                 | Can this task break it?      | Baseline result                                                        |
| --------------------------------------- | ---------------------------- | ---------------------------------------------------------------------- |
| `bun run check`                         | yes — Biome formats Markdown | exit 1: `CLAUDE.md` table formatting (known-red, removed by this task) |
| `bun run typecheck`                     | no — no TypeScript touched   | exit 2, TS18003 no inputs (known-red); deferred to branch head         |
| `git push --dry-run -u origin <branch>` | yes — hook changed           | fails at `pre-push` typecheck                                          |
| `bun test`                              | no — no test touched         | exit 1, 0 test files (known-red); deferred to branch head              |

**Known-red:** all four at `f98e03a`. This branch already removes the push failure (hook repair) and this task removes the `bun run check` cause. `bun run typecheck` and `bun test` by hand stay red until the first package exists.

## On success

- **Commit:** `docs/CONSTITUTION.md`, `CLAUDE.md`, `docs/specs/001-constitution/task.md`, `docs/specs/001-constitution/log.md`
- **Message:** `001-constitution task 01: Ratify the project constitution`

## Verify log

| Attempt | Criteria met | Baseline held | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------- | ------------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | 10/10        | yes           | Checked HEAD `d9db3dd` plus uncommitted diff (`git diff` blob `4578f4a`). 1: `grep -c` → 1. 2: → 1 and 0. 3: `git diff 3ba2f75 -- docs/CONSTITUTION.md` changes only the Ratified line (parenthesis removed) and the §8 table, whose header and separator lines change only in Biome column padding. 4: diff empty (0 bytes). 5, 6: read, lines 221, 235 and 238–244 of `CLAUDE.md`. 7: `bun run check` → exit 0, 9 files, no fixes. 8: `bunx lefthook run pre-push` → exit 0, `typecheck (skip) by condition`, summary `✔️ test`. 9: with `packages/x.ts` intent-to-add → exit 0, summary `✔️ typecheck`, `✔️ test`; after cleanup `git status --porcelain` identical to before (` M CLAUDE.md`, ` M docs/CONSTITUTION.md`). 10: `git diff --name-only origin/main` → `CLAUDE.md`, `docs/CONSTITUTION.md`, `docs/specs/001-constitution/{log,pr,task}.md`, `lefthook.yml`. Baseline: `bun run check` exit 1 → 0 (cause removed); `bun run typecheck` exit 2 TS18003 (known-red, unchanged); `bun test` exit 1, 0 test files (known-red, unchanged); `git push --dry-run -u origin 001-constitution` → exit 0 (hook passes). |

**Verifier:** one-task verifier, native Agent tool / Anthropic; requested `opus`, effective Opus 5.5 (`claude-opus-5-5`, self-reported; the surface returns no model field)
**Verdict:** met — criteria 1–10 hold at `d9db3dd` plus diff `4578f4a`

## Task review

| Question                                              | Answer | Evidence                                                                                                                                                                                                                                                                            |
| ----------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Were copied rules obeyed?                             | yes    | §3.1: no new comment, commit or PR text yet; all added text is English. §3.5: `bun run check` exit 0 on both changed Markdown files. §3.7: no hook skipped; criteria 8 and 9 ran the hook. `CLAUDE.md` Bun rule: only `bun`/`bunx` used.                                            |
| Did edits stay within the task surface?               | yes    | `git diff --name-only` → `CLAUDE.md`, `docs/CONSTITUTION.md`; `lefthook.yml` unchanged since `3ba2f75`. `CONSTITUTION.md`: only line 6 and the §8 table. `CLAUDE.md`: table padding (Biome), line 221 and line 235 (hook and failing-command sentences), new section lines 238–244. |
| Is the work finished?                                 | yes    | Criteria 1–10 met; no placeholder or `pending` left in the changed lines (`grep -n pending docs/CONSTITUTION.md` → only line 110, the unchanged commit-cadence row "Required human gate pending").                                                                                  |
| Is the diff legible without its author's explanation? | yes    | Each changed line maps to a criterion; no unclear line found.                                                                                                                                                                                                                       |

Notes (info):

- `CLAUDE.md` line 236 adds the sentence that the `pre-commit` hook does not cover Markdown. It is a hook sentence outside the new section, but it restates constitution rule 5 (copied in Rules in force) and matches the `pre-commit` glob in `lefthook.yml`. Not blocking.
- The new section also names `bun:test` test-first and package READMEs (decisions 11, 13, 14, 15). This is inside the permitted section and agrees with constitution rules 9, 11 and 12.
- Criterion 3: the §8 header and separator lines differ from `3ba2f75` only in column padding that Biome requires for the wider row.

**Task review verdict:** clean (no blocking finding).

## Outcome

One-task change: this verifier's answers replace the separate comprehension and correctness passes.

- **Comprehension:** the branch diff against `origin/main` is readable from the diff and the criteria alone. It adds `docs/CONSTITUTION.md` (now ratified), the SDD records under `docs/specs/001-constitution/`, the `pre-push` skip condition in `lefthook.yml`, and the `CLAUDE.md` pointer section with Biome table padding. Every criterion is visibly settled by a changed line or a command.
- **Correctness:** decisions 1–15 appear in the constitution: 1 (§1 rows), 2 (§3 rules 1–2), 3 (§7 Unexpected decisions), 4 (§7 limits and Terminal failure), 5 (§6 PR mode, Human Plan approval), 6 and 9 (§7 tiers and bindings: Sonnet 5.5 quick, Opus 5.5 standard, Fable 5.2 deep, no Grok, no external CLI), 7 (§6 branch naming), 8 (§1, §3 rule 8, §6 PR requirements `Closes #<n>`), 10 (§4 hook text, `lefthook.yml`), 11 and 13 (§3 rule 9, §4 unit tests), 12 (§3 rule 10, §4 end-to-end), 14 (§3 rule 11), 15 (§3 rule 12, including `apps/*`/`packages/*` and the one-task reading). No contradiction found between `CLAUDE.md`, `lefthook.yml` and the constitution: all three say the `pre-push` typecheck is skipped while git tracks no `.ts`/`.tsx` file and the test job runs `bun test --pass-with-no-tests`; `CLAUDE.md` and §4 both say `bun run typecheck` and `bun test` by hand are known-red on the empty repo; `CLAUDE.md` wins for hooks per §2 and agrees with §4.
- **Verdict:** clean
- **Cycle count:** 1 of 3
- **Checked head:** `d9db3dd` plus uncommitted diff `4578f4a` (`git diff | git hash-object --stdin`); the task commit holds exactly this diff plus records.
- **Passes:** Verify met (attempt 1/3); task review clean; branch review clean (comprehension and correctness by the one-task verifier).
- **Head gates:** `bun run check` → exit 0; `bunx lefthook run pre-push` → exit 0 (typecheck skipped by condition, test passed); `git push --dry-run -u origin 001-constitution` → exit 0. By hand, known-red until the first package exists: `bun run typecheck` → exit 2 (TS18003), `bun test` → exit 1 (0 test files). End-to-end: not applicable (no app).
- **Delivery disposition:** ready
