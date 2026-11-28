# Branch review — 026-design-system-docs

## Cycle 1

Reviewed state: `f99facf658c16f6ab955ebc0038d02343ea8bcf5` plus the uncommitted implementation of task 01 (blobs listed in the Verify log of `task.md`); committed afterwards as the task commit with no further change to the reviewed files
Base (merge-base): `613862926e1430ec0d816dabaff5a74a77c4d873`
CI run belongs to: `f99facf658c16f6ab955ebc0038d02343ea8bcf5` (the head before the task commit); the task commit itself is checked at delivery (criterion 11)

Lane: one task (minor). The one-task verifier is also the branch reviewer (constitution rule 17, skill `lorenzh:reviewing-changes`).

settings: small-diff=50/3 (default)
settings: ci-local-minutes=15 (default)
settings: comparable-places=3 (default)
settings: reviewer-router=ask (default)

### One Minute

**approve with suggestions.** The branch puts the design system of artifact version `1795899304-43e7` into the repository as the contract asks: two byte-identical copies, a generated `tokens.css` that an independent generator reproduces, an English `docs/design-system.md` that covers every class selector, color token, state word and icon of the snapshot, the screen format, and the `CLAUDE.md`, constitution K6, `docs/README.md` and `docs/code-conventions.md` edits word for word.

- Findings: 0 needs fix · 0 should fix · 2 can fix · 0 legacy
- CI: GitHub Actions at `f99facf658c16f6ab955ebc0038d02343ea8bcf5`, CI success and Audit success (`gh run list --commit`); local head gates green
- Rules read: `CLAUDE.md`, `docs/CONSTITUTION.md` (sections 2, 3, 8), `docs/README.md`, `docs/code-conventions.md`, `biome.json`, the contract `docs/specs/026-design-system-docs/task.md`
- Security: no trust boundary of `docs/security.md` is touched (documentation and one Biome setting)
- Criteria: 10 of 10 [OK], criterion 11 pending at delivery
- Reviewed by: Opus 5.5 (one-task verifier)
- Cross-family rule NOT MET: author and reviewer are both Anthropic models (no other family available in this lane)

### CI result

Source: GitHub Actions, `gh run list --commit f99facf658c16f6ab955ebc0038d02343ea8bcf5` → CI `completed/success`, Audit `completed/success`. That commit does not yet contain the implementation; the implementation was checked locally:

| Gate                                 | Result    | Output                                                   |
| ------------------------------------ | --------- | -------------------------------------------------------- |
| `bun run check`                      | [OK]      | exit 0, "Checked 67 files … No fixes applied"            |
| `bunx lefthook run pre-push --force` | [OK]      | exit 0, typecheck skipped by condition, test passes      |
| `bun audit`                          | [OK]      | exit 0, "No vulnerabilities found (checked 48 packages)" |
| `bun run typecheck`, `bun test`      | known-red | baseline, no TypeScript or test file yet                 |

### Acceptance criteria

| #   | Criterion (short form; verbatim in task.md)                                          | Status  | Evidence                                                                                                                                                                                                                                                                                                                                    |
| --- | ------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `tokens.json` and `bundle.css` byte-identical, sha256 as recorded                    | [OK]    | `cmp` exit 0 twice; sha256 equal; `sha256sum -c` of all 69 recorded snapshot values: all OK                                                                                                                                                                                                                                                 |
| 2   | `tokens.css` follows P1                                                              | [OK]    | own JavaScript generator from the P1 text, `cmp` exit 0; per-block counts correct (64 + 2 themed twice, 9 + 5 + 2 fonts in `:root`)                                                                                                                                                                                                         |
| 3   | `design-system.md` frontmatter, sections and coverage                                | [OK]    | 11 sections in order, 33 component headings, 243 class selectors with 0 misses (token-aware match), 64 color rows with both values, 8 state rows equal to the README words, 28 icons with identical path data, `css` block `cmp` exit 0, 6 German-word hits all quoted copy or German column; five guides compared for faithful translation |
| 4   | Biome: one `includes` line, `check` 0, `docs/design` "Checked 0 files"               | [OK]    | diff shows the comma and the `includes` line only; both commands exit 0                                                                                                                                                                                                                                                                     |
| 5   | `docs/screens/README.md` with every element of P4, no screen                         | [OK]    | all P4 elements present; folder holds only `README.md`                                                                                                                                                                                                                                                                                      |
| 6   | `CLAUDE.md` section "Design" (a)–(d), nothing else                                   | [OK]    | all `-U0 -w` hunks at or after line 56 (`## Design references` at BASE)                                                                                                                                                                                                                                                                     |
| 7   | Constitution carries P6 (a)–(d) and nothing else                                     | [OK]    | four word-diff hunks: table re-alignment, (a)+(b), (c), (d) after K5                                                                                                                                                                                                                                                                        |
| 8   | Only the allowed files changed                                                       | [OK]    | `git diff --cached --name-status` lists exactly the 10 paths                                                                                                                                                                                                                                                                                |
| 9   | No document asks an implementer to read a Claude artifact                            | [OK]    | 26 hits, each allowed or unrelated                                                                                                                                                                                                                                                                                                          |
| 10  | Documentation: P7, P9, links, `fix` idempotent, frontmatter, findability, other docs | [OK]    | 42 relative links resolve; `bun run fix` leaves the diff byte-equal; 4/10 and 3/8 tags/keywords; both greps find both files; `docs/ci.md:26`, `docs/tech-stack.md:68` stay true                                                                                                                                                             |
| 11  | `ci` of the PR head is `success` after the push                                      | pending | checked at delivery                                                                                                                                                                                                                                                                                                                         |

