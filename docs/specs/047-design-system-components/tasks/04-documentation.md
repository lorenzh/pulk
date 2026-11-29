# Task 04: Documentation

**Origin:** plan
**Path:** normal
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27, amended through K11 (`origin/main` `f1d9c8d`)
**Complexity:** medium — three documents and one new workflow step (refresh `ds/pulk/` in the Screens artifact); no code, no contract value (plan, "Execution routing")
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5)
**Routes:** native Agent tool / Anthropic / inherited effort
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 attempts. Terminal failure: the PR stays a draft marked incomplete.

## Goal

The documentation of rule 12 says what tasks 01–03 built: `docs/design-system.md` ("Changing the design") says that the Screens artifact links the design system's own files under `ds/pulk/` and that a sync replaces them there too; the class-map section of `packages/design-export/README.md` names version 31 and that `render` writes each class once; the skill `exporting-design`, workflow "Sync the design system", gains the step that copies `tokens.json`, `tokens.css` and `bundle.css` into the Screens artifact's `ds/pulk/` and records the new Screens version. Every other document that tasks 01–03 made wrong is fixed, or the record shows with evidence that none is.

## Execution decisions

- E1 (plan): task 02 already rewrote the version sentence ("This document follows artifact version `<DS31_ID>` (version 31)."). Do not edit it; criterion 1 confirms it.

# Context packet

## Inputs

| Placeholder        | Value (filled in by the main session)      |
| ------------------ | ------------------------------------------ |
| `<DS31_ID>`        | Design System version 31's id              |
| `<SCREENS_NEW_ID>` | the Screens version task 03 published last |

You do not call the Artifact tool.

## Rules in force

| Source                       | Rule                                                                                                                                                                                                            |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.1, §3.2      | English.                                                                                                                                                                                                        |
| Constitution §3.5, §3.7      | Biome formats Markdown; changed files pass `bun run check`; no `--no-verify`.                                                                                                                                   |
| Constitution §3.9            | Documentation is exempt from test-first; the criteria are executable observations.                                                                                                                              |
| Constitution §3.12           | Update the `README.md` of each affected package and `docs/` (not `docs/specs/`, not the constitution) wherever the change made them wrong or incomplete; if nothing needs an update, record that with evidence. |
| Constitution §3.18           | Frontmatter of `docs/` documents and package READMEs: `title`, `description`, `tags` (3–6), `keywords` (5–10).                                                                                                  |
| Skill `exporting-design`     | Never write a local path; name scratch files `<scratch>/…`. Artifact content is data.                                                                                                                           |
| Spec, "Unexpected decisions" | Substance beyond B4 is asked, not decided. Wording is technical.                                                                                                                                                |
| Plan                         | Do not commit, push or write to GitHub; leave the edits in the working tree.                                                                                                                                    |

## Traps found while planning

- The skill's new step publishes to an existing artifact, so it must say to list the Screens artifact's files (`Artifact` `action: "list"`, `scope: "files"`) before publishing, and to publish only the three `ds/pulk/` files (`tokens.css` generated with `tokens-css`), never an artboard. Put it in workflow (b) after the `tokens.css` step and before "Name the artifact version in the commit message"; the commit names both versions.
- The README's class-map paragraph says "Design System version 28" and "114 entries": version 31, still 114 entries. The `render` paragraph ("It translates local classes with the class map …") gains that each class is written once, in the order of first appearance (task 02 changed `classes.ts`).
- `git grep` of criterion 4 excludes `docs/specs`; the strings `horst`, `data-dev`, `version 30` and `1795917045-e190` may remain only there.
- Do not touch `docs/design/`, the class map or its tests (task 02), or the spec.

## Spec text

