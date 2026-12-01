# Task 04 · Document the catalog and story workflow

**Status:** verified. Task attempts: 1/3. **Origin:** reviewed Plan for #70. **Complexity:** low. Update known developer documentation after the executable behavior is verified.

## Assignment

Catalog and Adding a component in packages/ui/README.md and only existing project docs made inaccurate by this change.

Use the accepted head of the preceding task on branch `070-ui-component-catalog` (start only after the previous task has passing verification and task review). Each worker uses a separate scratch worktree. Record the base commit and check the actual working directory before editing. The product baseline is `0fd3e2b`.

**Read first**

- packages/ui/README.md, packages/ui/package.json and root package.json
- finished story definition, registered examples, URL and shell from tasks 01 through 03
- docs/design-system.md, docs/tech-stack.md and applicable package or architecture references

## Criteria and verification

- [x] **04.1 · Catalog and Adding a component.** Document how to run bun run demo from packages/ui, select a preset, edit/share/copy, switch F6 to and from an open modal, use #/all, and run drift from root. Show a valid typed story with its metadata, controls, registered preset, reference markup and overlay handling. Mention source adapters for composed cases and applicable controls. Follow the published commands and examples and record an executable observation for this documentation task.
- [x] **04.2 · Full delivery checks.** Check links, anchors, commands and terms against actual files. Record any other docs made inaccurate, or why none need edits. Preserve the existing head-gate duties: check, typecheck, unit tests, boundaries, drift with self-test, audit and the manual UI checks. Report actual results to the independent verifier.

## Checks and execution agreement

The developer catalog is internal library tooling. Use Bun 1.4.5, `bun:test`, existing React Testing Library/happy-dom and the existing Chromium drift runner. Add no dependencies or browser interaction suite. Retain the independent reference markup. Run tests at the repository root except `bun run demo`, which is run in `packages/ui`. Use spec examples as acceptance checks before broad regression gates.

**Baseline evidence at 0fd3e2b.** `bun run check` passed (382 files); `bun run typecheck` passed; `bun test` passed (367 tests, zero failures); `bun run boundaries` passed (three workspaces, 177 files). `bun run drift` passed with 1,110 cases, 8,922 parts, zero differences/errors and a positive self-test. No known red gate. Raw-output identifiers are in [baseline.md](../baseline.md). Verify the README examples and links against the running demo. Formatting applies to this task; head correctness owns the combined product gates. The combined head gates include the independently reported audit and actual UI observations.

**Implementer:** Taube Claude, Sonnet 5.5/medium (quick). **Verifier and task reviewer:** Taube Claude, Sonnet 5.5/medium in a fresh context. K15 permanently permits every Taube target; this run uses Taube exclusively. Discover the selected target and verify its actual model. The registry bindings are `fable` (Fable 5.2), `opus` (Opus 5.5) and `sonnet` (Sonnet 5.5); prefer exact IDs when offered. Alias selection alone does not establish effective identity. Apply the Constitution chain once on unavailability or after allowed recovery: quick → standard, standard → deep, deep → standard with the limitation recorded. Preserve the role ceiling and cold-context separation. No silent substitution. One packet repair and one unusable-output retry, three attempts per task, three branch cycles and three publication attempts per checkpoint. On exhausted checks keep the draft incomplete with evidence, or retain local failure evidence if publication is impossible.

Act within the approved scope and record unexpected technical decisions with reason and affected checks. Escalate a new observable product question to the Spec approver. No external publication, merge or nested dispatch by these workers. Implementers return the change and failing/passing evidence. A different verifier receives the packet and diff, judges each criterion and regressions, then separately judges rules, surface, completion and readability. Only successful verified work receives a task commit with both verdicts and its log row. Match commit prefix `070-ui-component-catalog task 04`. A failed attempt keeps its counter. After this task, branch comprehension uses a fresh quick worker. Correctness uses a fresh deep worker, the approved contract, coverage and baseline, and owns head gates.

## Project rules for this task

- **Rule 1.** Code comments, commit messages, branches, PR title, body and comments use English.
- **Rule 2.** SDD artifacts use English. The `In one minute` summary and the conversation use the user's language.
- **Rule 3.** Use Bun for install, scripts and tests. Do not use npm, pnpm or yarn.
- **Rule 5.** Biome formats and lints every file it covers, including Markdown and YAML. Changed files pass `bun run check`. The `pre-commit` hook runs Biome on the staged files it covers: it fixes what Biome can fix and rejects the commit when an error remains.
- **Rule 7.** Do not skip git hooks (`--no-verify`).
- **Rule 9.** Test-driven development: the implementer writes a failing `bun:test` unit test first for each acceptance criterion of the task, not for each function. For a criterion that is observable only through the web UI, the failing-first test is the Playwright test of rule 10: the implementer writes it first, records its failure, then makes it pass. A task without this failing-then-passing evidence is not met. Pure documentation and configuration changes are exempt and use an executable observation instead.
- **Rule 12.** The last task of every change is the documentation task. It runs after all other tasks and before the branch review. It updates the `README.md` of each affected package and the project documentation under `docs/` (not `docs/specs/` and not this file) wherever the change made them wrong or incomplete, and creates a missing README. If nothing needs an update, it records that with evidence. On a one-task minor change, documentation is the final acceptance criterion of that task.
- **Rule 18.** Project documents are found and written with the `managing-docs` skill where it is installed. Every Markdown document under `docs/` except `docs/specs/`, and every package `README.md`, opens with a frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10). Specify looks up existing documents with the skill before it asks the human, and the documentation task writes and updates documents with it and confirms that each new document is found by a tag and a keyword filter.

## Verification and task review

The independent documentation verifier gave both criteria **pass** and the separate task review **pass**. It authorized the coordinator to commit the reviewed files. Base `7207976`, changed-files digest `061f80da159c292eb78bb13456789a9684234e44ab37f1f0089eed919bc2c6bf`.

- Extracted the README Badge story and reference into sibling modules at their documented import depths. Type checking exited 0. All five presets matched the real reference markup and produced JSX.
- Followed the documented Badge URL in Chromium on the real `bun run demo` server. It restored the edited label, preset, dark theme and 390 px viewport. The documented isolated Dialog URL rendered exactly that case.
- Verified local Markdown targets and checked the package scripts, anchor names and overlay registrations against the repository. The tech-stack table now describes the per-component catalog. The docs index and drift gate description remain accurate. ADR 0007 records the original tooling choice and trial.
- Biome passed on both changed Markdown files. The unchanged product surface had already passed all 491 tests, type checking, boundaries, drift with its self-test and the full markup comparison. The separate dependency audit found no vulnerabilities in 220 packages. The branch correctness review owns the combined head checks.
