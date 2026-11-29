# Review: 011-docs-naming-gaps — Clarify naming and small gaps in the project documentation

## Branch cycle 1

Reviewed commit: 50cd0cb03adaf1a2134519e3e6320cd790735112 plus the uncommitted task 01 edits in the working tree (011-docs-naming-gaps, 2026-11-28)
Base (merge-base): ee296b293768f83579bd5ad972abc352a90d151a
CI run belongs to: 50cd0cb03adaf1a2134519e3e6320cd790735112 (runs skipped: draft pull request, K7); local gates on the working tree instead

settings: small-diff=50/3 (default) · ci-local-minutes=15 (default) · comparable-places=3 (default) · reviewer-router=ask (default)

## One Minute

**approve.** The edits do exactly what proposals P1 to P12 ask; every criterion is proven by a command, and no rule changes meaning beyond the approved contract.

- Findings: 0 needs fix · 0 should fix · 0 can fix
- CI: GitHub Actions, runs 46198193012 (CI) and 46198192973 (Audit), skipped (draft, K7); local gates: `bun run check`, `bunx lefthook run pre-push --force`, `bun audit` exit 0
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` sections 3 to 8, `docs/specs/011-docs-naming-gaps/task.md`, `biome.json` via `bun run check`, `.github/workflows/ci.yml`, `.github/workflows/audit.yml`
- Security: no trust boundary touched (documents, two issue forms, one workflow comment)
- Criteria: 13 of 13 proven [OK]
- Reviewed by: Opus 5.5 (one-task verifier, cold context)
- Not checked: hosted CI on the head (draft; runs start at "ready")

## CI result

Source: GitHub Actions · `gh run list --commit 50cd0cb03adaf1a2134519e3e6320cd790735112` · commit 50cd0cb03adaf1a2134519e3e6320cd790735112 · [SKIPPED] (draft pull request, K7)

| Job                                        | Result    | Duration  |
| ------------------------------------------ | --------- | --------- |
| CI / ci                                    | [SKIPPED] | 1s        |
| Audit / audit                              | [SKIPPED] | 1s        |
| local `bun run check`                      | [OK]      | under 1 s |
| local `bunx lefthook run pre-push --force` | [OK]      | under 1 s |
| local `bun audit`                          | [OK]      | under 1 s |

Reports: none; the hosted runs start when the pull request is marked ready and are recorded in the delivery row of `log.md`.

## Acceptance criteria

| #   | Criterion (verbatim)                                                                                                                                                                                                                                                                                                                                                                      | Status | Evidence                                                                                                                                                                                                                 |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Naming (P1): `git grep -n -i -E "daemon.{1,3}hub (protocol\|messages)\|pulk protocol design" -- . ':!docs/specs'` returns nothing; "pulk protocol" appears in `docs/architecture.md` and `docs/README.md`; the section title "Daemon–hub connection" remains.                                                                                                                             | [OK]   | grep exit 1, no line; "pulk protocol" at architecture.md 32, 56, 63, 128 and README.md 39; `## Daemon–hub connection` at architecture.md 126                                                                             |
| 2   | Terms (P2): `docs/architecture.md` defines workspace, app, library and package once; `git grep -n -i "workspace" -- CLAUDE.md docs/code-conventions.md docs/templates/package-readme.md` shows each use consistent with the definitions; every line of those files and of `docs/architecture.md` containing "package" is listed with a verdict (npm package or fixed phrase, or changed). | [OK]   | "Terms:" paragraph at architecture.md 95, only definition; every "package" line listed with a verdict in the Verify log of `task.md`; CLAUDE.md line 50 changed to "workspace" by the verifier                           |
| 3   | ADR README (P3, P4): contains the frontmatter sentence; its quotation of rule 14 equals the constitution's rule 14 text.                                                                                                                                                                                                                                                                  | [OK]   | frontmatter sentence at adr/README.md 29; script comparing the whitespace-collapsed quotation with the rule 14 cell -> `true`                                                                                            |
| 4   | Rule 14 (P4) names `docs/security.md` open points; exactly the P1 and P4 changes, with the Source suffix; the full new rule 14 text is checked word by word against old text plus P1 and P4.                                                                                                                                                                                              | [OK]   | script: old rule 14 at ee296b2 with the P1 and P4 replacements equals the new cell -> `true`; Source equals old + `; change 011` -> `true`                                                                               |
| 5   | Rule 13 (P5): the sentence is present verbatim, the Source cell appends the change; no other word of rule 13 changes (`git diff` for the row shows only the added sentence and source).                                                                                                                                                                                                   | [OK]   | script: old rule 13 with the P5 sentence inserted after the exception sentence equals the new cell -> `true`; Source suffix -> `true`                                                                                    |
| 6   | Rule 9 (P6): the clause is replaced by the two sentences; the other sentences of rule 9 are identical.                                                                                                                                                                                                                                                                                    | [OK]   | script: old rule 9 with the old clause replaced by the P6 sentences equals the new cell -> `true`; Source suffix -> `true`                                                                                               |
| 7   | Forms (P7): `Bun.YAML.parse` of each form succeeds; `bug_report.yml` has `required: true` on `happened` and `steps` only; `feedback.yml` on `feedback` only; `planned_work.yml` is unchanged.                                                                                                                                                                                             | [OK]   | parse ok; required ids `["happened","steps"]`, `["feedback"]`; `planned_work.yml` byte-equal to ee296b2 -> `true`                                                                                                        |
| 8   | "PR mode" (P12) and section 4 (P10): the row carries the branch-authority sentence; section 4's CI and Lefthook sentences are separate paragraphs with unchanged words (the two paragraphs, joined with all whitespace collapsed, equal the old line; a blank line precedes "Lefthook runs").                                                                                             | [OK]   | script: PR mode cell equals old + P12 sentence -> `true`, Source suffix -> `true`; joined paragraphs equal old line -> `true`; blank line before "Lefthook runs" -> `true`                                               |
| 9   | `docs/ci.md` (P8, P12): the local-run table has the Step column; each sentence of P8 and the rename sentence exists; frontmatter intact; `managing-docs` script `query -t <one of its tags>` and `query -k <one of its keywords>` still list the file.                                                                                                                                    | [OK]   | Step column at ci.md 66 to 71; P8 sentences at 61, 70, 76 to 77, 94, 96, 177; rename sentence at 127; "after the pull request is ready" at 149; `query -t quality-gates` and `query -k "branch protection"` list `ci.md` |
| 10  | `ci.yml` (P9): `git diff` shows only the added comment lines; the file parses as YAML and equals the old file apart from comments.                                                                                                                                                                                                                                                        | [OK]   | `git diff ee296b2 -- .github/workflows/ci.yml` -> one added comment line; parsed old and new equal -> `true`                                                                                                             |
| 11  | Section 8 (P11, K8): the prefix sentence precedes the table; one K8 row dated 2026-11-28 with approver Lorenz Hilpert, naming rules 9, 13, 14, 20, "PR mode", the section 5 disqualifiers line, section 4 and section 8; sources of changed rules say "change 011".                                                                                                                       | [OK]   | constitution diff: "Prefixes: …" above the table; one K8 row with the named scope; Source cells of rules 9, 13, 14, 20 and PR mode end with change 011                                                                   |
| 12  | Documentation (rule 12; final): `docs/README.md` index lines and `docs/architecture.md` remain correct; every relative link of the changed Markdown files resolves; `bun run fix` leaves `git diff` unchanged, `bun run check` and `bunx lefthook run pre-push --force` exit 0.                                                                                                           | [OK]   | index lines 19 to 29 still describe the files; link script: 19 relative links, 0 broken; `git diff \| sha1sum` equal before and after `bun run fix`; check and pre-push exit 0                                           |
| 13  | Scope: outside `docs/specs/011-docs-naming-gaps/`, only the files listed under "Files this task may change" differ from `ee296b2` (`git diff --name-status ee296b2`).                                                                                                                                                                                                                     | [OK]   | nine files outside the change folder, all on the allowed list                                                                                                                                                            |

