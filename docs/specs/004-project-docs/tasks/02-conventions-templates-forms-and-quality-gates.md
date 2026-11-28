# Task 02: Conventions, templates, forms and quality gates

**Origin:** plan
**Path:** normal
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27 (f1f3240)
**Complexity:** medium — eleven files of five kinds plus three observations
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5)
**Routes:** native Agent tool / Anthropic / inherited effort; models as named in the tiers
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 attempts. Terminal failure: the PR stays a draft marked incomplete.

## Goal

The code conventions, the ADR template and guide, the package README template, the issue forms, `SECURITY.md`, and the quality gates in `biome.json` and `bunfig.toml` exist as the spec fixes them. Do the configuration and its observations first.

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

#### B10 · Quality gates in configuration

- `biome.json` sets three lint rules to error level, in this shape (verified on Biome 2.6.9 in throwaway workspaces, 2026-11-28): `complexity.noExcessiveCognitiveComplexity` as `{ "level": "error", "options": { "maxAllowedComplexity": 15 } }`; `correctness.noUndeclaredDependencies` as `"error"`; and `style.noRestrictedImports` as `{ "level": "error", "options": { "patterns": [{ "group": ["**/packages/**", "**/apps/**"], "message": "Import other workspaces by package name, never by relative path." }] } }`. `bun run check` exits 0 on the repository after the change.
- Observation for the complexity gate: in a throwaway directory with the repository's `biome.json`, a function of cognitive complexity above 15 makes `biome check` exit non-zero and name the rule; a simple function passes.
- Observation for the boundary gates: in a throwaway workspace with the repository's `biome.json`, an import of an undeclared `@pulk/*` package exits non-zero through `noUndeclaredDependencies`, a relative import into another workspace exits non-zero through `noRestrictedImports`, and a relative import inside the same workspace passes.
- Together the gates enforce the import matrix of B2.3: a workspace lists only the `workspace:*` dependencies the matrix allows; an undeclared import fails; a relative path into another workspace fails. Every package that a workspace imports, also a development tool such as Playwright, is declared in that workspace's `package.json`. Not machine-checked: a deep import by package name past the `exports` field, which Bun rejects at run time.
- A new `bunfig.toml` at the repository root sets `[test]` `coverage = true`, `coverageSkipTestFiles = true`, and `coverageThreshold = { lines = 0.8, functions = 0.8 }`. The threshold applies to each file that a test run loads, not to the average; a file that no test loads is not measured (verified in a throwaway directory, 2026-11-28).
- Observation for the coverage gate: in a throwaway directory with a copy of `bunfig.toml`, `bun test` exits non-zero when one loaded file is below 80 % and 0 when all are at or above it. In the repository, `bunx lefthook run pre-push --force` still exits 0 while no test file exists.
- `docs/tech-stack.md` lists SonarQube as `planned` with the note "after CI and a server exist; adds duplication, coverage history and security analysis", and does not list Sheriff. `docs/architecture.md` adds the open point "Sheriff for module boundaries inside a package, once it supports TypeScript 7". `docs/code-conventions.md` gains three rules, each with the file that enforces it: "a function stays at or below cognitive complexity 15"; "each file that a test loads keeps at least 80 % of its lines and functions covered"; "another workspace is imported by its package name, never by a relative path".

#### B3 · `docs/code-conventions.md`

Rules of one sentence each (the "What to test" rule is a list), exactly these plus the references and the rules that B10 and B11 add:

- **Files and names:** file names are kebab-case; packages are named `@pulk/<name>`; code outside a package imports only the paths listed in that package's `exports` in `package.json`.
- **TypeScript:** no `any`; no non-null assertion without a comment that says why; named exports only, except where a tool requires a default export; relative imports carry the `.ts` or `.tsx` extension.
- **Boundaries:** all data that enters a process (HTTP, WebSocket, ACP, environment, files) is parsed with Zod before use.
- **Errors:** throw `Error` subclasses whose message names what failed; never swallow an error; log an error once, at the boundary where it is handled.
- **What to test:** the wording of constitution rule 19, as a list of what is tested from the start, what is not, the bug rule, and "coverage is a floor, never the reason for a test".
- **Tests:** unit tests use `bun:test` and live next to the code they test as `<name>.test.ts`; they are written first for each acceptance criterion, as constitution rule 9 requires; Playwright tests live under `e2e/` in the app they exercise and are named `<name>.e2e.ts`, which `bun test` does not pick up.
- **Dependencies:** added with `bun add --exact --cwd <workspace>`; a new runtime or development dependency follows constitution rule 13.
- **Comments and language:** English; a comment says why, not what.
- **UI texts:** no user-visible text is written in component code; every text comes from the translation files for German and English.
- **Accessibility:** every control works with the keyboard and has an accessible name; a state is never shown by colour alone.
- **Logging:** logs are structured (one JSON object per line) with the levels `debug`, `info`, `warn` and `error`.
- **UI:** by reference to the design rules in `CLAUDE.md`, not copied.
- **Git:** by reference to constitution section 6.

