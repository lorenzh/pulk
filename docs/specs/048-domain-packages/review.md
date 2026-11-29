# Branch review — 048-domain-packages

## Branch review, cycle 1

Reviewed commit: `b60b17e9494e2beb5eb5e67c4bed4c071d9339a5` (`048-domain-packages`, 2026-11-29)
Base (merge-base): `a25b23614402933a6c9f09251f3b04d4e9d91c9b`
CI run belongs to: no run for the reviewed commit (not pushed); the last runs belong to its parent `124dfda8fca193e16a124375494b2a30376f512f` DIFFERENT, CI and Audit `skipped` (draft pull request #52, K7)

Lane: full, one task. One-task verifier of task 01 in a fresh context (constitution §7, rule 17), skill `lorenzh:reviewing-changes`; wrote none of the change. Diff: `git diff a25b23614402933a6c9f09251f3b04d4e9d91c9b b60b17e9494e2beb5eb5e67c4bed4c071d9339a5`.

settings: small-diff=50/3 (default)
settings: ci-local-minutes=15 (default)
settings: comparable-places=3 (default)
settings: reviewer-router=ask (default)

### One Minute

**fix first.** The five documents carry ADR 0005 as B2 to B4 ask: the matrix is the first table and the script reads it, the role table and the check table equal the ADR's, C1 to C5 and the nine rules match it, no daemon package is named, and #54 stands in "Development tools". Spec criteria 1 to 9 hold at head; the gates are green. One written rule is broken outside task 01: the spec's decision record does not hold E1, although the plan review accepted it and the main session already acts on it.

- Findings: 0 needs fix · 1 should fix · 3 can fix
- CI: GitHub Actions, no run for `b60b17e9494e2beb5eb5e67c4bed4c071d9339a5`; runs 46266618901 (CI) and 46266618910 (Audit) at the parent `skipped` (draft, K7); local gates green
- Rules read: `CLAUDE.md`; `docs/CONSTITUTION.md` rules 9, 12, 14, 15, 17, 18, 20, sections 5–7; `docs/security.md`; the approved `spec.md` (`67ee9fe`), `plan.md`, `tasks/01-documentation.md`; ADR 0005; `packages/check-boundaries/README.md`, `packages/design-export/README.md`; `docs/specs/049-code-conventions/review.md` on `origin/049-code-conventions` as format
- Security: trust boundaries touched in documents only (approval gate, authentication, dispatch); every gate statement of B2 read against ADR 0005 and `docs/security.md` rules 1, 2, 6, 8, 9; the rule-20 security review has not run yet (Not checked); no local path or secret in an added line
- Criteria: 9 of 10 [OK]; criterion 10 [NOT-CHECKABLE] before delivery
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), one-task verifier
- Not checked: spec criterion 10; the security review of rule 20; CI on any commit of the branch

### CI result

Source: GitHub Actions · `gh run list --commit b60b17e9494e2beb5eb5e67c4bed4c071d9339a5` → `[]` · `gh api repos/lorenzh/pulk/pulls/52` → `draft` true, head `124dfda8fca193e16a124375494b2a30376f512f` · runs at that parent: 46266618901 CI `completed/skipped`, 46266618910 Audit `completed/skipped`. Local gates at the clean working tree, equal to the reviewed commit:

| Job                                  | Result                                                                                         | Duration |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- | -------- |
| `bun run check`                      | [OK] exit 0, "Checked 160 files … No fixes applied", `boundaries: ok (2 workspaces, 37 files)` | < 1 s    |
| `bun run typecheck`                  | [OK] exit 0                                                                                    | < 1 s    |
| `bun test`                           | [OK] exit 0, 125 pass, 0 fail, 13 files                                                        | 2.2 s    |
| `bunx lefthook run pre-push --force` | [OK] exit 0, typecheck, test, boundaries                                                       | 2.5 s    |
| `bun audit`                          | [OK] exit 0, "No vulnerabilities found (checked 50 packages)"                                  | < 1 s    |

Reports: test count equals the baseline of `log.md` (125 pass at `a25b236`); no code changed (`git diff --name-only` base..head lists only Markdown files).

### Acceptance criteria

Spec criteria, run at head from the repository root with `ADR=docs/adr/0005-cut-workspaces-by-domain.md`; commands verbatim in `spec.md`.

