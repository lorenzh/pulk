# Task 03: Constitution amendments K1 and K2

**Origin:** plan
**Path:** normal
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27, amended by change 004 (9c79e77)
**Complexity:** low — two verbatim text edits and two section 8 rows
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** quick (Sonnet 5.5)
**Routes:** native Agent tool / Anthropic / inherited effort; models as named in the tiers
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 attempts. Terminal failure: the PR stays a draft marked incomplete.

## Goal

`docs/CONSTITUTION.md` carries K1 and K2 verbatim.

## Execution decisions

None.

# Context packet

## Rules in force

| Source                    | Rule, verbatim                                                                                                                                                                                                                                                                                                                           |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.1         | Code comments, commit messages, branches, PR title, body and comments use English.                                                                                                                                                                                                                                                       |
| Constitution §3.3         | Use Bun for install, scripts and tests. Do not use npm, pnpm or yarn.                                                                                                                                                                                                                                                                    |
| Constitution §3.5         | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files.                                                                                                                                     |
| Constitution §3.7         | Do not skip git hooks (`--no-verify`).                                                                                                                                                                                                                                                                                                   |
| Constitution §3.18        | Project documents are found and written with the `managing-docs` skill where it is installed. Every Markdown document under `docs/` except `docs/specs/`, and every package `README.md`, opens with a frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10).                                           |
| Spec, execution agreement | Anything that contradicts or goes beyond the spec text copied below in substance (a trigger, a permission, a job or step, an action, a protection setting, constitution wording) is product behaviour: stop and report it; do not decide it. Wording and structure inside `docs/ci.md` are technical: decide and note it in your report. |
| Spec, tools               | Write the frontmatter block, then run `bun run fix` (Biome inserts a blank line after the opening `---`, which is expected); flow list form; no Markdown emphasis characters in values. The agent never merges.                                                                                                                          |

## Spec text (verbatim copy of the approved contract, version `dbdbef7`)

#### B6 · Constitution amendments

Applied verbatim by one task after B1 to B3 exist and before the documentation task (B4 and B5). The Source cell of each changed row appends `; interview 2026-11-28, change 006` (K1) or `; proposal approved with change 006` (K2). Section 8 gets two rows (date 2026-11-28, approver Lorenz Hilpert).

- **K1 · Section 4.** The paragraph "There is no CI. Lefthook runs Biome on `pre-commit` (not on Markdown). On `pre-push` it runs `bun run typecheck`, skipped while git tracks no `.ts` or `.tsx` file, and `bun test --pass-with-no-tests`." becomes: "CI runs on GitHub Actions: the workflow `CI` runs the job `ci` with the steps `check`, `typecheck` and `test` on every pull request and every push to `main`; the workflow `Audit` runs the job `audit` on every pull request and daily. Lefthook runs Biome on `pre-commit` (not on Markdown). On `pre-push` it runs `bun run typecheck`, skipped while git tracks no `.ts` or `.tsx` file, and `bun test --pass-with-no-tests`."
- **K2 · Section 6.** In the "PR requirements" row, "No required reviewers or hosted checks." becomes "No required reviewers. The job `ci` of the head commit is green before the PR is marked ready; a red `audit` job is named in the delivery report and does not block. Branch protection on `main` is applied as soon as the repository is public or on a plan that offers it; until then only the owner merges, and only on green." In the cadence table, the cell of "Publication verified" gains ", and the conclusion of each CI job" after "readiness".

No other constitution text changes.

#### B1 · Workflow `CI` (`.github/workflows/ci.yml`)

- `name: CI`. Triggers: `pull_request` and `push` to `main`. Top-level `permissions: contents: read`. A `concurrency` group per workflow and ref that cancels in-progress runs for pull requests only, never for `main`.
- One job with the id and name `ci` on `ubuntu-latest` with `timeout-minutes: 10`. Its steps, in this order: `actions/checkout@v7`; `oven-sh/setup-bun@v2` with `bun-version: 1.4.5`; `bun install --frozen-lockfile`; then three named steps `check`, `typecheck` and `test`.
  - `check` runs `bun run check`.
  - `typecheck` runs `bun run typecheck` only when `git ls-files '*.ts' '*.tsx'` is not empty (the condition of the `pre-push` hook); otherwise the step succeeds and prints why it skipped.
  - `test` runs `bun test --pass-with-no-tests`.
  - The steps `check`, `typecheck` and `test` carry `if: ${{ !cancelled() }}`, so each runs when an earlier one failed. The job fails when any of them fails.
