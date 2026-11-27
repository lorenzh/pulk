# Task 01: Ratify the project constitution

**Origin:** minor-lane request (issue #1)
**Path:** fast — two changed files (`docs/CONSTITUTION.md`, `CLAUDE.md`), documentation only, no control flow, no dependency
**Status:** open
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** none yet; this change ratifies it
**Complexity:** low — bounded documentation edit
**Implement tier:** quick · **Verify and task review tier:** standard
**Routes:** cold spec challenge, implement, one-task verifier: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort. Main session (author, preparation): Fable 5.2.
**Fallbacks and limits:** Opus 5.5 unavailable → Fable 5.2. One packet repair and one unusable-output retry before fallback. 3 task attempts, 3 branch cycles, 3 publication attempts per checkpoint. Terminal failure: PR stays draft, marked incomplete.

## Goal

pulk has a ratified constitution at `docs/CONSTITUTION.md`, and `CLAUDE.md` points to it.

**Current state at `f98e03a`:** `origin/main` holds 9 files, none a constitution
(`git ls-tree -r --name-only origin/main`). `CLAUDE.md` names no constitution path.
No CI (`.github/` absent); Lefthook runs Biome on `pre-commit`, typecheck and tests on
`pre-push`. `gh` is authenticated for `lorenzh/pulk`; the repo had no issue and no PR
before issue #1. The `grok` CLI is not on PATH. Known-red gates are in the baseline below.

## In one minute

- pulk bekommt eine Constitution: `docs/CONSTITUTION.md`. Sie regelt, wie Änderungen per Spec geplant, gebaut und ausgeliefert werden.
- Jede Arbeit braucht ein GitHub-Issue. Gibt es keins, wird zuerst eins angelegt. Die Issue-Nummer ist die Nummer der Änderung.
- Artefakte liegen in `docs/specs/<Nummer>-<name>/`, der Branch heißt genauso, Ziel ist `main`.
- Artefakte, Code-Kommentare, Commits und PRs sind englisch. Diese Zusammenfassung und das Gespräch bleiben deutsch.
- Du gibst nur die Spec frei. Der Plan wird von einem unabhängigen Agenten geprüft. Mergen tust immer du.
- Der PR ist erst ein Draft und wird am Ende auf "ready" gesetzt.
- Nach der Freigabe entscheiden Agenten technische Fragen selbst und schreiben sie auf. Fragen zum sichtbaren Verhalten gehen an dich, die Arbeit wartet.
- Grenzen: 3 Versuche je Task, 3 Review-Runden je Branch. Danach bleibt der PR ein unvollständig markierter Draft.
- Modelle: Opus 5.5 als Standard, Fable 5.2 für Schwieriges, Grok 4.7 über die grok-CLI nur für kleine Aufgaben. Grok ist hier noch nicht installiert, bis dahin übernimmt Opus.
- `CLAUDE.md` bekommt einen kurzen Abschnitt, der auf die Constitution und die Issue-Regel zeigt, und wird dabei von Biome formatiert (nur Tabellen-Abstände).
- Unverändert: kein Anwendungscode, kein CI, keine neuen Abhängigkeiten.
- Bitte prüfen: die mit "default" markierten Regeln in der Constitution. Die hast du nicht einzeln beantwortet, sie gelten mit deiner Freigabe.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question                               | Answer                                                                                                        | Source                  | Affects           |
| --- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------- | ----------------- |
| 1   | Location of constitution and artifacts | `docs/CONSTITUTION.md`, `docs/specs/<NNN>-<slug>/`                                                            | interview 2026-11-27    | §1                |
| 2   | Language                               | English artifacts, comments, commits, branches, PRs; summary and conversation in the user's language          | interview               | §3 rules 1–2      |
| 3   | Unexpected decisions after approval    | Technical: decide and document. Observable product behaviour: escalate and wait                               | interview               | §7 policy         |
| 4   | Retry limits and terminal failure      | 3 task attempts, 3 branch cycles; then incomplete draft PR; local failure report if publication is impossible | interview               | §7 policy         |
| 5   | Human gates                            | Spec approval only; the human always merges                                                                   | interview               | §6                |
| 6   | Worker models                          | Opus 5.5 base, Fable 5.2 for hard work, Grok 4.7 through the grok CLI for small tasks only, if available      | interview               | §7 tiers          |
| 7   | Branch naming                          | `<NNN>-<slug>`, target `main`, draft then ready, never merged by the agent                                    | interview               | §6                |
| 8   | Change number                          | `<NNN>` is the GitHub issue number; every change requires an issue, created if absent                         | user message 2026-11-27 | §1, §3 rule 8, §6 |

**Open questions:** None.

**Execution agreement:** No inherited constitution. Surfaces: native Agent tool, confirmed
by the runtime tool schema (models `opus`, `fable`, `sonnet`, `haiku`; fresh context per
worker; shared worktree filesystem; effective model taken from the worker result). grok CLI:
not installed (`which grok` empty, 2026-11-27), so the quick tier resolves to Opus 5.5 in
this run. Limitation: all workers are Anthropic models, so there is no cross-provider
review; the author is Fable 5.2 and challenger, implementer and verifier are Opus 5.5 in
separate cold contexts. Limits and terminal failure as in the header. Unexpected decisions
per decision 3. Target `main`, draft PR at the Spec gate, same PR ready at handover, no
merge. Cadence: the constitution's commit cadence table.

**New policy answers and permanence:** Decisions 1–8 are permanent constitution policy,
because the change itself is the constitution. Rules marked `default` in
`docs/CONSTITUTION.md` (rule 7, PR requirements, intermediate pushes, cadence, identity
evidence, isolation, task order, publication limit, recovery limits, flaky policy) were
proposed, not individually answered; Spec approval confirms them as permanent.

**Cold spec verdict:** pending
**Focused spec recheck:** unused
**Gate state:** pending publication
**Presented version:** recorded in `log.md`
**Publication evidence:** recorded in `log.md`
**Approved by:** pending

## Execution decisions

None.

# Context packet

## Rules in force

| §                 | Rule, verbatim                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| Constitution §3.1 | Code comments, commit messages, branches, PR title, body and comments use English.                    |
| Constitution §3.5 | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. |
| Constitution §3.7 | Do not skip git hooks (`--no-verify`).                                                                |
| `CLAUDE.md`       | The runtime and package manager is Bun (1.4.x). Do not use npm, pnpm or yarn.                         |

## Files to read

| Path                   | Why                          |
| ---------------------- | ---------------------------- |
| `docs/CONSTITUTION.md` | The approved draft to ratify |
| `CLAUDE.md`            | Receives the pointer section |

## Files this task may change

- `docs/CONSTITUTION.md` — only the `**Ratified:**` line, the parenthesis after it, and the row of the §8 table
- `CLAUDE.md` — one new section `## Constitution and issues`, plus Biome formatting of the file

**Out of bounds:** every other file; any other rule text in `docs/CONSTITUTION.md`.
**Workspace:** `<worktree>`, branch `001-constitution`.

## Acceptance criteria

- [ ] The constitution names its ratification — `grep -c 'Ratified:\*\* 20[0-9-]* by Lorenz Hilpert' docs/CONSTITUTION.md` → 1, and `grep -ci pending docs/CONSTITUTION.md` → 0
- [ ] The §8 table has one dated row "Initial ratification" approved by Lorenz Hilpert — `grep -c 'Initial ratification' docs/CONSTITUTION.md` → 1
- [ ] `CLAUDE.md` has a section `## Constitution and issues` that names `docs/CONSTITUTION.md`, `docs/specs/<NNN>-<slug>/`, and the rule that every change needs a GitHub issue whose number is `<NNN>` — `grep -c 'docs/CONSTITUTION.md' CLAUDE.md` → at least 1; section read by the verifier
- [ ] The rule text of the constitution is unchanged against the approved version — `git diff <approved-commit> -- docs/CONSTITUTION.md` shows only the ratification line and the §8 row
- [ ] Formatting holds — `bunx biome check docs CLAUDE.md` → exit 0
- [ ] No other file changed — `git diff --name-only origin/main` lists only `CLAUDE.md` and paths under `docs/`

## Baseline commands for this surface

**Captured at:** f98e03a — Set up Bun monorepo with Biome and Lefthook

| Command             | Can this task break it?      | Baseline result                                                |
| ------------------- | ---------------------------- | -------------------------------------------------------------- |
| `bun run check`     | yes — Biome formats Markdown | exit 1: `CLAUDE.md` table formatting (known-red)               |
| `bun run typecheck` | no — no TypeScript touched   | exit 2, TS18003 no inputs (known-red); deferred to branch head |
| `bun test`          | no — no test touched         | exit 1, 0 test files (known-red); deferred to branch head      |

**Known-red:** all three, for the reasons above. This task removes the `bun run check` cause. The other two stay red until the first package exists.

## On success

- **Commit:** `docs/CONSTITUTION.md`, `CLAUDE.md`, `docs/specs/001-constitution/task.md`, `docs/specs/001-constitution/log.md`
- **Message:** `001-constitution task 01: Ratify the project constitution`

## Verify log

| Attempt | Criteria met | Baseline held | Notes |
| ------- | ------------ | ------------- | ----- |

**Verifier:** pending
**Verdict:** pending

## Task review

Pending.

## Outcome

Pending.