| #   | Criterion (verbatim)                                                                                   | Status          | Evidence                                                                                                                                               |
| --- | ------------------------------------------------------------------------------------------------------ | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | The ADR has the template's sections and, after approval, the status `accepted`                         | [OK]            | `grep -c` → 6; `awk` → `accepted`; `git diff 67ee9fe 0a2151d` on the ADR changes only `proposed` → `accepted`; `git log 0a2151d..HEAD -- "$ADR"` empty |
| 2   | The ADR states C1 to C5 with the owner as source and the six alternatives                              | [OK]            | 5; 1; 6                                                                                                                                                |
| 3   | The machine-read matrix is the one of B2, and the script reads it                                      | [OK]            | `bun run boundaries` exit 0; `diff` exit 0, both sides 14 lines                                                                                        |
| 4   | The role table is the same in both files                                                               | [OK]            | `diff` exit 0, 8 lines each                                                                                                                            |
| 5   | `docs/architecture.md` holds C1 to C5, the new open point and no daemon packages                       | [OK]            | 5; 2; 0                                                                                                                                                |
| 6   | `CLAUDE.md`, `docs/tech-stack.md`, `docs/code-conventions.md` and `docs/README.md` carry B3 and B4     | [OK]            | `grep -l` lists all four                                                                                                                               |
| 7   | Every relative Markdown link in the changed files resolves (no output)                                 | [OK]            | no output; `#dependency-rules` of `CLAUDE.md` resolves to `## Dependency rules` (1 match)                                                              |
| 8   | `bun run check` exits 0; `bun run typecheck` and `bun test` give the baseline result (no code changed) | [OK]            | see CI result                                                                                                                                          |
| 9   | Frontmatter (rule 18) of the ADR and of each changed document under `docs/` (no output)                | [OK]            | no output; tags/keywords ADR 4/8, architecture 5/10, tech-stack 4/10, code-conventions 5/10, README 5/10                                               |
| 10  | B5 at delivery                                                                                         | [NOT-CHECKABLE] | runs at delivery after the comments on #34, #49, #50 (plan, E1); `grep -c '#54' docs/architecture.md` → 1 already                                      |

### Should fix (blocks)

#### 1. E1 is not in the spec's decision record · `docs/specs/048-domain-packages/spec.md:245-247`

```markdown
245 ## Execution decisions
246
247 None yet. <-- here
```

- Effect: The main session already acts on E1, a departure from §7, without a recorded decision. The PR cannot show it.
- Proof: `grep -n -A2 '^## Execution decisions' docs/specs/048-domain-packages/spec.md` → `247:None yet.`; rule `docs/specs/048-domain-packages/plan.md:41` "The main session records E1 in `## Execution decisions` of the spec after the plan review accepts it." and `docs/CONSTITUTION.md:193` "`## Execution decisions` in the spec or minor task with reason, impact and affected checks; visible in the PR". Control: the plan review accepted E1 (`plan.md` "Technical completion" **Status:** done, resolution "E1 reworded"), and `log.md` row "Follow-up filed" reads "filed by the main session (B5, E1)". Refutation: no plan step defers the record to delivery.
- Fix: The main session copies the E1 row of `plan.md` into `## Execution decisions` of `spec.md` and into `pr.md`.

### Can fix (does not block)

#### 2. The `send` bullet drops the owner check before sending · `docs/architecture.md:305-308`

```markdown
305 - A module sends to a daemon through the `send(machineId, message)` capability of `hub-kit`
306 ([ADR 0005](adr/0005-cut-workspaces-by-domain.md), decision 4), for the message types its
307 domain owns. `hub-kit` delivers it over that machine's connection and reports "not delivered"
308 when the machine is not connected; nothing on the daemon treats a missing message as "allow". <-- here
```

- Effect: An implementer of `approvals-api` or `bots-api` reads no owner check before `send`. ADR decision 4 requires one.
- Proof: `git show b60b17e9494e2beb5eb5e67c4bed4c071d9339a5:docs/architecture.md | grep -c 'acting owner'` → 0; ADR line 102 "Before it sends, the module checks with the request's `Context` that the machine belongs to the acting owner (security rules 1 and 2); without that check it does not send."
- Fix: Add that sentence to the bullet.

#### 3. The glossary says domain packages build on `acp` · `docs/README.md:52`

```markdown
52 - kernel: the libraries without a domain on which the domain packages build: `protocol`, `db`, `acp`, `ui`, `shared`, `hub-kit` and `web-kit`. <-- here
```