The document says once that rules which Biome reports at error level are not repeated.
`noExplicitAny` and `noNonNullAssertion` are warnings in this repository, so the two
TypeScript rules above stay.

#### B4 · `docs/adr/`

- `docs/adr/0000-template.md` with the sections Title, Status (`proposed`, `accepted`, `superseded by NNNN`), Date, Context, Decision, Consequences, Alternatives considered.
- `docs/adr/README.md` says when an ADR is required (the wording of constitution rule 14), how files are named (`NNNN-kebab-title.md`, four digits, counting from 0001), that an ADR is written during Specify and approved with its spec, and that an accepted ADR is never edited, only superseded.

#### B5 · `docs/templates/package-readme.md`

A template with the sections of constitution rule 11 (purpose, public API or commands, configuration, an example) plus two more: installation inside the monorepo, and how to run the package's tests. Placeholders are written as `{{placeholder}}`. An HTML comment directly below the frontmatter block says how to use the template.

#### B6 · GitHub issue forms

The forms follow the structure of the issue forms in a reference repository (read 2026-11-27), adapted to pulk. No delivered file outside `docs/specs/` names that repository.

- `.github/ISSUE_TEMPLATE/planned_work.yml` — "Planned work". Required: user story (one line per role: user, self-hoster, maintainer, agent author), "In one minute" (3 to 6 bullets), problem, proposal. Optional: acceptance criteria, out of scope, dependencies (blockers, related issues, and the spec `docs/specs/<NNN>-<slug>`). The description tells the author to add the label `enhancement` or `documentation` and to name the affected packages.
- `.github/ISSUE_TEMPLATE/bug_report.yml` — "Bug report", label `bug`. Fields: what happened, what you expected, steps to reproduce, versions (pulk, Bun, OS, browser, agent), error output, configuration excerpt. Descriptions ask for the removal of private data.
- `.github/ISSUE_TEMPLATE/feedback.yml` — "Feedback", label `enhancement`. Fields: your feedback, example, pulk version.
- `.github/ISSUE_TEMPLATE/config.yml` — `blank_issues_enabled: false` and a contact link to the documentation (B11 adds a second link) with `name`, `url` (`https://github.com/lorenzh/pulk/tree/main/docs`) and `about`. Issues filed through the API or `gh issue create --body` are not affected by this setting.
- Each form parses as YAML and has the top-level keys `name`, `description`, and `body`; every element of `body` is of type `textarea` or `input` and has an `id` that is unique within its form.

#### B11 · Security

**`docs/security.md`** — `Status: target state`, with the frontmatter block of B9. Sections, in this order:

1. **Assets** — the machines and what an agent can do on them; machine tokens; user credentials and sessions; chat content and command output; the agents' own credentials, which stay on the machine: the daemon never sends them itself, but agent output can contain secrets and is stored as sensitive data.
2. **Trust boundaries and attackers** — the four boundaries browser–hub, hub–daemon, daemon–agent process, agent–machine, and these attackers: an unauthenticated attacker on the network; a signed-in user who targets another user's machine; a stolen machine token or a compromised daemon; an agent whose output is malicious or prompt-injected; malicious content rendered in the chat.
3. **Fixed rules** — exactly these:
   - The daemon does not answer a permission request with "allow" before the hub recorded the approval of a signed-in user who owns the machine.
   - The hub authorizes every request against the owner of the machine, bot or conversation it names.
   - The hub stores machine tokens and pairing codes only as hashes. A pairing code works once and expires after ten minutes.
   - A machine token can be revoked in the UI; the daemon stores it in a file that only its operating-system user can read.
   - Connections use TLS (`wss://`, `https://`), except to `localhost` in development.
   - All data from outside a process is parsed with Zod, and messages have a size limit.
   - Agent output is untrusted: the UI never renders it as raw HTML (Markdown only through a renderer with raw HTML off), and the hub never interprets it as a command.
   - Session cookies are `HttpOnly`, `SameSite=Lax` and, except on `http://localhost` in development, `Secure`; state-changing requests are protected against cross-site request forgery.
   - The hub checks the `Origin` header on every WebSocket upgrade from a browser.
   - Sign-in and pairing are rate-limited.
   - Secrets never appear in the repository, in logs or in error messages.
