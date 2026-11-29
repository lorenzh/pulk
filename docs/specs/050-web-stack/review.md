# Branch review — 050-web-stack

## Cycle 1

Reviewed state: `470e20a` plus the uncommitted implementation of task 01 (blobs in the Verify log of `task.md`); committed afterwards as the task commit with no change to the reviewed files
Base (merge-base): `dcc62832ed4a9b561c9620821f93f5778b6c1bd5`
CI run belongs to: none yet; the pull request is a draft (K7). The task commit is checked after ready (criterion 8).

Lane: one task (minor). This report is the task review of the one-task verifier; the cold branch review of rule 17 appends its own cycle report.

### One Minute

**approve.** `docs/tech-stack.md` carries every cell of Appendix A verbatim, in the approved order, with the keyword swap of P10; the styling row of change 049 is byte-identical to BASE. `docs/architecture.md` has Appendix B's sentence and no longer the open point on UI texts; `CLAUDE.md` changes only the clause of Appendix C. ADRs 0006 and 0007 are unchanged since their acceptance at `ba05adc`, and ADR 0007's sentence on ADR 0005 matches the accepted wording. No Vite, TanStack Router or Storybook remains as a choice outside the founding-decision row that ADR 0007 replaces.

- Findings: 0 needs fix · 0 should fix · 0 can fix · 0 legacy
- CI: none on the draft (K7); local gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 9, 12–15, 17, 18, sections 4, 6 and 7), the contract `docs/specs/050-web-stack/task.md`, ADRs 0005 (accepted, `origin/048-domain-packages`), 0006 and 0007
- Security: no trust boundary (rule 20); no local path or e-mail in a repository file
- Criteria: 7 of 8 checked [OK]; criterion 8 pending after ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), one-task verifier
- Cross-family rule NOT MET: author and reviewer are both Anthropic models (no other family in this lane)

### CI result

No CI run: the pull request is a draft (K7). Local gates at the working tree:

| Gate                                                | Result | Output                                                     |
| --------------------------------------------------- | ------ | ---------------------------------------------------------- |
| `bun run fix`                                       | [OK]   | "No fixes applied"; `git diff` byte-equal before and after |
| `bun run check`                                     | [OK]   | exit 0, "Checked 163 files", boundaries ok                 |
| `bun run typecheck`                                 | [OK]   | exit 0                                                     |
| `bun test`                                          | [OK]   | exit 0, 125 pass, 0 fail, 13 files                         |
| `bunx lefthook run pre-push --force`                | [OK]   | exit 0, typecheck, test and boundaries                     |
| `./node_modules/.bin/lefthook run pre-push --force` | [OK]   | exit 0                                                     |

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                           | Status  | Evidence                                                                                                              |
| --- | --------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------- |
| 1   | Trials and rule-13 facts recorded                                     | [OK]    | loop prints `1` for all 10 packages; the named rows carry numbers; the section is the approved text                   |
| 2   | Appendix A verbatim; only the row of A 10 names Vite; scoped diff     | [OK]    | 18 cells and the three texts of A 9 `grep -F`; one grep hit at `:164`; four hunks; styling row unchanged (note below) |
| 3   | Architecture: sentence added, open point removed, RPC point untouched | [OK]    | grep exit 1; sentence found once; two hunks; `hono/client` absent from `docs/tech-stack.md`                           |
| 4   | ADRs accepted with frontmatter; CLAUDE.md sentence                    | [OK]    | 4 tags, 9 keywords each; "0005" twice, no link; Appendix C clause found; "built with Vite" grep exit 1                |
| 5   | Only allowed files; no package change; no workspace                   | [OK]    | five files plus the change folder; `package.json` and `bun.lock` unchanged; `ls apps/web packages/ui` exit 2          |
| 6   | Links and privacy                                                     | [OK]    | 33 relative links, 0 bad; both local-path greps exit 1; frontmatter as P10                                            |
| 7   | Gates                                                                 | [OK]    | see CI result                                                                                                         |
| 8   | `ci` success after ready; comments on #34 and #49                     | pending | observed at delivery (K7)                                                                                             |

Criterion note (2): `git diff BASE -- docs/tech-stack.md | grep -c "shadcn/ui theme"` prints `1`. The line is unchanged context of the hunk that inserts "UI building blocks" right after the styling section, as Appendix A 6 places it; `git diff -U0 BASE -- docs/tech-stack.md | grep -c "^[-+].*shadcn/ui theme"` prints `0`, and the styling row and its table header are byte-identical to BASE. The intent of the check, an unchanged styling row, holds.

### Findings

None.

### Checked