- Effect: The entry reads as if a domain package may import `acp`. The role table forbids it.
- Proof: `awk '/^\| Row imports column/{f=1} f&&/^\| .packages\/<d>/' docs/architecture.md | awk -F'|' '{print $2,$5}'` → `<d>-core` `no`, `<d>-api` `no`, `<d>-ui` `no` in the `acp` column.
- Fix: "kernel: the libraries without a domain: …".

#### 4. Three log rows have three of six cells · `docs/specs/048-domain-packages/log.md:11,15,16`

```markdown
11 | 2026-11-29 | Focused recheck 2 | Not-ready at 9ef2c2c (Opus 5.5): adapters still listed … | <-- here
15 | 2026-11-29 | Plan review (recheck) | Ready at 2e966e5 (Opus 5.5 as Fable fallback): … |
16 | 2026-11-29 | Follow-up filed | #54 "Check domain packages against the role table" filed by the main session (B5, E1); … |
```

- Effect: Artifact, By and Next are empty in these rows. Row 11 names no requested model.
- Proof: `awk -F'|' 'NR>2{print NR": "NF-2}' docs/specs/048-domain-packages/log.md` → `11: 3`, `15: 3`, `16: 3`; every other row 6.
- Fix: Fill Artifact, By (requested and effective model) and Next in the three rows.

### Checked

- `git diff --name-only a25b236 b60b17e` → the five documents of task 01, ADR 0005 and the change folder; `docs/security.md` and `docs/CONSTITUTION.md` unchanged.
- Nine rules and C1 to C5 joined line by line against the ADR: rules 1–5, 7, 8 and C1–C5 identical; rule 6 links `security.md`; rule 9 drops "(owner, 2026-11-29)".
- Every "Must not" line of the twelve component sections against the matrix and the role table: each forbidden import is `no` in its row, and no allowed import is forbidden.
- Approval gate (`docs/security.md` rule 1): `apps/daemon` (lines 72–76), `packages/acp` (lines 100–102), "Daemon–hub connection" (line 308) and "Command approval" (lines 324–326) place the "allow" answer only in the approval module of `apps/daemon` after the hub's record; no sentence gives it to an adapter or to a missing message.
- `hub-kit` (lines 121–127): routes behind the authenticator unless marked public, CSRF and `Origin` for every module, duplicate name, duplicate message type and missing provider stop the hub; "Live updates" (lines 338–341): the browser WebSocket carries only hub-to-browser updates.
- Existence claims: `grep -in 'exist\|checks\|script'` over the added lines finds no claim that a domain package or kit exists or that the script checks C1, C5 or rule 8 now; `Status: target state` stays on line 11.
- Router: `git diff a25b236 b60b17e -- docs/architecture.md | grep '^+' | grep -c TanStack` → 0.
- Other documents against the ADR: `grep -rn 'packages/protocol\|Fine package\|repository interface' docs` outside `docs/specs` shows no stale claim; `docs/tech-stack.md` "behind a repository interface" stays true for the `-api` repositories.
- Package READMEs (rule 12): `packages/check-boundaries/README.md` lines 85–86 and 95–97 stay true while the script reads only the matrix; `packages/design-export/README.md` line 22 stays true.
- Commit messages: the task commit is `048-domain-packages task 01: Documentation` (§6 "Commit style"); the others are imperative sentences.
- 3 suspicions without proof discarded.

### Not checked

- Spec criterion 10: runs at delivery (plan, E1).
- Security review (rule 20): `security-review.md` does not exist at the reviewed commit. Rule 20 (`docs/CONSTITUTION.md`, rule 20) and the plan's hand-off order (steps 4 and 6) put it before the branch review; this cycle ran first at the main session's request. A proven security finding goes back to task 01 and starts cycle 2.
- CI: no run on any commit of the branch; CI starts after ready (K7).

### Models and effort

| Role                               | Model (runtime-verified)                                 | Effort    | Family    |
| ---------------------------------- | -------------------------------------------------------- | --------- | --------- |
| Implementer                        | Opus 5.5 (`claude-opus-5-5`, per the Observation record) | inherited | Anthropic |
| One-task verifier, branch reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported)              | unknown   | Anthropic |

Cross-family rule: NOT MET (Anthropic only; same model as the implementer, separate cold context)
Round 1 · Base `a25b23614402933a6c9f09251f3b04d4e9d91c9b`

### VERDICT: FIX FIRST

Blocking: finding 1 (should fix)
Next: Fix the blocking findings, then request a re-review of the delta b60b17e9494e2beb5eb5e67c4bed4c071d9339a5..HEAD

fix first
