# Branch review: 004-project-docs

## Cycle 1

### Review: 004-project-docs, correctness against the approved spec

Reviewed commit: c6f4010fcad3b0c85e29437942c8189d2e8c5422 (004-project-docs, 2026-11-28)
Base (merge-base): f1f324033a9db3e9259c1e1f6ced814dc5e6f057
CI run belongs to: none (no run for this commit; the head gates ran locally on c6f4010fcad3b0c85e29437942c8189d2e8c5422)

### One Minute

**fix first.** All eleven behaviours and the twelve amendments are delivered. The architecture document says that a relative import into another workspace always fails. The Biome rule does not catch an import between two workspaces in the same folder. Two Reason cells in section 8 of the constitution say something that the constitution's own rules do not say.

- Findings: 0 needs fix · 2 should fix · 1 can fix
- CI: no CI, no run, head gates run locally: all green except the known-red `typecheck` and `test`
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 1 to 20, sections 4, 6, 7, 8), `biome.json`, `bunfig.toml`, `lefthook.yml`, `package.json`, spec, plan, baseline, task review notes of tasks 01 to 04
- Security: not triggered. The change has no code, no dependency and no CI. It documents trust boundaries but changes none.
- Criteria: 10 of 13 rows `[OK]`, 3 rows `[MISSING]` (B2, B10, failure cases), see findings 1 and 2
- Reviewed by: Opus 5.5 (self-reported), correctness; cross-family rule NOT MET
- Not checked: Mermaid rendering, the repository setting for private vulnerability reporting

### CI result

Source: `gh run list --repo lorenzh/pulk --commit c6f4010fcad3b0c85e29437942c8189d2e8c5422 --json databaseId,status,conclusion,headSha,name` -> `[]`. The repository has no `.github/workflows/`. No run, so the head gates ran locally on commit c6f4010fcad3b0c85e29437942c8189d2e8c5422 with a clean working tree.

| Job                                                                                                                            | Result                                                                                                               | Duration  |
| ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- | --------- |
| `bun run check`                                                                                                                | [OK] exit 0, "Checked 31 files in 114ms. No fixes applied."                                                          | under 1 s |
| `bunx lefthook run pre-push --force`                                                                                           | [OK] exit 0, typecheck skipped by condition, test passes with no test file                                           | under 1 s |
| `bun audit`                                                                                                                    | [OK] exit 0, "No vulnerabilities found (checked 48 packages)"                                                        | under 1 s |
| `bun run typecheck`                                                                                                            | [SKIPPED] known-red by constitution section 4: exit 2, TS18003 "No inputs were found in config file"                 | under 5 s |
| `bun test`                                                                                                                     | [SKIPPED] known-red by constitution section 4: exit 1, "0 test files matching"                                       | under 1 s |
| Link check over the 20 Markdown files that the branch adds or changes (shell loop over `](target)`, anchors and URLs left out) | [OK] links=27 missing=0                                                                                              | under 1 s |
| YAML parse of `.github/ISSUE_TEMPLATE/*.yml` with `Bun.YAML.parse`                                                             | [OK] 4 of 4 parse; 3 forms have `name`, `description`, `body`; element types `textarea` and `input` only; ids unique | under 1 s |

Reports: the results agree with `baseline.md` (same exit codes for all five commands). No new alert.

### Acceptance criteria