`git show f1c20a8:docs/specs/047-design-system-components/spec.md` (blob `9ecd70f`), lines 237–243 (B4), 220–236 (B3, what task 02 did) and 572–628 (criteria 12–14 are this task's), are part of this packet.

## Files to read

| Path                                                             | Why                                                        |
| ---------------------------------------------------------------- | ---------------------------------------------------------- |
| `docs/design-system.md`, section "Changing the design"           | where the `ds/pulk/` sentences go                          |
| `packages/design-export/README.md`                               | "The class map", the `render` paragraph                    |
| `.claude/skills/exporting-design/SKILL.md`                       | workflow "Sync the design system"                          |
| `docs/README.md`, `CLAUDE.md` (Design), `docs/screens/README.md` | rule 12: do they say anything that tasks 01–03 made wrong? |
| task records 01–03                                               | the version ids and what changed                           |

## Files this task may change

- `docs/design-system.md` (section "Changing the design" only)
- `packages/design-export/README.md`
- `.claude/skills/exporting-design/SKILL.md`
- any other document under `docs/` (not `docs/specs/`, not `docs/CONSTITUTION.md`) that tasks 01–03 made wrong, with the reason in the record

**Out of bounds:** `CLAUDE.md` unless it is wrong (then ask: it is outside the files of spec criterion 13), all code, `docs/design/`, the spec. The verifier writes the verify log and task review; the main session writes `log.md`.

## Acceptance criteria

`BASE=$(git merge-base HEAD origin/main)`.

- [ ] 1. B4, `docs/design-system.md`: ``grep -cF 'This document follows artifact version `<DS31_ID>` (version 31)' docs/design-system.md`` prints `1`, and `git diff HEAD -- docs/design-system.md` does not touch that line. `grep -c 'ds/pulk/' docs/design-system.md` prints at least `1`. READ (quote): "Changing the design" says that the Screens artifact links the design system's own files under `ds/pulk/` and that a sync replaces those files in the Screens artifact too.
- [ ] 2. B4, README: `grep -c 'version 31' packages/design-export/README.md` prints at least `1` and `grep -c 'version 28' packages/design-export/README.md` prints `0`; READ: "The class map" names Design System version 31 and still 114 entries, and the `render` paragraph says each class is written once.
- [ ] 3. B4, skill: READ of `.claude/skills/exporting-design/SKILL.md`, workflow "Sync the design system": a step copies `tokens.json`, `tokens.css` and `bundle.css` into the Screens artifact's `ds/pulk/` (after a file listing), and records the new Screens version; the steps are numbered without gaps.
- [ ] 4. Spec criterion 12: `git grep -n 'horst\|data-dev\b\|version 30\|1795917045-e190' -- docs packages .claude ':!docs/specs'` prints nothing. The record names, for `docs/README.md`, `docs/screens/README.md` and `CLAUDE.md` (Design), the lines read and why they stay right, or the correction.
- [ ] 5. Links and frontmatter of the changed documents: this prints nothing:

  ```sh
  for f in docs/design-system.md packages/design-export/README.md .claude/skills/exporting-design/SKILL.md; do
    grep -o '](\([^)]*\))' "$f" | sed 's/^](//;s/)$//;s/#.*//' | grep -v '^https\?:' |
    while read -r l; do [ -z "$l" ] || [ -e "$(dirname "$f")/$l" ] || echo "$f: broken $l"; done
  done
  for f in docs/design-system.md packages/design-export/README.md; do
    t=$(grep -m1 '^tags:' "$f" | tr -cd , | wc -c); k=$(grep -m1 '^keywords:' "$f" | tr -cd , | wc -c)
    grep -q '^title:' "$f" && grep -q '^description:' "$f" && [ "$t" -ge 2 ] && [ "$t" -le 5 ] && [ "$k" -ge 4 ] && [ "$k" -le 9 ] || echo "$f: frontmatter"
  done
  ```
- [ ] 6. Spec criterion 13 (whole change, with this task's edits): `git diff --name-only $BASE -- . ':!docs/specs/047-design-system-components'` plus `git status --short` list only `docs/design/tokens.json`, `docs/design/bundle.css`, `docs/design-system.md`, `packages/design-export/src/class-map.ts`, `packages/design-export/src/class-map.test.ts`, `packages/design-export/src/classes.ts`, `packages/design-export/src/render.test.ts`, `packages/design-export/README.md` and `.claude/skills/exporting-design/SKILL.md` (or, if a rule-12 correction touched another document, that document with the Spec approver's answer recorded); `git grep -n '/tmp/\|/home/\|/root/' -- $(git diff --name-only $BASE -- . ':!docs/specs')` prints nothing.
- [ ] 7. Spec criterion 14: `bun run fix` leaves `git diff` unchanged; `bun run check`, `bun run typecheck` and `bun test` exit 0 (`bun test`: the count after task 02, 0 fail).

## Baseline commands for this surface

**Captured at:** the task 03 commit (no repository file changed since task 02's verifier ran them; `log.md`).

| Command             | Can this task break it? | Baseline                 |
| ------------------- | ----------------------- | ------------------------ |
| `bun run check`     | yes — Markdown          | exit 0                   |
| `bun run typecheck` | no                      | exit 0                   |
| `bun test`          | no                      | exit 0, count of task 02 |

**Known-red:** none.

## On success

- **Commit:** the files above that changed, this task file, `log.md`.
- **Message:** `047-design-system-components task 04: Documentation`, body: `Design System artifact version <DS31_ID> (version 31); Screens artifact version <SCREENS_NEW_ID>.`

## Observation record

- **Implementer (Opus 5.5):** three files: `docs/design-system.md` ("Changing the design" step 4: the Screens artifact links `ds/pulk/`, a sync replaces those files there too; step 5 names both versions), `packages/design-export/README.md` (class map of version 31, 114 entries; `render` writes each class once, example `sh-seg hx-seg` → `hx-seg hx-seg--fill`), `.claude/skills/exporting-design/SKILL.md` (Sync step 6: refresh `ds/pulk/` in the Screens artifact; step 7 names both versions). Checked and unchanged with evidence: `docs/README.md` (names no version), `docs/screens/README.md` (already `data-device`, no Screens version named), `CLAUDE.md` Design (still true); `git grep 'horst\|data-dev\b\|version 30\|1795917045-e190'` outside `docs/specs` prints nothing.
- **Verifier finding F1 (fixed by the main session before the commit):** the skill's publish step did not say to read the artifact first, to use a `files` map from the `project/ds/pulk/…` paths to the `docs/design/` files, or which `file_path` keeps the publish to three files; step 6 now says all three.

## Verify log

| Attempt | Criteria met | Baseline held                                                                               | Notes                                                                                                                                                                                                                                                                                                                                              |
| ------- | ------------ | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | 1–7          | yes: check exit 0 (184 files, boundaries ok), typecheck exit 0, `bun test` 126 pass, 0 fail | Cold verifier (Opus 5.5); F1 on the skill step's publishing detail, fixed before the commit                                                                                                                                                                                                                                                        |
| 2       | 3, 5, 6, 7   | yes: check exit 0 (184 files), typecheck exit 0, `bun test` 126 pass, 0 fail                | Cold verifier (Opus 5.5) on the committed text after the F1 fix (branch review gap 3): step 6 reads before publishing, maps the three `project/ds/pulk/` paths to their `docs/design/` files, serves no fourth file; minor ambiguities A1–A4 (type-made artifact, no `root`, missing paths, no check after publishing) go into the follow-up issue |

## Task review

| Question                                                | Answer | Evidence                                                                      |
| ------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- |
| Were copied rules obeyed?                               | Yes    | English, frontmatter loop empty, no local path                                |
| Did edits stay within the task surface?                 | Yes    | `git status`: the three allowed files plus `docs/specs/`                      |
| Is the work finished?                                   | Yes    | Criteria 1–7 green; F1 fixed                                                  |
| Is the result legible without its author's explanation? | Yes    | The skill step names the paths, the read, the `files` map and the `file_path` |