- The approved contract is intact: `git diff 28b61ee ba05adc` of `task.md` changes only the gate fields, and the implementation only appended the Observation record; ADRs unchanged since `ba05adc`.
- Change 049's merged text agrees with the 050 rows: the styling row (`hx-` components as reference), the Web section of `docs/code-conventions.md` (typed variant props, `cn(…)` class helpers, one small store per concern, tests by role) and `biome.json` (no rule or override for Vite, Storybook stories or a route generator).
- ADR 0007 replaces exactly the words "with TanStack Router" that the accepted ADR 0005 uses in its Consequences.
- `origin/main` moved to `f1d9c8d` (change 048 merged) after the branch's merge. The implementation conflicts with it in `CLAUDE.md`, `docs/architecture.md` and `docs/tech-stack.md` (`git merge-tree`), and `origin/main` still lists the open point on UI texts. The contract's Overlap clause assigns the merge to this branch; criteria 2 to 7 are rechecked after it. Not a finding against the task.
- The Observation record names BASE `a25b236` and 159 files; it predates the merge of `470e20a`. The verifier's own runs replace it.

### Not checked

- Criterion 8 (CI after ready, the comments on #34 and #49).
- The rule-13 facts against the npm registry today; they were checked at Spec approval and are re-checked by each installing change (decision 7).

### Models and effort

| Role               | Model                                       | Family    | Effort    |
| ------------------ | ------------------------------------------- | --------- | --------- |
| Implementer        | Opus 5.5 (`claude-opus-5-5`, per record)    | Anthropic | inherited |
| Verifier, reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported) | Anthropic | inherited |

Cross-family rule NOT MET (Anthropic only).

### VERDICT: APPROVE

approve

## Branch review, cycle 1

Reviewed commit: `57f5ef35cf608f44d74cbd320d5ace7d6107775d` (`050-web-stack`, 2026-11-29)
Base (merge-base): `f1d9c8d8b1ec917546351cf8dcca582693b0c929` (`git merge-base HEAD origin/main` after `git fetch origin main`; `origin/main` is the same commit)
CI run belongs to: `57f5ef35cf608f44d74cbd320d5ace7d6107775d` SAME, but both runs are `skipped` (draft, K7)

Cold branch review of rule 17, after the merge of `origin/main` (change 048, ADR 0005) at `57f5ef3`. The task review above checked `0615cde` against BASE `dcc6283`; criteria 1 to 7 are re-run here against the new BASE `f1d9c8d`.

### One Minute

**fix first.** The merge kept both sides: against the new BASE, `docs/tech-stack.md`, `docs/architecture.md` and `CLAUDE.md` differ only by the 050 text of Appendices A to C, and 048's rows and sentences are intact. ADR 0005 is unchanged, ADRs 0006 and 0007 are unchanged since `ba05adc`. The documentation index `docs/README.md` has no line for ADRs 0006 and 0007 (rule 12). A test that renders a Paraglide message fails `bun test` on the repository's coverage threshold, and no document names the exclusion.

- Findings: 0 needs fix · 1 should fix · 1 can fix
- CI: GitHub Actions, runs 46274745703 (`CI`) and 46274745737 (`Audit`), both `skipped` on the draft; local gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (rules 12, 14, 15, 17, 18), `docs/README.md`, `docs/code-conventions.md`, `docs/architecture.md`, `bunfig.toml`, `tsconfig.json`, `.github/workflows/`, the contract `task.md`, ADRs 0005, 0006, 0007
- Security: no trust boundary touched (rule 20); no local path in a changed file
- Criteria: 7 of 8 [OK]; criterion 8 pending after ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), cold branch reviewer
- Not checked: criterion 8; the CI jobs on GitHub (draft)

### CI result

Source: GitHub Actions · runs 46274745703 and 46274745737 · commit `57f5ef35cf608f44d74cbd320d5ace7d6107775d` · `skipped` (draft). Local run at the clean head:

| Job                                  | Result | Duration                                         |
| ------------------------------------ | ------ | ------------------------------------------------ |
| `bun run check`                      | [OK]   | 172 files, boundaries ok (2 workspaces)          |
| `bun run typecheck`                  | [OK]   | exit 0                                           |
| `bun test`                           | [OK]   | 125 pass, 0 fail, 13 files, 1.85 s               |
| `bunx lefthook run pre-push --force` | [OK]   | typecheck, test, boundaries, 2.30 s              |
| `bun audit`                          | [OK]   | "No vulnerabilities found (checked 50 packages)" |
| `bun run fix`                        | [OK]   | "No fixes applied"; `git status` empty after     |

Reports: none on the draft.

### Acceptance criteria

BASE is `f1d9c8d8b1ec917546351cf8dcca582693b0c929`.

