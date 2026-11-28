# Branch review — 007-license

## Cycle 1

# Review: Add the AGPL-3.0 license

Reviewed commit: 26a29628efd6e976e0891bddb8eae68577c68293 (007-license, 2026-11-28)
Base (merge-base): c1b10f015dac4ecf01eb0014ff65185cd076b78b
CI run belongs to: 26a29628efd6e976e0891bddb8eae68577c68293 SAME

## One Minute

**approve.** The branch adds the unmodified GNU AGPL-3.0 text as `LICENSE` and one `"license": "AGPL-3.0-only"` line to `package.json`; every criterion of the contract is met.

- Findings: 0 needs fix · 0 should fix · 0 can fix
- CI: GitHub Actions, CI run 46131457240 and Audit run 46131457228, success
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (sections 3 to 7), `SECURITY.md`, `biome.json`, `lefthook.yml`, `.github/workflows/ci.yml`, `.github/workflows/audit.yml`, `docs/specs/007-license/task.md` (contract)
- Security: no trust boundary touched (a text file and a metadata field; no code, no dependency)
- Criteria: 7 of 7 `[OK]`
- Reviewed by: Opus 5.5 (one-task verifier, comprehension and correctness)
- Not checked: nothing

## CI result

Source: GitHub Actions · CI run 46131457240, Audit run 46131457228 · commit 26a29628efd6e976e0891bddb8eae68577c68293 · success

| Job                                                      | Result | Duration |
| -------------------------------------------------------- | ------ | -------- |
| ci (steps install, check, typecheck, test all `success`) | [OK]   | 9s       |
| audit                                                    | [OK]   | 7s       |

Reports: `gh pr checks 16` lists `audit pass 7s` and `ci pass 9s`; the `typecheck` step skips by design while git tracks no `.ts` file, which matches this change (no TypeScript changed).

## Acceptance criteria

| #   | Criterion (verbatim)                                                                                                                                                                                                                                                                                                                                                                                                                                    | Status | Evidence                                                                                                                                                                           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `LICENSE` is the GNU text byte for byte: `curl -sS https://www.gnu.org/licenses/agpl-3.0.txt -o <temp>`, then `cmp <temp> LICENSE` exits 0, `sha256sum LICENSE` prints `0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0`, `wc -l < LICENSE` prints 661, and the first line is `                    GNU AFFERO GENERAL PUBLIC LICENSE` (if the network is missing, the hash decides and the missing `cmp` is recorded as not-checkable) | [OK]   | fresh download: `curl` exit 0, `cmp` exit 0; `sha256sum` `0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0`; `wc -l` 661; first line matches                       |
| 2   | `git diff c1b10f0 -- package.json` shows exactly one added line, `+<tab>"license": "AGPL-3.0-only",`, directly after the `"private": true,` line and no removed line; `bun -e 'console.log(require("./package.json").license)'` prints `AGPL-3.0-only`                                                                                                                                                                                                  | [OK]   | one hunk, one `+` line after `"private": true,`, no `-` line; `bun -e` prints `AGPL-3.0-only`                                                                                      |
| 3   | `bun install --frozen-lockfile` exits 0 and `git diff --stat bun.lock` is empty                                                                                                                                                                                                                                                                                                                                                                         | [OK]   | exit 0, "no changes"; `git diff --stat bun.lock` empty; `git diff --stat c1b10f0 HEAD` does not list `bun.lock`                                                                    |
| 4   | `bun run fix` leaves `git diff` and the hash of `LICENSE` unchanged, and `bun run check` exits 0                                                                                                                                                                                                                                                                                                                                                        | [OK]   | "No fixes applied" on the implementation diff; `git diff` byte-identical before and after; hash unchanged; `bun run check` exit 0                                                  |
| 5   | Outside `docs/specs/007-license/` only `LICENSE` and `package.json` changed: after `git add -A`, `git diff --cached --name-status c1b10f0 -- . ':!docs/specs/007-license'` lists `A	LICENSE` and `M	package.json` and nothing else (on the committed head the same command without `--cached`) (the files of the change folder are the task file, `log.md`, `review.md` and `pr.md`)                                                                    | [OK]   | staged and at `26a2962`: `A	LICENSE`, `M	package.json`, nothing else                                                                                                               |
| 6   | After the push, the job `ci` of the head commit of the pull request is `success` (`gh pr checks <n>`, `gh run view <id> --json jobs`); observed by the verifier or by delivery, recorded in `## Outcome`; a red `audit` job is named in the delivery report and does not block                                                                                                                                                                          | [OK]   | run 46131457240, head `26a29628efd6e976e0891bddb8eae68577c68293`, job `ci` success, steps check, typecheck, test success; `audit` success (run 46131457228)                        |
| 7   | Documentation (constitution rule 12; the final criterion): read — no document under `docs/` (outside `docs/specs/`), `CLAUDE.md`, `SECURITY.md` or `.github/` states that pulk has no license or names another license (the grep of the current state is repeated and its output recorded); nothing needs an update, and the record says so with that evidence                                                                                          | [OK]   | `grep -rIn -i 'licen[cs]e' docs CLAUDE.md SECURITY.md .github` outside `docs/specs/` → only `docs/CONSTITUTION.md:63` (rule 13, dependency licenses); the repository has no README |

## Checked

- `curl` of the SPDX license list (`license-list-data`, list version 4103e93) → `AGPL-3.0-only` exists, name "GNU Affero General Public License v3.0 only", not deprecated, OSI-approved; the `LICENSE` text is version 3, so the identifier matches the text
- Contract consistency: constitution rule 13 limits dependency licenses only and is untouched; `SECURITY.md` names no license; the `"private": true` field stays, so no publication path changes; commit `26a2962` follows the task commit style `<NNN>-<slug> task <NN>: <title>`
- Comprehension: the diff reads without author reasoning — a verbatim license file and one SPDX field; criteria 1 to 5 and 7 are settled visibly by the diff and the commands above
- `bun audit` at `26a2962` → exit 0, "No vulnerabilities found (checked 48 packages)"
- `bunx lefthook run pre-push --force` at `26a2962` → exit 0 (typecheck skipped by its rule, `bun test --pass-with-no-tests` passes)
- `bun run check` at `26a2962` → exit 0
- `bun run typecheck` by hand → exit 2, TS18003; `bun test` by hand → exit 1, 0 test files; both known-red in the baseline at `c1b10f0`, recorded, not findings
- 0 suspicions without proof discarded

## Models and effort

| Role                                                     | Model (runtime-verified)                    | Effort    | Family    |
| -------------------------------------------------------- | ------------------------------------------- | --------- | --------- |
| One-task verifier and branch reviewer (requested `opus`) | Opus 5.5 (`claude-opus-5-5`, self-reported) | inherited | Anthropic |

Cross-family rule: NOT MET — the author (Sonnet 5.5 implementer, Sonnet 5.5 main session) and the reviewer are all Anthropic models; contexts are separate
Round 1 · Base c1b10f015dac4ecf01eb0014ff65185cd076b78b

## VERDICT: APPROVE

Blocking: none
Next: Merge allowed.

approve