4. **Known limits and open points** — exactly these, each marked as a future ADR: the hub is trusted, so a compromised hub can approve commands; the approval gate covers only what an agent asks permission for, so an agent configured to run commands without asking never reaches it; sandboxing of agents on the machine; an audit log of approvals; multi-user roles.

**`SECURITY.md`** at the repository root (no frontmatter): vulnerabilities are reported privately through GitHub's "Report a vulnerability" on the repository's Security tab, not as a public issue; only the latest state of `main` is supported until the first release; a report is acknowledged within seven days. `.github/ISSUE_TEMPLATE/config.yml` gains a second contact link "Report a security vulnerability" that points to `https://github.com/lorenzh/pulk/security/policy`. Enabling private vulnerability reporting in the repository settings is a manual step of the owner and is named in the delivery report.

**`docs/code-conventions.md`** gains the section "Security" with exactly these seven rules: processes are started with an argument array, never with a shell string built from input; a path from outside is normalised and checked against its allowed root before use; secrets come from the environment or a secret file and are never committed; tokens are compared in constant time; errors and logs carry no secret and no personal data; no `eval` and no dynamic code; HTML from agents or users is never injected into the page.

**`docs/architecture.md`** links to `docs/security.md` from its sections 5 and 6, and `docs/README.md` lists it.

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

- `biome.json`
- `bunfig.toml`
- `docs/code-conventions.md`
- `docs/adr/0000-template.md`
- `docs/adr/README.md`
- `docs/templates/package-readme.md`
- `.github/ISSUE_TEMPLATE/planned_work.yml`
- `.github/ISSUE_TEMPLATE/bug_report.yml`
- `.github/ISSUE_TEMPLATE/feedback.yml`
- `.github/ISSUE_TEMPLATE/config.yml`
- `SECURITY.md`

**Out of bounds:** every other file.
**Workspace:** `<worktree>`, branch `004-project-docs`. Do not commit; leave edits in the working tree.

## Acceptance criteria

- [x] 1. `biome.json` holds the three rules in exactly the shape of B10; nothing else in the file changes; `bun run check` exits 0
- [x] 2. Complexity observation, in a throwaway directory outside the repository with a copy of `biome.json`: a function above cognitive complexity 15 makes `bunx @biomejs/biome@2.6.9 check` exit non-zero and name `noExcessiveCognitiveComplexity`; a simple function passes. Commands and output are in the report
- [x] 3. Boundary observation, in a throwaway Bun workspace outside the repository with a copy of `biome.json`: an import of an undeclared `@pulk/*` package fails through `noUndeclaredDependencies`; a relative import into another workspace fails through `noRestrictedImports`; a relative import inside the same workspace passes (use a folder name other than `apps` or `packages`)
- [x] 4. `bunfig.toml` holds exactly the three `[test]` settings of B10. Coverage observation, in a throwaway directory with a copy of it: `bun test` exits non-zero when one loaded file is below 80 % and 0 when all are at or above. In the repository `bunx lefthook run pre-push --force` exits 0
- [x] 5. `docs/code-conventions.md`: exactly the rules of B3 (one sentence each; "What to test" as a list with the wording of rule 19 from spec B8 A11), the three rules that B10 adds with the enforcing file each, the "Security" section with exactly the seven rules of B11, the UI and Git references, and the one sentence on Biome error-level rules
- [x] 6. `docs/adr/0000-template.md` and `docs/adr/README.md` as B4 fixes them; the "when required" text is the wording of rule 14 from spec B8 A4
- [x] 7. `docs/templates/package-readme.md` as B5 fixes it: the six sections, `{{placeholder}}` placeholders, frontmatter block with placeholder values, an HTML comment below the frontmatter (a blank line between them is allowed)
- [x] 8. The four files under `.github/ISSUE_TEMPLATE/` as B6 and B11 fix them. Each form parses as YAML (`bun -e` with `Bun.YAML.parse`, or Python `yaml`), has `name`, `description`, `body`; every body element is `textarea` or `input` with an `id` unique in its form; required fields as B6 lists; labels as B6 lists; `config.yml` has `blank_issues_enabled: false` and the two contact links with `name`, `url`, `about`
- [x] 9. `SECURITY.md` at the root as B11 fixes it, without frontmatter
- [x] 10. `grep -rn 'a reference repository' . --include='*' --exclude-dir=.git --exclude-dir=node_modules --exclude-dir=specs` finds nothing
- [x] 11. Each new Markdown file under `docs/` opens with the frontmatter block of B9, and `node <docs.mjs> query -t <one of its tags> --root <repo> --limit 1000` and `query -k <one of its keywords> ...` each return the file (for `docs/code-conventions.md` and `docs/adr/README.md`; the two templates carry placeholder values and are exempt from the query check). Reuse tags that task 01 seeded where they fit (`list-tags`); list every new tag in the report
- [x] 12. Read: no file states anything that contradicts or goes beyond the copied spec text in substance; every "exactly these" list is checked item by item, with no item missing and none added
- [x] 13. `bun run fix` was run and `bun run check` exits 0

