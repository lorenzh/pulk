# Branch review: 047-design-system-components

## Cycle 1

# Review: Design system components of the screens (#47)

Reviewed commit: ca36aaa69082ded6a9a6fda944f6e93f0462407b (ccr-9773bbea-czu6mt, 2026-11-29)
Base (merge-base): 447c5d02f962e9e5a480cdb6925470f65a67c953
CI run belongs to: ca36aaa69082ded6a9a6fda944f6e93f0462407b SAME (runs skipped: draft PR)

### One Minute

**fix first.** Criteria 1–14 hold on the head commit and on the artifact copies. Three record gaps block: the decision record, two lists that criteria 3 and 8 require in the task 03 record, and a main-session fix in task 04.

- Findings: 0 needs fix · 3 should fix · 0 can fix
- CI: GitHub Actions, runs 46308347949 (CI) and 46308347893 (Audit), skipped (draft); local gates green
- Rules read: CLAUDE.md, docs/CONSTITUTION.md (rules 12, 16, 17, 19, 20, section 7), docs/code-conventions.md, biome.json via `bun run check`, approved spec at f1c20a8, plan.md (Branch review, E1–E18)
- Security: no trust boundary of docs/security.md touched (design files, exporter class translation, docs); rule 20 review not required
- Criteria: 14 of 15 proven [OK]; 15 pending at delivery
- Reviewed by: Opus 5.5 (fallback for Fable 5.2), cold
- Not checked: CI job `ci` (draft), the skill's publish recipe against the live Artifact tool

### CI result

Source: GitHub Actions · runs 46308347949, 46308347893 · commit ca36aaa69082ded6a9a6fda944f6e93f0462407b · skipped

| Job   | Result    | Duration     |
| ----- | --------- | ------------ |
| CI    | [SKIPPED] | – (draft PR) |
| Audit | [SKIPPED] | – (draft PR) |

Reports: local run on a `git archive` copy of the head commit (`bun install --frozen-lockfile`): `bun run fix` "Checked 184 files … No fixes applied", `git status` empty; `bun run check` exit 0 (`boundaries: ok (2 workspaces, 37 files)`); `bun run typecheck` exit 0; `bun test` 126 pass, 0 fail, 13 files.

### Acceptance criteria

`<…>` folders as named in the spec; outputs in the reviewer's scratch folder `c047/review/`. Renders made by the exporter at the head commit (339 runs, `xargs -P 8`).