| #      | Criterion (verbatim)                                                                                            | Status    | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------ | --------------------------------------------------------------------------------------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1     | "### B1 · `docs/tech-stack.md`"                                                                                 | [OK]      | 12 area tables plus the SonarQube row; versions only for Bun 1.4.x and the pins of `package.json` (TypeScript 7.0.2, Biome 2.6.9, Lefthook 2.2.4), others "pinned when added"; 8 founding decisions with the spec's reasons; closing paragraph with the rule-13 exception and the ADR rule. `grep -n -i sheriff docs/tech-stack.md` -> exit 1 (no Sheriff).                                                                                                                              |
| B2     | "### B2 · `docs/architecture.md`"                                                                               | [MISSING] | Status line, 10 sections in order, 8 components, matrix identical to B2.3, 9 open points. Lines 111 to 113 claim more than the gate enforces: finding 1.                                                                                                                                                                                                                                                                                                                                 |
| B3     | "### B3 · `docs/code-conventions.md`"                                                                           | [OK]      | All 13 rule groups present; the Biome sentence at line 13; the "What to test" list follows rule 19.                                                                                                                                                                                                                                                                                                                                                                                      |
| B4     | "### B4 · `docs/adr/`"                                                                                          | [OK]      | `0000-template.md` has Title, Status (three values), Date, Context, Decision, Consequences, Alternatives considered; `adr/README.md` quotes rule 14 verbatim and states naming, Specify, supersede.                                                                                                                                                                                                                                                                                      |
| B5     | "### B5 · `docs/templates/package-readme.md`"                                                                   | [OK]      | Sections Purpose, Installation, Public API or commands, Configuration, Example, Tests; `{{placeholder}}` form; HTML comment directly below the frontmatter.                                                                                                                                                                                                                                                                                                                              |
| B6     | "### B6 · GitHub issue forms"                                                                                   | [OK]      | YAML parse above; planned work: 4 required, 3 optional fields; bug label `bug`, feedback label `enhancement`; `config.yml` `blank_issues_enabled: false` with 2 contact links. `grep -rn -i "reference-org\|factory"` outside `docs/specs/` -> only the skill name `managing-docs` in rule 18 (A9 text), not the model repository.                                                                                                                                                       |
| B7     | "### B7 · `docs/README.md` and pointers (documentation task, last)"                                             | [OK]      | Index lists every document and folder under `docs/`, architecture first; glossary has exactly the 8 terms; `CLAUDE.md` gains "Documentation", keeps the skeleton sentence (line 9), and carries the new build-step sentence. Link check: 27 links, 0 missing.                                                                                                                                                                                                                            |
| B8     | "### B8 · Constitution amendments"                                                                              | [OK]      | Normalised diff of `docs/CONSTITUTION.md` base against head: every changed line maps to A1 to A12 or the frontmatter; section 8 has 12 rows dated 2026-11-28, approver Lorenz Hilpert. Reason cells: finding 2.                                                                                                                                                                                                                                                                          |
| B9     | "### B9 · Frontmatter and findability"                                                                          | [OK]      | `docs.mjs query -t/-k ... --limit 1000`: each of the 7 documents is found once by a tag and once by a keyword (README sdd/glossary, architecture architecture/import matrix, tech-stack tech-stack/drizzle, code-conventions code-conventions/coverage, security threat-model/tls, adr README adr/numbering, CONSTITUTION process/constitution). `list-tags` lists no unannotated file under `docs/` outside `docs/specs/` and the two templates. Counts: tags 4 to 6, keywords 7 to 10. |
| B10    | "### B10 · Quality gates in configuration"                                                                      | [MISSING] | `biome.json` and `bunfig.toml` match the spec shape. Observed in `/tmp`: complexity function -> exit 1 `noExcessiveCognitiveComplexity`; undeclared `@pulk/b` -> exit 1 `noUndeclaredDependencies`; cross-folder relative import -> exit 1; coverage at 25 % -> exit 1; `coveragePathIgnorePatterns` on that file -> exit 0. The sentence "a relative path into another workspace fails" is false for sibling workspaces: finding 1.                                                     |
| B11    | "### B11 · Security"                                                                                            | [OK]      | `docs/security.md`: 4 sections in order, 11 fixed rules, 5 known limits; `SECURITY.md` without frontmatter; second contact link to `/security/policy`; 7 security rules in the conventions; architecture links `security.md` from "Pairing and authentication" and "Command approval".                                                                                                                                                                                                   |
| A1–A12 | "A1 · New rule 13" to "A12 · New rule 20, security, and sections 2, 4 and 7"                                    | [OK]      | Rules 13 to 20 verbatim; section 1 (A3), section 2 rows (A2, A12), rule 8 (A5), rule 9 (A11), section 4 rows and bullet (A10, A12), section 6 worktree, install and cadence rows (A7, A10, A12), section 7 sentences, role rows and policy row (A7, A12). Source cells as B8 names them.                                                                                                                                                                                                 |
| F      | "A statement that contradicts `CLAUDE.md` (after the B7 edit) or the constitution (after B8) fails the change." | [MISSING] | Finding 2. No contradiction found between `CLAUDE.md`, the five project documents and the constitution otherwise.                                                                                                                                                                                                                                                                                                                                                                        |

### Should fix (blocks)

#### 1. Architecture document claims every relative cross-workspace import fails · `docs/architecture.md:111`

```markdown
111 Lint rules in `biome.json` enforce the matrix together: a workspace lists only the `workspace:*`
112 dependencies the matrix allows; an import of an undeclared package fails; a relative import path
113 into another workspace fails. Every package that a workspace imports, also a development tool <-- here
```

- Effect: `packages/protocol` can import `../../db/src/index.ts` and `bun run check` passes. `apps/hub` can import `../../web/src/index.ts`, which breaks "No workspace imports an app". The same claim stands in `docs/code-conventions.md:73` ("enforced by `biome.json`").
- Proof: throwaway workspace with the repository's `biome.json` and root `package.json`, `biome lint <file>`: `packages/a/src/sibling.ts` importing `../../b/src/index.ts` -> exit 0, "No fixes applied."; `apps/hub/src/sibling-app.ts` importing `../../web/src/index.ts` -> exit 0. Control: `packages/a/src/viaroot.ts` importing `../../../packages/b/src/index.ts` -> exit 1, `lint/style/noRestrictedImports`, "Found 1 error."
- Fix: The sentence comes from the approved B10 text, so the approver either widens the gate or names sibling relative imports as not machine-checked.