## Baseline commands for this surface

**Captured at:** f1f3240 — Merge pull request #2 (re-run at the branch head before task 01; the branch differs from it only under `docs/specs/`)

| Command                                 | Can this task break it?               | Baseline result                                           |
| --------------------------------------- | ------------------------------------- | --------------------------------------------------------- |
| `bun run check`                         | yes — formats Markdown, YAML and JSON | exit 0                                                    |
| `bunx lefthook run pre-push --force`    | yes — configuration changes           | exit 0 (typecheck skipped, test passes with no test file) |
| `bun run typecheck`, `bun test` by hand | no                                    | known-red: TS18003, 0 test files                          |

**Known-red:** `bun run typecheck` and `bun test` by hand, until the first package exists.

## On success

- **Commit:** the files above, this task file, `docs/specs/004-project-docs/log.md`
- **Message:** `004-project-docs task 02: Conventions, templates, forms and quality gates`

## Verify log

| Attempt | Criteria met | Baseline held | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------- | ------------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1       | 1–13         | yes           | 1: `git diff biome.json` adds only the three rules in the B10 shape (the `preset` line gains a comma); `bun run check` → "Checked 30 files … No fixes applied.", exit 0. 2: `/tmp` copy of `biome.json` (VCS off, no git there): a nested `if`/`for`/`while` function → `bunx @biomejs/biome@2.6.9 check complex.ts` exit 1, "lint/complexity/noExcessiveCognitiveComplexity … Excessive complexity of 36 detected (max: 15)"; a one-line ternary → exit 0 (one `useMathMinMax` warning only). 3: `/tmp` git repo, root workspaces `apps/*`, `packages/*`, `bun install`: `apps/web` importing undeclared `@pulk/b` → exit 1 via `lint/correctness/noUndeclaredDependencies`; `apps/web` importing `../../../packages/a/src/index.ts` → exit 1 via `lint/style/noRestrictedImports` with the B10 message; `apps/web` importing `./lib/helper.ts` and declared `@pulk/a` → exit 0. 4: `bunfig.toml` holds exactly `[test]` with the three settings; `/tmp` copy: one file at 33.33 % funcs / 18.18 % lines → `bun test` exit 1; all files at 100 % → exit 0; test files not listed (skip works). `bunx lefthook run pre-push --force` → typecheck skipped, test passes, exit 0. 5: read item by item against B3, B10, B11 (see task review notes). 6: template has Title (H1), Status with the three values, Date, Context, Decision, Consequences, Alternatives considered; README quotes rule 14 identical to B8 A4, names `NNNN-kebab-title.md`, four digits, from `0001`, Specify and approval with the spec, never edited, only superseded. 7: six sections (Purpose, Installation, Public API or commands, Configuration, Example, Tests), `{{placeholder}}` throughout, frontmatter with placeholder values, HTML comment after one blank line. 8: `Bun.YAML.parse` on all four: forms have `name`, `description`, `body`; all elements `textarea`/`input`; ids unique; `planned_work` required = user-story, summary, problem, proposal, no `labels`, description names `enhancement`/`documentation` and packages; `bug_report` labels `[bug]`, six fields; `feedback` labels `[enhancement]`, three fields; `config.yml` `blank_issues_enabled: false`, links Documentation (`…/tree/main/docs`) and "Report a security vulnerability" (`…/security/policy`), each with `name`, `url`, `about`. 9: `SECURITY.md` without frontmatter: private report via Security tab "Report a vulnerability", not a public issue; only latest `main` until first release; acknowledged within seven days. 10: grep → no match, exit 1. 11: `query -t quality-gates` and `-k "cognitive complexity"` → code-conventions.md; `-t adr` and `-k supersede` → adr/README.md (all `--limit 1000`); frontmatter 5/10 and 4/7 tags/keywords, flow lists, no emphasis characters. 12: no statement beyond the spec in substance; every "exactly these" list complete. 13: `bun run fix` then `bun run check` exit 0. |