| #   | Criterion (verbatim)                                                                                                                                                                                                                                                      | Status          | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Design System artifact. `<ds31>/project/components/bundle.css` defines every class that B1.2 and B1.3 call new. The guides of the three new components exist with `README.md` and `preview.html`. `<ds31>/project/tokens.json` differs from version 30 exactly in T1–T3 … | [OK]            | Loop over `<checks>/new-classes.txt` (73 classes) with `grep -E "\.$c([^a-zA-Z0-9_-]\|$)"` → `undefined=0`; EmptyState, KeyboardShortcuts, Menu each list `README.md preview.html`; `tokens_diff.py <ds30> <ds31>` prints 7 lines, only `heading`, `label`, `mono-sm` (T1–T3)                                                                                                                                                                                                                                                                                                                                                 |
| 2   | Inline check, design-system elements. `check_inline.py … ` reports `violations 0`, and every pattern of table I is accounted for …                                                                                                                                        | [OK]            | `violations 0 patterns 0`; every `hx-` target named in table I is on an element of `<screens-new>`; the one exception, I38 `hx-conn`, is a "dropped" row reached by the class map (`st-conn`)                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 3   | Table U. `check_u.py …` prints `PASS` … The `--unclassed` total … is lower than 11,952, and the task record lists the remaining patterns with their counts for the follow-up issue.                                                                                       | [MISSING]       | `PASS`; `--unclassed`: `violations 2389 patterns 90`. The list is not in the task record, see finding 2                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 4   | Stylesheets and tokens in the screens.                                                                                                                                                                                                                                    | [OK]            | no `ds/horst`; three `cmp` pass (bundle.css, tokens.json, `tokens-css` vs tokens.css); both `grep -L` list 0 files; `--ring\|--sidebar-ring` and `data-dev=` non-zero counts: 0 files                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 5   | Scripts and elements.                                                                                                                                                                                                                                                     | [OK]            | `style="{{cmd.style\|style="{{r.style` 0 files (control `<snapshot>`: 219); `background: var(--accent)` 0 files (control `<snapshot>`: 339); `<span class="hx-code-inline` non-zero: 0 files                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 6   | Renders.                                                                                                                                                                                                                                                                  | [OK]            | 339 exit 0; 78 `.err` lines, every line in the baseline `.err` (`new=0`); no class twice in any `class` attribute; `data-dev=` in 0 renders; `copy` differs only in `signup-{desktop,mobile,tablet}-avatar`, one random label line (R1 exception of E18)                                                                                                                                                                                                                                                                                                                                                                      |
| 7   | Computed check. `… computed.ts <renders> <checks>/k.json` prints `failed 0` for all 100 checks …                                                                                                                                                                          | [OK]            | with `k-e18.json` (E18): `checks 100, failed 0`, exit 0, no substitution; original `k.json`: `failed 4` (K8 ×2, K25, K45), exactly the rows E18 moves                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 8   | Local CSS and live screens.                                                                                                                                                                                                                                               | [OK]            | `presence.json`: `[] []`; no `.hx-root` entry; `.st-body`, `.lg-link`, `.sh-head`, both tablet `.st-nav .hx-sidebar-item` rules `same`; 22 non-same entries, each equal to the audit's entry (status and diff). `live.ts` before (`<snapshot>`) and after (`<screens-new>`), `live_diff.py … expected-e18.json`: `differences 0`, exit 0 (ring check on); with `expected.json`: `differences 370`. `touch.ts`: `rows 0, elements 0`. The record does not list the notation-only entries, see finding 2                                                                                                                        |
| 9   | Repository copies.                                                                                                                                                                                                                                                        | [OK]            | both `cmp` pass; `tokens-css … \| cmp - docs/design/tokens.css` passes; `git diff --quiet BASE -- docs/design/tokens.css` exit 0                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 10  | Class map.                                                                                                                                                                                                                                                                | [OK]            | `"ch-ctx-s": "hx-composer-ctx hx-composer-ctx--inline"`, comment "version 31"; `bun test packages/design-export` 56 pass, 0 fail; record quotes the digest failure; new render case run against `classes.ts` of the base: `(fail) … writes each class once …` with `hx-dl hx-dl--end hx-dl`, passes at head                                                                                                                                                                                                                                                                                                                   |
| 11  | `docs/design-system.md`.                                                                                                                                                                                                                                                  | [OK]            | 73 of 73 new classes found with `grep -qF`; EmptyState (1149), KeyboardShortcuts (1295), Menu (1404) in alphabetical order; touch subsection holds G1, hit areas, X1, X6, X7, cascade order; type table `label` 400, `heading` 15px/20px, `mono-sm` 16px; Dialog names `hx-btn--outline` and `hx-shell-layer`; `aside class="hx-sidebar hx-shell-side`; 3 `code.hx-code-inline`, 0 `span.hx-code-inline`; "Nothing needs you" 3×; `style=` only `hx-skel`, `hx-shell-panel`, `hx-meter-fill`, `hx-meter-limit` widths/left and `--pg`; version sentence `1795973506-2e88`; description "36 components", 36 component headings |
| 12  | Documentation (rule 12).                                                                                                                                                                                                                                                  | [OK]            | README "version 31" and once-only sentence; skill step 6 (copy into `ds/pulk/`, list, read, publish, note the version) and step 7; `git grep -n 'horst\|data-dev\b\|version 30\|1795917045-e190' -- docs packages .claude ':!docs/specs'` exit 1                                                                                                                                                                                                                                                                                                                                                                              |
| 13  | Scope.                                                                                                                                                                                                                                                                    | [OK]            | `git diff --name-only BASE -- . ':!docs/specs/047-design-system-components'` lists exactly the nine files; the only `/tmp/\|/home/\|/root/` hits in changed files are the grep patterns in spec.md:626 and two task files; `git grep 'claude-0\|scratchpad/'` in the change folder: nothing                                                                                                                                                                                                                                                                                                                                   |
| 14  | Gates.                                                                                                                                                                                                                                                                    | [OK]            | see CI result, Reports line                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 15  | CI. After the PR is marked ready (K7 of the constitution), the job `ci` of its head commit is `success`; observed at delivery.                                                                                                                                            | [NOT-CHECKABLE] | pending, at delivery; the PR is a draft, runs at ca36aaa69082ded6a9a6fda944f6e93f0462407b skipped                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

### Should fix (blocks)

#### 1. Owner decisions E4, E11, E15, E18 and E17 are not in the spec's decision record · `docs/specs/047-design-system-components/spec.md:766`