| #   | Criterion (short form; verbatim in task.md)                           | Status  | Evidence                                                                                                                                                                                                                             |
| --- | --------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Trials and rule-13 facts recorded                                     | [OK]    | loop prints `1` for all 10 packages; named rows 3/2/1/1/2/2                                                                                                                                                                          |
| 2   | Appendix A verbatim; only the row of A 10 names Vite; scoped diff     | [OK]    | all 21 cells of A 1–10 found verbatim (scratch script); grep hit only `:164`; `git diff -w BASE` four hunks (keyword, two section groups, founding decisions); shadcn count `1` as context, `-U0` count `0` (as in the task review)  |
| 3   | Architecture: sentence added, open point removed, RPC point untouched | [OK]    | open-point grep exit 1; `git diff -w BASE` two hunks, the sentence appended to 048's `composeWeb` line and the removed point; the RPC point with rule 9 of ADR 0005 unchanged; `hono/client` grep exit 1                             |
| 4   | ADRs accepted with frontmatter; CLAUDE.md sentence                    | [OK]    | both `accepted`, 4 tags, 9 keywords; `0005` twice, no link; the words "with TanStack Router" stand in ADR 0005:167; `git diff --quiet BASE HEAD -- docs/adr/0005-…` exit 0; Appendix C clause present, "built with Vite" grep exit 1 |
| 5   | Only allowed files; no package change; no workspace                   | [OK]    | `CLAUDE.md`, both ADRs, `docs/architecture.md`, `docs/tech-stack.md`; `package.json` and `bun.lock` diff 0 bytes; `ls apps/web packages/ui` exit 2                                                                                   |
| 6   | Links and privacy                                                     | [OK]    | 43 relative links in the changed files and the change folder, 0 bad; both local-path greps exit 1                                                                                                                                    |
| 7   | Gates                                                                 | [OK]    | see CI result                                                                                                                                                                                                                        |
| 8   | `ci` success after ready; comments on #34 and #49                     | pending | observed at delivery (K7)                                                                                                                                                                                                            |

Merge resolution: the added lines of `git diff -U0 dcc6283 0615cde` and of `git diff -U0 BASE HEAD` (whitespace squeezed, sorted) differ only in 048's founding-decision row "Domain packages around a layered kernel" replacing "Fine package cut" and in 048's wording of the `apps/web` Responsibility line; `CLAUDE.md` keeps 048's domain-packages bullet and changes only the Appendix C clause. No Vite, TanStack Router or Storybook remains as a current choice (`git grep` outside `docs/specs`, ADR 0006 and 0007: ADR 0005:167, the words ADR 0007 replaces, and the founding-decision row of A 10); `bun.lock` and `package.json` name no Vite.

### Should fix (blocks)

#### 1. The documentation index has no line for ADRs 0006 and 0007 · `docs/README.md:34`

```markdown
33 - [adr/0004-check-boundaries-with-a-script.md](adr/0004-check-boundaries-with-a-script.md): the script that checks …
34 - [adr/0005-cut-workspaces-by-domain.md](adr/0005-cut-workspaces-by-domain.md): the hub and web libraries cut by domain … <-- here
35 - [templates/](templates/): the templates.
```

- Effect: The index states "one line for every document under docs" (`docs/README.md:4`). Two new ADRs are missing from it. Rule 12 (`docs/CONSTITUTION.md:62`) requires the change to update `docs/` where it made it incomplete.
- Proof: `grep -c "adr/000[67]" docs/README.md` -> `0`, while `ls docs/adr` lists both files. Control: `grep -c "adr/0005-cut-workspaces-by-domain.md" docs/README.md` -> `2`; changes 009, 010 and 048 each added their ADR's index line.
- Fix: Add one index line each for ADR 0006 and ADR 0007 after the line of 0005, with an execution decision that adds `docs/README.md` to the task's surface.

### Can fix (does not block)

#### 2. Generated Paraglide code fails the coverage threshold of `bun test` · `docs/adr/0006-ui-texts-with-paraglide.md:34`

```markdown
34 - **Generated code is not committed.** … So `tsc`, `bun test` and the bundler always see the compiled code; … <-- here
```

- Effect: `bunfig.toml` holds every loaded file at 80 % (`docs/code-conventions.md:98`). The compiled `runtime.js` reaches 16.63 % lines, so `bun test` exits 1. `docs/code-conventions.md:20` names only the Biome ignore for generated files.
- Proof: scratch workspace with `@inlang/paraglide-js` 3.2.2, the repository's `[test]` coverage settings and one test of `m.hello()` -> `1 pass, 0 fail`, `src/paraglide/runtime.js 12.16 % funcs, 16.63 % lines`, exit 1. Control: the same with `coveragePathIgnorePatterns = ["src/paraglide/**"]` -> exit 0; `tsc --noEmit` with the root `tsconfig.json` options -> exit 0.
- Fix: Name the coverage exclusion of `src/paraglide/` next to the Biome ignore in `docs/code-conventions.md`, or in the follow-up for the first workspace with messages.

### Checked