**Verifier:** requested `opus`, effective Opus 5.5 (`claude-opus-5-5`, self-reported), cold context
**Verdict:** met

## Task review

| Question                                              | Answer | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Were copied rules obeyed?                             | yes    | §3.1: all text English. §3.3: only `bun`, `bunx` and `node` (docs.mjs) used. §3.5: `bun run check` exit 0. §3.7: no hook skipped. Spec general: `Status: target state` under the title of `code-conventions.md`; the ADR README describes a process, not code. B9: flow lists, blank line after `---`, counts in range. Execution agreement: see notes. Plan: rules 13, 14, 19 judged against B8 A1, A4, A11; links to `CONSTITUTION.md` section 6 (Delivery: branches, commits, PRs) resolve. |
| Did edits stay within the task surface?               | yes    | `git status --short` before the records → ` M biome.json`, `?? .github/`, `?? SECURITY.md`, `?? bunfig.toml`, `?? docs/adr/`, `?? docs/code-conventions.md`, `?? docs/templates/`; the eleven listed files only.                                                                                                                                                                                                                                                                               |
| Is the work finished?                                 | yes    | Criteria 1–13 met; no `TODO` or `pending`; template placeholders are intended.                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Is the diff legible without its author's explanation? | yes    | Each section of each file maps to a named item of B3, B4, B5, B6, B10 or B11.                                                                                                                                                                                                                                                                                                                                                                                                                  |

Notes (info, carry to the branch review):

- New tags: `code-conventions`, `testing`, `quality-gates`, `adr`. Reused from task 01: `tooling`, `security`, `architecture`, `tech-stack`. The two templates carry placeholder tags, which `list-tags` reports as untagged (exempt by B9).
- Boundary gate gap (spec shape, not implementation): in the `/tmp` workspace, `packages/a/src/sibling.ts` importing `../../b/src/index.ts` (a sibling workspace reached without the `packages` segment) exits 0. The `**/packages/**` pattern only catches relative paths that name `packages/` or `apps/`, so B10's "a relative path into another workspace fails" holds for cross-folder imports, not for siblings in the same folder. The implementation matches the B10 shape exactly; whether to widen the pattern is a spec question.
- Wording additions judged not to be new substance: `code-conventions.md` scopes itself to `apps/*` and `packages/*` and its Biome sentence adds "except the quality gates that this repository adds" (B10 itself places those gates in the document); "Comments and language" reads "Code and comments are written in English" for B3's bare "English"; "This list follows constitution rule 19" (reference); "What to test" omits rule 19's first sentence and its below-threshold and stray-test sentences, which B3 does not list. `adr/README.md` adds a one-line ADR definition, "copy it to start a new ADR", and "in the same change as its spec" (follows from "written during Specify and approved with its spec"). The package README Installation section shows the `workspace:*` entry and `bun install` (CLAUDE.md facts). `SECURITY.md` adds a numbered how-to and "describe the vulnerability and the steps that reproduce it". `bug_report.yml` uses `render: text` and names the three agents of CLAUDE.md.
- Owner manual step for the delivery report: enable private vulnerability reporting in the repository settings (B11).

**Task review verdict:** clean (no blocking finding).