#### 2. Section 8 Reason cells for A3 and A6 misstate their amendments · `docs/CONSTITUTION.md:226`

```markdown
226 | 2026-11-28 | A3: section 1, build-step wording and test location | Build-step wording narrowed to server code and packages; test location moves to the code conventions (change 004) | <-- here
229 | 2026-11-28 | A6: rule 15, proposals to the project documents | Project documents change only through an approved proposal (change 004) | <-- here
```

- Effect: A6's cell contradicts rules 12 and 15. Documents also change without a proposal, to describe what a change built. A3 changed only a Source cell; section 1 still states the test location.
- Proof: `git show c6f4010fcad3b0c85e29437942c8189d2e8c5422:docs/CONSTITUTION.md | grep -n -o -E "Without such a proposal in the approved spec, the documentation task only describes what the change built|tests are \`\*\.test\.ts\` files next to the code"`->`65:Without such a proposal in the approved spec, the documentation task only describes what the change built`and`25:tests are \`*.test.ts\` files next to the code`. Control: line 228, A5 "Issues follow the forms under `.github/ISSUE_TEMPLATE/`", matches the sentence added to rule 8.
- Fix: Reword the two cells to what the amendments do, for example "Specs may propose changes to the project documents" and "test location now cites the code conventions".

### Can fix (does not block)

#### 3. Boundary rule rejects a same-workspace import through a folder named `packages` or `apps` · `biome.json:34`

```json
34								"group": ["**/packages/**", "**/apps/**"],  <-- here
35								"message": "Import other workspaces by package name, never by relative path."
```

- Effect: A workspace that has a folder `src/packages/` or `src/apps/` cannot import its own files by relative path. The error message then names a wrong cause.
- Proof: throwaway workspace, `packages/a/src/samews.ts` importing `./packages/x.ts` -> exit 1, `lint/style/noRestrictedImports`, "Found 1 error."; `packages/a/src/plain.ts` importing `./util.ts` -> exit 0.
- Fix: The pattern shape is approved; record the limit in the follow-up issue together with finding 1.

### Checked

- settings: small-diff=50/3 (default) · ci-local-minutes=15 (default) · comparable-places=3 (default) · reviewer-router=ask (default)
- `git rev-parse HEAD` -> c6f4010fcad3b0c85e29437942c8189d2e8c5422; `git merge-base HEAD origin/main` -> f1f324033a9db3e9259c1e1f6ced814dc5e6f057
- `git diff --stat origin/main...HEAD` -> 26 files, 2267 insertions, 80 deletions; only `biome.json` and the new `bunfig.toml` change among configuration files, as the spec's out-of-scope list allows
- Normalised diff of `docs/CONSTITUTION.md` (padding removed) -> every changed line maps to A1 to A12 or the frontmatter; no other constitution text changed
- Cross-document reading of `tech-stack.md`, `architecture.md`, `security.md`, `code-conventions.md`, `adr/README.md`, `docs/README.md`, `CLAUDE.md` against rules 1 to 20 -> contradictions only in findings 1 and 2
- Carry note 3, rule 9 after A11: the text equals the A11 replacement verbatim, as B8 requires; the next sentence still requires failing-then-passing evidence -> no finding
- Carry note 4, index lines in `docs/README.md`: each line matches the H1 and content of its file -> no finding
- `/tmp` throwaway directories removed after the observations
- 4 suspicions without proof discarded

### Not checked

- Mermaid diagram in `docs/architecture.md`: no Mermaid renderer in the environment; read only, syntax looks like a valid `flowchart LR`.
- Private vulnerability reporting in the repository settings: `gh api repos/lorenzh/pulk/private-vulnerability-reporting` -> HTTP 404; it is a manual step of the owner, outside the branch.

### Models and effort

| Role                                                     | Model (runtime-verified)                                                                 | Effort  | Family    |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------- | --------- |
| Correctness reviewer (head gates, criteria, this report) | requested `opus`, effective Opus 5.5 (self-reported; the surface returns no model field) | unknown | Anthropic |
| Comprehension reviewer                                   | separate, appended by the main session                                                   | —       | —         |

Cross-family rule: NOT MET. All authors and reviewers of change 004 are Anthropic models.
Round 1 · Base f1f324033a9db3e9259c1e1f6ced814dc5e6f057

Routes of the blocking findings (constitution rule 17):

- Finding 1: `respec`. The claim is approved B10 text; narrowing the document or widening the gate needs the Spec approver.
- Finding 2: `fix`, task 03 (constitution amendments, owner of the section 8 rows).

