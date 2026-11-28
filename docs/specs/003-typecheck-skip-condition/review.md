# Review: Fix the condition that skips the typecheck

## Cycle 1

Reviewed commit: 2af9f41d527f5a5d9da3a61c6259f0ad94f55995 (003-typecheck-skip-condition, 2026-11-28)
Base (merge-base): 44cb59e5f635e590a9d5dd6370e5138ee548c513
CI run belongs to: 2af9f41d527f5a5d9da3a61c6259f0ad94f55995 SAME

Lane: one task (minor). The task verifier answers comprehension and correctness and owns the head gates (constitution rule 17, skill `lorenzh:reviewing-changes`). The hosted proof of criterion 4 used two throwaway pull requests that are closed and whose branches are deleted.

settings: small-diff=50/3 (default)
settings: ci-local-minutes=15 (default)
settings: comparable-places=3 (default)
settings: reviewer-router=ask (default)

### One Minute

**approve with suggestions.** The branch delivers the contract: `lefthook.yml` and `ci.yml` carry the same pathspec, which names `apps` and `packages` with `.ts`, `.tsx`, `.mts` and `.cts`; the four documents state that condition; the hosted proof shows a red `typecheck` step for a broken `.mts` file and a skip for a root `.ts` file.

- Findings: 0 needs fix · 0 should fix · 0 can fix · 1 legacy
- CI: GitHub Actions, CI run 46188152474 and Audit run 46188152470, both success
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (sections 3, 4, 6, 8), `docs/ci.md`, `biome.json` through `bun run check`, `tsconfig.json`, the contract `docs/specs/003-typecheck-skip-condition/task.md`
- Security: no trust boundary is touched; the change makes a gate stricter for `.mts` and `.cts` files
- Criteria: 10 of 10 [OK]
- Reviewed by: Opus 5.5 (one-task verifier)
- Not checked: a symlink and a workspace with its own `tsconfig` (contract: not tested)

### CI result

Source: GitHub Actions · runs 46188152474 (CI) and 46188152470 (Audit), event `pull_request` · commit 2af9f41d527f5a5d9da3a61c6259f0ad94f55995 · success

| Job                                                 | Result | Duration |
| --------------------------------------------------- | ------ | -------- |
| ci (steps `check`, `typecheck`, `test` all success) | [OK]   | 6s       |
| audit                                               | [OK]   | 8s       |

Reports: `gh pr checks 23` shows `ci pass`, `audit pass`; no test or coverage report exists (no package yet).

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                                                                           | Status | Evidence                                                                                                                                                                                                                                                                                                                                                                 |
| --- | --------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `lefthook.yml`: only the condition line and its comment change; the real hook gives the expected result per case      | [OK]   | throwaway copy, `bunx lefthook run pre-push --force`: none exit 0 (skip), A exit 1, B exit 0 (skip), C exit 0 (skip), nested `b.ts` exit 0 (ran), `.cts` with error exit 1; parsed old and new files equal after removing `skip`                                                                                                                                         |
| 2   | `ci.yml`: only comment, condition and message change; same pathspec as the hook; the step's code agrees with the hook | [OK]   | `git diff -U0` shows only those lines; parsed workflows equal after removing `run` of `typecheck`; pathspecs `cmp`-equal; the `run:` block from the parsed YAML with `bash -e` gives the same exit codes as the hook for every case                                                                                                                                      |
| 3   | The pathspec equals `include` of `tsconfig.json`                                                                      | [OK]   | `bun -e` prints `["apps","packages"]`; 8 pathspec entries, 2 directories × 4 extensions                                                                                                                                                                                                                                                                                  |
| 4   | Hosted proof with two throwaway pull requests; cleanup                                                                | [OK]   | #24 (`.mts`): CI run 46188200537, job `ci` failure, `check` success, `typecheck` failure (TS2322 in `packages/x/src/proof.mts`), `test` success. #25 (root `.ts`): CI run 46188207277, job `ci` success, `typecheck` success with the P2 skip message. Both closed `merged=false`; `git ls-remote --heads origin` lists only `main` and the change branch; only #23 open |
| 5   | `docs/ci.md` states the condition as P3; frontmatter unchanged; findable                                              | [OK]   | lines 48, 54 and 70; hunks start at line 45; `query -t quality-gates` and `query -k "github actions"` return `docs/ci.md`                                                                                                                                                                                                                                                |
| 6   | `CLAUDE.md` line 40 and constitution section 4 as P4 and P5; one K5 row; every hunk maps                              | [OK]   | `grep -cF` 1 hit each; word diff: the P5 sentence and the K5 row only                                                                                                                                                                                                                                                                                                    |
| 7   | No document outside `docs/specs/` states the old condition                                                            | [OK]   | the contract grep hits only `docs/code-conventions.md:28` (imports)                                                                                                                                                                                                                                                                                                      |
| 8   | `bun run fix` no change, `bun run check` 0, hook 0 in the worktree, links resolve                                     | [OK]   | `git diff` byte-equal before and after `bun run fix`; check exit 0; hook exit 0; five links resolve                                                                                                                                                                                                                                                                      |
| 9   | Outside the change folder only the five files changed                                                                 | [OK]   | `git diff --name-status 44cb59e5f635e590a9d5dd6370e5138ee548c513 HEAD` without the change folder: the five `M` paths                                                                                                                                                                                                                                                     |
| 10  | After the push, the job `ci` of the head commit is `success`                                                          | [OK]   | CI run 46188152474 at 2af9f41d527f5a5d9da3a61c6259f0ad94f55995, job `ci` success (`gh run view --json jobs`)                                                                                                                                                                                                                                                             |

