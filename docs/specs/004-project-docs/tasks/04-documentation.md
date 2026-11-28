# Task 04: Documentation

**Origin:** plan
**Path:** normal
**Status:** done
**Verify attempts:** 2 / 3
**Compiled against constitution ratified:** 2026-11-27 (f1f3240)
**Complexity:** low — one index document, two small edits, mechanical checks
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** quick (Sonnet 5.5)
**Routes:** native Agent tool / Anthropic / inherited effort; models as named in the tiers
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 attempts. Terminal failure: the PR stays a draft marked incomplete.

## Goal

`docs/README.md` is the entry point, `CLAUDE.md` points to the documentation, and every document is findable and every link resolves. This is the documentation task of constitution rule 12.

## Execution decisions

None.

# Context packet

## Rules in force

| Source                    | Rule, verbatim                                                                                                                                                                                                                                                                                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Constitution §3.1         | Code comments, commit messages, branches, PR title, body and comments use English.                                                                                                                                                                                                                                                                   |
| Constitution §3.3         | Use Bun for install, scripts and tests. Do not use npm, pnpm or yarn.                                                                                                                                                                                                                                                                                |
| Constitution §3.5         | Biome formats and lints every file it covers, including Markdown. Changed files pass `bun run check`. The `pre-commit` hook does not cover Markdown, so run `bun run fix` on changed Markdown files.                                                                                                                                                 |
| Constitution §3.7         | Do not skip git hooks (`--no-verify`).                                                                                                                                                                                                                                                                                                               |
| Spec, general             | All documents are English Markdown or YAML. Changed Markdown and YAML files are formatted with `bun run fix`, and `bun run check` exits 0. A document that describes code that does not exist yet carries the line `Status: target state` under its title.                                                                                           |
| Spec, execution agreement | Any statement that contradicts or goes beyond the spec text copied below in substance (a new rule, component duty, dependency rule, entity, library, or constitution wording) is product behaviour: stop and report it; do not decide it. Wording, order and structure inside a section are technical: decide and note it in your report.            |
| Spec B9                   | Write the frontmatter block, then run `bun run fix`: Biome inserts a blank line after the opening `---`, which is expected. Values contain no Markdown emphasis characters. Flow list form. 3 to 6 tags, 5 to 10 keywords, non-empty title and description.                                                                                          |
| Plan                      | References to constitution rules 13 to 20 are judged against the amendment text of spec B8, not against `docs/CONSTITUTION.md` before task 03. A relative link may target a file that a later task creates (`docs/adr/README.md`, `docs/code-conventions.md`, `docs/README.md`, `docs/templates/package-readme.md`); the link check runs in task 04. |

## Spec text (verbatim copy of the approved contract, version `013c959`)

#### B7 · `docs/README.md` and pointers (documentation task, last)

- `docs/README.md` lists every document under `docs/` with one line each, including `CONSTITUTION.md`, `specs/`, `adr/`, and `templates/`, and names `architecture.md` as the first to read. It has a section "Glossary" with one line each for exactly these terms: hub, daemon, machine, agent, bot, pairing, approval, conversation.
- `CLAUDE.md` gains a section "Documentation" that points to `docs/README.md` and to `docs/architecture.md` as the target state. Its sentence "The repository is a fresh monorepo skeleton. No package exists yet, so nothing below describes code architecture." stays. Its sentence "Bun runs TypeScript directly, so there is no build step." becomes "Bun runs TypeScript directly, so server code and packages have no build step; the web UI will be built with Vite."
- Every relative Markdown link in the files this change adds or edits resolves to an existing file. Anchors are not checked. The verifier checks this with a shell loop over the link targets and records its output.

#### B9 · Frontmatter and findability

- Each of `docs/README.md`, `docs/architecture.md`, `docs/tech-stack.md`, `docs/code-conventions.md`, `docs/security.md`, `docs/adr/README.md` and `docs/CONSTITUTION.md` opens with a frontmatter block with a non-empty `title` and `description`, 3 to 6 `tags` and 5 to 10 `keywords`, in flow list form. The two templates carry the same block with placeholder values.
- The tag vocabulary is seeded by this change; the delivery report names every tag.
- `node <skill>/scripts/docs.mjs query -t <tag> --root <repo>` and `query -k <keyword> --root <repo>` return each of the seven documents for one of its tags and one of its keywords. `list-tags` reports no document under `docs/` outside `docs/specs/` and the templates as unannotated.
- The block is written, then `bun run fix` is run: Biome treats the block as Markdown and inserts a blank line after the opening `---`, which is expected. Values contain no Markdown emphasis characters. `bun run check` then exits 0.
- The `list-tags` and `query` observations pass `--limit 1000`.

#### Failure and boundary cases

- A document that states an unbuilt thing as existing without the status line fails B1 or B2.
- A relative link to a missing file fails B7.
- A form with a missing top-level key, an element without a unique `id`, or a `markdown` element fails B6.
- A statement that contradicts `CLAUDE.md` (after the B7 edit) or the constitution (after B8) fails the change.
- A document statement that goes beyond this spec in substance fails the change (see the execution agreement).

## Files to read