### VERDICT: FIX FIRST

Blocking: finding 1 (should fix, respec), finding 2 (should fix, fix task 03)
Next: Fix the blocking findings, then request a re-review of the delta c6f4010fcad3b0c85e29437942c8189d2e8c5422..HEAD

fix first

### Comprehension review (cycle 1, appended by the main session)

**Reviewer:** requested `sonnet`, effective Sonnet 5.5 (self-reported), cold context; saw only the product diff and the acceptance criteria.
**Verdict:** unclear — ten findings, none a correctness defect.

| #   | Finding                                                                                                       | Disposition                                                                                |
| --- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 1   | "Sheriff" is not explained                                                                                    | fixed in task 05 (E3)                                                                      |
| 2   | Code conventions say Biome error-level rules are not repeated, then list rules such as no `any` and no `eval` | no change: the spec requires these rules, and Biome reports them as warnings or not at all |
| 3   | Two security rule lists without a stated relation; root `SECURITY.md` not named in `docs/README.md`           | fixed in task 05 (E3)                                                                      |
| 4   | Unclear sentence on what `biome.json` enforces                                                                | fixed in task 05 (E1)                                                                      |
| 5   | Inconsistent names for the protocol and for workspace against package                                         | follow-up issue                                                                            |
| 6   | ADR status words: approval and superseding                                                                    | fixed in task 05 (E3); frontmatter hint for ADRs goes to the follow-up issue               |
| 7   | `Status: target state` is not defined where it is used                                                        | fixed in task 05 (E3)                                                                      |
| 8   | Blank line after the opening `---` of frontmatter                                                             | no change: Biome inserts it and `docs.mjs` reads it, verified in tasks 01 to 04            |
| 9   | Issue forms: no label on planned work, no required field on bug and feedback                                  | no change: as the approved spec B6 fixes them; follow-up issue                             |
| 10  | Rule 14 names the open points of the architecture but not of `docs/security.md`                               | follow-up issue                                                                            |

### Routing of cycle 1

Finding 1 (`respec`): escalated to the Spec approver, answered 2026-11-28, recorded as execution decision E1. Finding 2 (`fix`): task 05, with E2. Finding 3 (can fix): issue #10. All routed into task 05, origin gap (review cycle 1).

## Cycle 2

### Review: 004-project-docs, re-review of the cycle 1 fixes

Reviewed commit: e8eb2fb876ec00c38c50a478e7f0c707d60b9ad8 (004-project-docs, 2026-11-28)
Base (merge-base): f1f324033a9db3e9259c1e1f6ced814dc5e6f057
CI run belongs to: none (no CI; the head gates ran locally on e8eb2fb876ec00c38c50a478e7f0c707d60b9ad8)

### One Minute

**fix first.** Findings 1 and 2 of cycle 1 are resolved. Finding 3 stays a can-fix and is tracked in issue #10. The fix cycle added a task record with four relative links that do not resolve, which B7 forbids.

- Findings: 0 needs fix · 1 should fix · 1 can fix (open from cycle 1)
- CI: no CI, head gates run locally: all green except the known-red `typecheck` and `test`, and the link check (finding 4)
- Rules read: `docs/CONSTITUTION.md` rules 12, 15, 17 and section 1; spec B7, B10 and "Execution decisions" E1 to E3; `tasks/05-review-cycle-1-fixes.md`; issue #10
- Security: not triggered. The delta changes documentation text only.
- Criteria: 12 of 13 rows `[OK]`, 1 row `[MISSING]` (B7, finding 4)
- Reviewed by: Opus 5.5 (self-reported), correctness; cross-family rule NOT MET
- Not checked: Mermaid rendering, the repository setting for private vulnerability reporting (unchanged from cycle 1)

### CI result

Source: no CI (`.github/workflows/` does not exist; cycle 1 fetch returned `[]`). Local run on commit e8eb2fb876ec00c38c50a478e7f0c707d60b9ad8, clean working tree.

| Job                                                                   | Result                                                                                                                                           | Duration  |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| `bun run check`                                                       | [OK] exit 0, "Checked 33 files ... No fixes applied."                                                                                            | under 1 s |
| `bunx lefthook run pre-push --force`                                  | [OK] exit 0, typecheck skipped by condition, test passes with no test file                                                                       | under 1 s |
| `bun audit`                                                           | [OK] exit 0, "No vulnerabilities found (checked 48 packages)"                                                                                    | under 1 s |
| `bun run typecheck`                                                   | [SKIPPED] known-red: exit 2, TS18003                                                                                                             | under 5 s |
| `bun test`                                                            | [SKIPPED] known-red: exit 1, "0 test files"                                                                                                      | under 1 s |
| Link check over the 22 Markdown files that the branch adds or changes | [FAIL] links=36 missing=5; 4 in `tasks/05-review-cycle-1-fixes.md` (finding 4), 1 false positive in `review.md` (`](target)` inside inline code) | under 1 s |
| YAML parse of `.github/ISSUE_TEMPLATE/*.yml`                          | [OK] 4 of 4 parse, keys and unique ids as in cycle 1; no change since c6f4010fcad3b0c85e29437942c8189d2e8c5422                                   | under 1 s |