- `git diff --quiet 0615cde HEAD -- docs/adr/0006-… docs/adr/0007-…` -> exit 0; `git diff --quiet ba05adc HEAD -- (both)` -> exit 0
- ADR 0007's trial numbers (608 / 1,586 ms, 989 / 2,220 ms) match the trial tables of `task.md:132` and `:137`
- `.github/workflows/ci.yml:27` runs `bun install --frozen-lockfile`, so the root `prepare` script that ADR 0006 extends runs in CI
- 3 suspicions without proof discarded

### Not checked

- Criterion 8: observed at delivery after ready (K7)
- The CI jobs on GitHub: skipped on the draft; replaced by the local run above

### Models and effort

| Role                 | Model (runtime-verified)                    | Effort    | Family    |
| -------------------- | ------------------------------------------- | --------- | --------- |
| Implementer          | Opus 5.5 (`claude-opus-5-5`, per record)    | inherited | Anthropic |
| Cold branch reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported) | unknown   | Anthropic |

Cross-family rule NOT MET (Anthropic only).
Round 1 · Base `f1d9c8d8b1ec917546351cf8dcca582693b0c929`

### VERDICT: FIX FIRST

Blocking: finding 1
Next: Fix the blocking findings, then request a re-review of the delta `57f5ef35cf608f44d74cbd320d5ace7d6107775d..HEAD`

fix first

## Branch review, cycle 2

Reviewed state: `8980a0ea13aee72dc58d68725af1593a4be67523` plus the uncommitted fix of the main session (`docs/README.md`, `task.md` E1, `log.md`), committed afterwards with this report and no other change
Base (merge-base): `f1d9c8d8b1ec917546351cf8dcca582693b0c929`
CI run belongs to: none; the pull request is a draft (K7)

### One Minute

**approve with suggestions.** Finding 1 is resolved: execution decision E1 adds `docs/README.md` to the task's surface, and the index has one line each for ADRs 0006 and 0007 in the form of the existing ADR lines. Finding 2 stays open as a can-fix and becomes a follow-up issue at delivery. The delta since `8980a0e` touches only `docs/README.md`, `task.md` and `log.md`.

- Findings: 0 needs fix · 0 should fix · 1 can fix (finding 2, open)
- CI: none on the draft; local gates green
- Criteria: 1–7 [OK] (5 and 6 as amended by E1); 8 pending after ready
- Reviewed by: Opus 5.5 (`claude-opus-5-5`, self-reported), cold branch reviewer
- Not checked: criterion 8; the CI jobs on GitHub (draft)

### Re-review (`8980a0ea13aee72dc58d68725af1593a4be67523`..fix)

| Finding                                           | Status     | Proof                                                                                                                                                                                                                                                                                        |
| ------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. No index line for ADRs 0006 and 0007           | [RESOLVED] | `grep -c "adr/000[67]" docs/README.md` -> `2`; both lines sit after 0005 as `  - [adr/<file>](adr/<file>): <summary>.`, like 0001–0005; `git diff -w BASE -- docs/README.md` adds only these two lines; E1 in `task.md` records the surface change with its reason and impact on criterion 5 |
| 2. Paraglide runtime under the coverage threshold | [OPEN]     | unchanged; can fix, follow-up issue at delivery                                                                                                                                                                                                                                              |

New from the fixes: nothing.

### Checked

- `git status --short` against `8980a0e`: only `docs/README.md`, `docs/specs/050-web-stack/task.md`, `docs/specs/050-web-stack/log.md`
- Criterion 5 with E1: `git diff --name-only BASE -- . ':!docs/specs/050-web-stack'` -> `CLAUDE.md`, `docs/README.md`, both ADRs, `docs/architecture.md`, `docs/tech-stack.md`; `package.json` and `bun.lock` diff 0 bytes; `ls apps/web packages/ui` exit 2
- Criterion 6: 69 relative links in `docs/README.md`, the changed documents and the change folder, 0 bad; both local-path greps exit 1
- `bun run fix` -> "No fixes applied", `git diff` `cmp`-equal before and after; `bun run check` exit 0 (172 files, boundaries ok); `bun run typecheck` exit 0; `bun test` exit 0 (125 pass, 0 fail); `bunx lefthook run pre-push --force` exit 0; `bun audit` exit 0 ("No vulnerabilities found")

### Not checked

- Criterion 8: observed at delivery after ready (K7)

### Models and effort

| Role                 | Model (runtime-verified)                    | Effort  | Family    |
| -------------------- | ------------------------------------------- | ------- | --------- |
| Cold branch reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported) | unknown | Anthropic |

Cross-family rule NOT MET (Anthropic only).
Round 2 · Base `f1d9c8d8b1ec917546351cf8dcca582693b0c929`

### VERDICT: APPROVE WITH SUGGESTIONS

Blocking: none
Next: Merge allowed. 1 can-fix finding may become a follow-up issue.

approve with suggestions