| Path                                     | Why                                                                                                      |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`                              | Known project facts; nothing may contradict it                                                           |
| `docs/CONSTITUTION.md`                   | Binding rules                                                                                            |
| `<managing-docs-skill>/scripts/docs.mjs` | `list-tags`, `list-keywords`, `query -t`, `query -k`; always pass `--root <worktree>` and `--limit 1000` |

## Files this task may change

- `docs/README.md`
- `CLAUDE.md`

**Out of bounds:** every other file.
**Workspace:** `<worktree>`, branch `004-project-docs`. Do not commit; leave edits in the working tree.

## Acceptance criteria

- [x] 1. `docs/README.md` lists every file and folder under `docs/` (`ls docs docs/adr docs/templates`) with one line each, names `architecture.md` as the first to read, and has the frontmatter block of B9
- [x] 2. Its "Glossary" has one line each for exactly the eight terms of B7. READ AGAINST THE SPEC: each line and each index line says only what `docs/architecture.md`, `docs/security.md` or `CLAUDE.md` already say; a statement found in none of them fails this criterion
- [x] 3. `CLAUDE.md` gains the section "Documentation" as B7 fixes it; the build-step sentence is replaced with the exact wording of B7; the "fresh monorepo skeleton" sentence stays; `git diff HEAD -- CLAUDE.md` shows nothing else apart from Biome formatting
- [x] 4. Link check: for every Markdown file added or edited on the branch (`git diff --name-only origin/main -- '*.md' ':!docs/specs'`), every relative link target exists; the shell loop and its output are in the report. Anchors are not checked
- [x] 5. Findability: `node <docs.mjs> list-tags --root <repo> --limit 1000` reports no file under `docs/` as unannotated except those under `docs/specs/` and the two templates; `query -t` and `query -k` return each of the seven documents of B9 for one of its tags and one of its keywords. The full `list-tags` output is in the report, because the delivery report must name every tag
- [x] 6. A frontmatter defect in a file of tasks 01 to 03 is reported, not fixed here
- [x] 7. `bun run fix` was run and `bun run check` exits 0

## Baseline commands for this surface

**Captured at:** f1f3240 — Merge pull request #2 (re-run at the branch head before task 01; the branch differs from it only under `docs/specs/`)

| Command                                 | Can this task break it?                                | Baseline result                                           |
| --------------------------------------- | ------------------------------------------------------ | --------------------------------------------------------- |
| `bun run check`                         | yes — formats Markdown, YAML and JSON                  | exit 0                                                    |
| `bunx lefthook run pre-push --force`    | no — no configuration touched; deferred to branch head | exit 0 (typecheck skipped, test passes with no test file) |
| `bun run typecheck`, `bun test` by hand | no                                                     | known-red: TS18003, 0 test files                          |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

- **Commit:** the files above, this task file, `docs/specs/004-project-docs/log.md`
- **Message:** `004-project-docs task 04: Documentation`

## Verify log

| Attempt | Criteria met                                                      | Baseline held                | Notes                                                                                                                                                                                                                                                                                                                           |
| ------- | ----------------------------------------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | 1, 3, 4, 5, 6, 7 met; 2 met; B9 keyword count fails (criterion 1) | yes (`bun run check` exit 0) | `docs/README.md` frontmatter has 11 keywords, B9 allows 5 to 10 (tags 5 ok). Reduce by at least one keyword, then `bun run fix`. All other checks passed: index matches `ls`, glossary and index lines supported by architecture.md, security.md and CLAUDE.md, CLAUDE.md diff limited to B7, link loop all ok, findability ok. |
| 2       | 1–7 met                                                           | yes (`bun run check` exit 0) | Keywords now 10, tags 5. Index equals `ls`; glossary and index lines supported by architecture.md, security.md, CLAUDE.md; CLAUDE.md diff is B7 only; link loop 22 targets ok, 0 missing; `query -t` and `query -k` return each of the seven B9 documents.                                                                      |

**Verifier:** requested `sonnet`, effective Sonnet 5.5 (self-reported)
**Verdict:** met (attempt 2 of 3)

## Task review

| Question                                              | Answer | Evidence                                                                                                                                                                                               |
| ----------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Were copied rules obeyed?                             | yes    | §3.1 English text; §3.3 only `bun` and `node` (docs.mjs); §3.5 `bun run check` exit 0; §3.7 no hook skipped; B9 flow lists, 5 tags and 10 keywords, no emphasis characters; B7 sentence wording exact. |
| Did edits stay within the task surface?               | yes    | `git status --short` before the records: ` M CLAUDE.md`, `?? docs/README.md`.                                                                                                                          |
| Is the work finished?                                 | yes    | Criteria 1–7 met; every index and glossary line traces to architecture.md, security.md, CLAUDE.md or the listed file's own title; no `TODO`.                                                           |
| Is the diff legible without its author's explanation? | yes    | One new index file and two small edits in CLAUDE.md.                                                                                                                                                   |

Notes (info, carry to the branch review):

- Attempt 1 failed on 11 keywords; attempt 2 has 10 (removed `index`).
- Tags across the branch (15): security, architecture, adr, code-conventions, daemon, dependencies, hub, quality-gates, sdd, tech-stack, testing, tooling, process, protocol, threat-model. This task seeds none.
- Index lines for `adr/0000-template.md`, `templates/package-readme.md` and `specs/` rest on the file titles and folder names, not on a description line.

**Task review verdict:** clean (no blocking finding).