```text
link check (shell loop over ](target) in changed Markdown, anchors and URLs left out)
MISSING docs/specs/004-project-docs/review.md -> target
MISSING docs/specs/004-project-docs/tasks/05-review-cycle-1-fixes.md -> security.md
MISSING docs/specs/004-project-docs/tasks/05-review-cycle-1-fixes.md -> code-conventions.md
MISSING docs/specs/004-project-docs/tasks/05-review-cycle-1-fixes.md -> ../SECURITY.md
MISSING docs/specs/004-project-docs/tasks/05-review-cycle-1-fixes.md -> ../SECURITY.md
files=22 links=36 missing=5
```

Reports: `biome.json`, `bunfig.toml` and `.github/` are unchanged since c6f4010fcad3b0c85e29437942c8189d2e8c5422 (`git diff --stat` empty).

### Acceptance criteria

| #      | Criterion (verbatim)                                                                                            | Status    | Evidence                                                                                                                                                                                                                                             |
| ------ | --------------------------------------------------------------------------------------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1     | "### B1 · `docs/tech-stack.md`"                                                                                 | [OK]      | Unchanged since cycle 1.                                                                                                                                                                                                                             |
| B2     | "### B2 · `docs/architecture.md`"                                                                               | [OK]      | Section 3 now states exactly what the gate catches (finding 1 resolved); matrix and "No workspace imports an app" unchanged; Sheriff open point keeps its content with one explaining clause (E3).                                                   |
| B3     | "### B3 · `docs/code-conventions.md`"                                                                           | [OK]      | Boundary rule reworded per E1; one cross-reference sentence in "Security" (E3); the seven security rules unchanged.                                                                                                                                  |
| B4     | "### B4 · `docs/adr/`"                                                                                          | [OK]      | Two sentences on `accepted` and `superseded by NNNN` (E3); they agree with the template's status values.                                                                                                                                             |
| B5     | "### B5 · `docs/templates/package-readme.md`"                                                                   | [OK]      | Unchanged.                                                                                                                                                                                                                                           |
| B6     | "### B6 · GitHub issue forms"                                                                                   | [OK]      | Unchanged; YAML parse passes.                                                                                                                                                                                                                        |
| B7     | "### B7 · `docs/README.md` and pointers (documentation task, last)"                                             | [MISSING] | Index gains the `Status: target state` sentence and the `../SECURITY.md` line (E3), both links resolve. "Every relative Markdown link in the files this change adds or edits resolves to an existing file" fails for the new task record: finding 4. |
| B8     | "### B8 · Constitution amendments"                                                                              | [OK]      | `git diff -w --word-diff=porcelain c6f4010..HEAD -- docs/CONSTITUTION.md` shows only the A3 and A6 Reason cells (finding 2 resolved).                                                                                                                |
| B9     | "### B9 · Frontmatter and findability"                                                                          | [OK]      | No frontmatter line in the delta.                                                                                                                                                                                                                    |
| B10    | "### B10 · Quality gates in configuration"                                                                      | [OK]      | Configuration unchanged. The boundary observation holds for paths that contain `packages/` or `apps/`, as the Spec approver decided in E1.                                                                                                           |
| B11    | "### B11 · Security"                                                                                            | [OK]      | `docs/security.md` gains one cross-reference sentence after the 11 fixed rules (E3); rules and limits unchanged.                                                                                                                                     |
| A1–A12 | "A1 · New rule 13" to "A12 · New rule 20, security, and sections 2, 4 and 7"                                    | [OK]      | No rule text changed in the delta.                                                                                                                                                                                                                   |
| F      | "A statement that contradicts `CLAUDE.md` (after the B7 edit) or the constitution (after B8) fails the change." | [OK]      | The A3 and A6 cells now agree with section 1, rule 12 and rule 15; the new sentences in the delta contradict neither `CLAUDE.md` nor the constitution.                                                                                               |

### Should fix (blocks)

#### 4. Task record adds four relative links that do not resolve · `docs/specs/004-project-docs/tasks/05-review-cycle-1-fixes.md:37`

```markdown
37 4. `docs/code-conventions.md`, section "Security": add one sentence at its start: "These are rules for code; the threat model and the fixed rules of the system are in [security.md](security.md)." <-- here
38 5. `docs/security.md`: add one sentence at the end of its "Fixed rules" section: "The rules for code that follow from these are in the Security section of [code-conventions.md](code-conventions.md); how to report a vulnerability is in [SECURITY.md](../SECURITY.md)." <-- here
39 6. `docs/README.md`: ... Add one index line for the root file: "[../SECURITY.md](../SECURITY.md): how to report a security vulnerability." <-- here
```