- No job uses a secret, a token other than the default read-only one, a dependency cache, an artifact or a third-party action beyond the two named. The Bun binary cache that `oven-sh/setup-bun@v2` keeps by default for a pinned version is accepted. No step prints environment variables.
- A `pull_request` run builds the merge commit of the PR with its base branch and reports on the head commit; it does not start while the PR has a merge conflict.

## Files to read

| Path                                                        | Why                                   |
| ----------------------------------------------------------- | ------------------------------------- |
| `CLAUDE.md`, `docs/CONSTITUTION.md`                         | Known project facts and binding rules |
| `package.json`, `lefthook.yml`, `biome.json`, `bunfig.toml` | What the gates run                    |

## Files this task may change

- `docs/CONSTITUTION.md`

**Out of bounds:** every other file.
**Workspace:** `<worktree>`, branch `006-ci-and-branch-protection`. Do not commit; leave edits in the working tree (task 02: see its criteria).

## Acceptance criteria

- [x] 1. K1 is applied verbatim. Use unwrapped text, because the paragraph is hard-wrapped: `tr '\n' ' ' < docs/CONSTITUTION.md | tr -s ' ' | grep -cF '<sentence>'` → 1 for the first and for the last sentence of the new paragraph of B6, and → 0 for `There is no CI`
- [x] 2. K2 is applied verbatim: the same unwrapped grep finds the new sentences in the "PR requirements" row and → 0 for `No required reviewers or hosted checks`; the cell of "Publication verified" in the cadence table ends as B6 states
- [x] 3. Exactly one Source cell changes in the constitution: the one of "PR requirements", which appends `; proposal approved with change 006`; the section 4 paragraph and the cadence table have no Source cell. Section 8 has two new rows dated 2026-11-28 with approver Lorenz Hilpert (`grep -c '^| 2026-11-28 '` rises by exactly two over `git show HEAD:docs/CONSTITUTION.md`)
- [x] 4. No other constitution text changes: every hunk of `git diff -w --word-diff HEAD -- docs/CONSTITUTION.md` maps to K1, K2 or section 8; the rest is Biome table re-alignment
- [x] 5. The frontmatter of the file is unchanged; `bun run fix` leaves `git diff` unchanged and `bun run check` exits 0

## Baseline commands for this surface

**Captured at:** 9c79e77 — see `baseline.md`

| Command                                 | Can this task break it?                      | Baseline result                  |
| --------------------------------------- | -------------------------------------------- | -------------------------------- |
| `bun run check`                         | yes — formats Markdown and YAML              | exit 0                           |
| `bunx lefthook run pre-push --force`    | no — no hook change; deferred to branch head | exit 0                           |
| `bun run typecheck`, `bun test` by hand | no                                           | known-red: TS18003, 0 test files |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

- **Commit:** the files above, this task file, `docs/specs/006-ci-and-branch-protection/log.md`
- **Message:** `006-ci-and-branch-protection task 03: Constitution amendments K1 and K2`

## Verify log

| Attempt | Criteria met | Baseline held | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------- | ------------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | 1–5 of 5     | yes           | Unwrapped grep: complete K1 paragraph 1, `There is no CI` 0, complete K2 PR requirements sentences 1, `No required reviewers or hosted checks` 0, Source cell ending `default (rest); proposal approved with change 006` 1, cadence cell `readiness, and the conclusion of each CI job;` 1; `^\| 2026-11-28 ` rows 12 → 14; frontmatter lines 1–8 identical to HEAD; word diff has hunks only for K1, K2 and section 8, the rest is table padding (normalized diff has exactly 8 changed lines: K1 2, PR row 2, cadence 2, two added rows 2); `bun run fix` left the file byte-identical; `bun run check` exit 0 |

**Verifier:** requested `sonnet`, effective Sonnet 5.5 (self-reported)
**Verdict:** met

## Task review

| Question                         | Answer | Evidence                                                                                                                                         |
| -------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Rules obeyed                     | yes    | English text; Markdown passes `bun run check` after `bun run fix`; no hook skip, no push                                                         |
| Stayed inside the surface        | yes    | `git status --short` showed only `docs/CONSTITUTION.md` before the task files were edited                                                        |
| Finished                         | yes    | Criteria 1–5 ticked; both full quoted texts of K1 and K2 match; old texts gone; one Source cell changed                                          |
| Legible without author reasoning | yes    | Added section 8 rows name K1 and K2, change 006, and say only what the amendments do; every hunk maps to K1, K2, section 8 or table re-alignment |

**Verdict:** clean.

Notes for the branch review:

- The K2 PR-requirements row text now says branch protection applies "as soon as the repository is public or on a plan that offers it"; task 04 documentation should state the same.
- Table padding changes in the sections 6, 7 and 8 tables are Biome re-alignment only.