## Checked

- `git diff ee296b2 -- docs/CONSTITUTION.md` -> only rules 9, 13, 14, 20, "PR mode", section 4, the disqualifiers line and section 8 change; all other rule cells equal ee296b2 (script, rules 1 to 20)
- Meaning of rules 9, 13, 14 and 20 -> rule 9 keeps its obligation (failing-first test, recorded failure, then pass) and only gains a subject; rule 13 adds exactly the approved P5 sentence; rule 14 widens only by the approved `docs/security.md` open points; rule 20 changes only the name of the protocol
- `.github/workflows/audit.yml` -> job `audit` has no `name:` and three setup steps, so the new ci.md sentence is true
- `gh issue view 6`, `14`, `19` -> all CLOSED; titles match "CI change", "first protection", "pull request rule"
- `bun audit` -> No vulnerabilities found
- 0 suspicions without proof discarded

## Not checked

- Hosted CI and Audit on the delivered head: the pull request is a draft and K7 skips the runs; delivery records them after "ready"

## Models and effort

| Role                            | Model (runtime-verified)     | Effort  | Family    |
| ------------------------------- | ---------------------------- | ------- | --------- |
| main reviewer and report writer | Opus 5.5 (`claude-opus-5-5`) | unknown | Anthropic |

Cross-family rule: cross-family rule NOT MET (the implementer is Sonnet 5.5, also Anthropic; the contract routes the verifier to Opus 5.5)
Round 1 · Base ee296b293768f83579bd5ad972abc352a90d151a

## VERDICT: APPROVE

Blocking: none
Next: Merge allowed.

approve