- Effect: The quoted sentences render as links relative to `tasks/`, so all four point to missing files. B7 and its failure case "A relative link to a missing file fails B7" cover every file the change adds.
- Proof: link check loop above -> `files=22 links=36 missing=5`, four lines for `tasks/05-review-cycle-1-fixes.md`. Control: the same loop at c6f4010fcad3b0c85e29437942c8189d2e8c5422 -> `links=27 missing=0`; the same sentences in `docs/code-conventions.md`, `docs/security.md` and `docs/README.md` resolve.
- Fix: Put the quoted text of changes 4 to 6 in inline code, or write the targets relative to the task file.

### Checked

- settings: small-diff=50/3 (default) · ci-local-minutes=15 (default) · comparable-places=3 (default) · reviewer-router=ask (default)
- `git rev-parse HEAD` -> e8eb2fb876ec00c38c50a478e7f0c707d60b9ad8; `git merge-base HEAD origin/main` -> f1f324033a9db3e9259c1e1f6ced814dc5e6f057
- `git diff c6f4010..HEAD -- . ':!docs/specs'` -> six documents; every hunk maps to one of the eight changes of task 05 (E1 to E3)
- `gh issue view 10 --repo lorenzh/pulk` -> OPEN, "Check package boundaries with a script", acceptance criteria name the sibling import, the same-workspace folder case and the forbidden declared dependency
- Throwaway workspace with the repository's `biome.json`, `biome lint` per file: sibling `../../b/src/index.ts` exit 0; `apps/hub` to `../../web/src/index.ts` exit 0; `apps/hub` to `../../../packages/b/src/index.ts` exit 1 `noRestrictedImports`; `./packages/x.ts` exit 1 `noRestrictedImports`; `./util.ts` exit 0; undeclared `zod` exit 1 `noUndeclaredDependencies`. Directory removed afterwards.
- 3 suspicions without proof discarded

### Not checked

- Mermaid diagram in `docs/architecture.md`: unchanged since cycle 1, no renderer in the environment.
- Private vulnerability reporting in the repository settings: manual step of the owner, outside the branch.

### Re-review (c6f4010fcad3b0c85e29437942c8189d2e8c5422..e8eb2fb876ec00c38c50a478e7f0c707d60b9ad8)

| Finding                                                                                      | Status          | Proof                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------------------------------------------------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Architecture document claims every relative cross-workspace import fails                  | [RESOLVED]      | `grep -n "relative import path into another workspace fails\|a relative path into another workspace fails" docs/architecture.md docs/code-conventions.md` -> exit 1. `docs/architecture.md:113` "A relative import whose path contains `packages/` or `apps/` fails" matches the exit 1 of `../../../packages/b/src/index.ts`; lines 113 to 115 list "a relative import between two workspaces of the same folder" as not machine-checked, matching the exit 0 of `../../b/src/index.ts` and `../../web/src/index.ts`. `docs/code-conventions.md:73` limits the enforcement claim to paths with `packages/` or `apps/`. |
| 2. Section 8 Reason cells for A3 and A6 misstate their amendments                            | [RESOLVED]      | `grep -n -o -E "\| A(3\|6): [^\|]*\| [^\|]*\|" docs/CONSTITUTION.md` -> line 226 "the source of the test location now names the code conventions", matching the section 1 Source cell "(test location, see `docs/code-conventions.md`)"; line 229 "without such a proposal the documentation task only describes what the change built", matching rule 15 at line 65.                                                                                                                                                                                                                                                   |
| 3. Boundary rule rejects a same-workspace import through a folder named `packages` or `apps` | [OPEN], can fix | `./packages/x.ts` -> exit 1 `noRestrictedImports`. `docs/architecture.md` now states the rejection and forbids these folder names inside a workspace, and issue #10 tracks it. It stays a can-fix; the follow-up issue already exists.                                                                                                                                                                                                                                                                                                                                                                                  |

New from the fixes: finding 4 (should fix).

### Models and effort

| Role                                                      | Model (runtime-verified)                                                                 | Effort  | Family    |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------- | --------- |
| Correctness reviewer (re-review, head gates, this report) | requested `opus`, effective Opus 5.5 (self-reported; the surface returns no model field) | unknown | Anthropic |
| Comprehension reviewer                                    | separate, appended by the main session                                                   | —       | —         |

Cross-family rule: NOT MET. All authors and reviewers of change 004 are Anthropic models.
Round 2 · Base f1f324033a9db3e9259c1e1f6ced814dc5e6f057