```markdown
766 ## Execution decisions
767
768 | # | Decision | Reason | Impact |
769 | --- | -------- | ------ | ------ |
770 | 1 | The branch is `ccr-9773bbea-czu6mt`; … | … | Links in `pr.md`. | <-- here (last line of the file)
```

- Effect: The escalated owner answers live only in plan.md and task records. The PR text names none of them.
- Proof: `sed -n '766,$p' spec.md | grep -cE '^\| +(E?[0-9]+) '` -> `1`; `grep -cE 'E1[78]' spec.md pr.md` -> `0`, `0`. Rule: CONSTITUTION.md:193 "`## Execution decisions` in the spec … visible in the PR. Escalated answers are recorded there with the human as source"; plan.md:62 "The main session records them in `## Execution decisions` of the spec after the plan review accepts them". Control: E17 and E18 are recorded where their Impact column says (tasks/01:194, tasks/03:219, plan.md:82–83).
- Fix: Gap, delivery (main session): copy E1–E18 into the spec's `## Execution decisions` (owner answers with Lorenz Hilpert as source) and list them in pr.md.

#### 2. Task 03 record lacks the lists of criteria 3 and 8 · `docs/specs/047-design-system-components/tasks/03-screens-artifact.md:220`

```markdown
220 - **Criteria before the publish …** 3 `PASS`, unclassed `violations 2389 patterns 90` (snapshot 11,952; patterns with counts for the follow-up issue); … 8 presence `[]` `[]`, the four required local rules `same`, 22 non-same entries all audit notation entries, … <-- here
223 - **Packet notes …** Two pre-existing local-rule differences go beyond notation (`.ch-body` overflow-wrap, `.mg-handle--err code` display): for the follow-up issue.
```

- Effect: The 90 unclassed patterns exist only in a scratch file. Line 220 calls all 22 entries notation-only; line 223 contradicts it.
- Proof: `grep -c "justify-content: center; width: auto" tasks/03-screens-artifact.md` -> `0` (the largest pattern, 219 elements, first line of `check_inline.py --unclassed`); `grep -c "mg-warn-tag\|\.mg-sec\|\.st-seg" tasks/03-screens-artifact.md` -> `0` (three of the 22 entries). Spec criterion 3: "the task record lists the remaining patterns with their counts"; criterion 8: "one of the audit's notation-only entries (listed in the task record)". Control: the same record lists its E18 rows and publish versions.
- Fix: Gap, task 03: add the 90 patterns with counts and the 22 entries with their notation reason; name the two non-notation entries as legacy.

#### 3. Task 04 shipped a main-session edit without a cold re-verification · `docs/specs/047-design-system-components/tasks/04-documentation.md:118`

```markdown
118 - **Verifier finding F1 (fixed by the main session before the commit):** the skill's publish step did not say to read the artifact first, … step 6 now says all three. <-- here
126 | 1 | 1–7 | yes: … | Cold verifier (Opus 5.5); F1 on the skill step's publishing detail, fixed before the commit |
```

- Effect: The committed skill step 6 was written outside a cold context. No verify row covers the text after F1.
- Proof: `grep -n "Verifier finding F1" tasks/04-documentation.md` -> line 118 "fixed by the main session"; Verify log holds one attempt, before the fix. Rules: CONSTITUTION.md:154 "Cold workers challenge, review, implement, and verify."; CONSTITUTION.md:190 "Cold contexts for challenge, reviews, implementation, and verification". Control: tasks 01–03 record winner fix rounds by the winner and a verify row after them.
- Fix: Gap, task 04: record the deviation and a verify row for the final step 6 text (criterion 12 of this review passes on it).

### Checked

- `git diff 447c5d0 HEAD -- packages/` -> `classes.ts` collects into a `Set` (order of first appearance); `render.test.ts` case fails on the base `classes.ts` and passes at head; README example `sh-seg hx-seg` → `hx-seg hx-seg--fill` matches the map (`"sh-seg": "hx-seg hx-seg--fill"`); code-conventions: named exports, `.ts` imports, test next to code, complexity gate green
- `git log --format=%B` of 668f060, 008ae99, 1e69401, ca36aaa -> each names Design System `1795973506-2e88`; 1e69401 and ca36aaa also Screens `1795984361-438f` (CLAUDE.md Design rule)
- `grep` of E17 rules in `docs/design/bundle.css` -> lines 323 and 726, as E17 states
- `diff` of `expected.json` vs `expected-e18.json` -> 5 added rows E7–E11, none removed; `k.json` vs `k-e18.json` -> only K8 ×2, K25, K45 moved to other renders, as E18 states
- Log rows vs records: 126 tests (task 02, 04), 4 failing E18 rows and 370 differences (task 03), `2389 patterns 90`, `rows 0, elements 0`, versions 41–44 -> consistent and reproduced
- `git diff 447c5d0 HEAD -- . ':!docs/specs' | grep '^+'` for names, mails, scratch paths, keys -> only example data already present at the base (`@lorenz` in the Connections example, base line 1394)
- 2 suspicions without proof discarded

