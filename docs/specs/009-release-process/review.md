# Review: Define the release process (009)

Reviewed commit: 1510f1c6363c7f23b55d107370c99cca7f18cca9 plus the task 01 edits of `docs/architecture.md`, `docs/tech-stack.md`, `docs/security.md` and `docs/README.md` (blobs in the Verify log of task.md; committed unchanged as the task commit) (009-release-process, 2026-11-29)
Base (merge-base): 0405d18eaeff5aa7b8e9a96f796488e94d6a0eec
CI run belongs to: 1510f1c6363c7f23b55d107370c99cca7f18cca9 SAME (commit), runs skipped

## One Minute

**approve with suggestions.** The four document edits match P3 to P6 word for word, the ADRs carry only the approval change, and the technical claims of the ADRs hold against the tools. One can-fix finding in the accepted ADR 0003 goes to the owner; it does not block.

- Findings: 0 needs fix · 0 should fix · 1 can fix
- CI: GitHub Actions, runs 46249625711 (CI) and 46249625692 (Audit), skipped (draft, K7); local gates instead
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` sections 3 and 6, `docs/adr/README.md`, `docs/adr/0000-template.md`, `biome.json`, the contract in task.md
- Security: no trust boundary touched (documents only); the new open point of `docs/security.md` checked as text
- Criteria: 9 of 9 [OK]
- Reviewed by: Opus 5.5 (self-reported)
- Not checked: hosted CI (skipped on the draft)

## CI result

Source: GitHub Actions · runs 46249625711, 46249625692 · commit 1510f1c6363c7f23b55d107370c99cca7f18cca9 · not available for a draft (runs skipped by K7), local gates instead

| Job   | Result    | Duration |
| ----- | --------- | -------- |
| ci    | [SKIPPED] | 0        |
| audit | [SKIPPED] | 0        |

Reports: local `bun run check` exit 0 (118 files); `bunx lefthook run pre-push --force` exit 0 (typecheck, 54 tests pass); `bun audit` exit 0 (no vulnerabilities, 50 packages).

## Acceptance criteria

| #   | Criterion (verbatim)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Status | Evidence                                                                                                                                                    |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | The three ADR files exist with the names of P1, are unchanged by the task (`git diff` of them between the approved version and the head shows only the approval commit's status and date lines), follow the sections of `0000-template.md` in order, have no `{{` placeholder, and are found by the `managing-docs` script: `query -t adr` lists all three, and one keyword of each (`query -k changesets`, `-k "container image"`, `-k nightly`) lists its file.                                              | [OK]   | `git diff d919d2a HEAD -- docs/adr` → 3 status lines `proposed` → `accepted`; headings in template order; `{{` grep exit 1; the four queries list the files |
| 2   | `docs/architecture.md` (P3): the open point is gone (`git grep -n "distributed and updated" docs/architecture.md` returns nothing); a section "Distribution" exists between "Data" and "Open points" with links to the three ADRs that resolve; the other open points are word for word as at `0405d18` (`git diff` of the section "Open points" shows only the removed line); no other section changed.                                                                                                       | [OK]   | grep exit 1; `## Distribution` at line 191 between 170 and 195; diff +4 −1                                                                                  |
| 3   | `docs/tech-stack.md` (P4): the section "Releases" has exactly the five rows with status `planned`, each with its ADR link; every other line is unchanged (`git diff` shows only the added section); the frontmatter is unchanged.                                                                                                                                                                                                                                                                              | [OK]   | diff +10 −0, five rows `planned` with links; frontmatter untouched                                                                                          |
| 4   | `docs/security.md` (P5): `git diff` shows exactly one added list item, the sentence of P5, at the end of the list under "Known limits and open points".                                                                                                                                                                                                                                                                                                                                                        | [OK]   | diff +1 −0, the P5 sentence at the end of the list                                                                                                          |
| 5   | `docs/README.md` (P6): every ADR file is reachable from the index; `git diff` shows only added index lines; the existing lines are unchanged.                                                                                                                                                                                                                                                                                                                                                                  | [OK]   | diff +3 −0, links resolve                                                                                                                                   |
| 6   | Consistency with the decisions (mechanical): `git grep -n -i windows -- docs/adr` finds the word only as "not built" or "excluded" or in an alternative; `git grep -n -E "v[0-9]+\.[0-9]+\.[0-9]+\|vX\.Y\.Z" -- docs/adr` finds no other tag pattern than `vX.Y.Z` for releases; no document outside the three ADRs and the files of this change states a version, platform or image name that differs from the ADRs (`git grep -n "pulk-hub\|pulk-daemon" -- . ':!docs/adr' ':!docs/specs'` returns nothing). | [OK]   | Windows only at 0002:29 ("not built") and 0002:46 (alternative); only `vX.Y.Z`; the name grep exit 1                                                        |
| 7   | Documentation (rule 12; final): every relative link in the changed and new Markdown files resolves (the verifier lists the links); `bun run fix` leaves `git diff` unchanged; `bun run check` and `bunx lefthook run pre-push --force` exit 0.                                                                                                                                                                                                                                                                 | [OK]   | link list in the Verify log, all resolve; `cmp` of the diff before and after `fix` equal; both gates exit 0                                                 |
| 8   | Scope: outside `docs/specs/009-release-process/`, only the three ADRs (added in the Specify commits), `docs/architecture.md`, `docs/tech-stack.md`, `docs/security.md` and `docs/README.md` differ from `0405d18` (`git diff --name-status 0405d18`).                                                                                                                                                                                                                                                          | [OK]   | the seven paths plus `log.md` and `task.md`                                                                                                                 |
| 9   | Rule 13 facts for `@changesets/cli` are present in ADR 0001 with their date and are the facts of the research (npm registry: first release 2019-05-06, 8,437,340 downloads in the week 2026-11-22 to 2026-11-28, 3.1.0 released 2026-11-27, MIT; no high or critical advisory); the verifier re-reads the registry and reports differences without editing the ADR.                                                                                                                                            | [OK]   | registry and downloads API re-read: same values; advisories high 0, critical 0; no difference                                                               |

## Can fix (does not block)

### 1. Two nightlies of one day do not sort in build order · `docs/adr/0003-nightly-build-of-main.md:27`

```markdown
27 Every new state of `main` produces a nightly. [...] A nightly reports its version as `<next patch>-nightly.<UTC date>.g<short commit>`, for example `0.3.1-nightly.20261129.g1a2b3c4`, so bug reports and, once the protocol carries the product version, a comparison of hub and daemon name an exact state. [...] <-- here
```

- Effect: Every merge makes a nightly, so one day has several. Their order follows the commit hash, not the merge order. A version comparison between two such builds gives a random answer.
- Proof: `bun -e 'console.log(Bun.semver.order("0.3.1-nightly.20261129.gf000000","0.3.1-nightly.20261129.g0fffff"))'` -> `1` (the hash decides). Control: the claims the ADR makes hold: `0.3.0` < `0.3.1-nightly.20261129.g1a2b3c4` < `0.3.1` < `0.4.0`, and `0.0.1-nightly…` < `0.1.0` (all `-1`).
- Fix: The ADR is accepted and is not edited. If the owner wants ordering between nightlies, a later ADR adds a time or run number before the commit (for example `<UTC date>.<HHMMSS>.g<commit>`).

## Checked

- `git diff d919d2a HEAD -- docs/adr` -> only the three status lines
- `git diff 0405d18 -- docs/architecture.md docs/tech-stack.md docs/security.md docs/README.md` -> +4 −1, +10, +1, +3, matching P3 to P6
- `@changesets/cli` 3.1.0 tarball from the registry: `changeset init` writes `"changelog": "@changesets/cli/changelog"`, which is `export { default } from "@changesets/changelog-git"` -> the ADR claim on the default generator holds
- `@changesets/config` and `@changesets/cli` sources: options `fixed`, `ignore`, `privatePackages.version` and `privatePackages.tag` exist with the meaning ADR 0001 gives them; an ignored package that a non-ignored package depends on is an error, which `packages/design-export` (no dependent) does not hit
- ADR 0001 on `GITHUB_TOKEN`: events created with it start no new workflow run (GitHub Actions documentation, "Triggering a workflow from a workflow"), so the release pull request gets no `ci` run -> the consequence holds
- ADR 0003 SemVer form: `0.3.1-nightly.20261129.g1a2b3c4` parses with `Bun.semver.order`; the `g` prefix keeps the identifier alphanumeric, so a hash of digits with a leading zero cannot make it invalid -> the claim holds
- `bun run check`, `bunx lefthook run pre-push --force`, `bun audit` -> exit 0
- 2 suspicions without proof discarded

## Not checked

- Hosted CI on the head: runs skipped on the draft (K7); observed after ready at delivery

## Models and effort

| Role          | Model (runtime-verified)                    | Effort    | Family    |
| ------------- | ------------------------------------------- | --------- | --------- |
| main reviewer | Opus 5.5 (`claude-opus-5-5`), self-reported | inherited | Anthropic |
| report writer | Opus 5.5 (`claude-opus-5-5`), self-reported | inherited | Anthropic |

Cross-family rule: NOT MET (implementer Sonnet 5.5 and reviewer Opus 5.5 are both Anthropic; separate contexts)
Round 1 · Base 0405d18eaeff5aa7b8e9a96f796488e94d6a0eec

## VERDICT: APPROVE WITH SUGGESTIONS

Blocking: none
Next: Merge allowed. 1 can-fix finding may become a follow-up issue.

approve with suggestions