Routes of the blocking findings (constitution rule 17):

- Finding 4: `fix`, task 05 (owner of the task record).

### VERDICT: FIX FIRST

Blocking: finding 4 (should fix, fix task 05)
Next: Fix the blocking findings, then request a re-review of the delta e8eb2fb876ec00c38c50a478e7f0c707d60b9ad8..HEAD

fix first

## Cycle 3

### Review: 004-project-docs, re-review of the cycle 2 fix

Reviewed commit: 04fe20e7372a9d04de0d0e20934fddd74d9966bb (004-project-docs, 2026-11-28)
Base (merge-base): f1f324033a9db3e9259c1e1f6ced814dc5e6f057
CI run belongs to: none (no CI; the head gates ran locally on 04fe20e7372a9d04de0d0e20934fddd74d9966bb)

### One Minute

**approve with suggestions.** Finding 4 is resolved: the four link targets in the task 05 packet now resolve. Findings 1 and 2 stay resolved because the delta does not touch any product file. Finding 3 stays a can-fix, tracked in issue #10.

- Findings: 0 needs fix · 0 should fix · 1 can fix (finding 3, open from cycle 1)
- CI: no CI, head gates run locally: all green; `typecheck` and `test` known-red
- Rules read: spec B7 and its failure case; `tasks/05-review-cycle-1-fixes.md`
- Security: not triggered. The delta changes one task record and the log.
- Criteria: 13 of 13 rows `[OK]`
- Reviewed by: Opus 5.5 (self-reported), correctness; cross-family rule NOT MET
- Not checked: Mermaid rendering, the repository setting for private vulnerability reporting (unchanged)

### CI result

Source: no CI (`.github/workflows/` does not exist). Local run on commit 04fe20e7372a9d04de0d0e20934fddd74d9966bb, clean working tree.

| Job                                                                                       | Result                                                                     | Duration  |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | --------- |
| `bun run check`                                                                           | [OK] exit 0, "Checked 33 files ... No fixes applied."                      | under 1 s |
| `bunx lefthook run pre-push --force`                                                      | [OK] exit 0, typecheck skipped by condition, test passes with no test file | under 1 s |
| `bun audit`                                                                               | [OK] exit 0, "No vulnerabilities found (checked 48 packages)"              | under 1 s |
| `bun run typecheck`                                                                       | [SKIPPED] known-red: exit 2, TS18003                                       | under 5 s |
| `bun test`                                                                                | [SKIPPED] known-red: exit 1, "0 test files"                                | under 1 s |
| Link check over the 22 Markdown files that the branch adds or changes, code removed first | [OK] files=22 links=35 missing=0                                           | under 1 s |
| YAML parse of `.github/ISSUE_TEMPLATE/*.yml`                                              | [OK] 4 of 4 parse, keys and unique ids as before                           | under 1 s |

The link check is a throwaway Bun script outside the repository, run as `bun links.ts $(git diff --name-only --diff-filter=AM origin/main...HEAD -- '*.md')`. Before it extracts the targets, it removes fenced code blocks and inline code spans. A `](...)` inside code is therefore not counted as a link:

````ts
let t = await Bun.file(f).text();
t = t.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, ""); // fenced blocks
t = t.replace(/(`+)[\s\S]*?\1/g, ""); // inline code spans
for (const m of t.matchAll(/\]\(([^)\s]+)(?:\s[^)]*)?\)/g)) {
	// skip http(s), mailto and #anchors; strip #fragment; existsSync(join(dirname(f), path))
}
````

Reports: `git diff --stat e8eb2fb876ec00c38c50a478e7f0c707d60b9ad8..HEAD -- . ':!docs/specs'` is empty, so no product or configuration file changed in the delta.

### Acceptance criteria

| #      | Criterion (verbatim)                                                                                            | Status | Evidence                                                                        |
| ------ | --------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------- |
| B1     | "### B1 · `docs/tech-stack.md`"                                                                                 | [OK]   | Unchanged since cycle 2.                                                        |
| B2     | "### B2 · `docs/architecture.md`"                                                                               | [OK]   | Unchanged since cycle 2.                                                        |
| B3     | "### B3 · `docs/code-conventions.md`"                                                                           | [OK]   | Unchanged since cycle 2.                                                        |
| B4     | "### B4 · `docs/adr/`"                                                                                          | [OK]   | Unchanged since cycle 2.                                                        |
| B5     | "### B5 · `docs/templates/package-readme.md`"                                                                   | [OK]   | Unchanged.                                                                      |
| B6     | "### B6 · GitHub issue forms"                                                                                   | [OK]   | Unchanged; YAML parse passes.                                                   |
| B7     | "### B7 · `docs/README.md` and pointers (documentation task, last)"                                             | [OK]   | Link check with code removed: files=22 links=35 missing=0 (finding 4 resolved). |
| B8     | "### B8 · Constitution amendments"                                                                              | [OK]   | Unchanged since cycle 2.                                                        |
| B9     | "### B9 · Frontmatter and findability"                                                                          | [OK]   | Unchanged.                                                                      |
| B10    | "### B10 · Quality gates in configuration"                                                                      | [OK]   | Configuration unchanged; per E1.                                                |
| B11    | "### B11 · Security"                                                                                            | [OK]   | Unchanged since cycle 2.                                                        |
| A1–A12 | "A1 · New rule 13" to "A12 · New rule 20, security, and sections 2, 4 and 7"                                    | [OK]   | Unchanged since cycle 2.                                                        |
| F      | "A statement that contradicts `CLAUDE.md` (after the B7 edit) or the constitution (after B8) fails the change." | [OK]   | No product file changed in the delta.                                           |

### Can fix (does not block)

#### 3. Boundary rule rejects a same-workspace import through a folder named `packages` or `apps` · `biome.json:34`

```json
34								"group": ["**/packages/**", "**/apps/**"],  <-- here
```

- Effect: As in cycles 1 and 2. `docs/architecture.md` states the rejection and forbids these folder names inside a workspace.
- Proof: cycle 2 throwaway run, `./packages/x.ts` -> exit 1 `noRestrictedImports`; `biome.json` unchanged since then (`git diff --stat` of the delta outside `docs/specs/` is empty).
- Fix: Issue #10 (open) narrows the pattern once a boundary check script exists.

### Checked

- settings: small-diff=50/3 (default) · ci-local-minutes=15 (default) · comparable-places=3 (default) · reviewer-router=ask (default)
- `git rev-parse HEAD` -> 04fe20e7372a9d04de0d0e20934fddd74d9966bb; `git merge-base HEAD origin/main` -> f1f324033a9db3e9259c1e1f6ced814dc5e6f057
- `git diff --stat e8eb2fb..HEAD` -> `log.md`, `review.md` (cycle 2, additions only), `tasks/05-review-cycle-1-fixes.md` (one note and changes 4 to 6)
- Control for the link script: the same script on a `git archive` of e8eb2fb876ec00c38c50a478e7f0c707d60b9ad8 -> `files=22 links=35 missing=4`, the four targets of finding 4. The false positive from cycle 2 in `review.md` no longer appears.
- 0 suspicions without proof discarded

### Not checked

- Mermaid diagram in `docs/architecture.md`: unchanged, no renderer in the environment.
- Private vulnerability reporting in the repository settings: manual step of the owner, outside the branch.

### Re-review (e8eb2fb876ec00c38c50a478e7f0c707d60b9ad8..04fe20e7372a9d04de0d0e20934fddd74d9966bb)

| Finding                                                                                      | Status          | Proof                                                                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Architecture document claims every relative cross-workspace import fails                  | [RESOLVED]      | Delta outside `docs/specs/` is empty; the cycle 2 proof stands.                                                                                                                                                                                                                                                                     |
| 2. Section 8 Reason cells for A3 and A6 misstate their amendments                            | [RESOLVED]      | Delta outside `docs/specs/` is empty; the cycle 2 proof stands.                                                                                                                                                                                                                                                                     |
| 3. Boundary rule rejects a same-workspace import through a folder named `packages` or `apps` | [OPEN], can fix | `biome.json` unchanged; tracked in issue #10.                                                                                                                                                                                                                                                                                       |
| 4. Task record adds four relative links that do not resolve                                  | [RESOLVED]      | Link script at head -> `files=22 links=35 missing=0`; at e8eb2fb876ec00c38c50a478e7f0c707d60b9ad8 -> `missing=4`, all in `tasks/05-review-cycle-1-fixes.md`. The task file now links `../../../security.md`, `../../../code-conventions.md` and `../../../../SECURITY.md`, which resolve from `docs/specs/004-project-docs/tasks/`. |

New from the fixes: nothing.

### Models and effort

| Role                                                      | Model (runtime-verified)                                                                 | Effort  | Family    |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------- | --------- |
| Correctness reviewer (re-review, head gates, this report) | requested `opus`, effective Opus 5.5 (self-reported; the surface returns no model field) | unknown | Anthropic |
| Comprehension reviewer                                    | separate, appended by the main session                                                   | —       | —         |

Cross-family rule: NOT MET. All authors and reviewers of change 004 are Anthropic models.
Round 3 · Base f1f324033a9db3e9259c1e1f6ced814dc5e6f057

Routes of the blocking findings (constitution rule 17): none. Finding 3 is a can-fix and its follow-up issue is #10.

### VERDICT: APPROVE WITH SUGGESTIONS

Blocking: none
Next: Merge allowed. 1 can-fix finding is already a follow-up issue (#10).

approve with suggestions