### Not checked

- CI job `ci`: the PR is a draft; criterion 15 pending at delivery
- Skill step 6 publish recipe (`file_path` `docs/design/tokens.json` with a `files` map serves no fourth file): needs a live Artifact publish, which this review must not call

### Models and effort

| Role                                          | Model (runtime-verified)                                          | Effort  | Family    |
| --------------------------------------------- | ----------------------------------------------------------------- | ------- | --------- |
| Correctness / branch reviewer (cold, rule 17) | Opus 5.5 (claude-opus-5-5, self-reported), fallback for Fable 5.2 | unknown | Anthropic |

Cross-family rule NOT MET: every permitted worker is an Anthropic model (constitution, Cross-provider review).
Round 1 · Base 447c5d02f962e9e5a480cdb6925470f65a67c953

### VERDICT: FIX FIRST

Blocking: 1 (gap, delivery), 2 (gap, task 03), 3 (gap, task 04)
Next: Fix the blocking findings, then request a re-review of the delta ca36aaa69082ded6a9a6fda944f6e93f0462407b..HEAD

fix first

### Recheck

Delta ca36aaa69082ded6a9a6fda944f6e93f0462407b..49cc252b49f4a2fe959d954306e6a02613341d4a (one commit, records only: `git diff --name-only` lists `pr.md`, `review.md`, `spec.md`, `tasks/03-screens-artifact.md`; working tree clean).

| Finding                    | Status     | Proof                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Decision record         | [RESOLVED] | `sed -n '/^## Execution decisions/,$p' spec.md \| grep -oE '^\| +[E0-9]+ '` -> `1 E1 … E18`; rows E4, E11, E15, E18 each name Lorenz Hilpert (4 of 4); `pr.md` "Execution decisions" lists decision 1, E1–E3/E5–E10/E12–E14/E16, the owner decisions E4, E11, E15, E18 with the source, and E17                                                                                                                                                                |
| 2. Task 03 lists           | [RESOLVED] | `### Criterion 8: the 22 non-same local-CSS entries`: 22 selectors, 20 notation, `.ch-body` and `.mg-handle--err code` beyond notation and pre-existing; equal to the reviewer's `compare.py` output; line 220 now reads "20 are notation only, 2 go beyond notation and predate this change". `### Criterion 3`: the 90 pattern lines with counts are byte-identical to the reviewer's `check_inline.py --unclassed` output (`diff` -> `IDENTICAL`, 90 lines) |
| 3. Task 04 re-verification | [OPEN]     | `git log --oneline ca36aaa..HEAD -- tasks/04-documentation.md` -> nothing; `sed -n '/^## Verify log/,/^## Task review/p' tasks/04-documentation.md` holds only attempt 1 ("F1 … fixed before the commit"); no row 2, no cold verifier on the step-6 text                                                                                                                                                                                                       |

New from the fixes: nothing. Gates at 49cc252b49f4a2fe959d954306e6a02613341d4a on a `git archive HEAD` copy: `bun run fix` "Checked 185 files … No fixes applied", `git status` empty; `bun run check` exit 0 (`boundaries: ok (2 workspaces, 37 files)`); `bun run typecheck` exit 0; `bun test` 126 pass, 0 fail.

Blocking: 3 (gap, task 04)
Next: Add the verify log row 2 of task 04 (cold verifier on the committed step-6 text), then request a re-review of the delta 49cc252b49f4a2fe959d954306e6a02613341d4a..HEAD

fix first

Recheck 2 (49cc252b49f4a2fe959d954306e6a02613341d4a..445a421e3994cd5327c537ee543c5b058a6e2d4d, only `tasks/04-documentation.md` changed): finding 3 [RESOLVED]. Verify log row 2 records a cold verifier (Opus 5.5) on the committed step-6 text after F1, with criteria 3, 5, 6 and 7 met; A1–A4 go to the follow-up issue. `biome check` on the file: no fixes. Nothing blocks. Verdict: approve with suggestions (criterion 15 pending at delivery).