### Findings

#### 1. The tokens.css format is not reachable from the instructions that ask to regenerate it · `docs/design-system.md:1536` · can fix

```text
1536	2. Copy `tokens.json` and `components/bundle.css` of the artifact byte for byte to `docs/design/`, and generate `docs/design/tokens.css` again from `tokens.json`. <-- here
```

- Effect: whoever repeats the copy has no pointer to the byte format of `tokens.css` (P1) or its generator, which live only in `docs/specs/026-design-system-docs/task.md`. A regenerated file can drift in order or layout.
- Proof: `grep -n 'specs/026\|P1\|generat' docs/design-system.md` → lines 20, 31 and 1536 only, none naming the format or the record.
- Control: P1 says "The generating script is recorded in the task record, not committed", so the branch follows the contract; this is a gap of the contract, not a defect of the implementation.
- Fix: in a later change, describe the format in "Changing the design" or link the task record.

#### 2. The example state section omits two labels of its own format · `docs/screens/README.md:52` · can fix

- Effect: the format list requires each state section to have **Copy:** and **Markup:**; the example shows the table and the `html` block without these labels, so an exporter copying the example may drop them.
- Proof: `awk '/^## Example of a state section/,/^## When/' docs/screens/README.md | grep -n 'Copy\|Markup\|What shows\|Transitions'` → only `What shows` and `Transitions`.
- Control: the format list in the same file (lines 43–48) names `**Copy:**` and `**Markup:**`.
- Fix: add `- **Copy:**` before the table and `- **Markup:**` before the `html` block of the example.

### Checked

- Comprehension: from the diff and the criteria alone, the branch adds `docs/design/` (two copies and a generated file), `docs/design-system.md`, `docs/screens/README.md`, excludes `docs/design` from Biome, replaces the `CLAUDE.md` section "Design references" with "Design", amends the constitution with K6, and updates `docs/README.md` and `docs/code-conventions.md`. Every hunk maps to one of P1–P9. Verdict: clear.
- Facts of `docs/design-system.md` against the snapshot: the sections Use it, Principles, Color, Typography, Spacing, Language, Signs and Motion compared sentence by sentence with the snapshot README; base classes compared with `bundle.css` lines 6–14; spacing, radius, shadow and the 8 text styles compared by script with `tokens.json`; five component guides (Button, Badge, Switch, ApprovalCard, BotAvatar) and the Avatars section compared with their German guides and previews. No changed value, class name or state word, no invented rule.
- Contradictions between `CLAUDE.md`, the constitution, `docs/code-conventions.md` and the new documents: none found; the precedence chain (`CLAUDE.md` over the constitution for design rules, the design documents over `CLAUDE.md` for UI design) is consistent.
- Privacy: no local path, snapshot path or email address in any file of the change (grep); `GitHub` and `Google Fonts` are product references, and the handle in the Settings example is copied from the snapshot preview.
- 5 suspicions without proof discarded.

### Not checked

- The Screens and Klick-Dummy artifacts themselves (out of scope; no screen is added).
- The 28 remaining component sections were covered by the scripted checks only, not read sentence by sentence against their guides.

### Models and effort

| Role               | Model                                       | Family    | Effort    |
| ------------------ | ------------------------------------------- | --------- | --------- |
| Implementer        | Opus 5.5 (self-reported)                    | Anthropic | inherited |
| Verifier, reviewer | Opus 5.5 (`claude-opus-5-5`, self-reported) | Anthropic | inherited |

Cross-family rule NOT MET (Anthropic only).

approve with suggestions