### Legacy in the surroundings (never blocks)

#### 1. A TypeScript file only in a dot-directory makes the typecheck fail with TS18003 · `lefthook.yml:15`, `.github/workflows/ci.yml:34`

```yaml
15	        - run: test -z "$(git ls-files 'apps/*.ts' 'apps/*.tsx' 'apps/*.mts' 'apps/*.cts' 'packages/*.ts' 'packages/*.tsx' 'packages/*.mts' 'packages/*.cts')" <-- here
```

- Effect: `tsc` skips directories whose names start with a dot. Git matches them. A tree whose only TypeScript file is `packages/x/.cache/h.ts` fails. The old condition had the same defect.
- Proof: throwaway copy, only `packages/x/.cache/h.ts` tracked: the step's `run:` block with `bash -e` -> exit 2, TS18003; `bunx lefthook run pre-push --force` -> exit 1. Control: only `packages/x/src/b.ts` tracked -> exit 0.
- Fix: Record it as an accepted limit, like the `node_modules` case, or exclude dot-directories in the pathspec.

### Checked

- Comprehension: from the diff and the criteria alone, the branch replaces the skip pathspec in `lefthook.yml` and in the `typecheck` step of `ci.yml` with one that names `apps` and `packages` and four extensions, rewrites the comments to say the condition follows `include`, and updates `docs/ci.md`, `CLAUDE.md` and constitution section 4 with a K5 row. Every criterion maps to a visible hunk or a recorded run. Verdict: clear.
- Correctness: the five files agree: both conditions are `cmp`-equal; `docs/ci.md` lines 48, 54 and 70, `CLAUDE.md:40` and `docs/CONSTITUTION.md:86` name the same directories and extensions. No other sentence outside `docs/specs/` is false after the change: `docs/tech-stack.md:38` ("`pre-push` runs the typecheck and the tests"), `CLAUDE.md:26` and constitution line 97 ("no TypeScript file", about runs by hand) stay true.
- Hosted proof: see criterion 4; the `.mts` file was red and the root `.ts` file skipped, as the contract expects.
- `bun audit` -> exit 0, no vulnerabilities (48 packages)
- `bunx lefthook run pre-push --force` -> exit 0 (typecheck skipped by condition, test passes with no tests)
- `bun run check` -> exit 0 (61 files)
- `bun run typecheck` -> exit 2, TS18003 (known-red, baseline)
- `bun test` -> exit 1, 0 test files (known-red, baseline)
- A scan for private names and a grep for home-directory paths over the diff -> no hit
- 4 suspicions without proof discarded

### Not checked

- A symlink and a workspace with its own `tsconfig`: listed as not tested in the contract.

### Models and effort

| Role                                                                                       | Model (runtime-verified)                    | Effort             | Family    |
| ------------------------------------------------------------------------------------------ | ------------------------------------------- | ------------------ | --------- |
| One-task verifier (comprehension, correctness, head gates, hosted proof); requested `opus` | Opus 5.5 (`claude-opus-5-5`), self-reported | inherited, unknown | Anthropic |

Cross-family rule: NOT MET (all workers are Anthropic models; author, challenger, implementer and verifier are separate contexts)
Round 1 · Base 44cb59e5f635e590a9d5dd6370e5138ee548c513

### VERDICT: APPROVE WITH SUGGESTIONS

Blocking: none
Next: Merge allowed. 0 can-fix findings; 1 legacy item may become a follow-up issue.

approve with suggestions
