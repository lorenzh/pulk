# Task 02 · Migrate the remaining groups and preserve the drift routes

**Status:** verified. Task attempts: 2/3. **Origin:** reviewed Plan for #70. **Complexity:** medium. Apply the pilot pattern across the remaining groups and move the existing drift consumer without changing its comparison contract.

## Assignment

Remaining packages/ui/demo/cases/*.tsx, case metadata/registry and its tests, the isolated all-cases renderer, main.tsx routing, and the two catalog-side addresses in packages/ui/drift/run.ts. Scope includes source adapters needed for the migrated presets.

Use the accepted head of the preceding task on branch `070-ui-component-catalog` (start only after the previous task has passing verification and task review). Each worker uses a separate scratch worktree. Record the base commit and check the actual working directory before editing. The product baseline is `0fd3e2b`.

**Read first**

- packages/ui/demo/{cases.ts,matrix.ts,main.tsx,reference.ts} and all case modules
- packages/ui/drift/{run.ts,compare.test.ts}, pilot story/source modules and tests from task 01
- packages/ui/src/index.ts, docs/design-system.md, packages/ui/README.md

## Criteria and verification

- [x] **02.1 · Registry coverage and documentation metadata.** Migrate all remaining 26 groups; declared preset ordering, applicable controls and fixed parts match their old examples. Every component has static hx metadata and a real docs anchor; verify every link against the Markdown headings. Preserve the reference registry as an independent comparison source. Verify all examples produce parseable TSX and test at least the stateful OptionCard example, including real state bindings. For each applicable control, assert a different valid value affects emitted code.
- [x] **02.2 · Bulk and isolated drift compatibility.** Serve bulk at /#/all and each isolated overlay at /?case=<id>#/all. Test the legacy empty-hash ?case alias and keep reference URL/rendering unchanged. Preserve synchronous first render, CaseView, mutation observers, theme/device attributes and data-part markers. For the captured base, compare 29 groups, 185 presets, 1,110 ordered case IDs: 990 bulk and 120 isolated. Compare complete normalized markup against task 01 evidence, including overlays. Permanent tests must allow future stories.
- [x] **02.3 · Drift caller boundary.** Only change the two catalog URL constructions in drift/run.ts. Verify the isolated page receives a real load event. Run bun run drift and confirm zero unexplained differences/errors plus its self-test. Use a staged demo path for shell/preview wiring during migration until task 03 supplies the shell.

## Checks and execution agreement

The developer catalog is internal library tooling. Use Bun 1.4.5, `bun:test`, existing React Testing Library/happy-dom and the existing Chromium drift runner. Add no dependencies or browser interaction suite. Retain the independent reference markup. Run tests at the repository root except `bun run demo`, which is run in `packages/ui`. Use spec examples as acceptance checks before broad regression gates.

**Baseline evidence at 0fd3e2b.** `bun run check` passed (382 files); `bun run typecheck` passed; `bun test` passed (367 tests, zero failures); `bun run boundaries` passed (three workspaces, 177 files). `bun run drift` passed with 1,110 cases, 8,922 parts, zero differences/errors and a positive self-test. No known red gate. Raw-output identifiers are in [baseline.md](../baseline.md). Use focused failing-then-passing type/unit/component evidence and the baseline checks appropriate to these changed consumers. At task verification record actual commands, exit codes, comparable counts, the checked head and any regressions. The combined head gates include the independently reported audit and actual UI observations.

**Implementer:** Taube Claude, Opus 5.5/medium (standard). **Verifier and task reviewer:** Taube Claude, Opus 5.5/medium in a fresh context. K15 permanently permits every Taube target; this run uses Taube exclusively. Discover the selected target and verify its actual model. The registry bindings are `fable` (Fable 5.2), `opus` (Opus 5.5) and `sonnet` (Sonnet 5.5); prefer exact IDs when offered. Alias selection alone does not establish effective identity. Apply the Constitution chain once on unavailability or after allowed recovery: quick → standard, standard → deep, deep → standard with the limitation recorded. Preserve the role ceiling and cold-context separation. No silent substitution. One packet repair and one unusable-output retry, three attempts per task, three branch cycles and three publication attempts per checkpoint. On exhausted checks keep the draft incomplete with evidence, or retain local failure evidence if publication is impossible.

Act within the approved scope and record unexpected technical decisions with reason and affected checks. Escalate a new observable product question to the Spec approver. No external publication, merge or nested dispatch by these workers. Implementers return the change and failing/passing evidence. A different verifier receives the packet and diff, judges each criterion and regressions, then separately judges rules, surface, completion and readability. Only successful verified work receives a task commit with both verdicts and its log row. Match commit prefix `070-ui-component-catalog task 02`. A failed attempt keeps its counter. The next task waits for both verdicts.

## Project rules for this task

- **Rule 1.** Code comments, commit messages, branches, PR title, body and comments use English.
- **Rule 3.** Use Bun for install, scripts and tests. Do not use npm, pnpm or yarn.
- **Rule 5.** Biome formats and lints every file it covers, including Markdown and YAML. Changed files pass `bun run check`. The `pre-commit` hook runs Biome on the staged files it covers: it fixes what Biome can fix and rejects the commit when an error remains.
- **Rule 6.** UI work follows `docs/design-system.md` and the files in `docs/design/`: shadcn variable names, the `hx-` components of `docs/design/bundle.css` as the reference for the React components of `packages/ui`, seven bot states shown as mark plus fixed word, Geist and Geist Mono. A feature's screens are in `docs/screens/` before it is implemented (`CLAUDE.md`, section Design).
- **Rule 7.** Do not skip git hooks (`--no-verify`).
- **Rule 9.** Test-driven development: the implementer writes a failing `bun:test` unit test first for each acceptance criterion of the task, not for each function. For a criterion that is observable only through the web UI, the failing-first test is the Playwright test of rule 10: the implementer writes it first, records its failure, then makes it pass. A task without this failing-then-passing evidence is not met. Pure documentation and configuration changes are exempt and use an executable observation instead.
- **Rule 19.** Unit tests are written for what can realistically fail. Tested from the start: every acceptance criterion as behaviour through the public interface of the package; logic with real decisions such as state changes, protocol messages and calculations; failure cases that occur in operation such as a lost connection, invalid outside data or a denied approval; and security-critical paths including their rejections: sign-in, pairing, command approval. Not tested from the start: states that the type system or an earlier Zod parse excludes; defensive branches; wiring, re-exports, configuration and trivial accessors; the behaviour of libraries; the same behaviour twice as unit and end-to-end test. When an omitted case occurs as a bug, a test that reproduces it is written first, then the fix. Coverage is a floor, never the reason for a test. When a file falls below the threshold, one of three things is true: a test for real behaviour is missing and is written; the code is unnecessary and is removed; or the file is wiring that this rule leaves untested, and its path is added to `coveragePathIgnorePatterns` in `bunfig.toml` with the reason in the task record, which needs no ADR. A test that serves no criterion and no realistic failure fails the task review; the implementer removes it in the next attempt.

## Verification history

Attempt 1 passed 02.1–02.3 once the final Chromium checks completed. The separate task review failed on a test whose assertion was true by construction. The behavioral test of effective controls already covered this requirement. The targeted correction removes only the redundant test. Numeric route and edit handling is included for the documented decimal-formatting decision.

Attempt 2 removed that one test. Independent verification **pass** and task review **pass**, with zero open findings. The verifier authorized the commit of the checked surface. Base `8412609`, SHA-256 over sorted changed paths and file digests `019562e73e7ec760ca39f781e1794e7db82e76ee2087ac9372d05a790aca08e2`.

- With the new tests and original production, focused tests and type checking exited 1. On the final tree, `bun run check`, `bun run typecheck`, `bun test` (434 pass, zero failures) and `bun run boundaries` all exited 0.
- `bun run drift` measured 1,110 cases and 8,922 parts, with zero differences or errors, and detected its injected deviation. The complete HTML comparison of 990 bulk cases and 120 isolated cases returned zero mismatches, including order. Tests were the only change after these runs.
- Chromium loaded an isolated Select in separate tabs at the legacy and new addresses. Each produced one case wrapper. A real OptionCard click changed the selection in the copied Example. Metadata checks validate the hx selectors and component-level documentation anchors. All eleven imported example types are public exports.
