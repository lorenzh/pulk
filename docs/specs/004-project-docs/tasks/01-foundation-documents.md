# Task 01: Foundation documents

**Origin:** plan
**Path:** normal
**Status:** done
**Verify attempts:** 1 / 3
**Compiled against constitution ratified:** 2026-11-27 (f1f3240)
**Complexity:** medium — three documents that introduce the binding structure
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5)
**Routes:** native Agent tool / Anthropic / inherited effort; models as named in the tiers
**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. One packet repair and one unusable-output retry before fallback. 3 attempts. Terminal failure: the PR stays a draft marked incomplete.

## Goal

`docs/tech-stack.md`, `docs/architecture.md` and `docs/security.md` exist with the content the spec fixes.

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

#### B1 · `docs/tech-stack.md`

One table per area with the columns choice, purpose, and status (`in use` or `planned`).
A version is written only where `package.json` pins it or where a decision or `CLAUDE.md`
fixes the major version (React 19, Tailwind v4, Biome 2, Bun 1.4.x); every other entry
says "pinned when added". The tables contain exactly these choices plus the SonarQube row that B10 adds:

| Area                                       | Choice                                                                  | Status  |
| ------------------------------------------ | ----------------------------------------------------------------------- | ------- |
| Runtime, package manager, unit test runner | Bun 1.4.x, `bun:test`                                                   | in use  |
| Language                                   | TypeScript, strict; no build step for server code and packages          | in use  |
| Lint and format, git hooks                 | Biome 2, Lefthook                                                       | in use  |
| Hub HTTP and WebSocket server              | Hono on `Bun.serve`                                                     | planned |
| Web UI                                     | React 19 single-page app, built with Vite                               | planned |
| UI routing and server state                | TanStack Router, TanStack Query                                         | planned |
| UI styling and components                  | Tailwind v4, shadcn/ui theme, `hx-` components, Geist and Geist Mono    | planned |
| Validation and wire types                  | Zod                                                                     | planned |
| Persistence                                | SQLite through `bun:sqlite`, Drizzle ORM, behind a repository interface | planned |
| Authentication                             | better-auth, e-mail and password first                                  | planned |
| Agent protocol                             | Agent Client Protocol TypeScript SDK (`@agentclientprotocol/sdk`)       | planned |
| End-to-end tests                           | Playwright                                                              | planned |

A section "Founding decisions" follows with one row per decision and exactly these reasons:

| Decision                                     | Reason                                                                                                                    |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| React single-page app with Vite; Hono on Bun | The UI is a signed-in live app without a need for server rendering; one hub process and one port are simple to self-host. |
| SQLite behind a repository interface         | No database server for the self-hoster; the interface keeps PostgreSQL possible.                                          |
| Drizzle                                      | Typed queries and migrations for SQLite and PostgreSQL; better-auth has an adapter for it.                                |
| Daemon dials the hub over WebSocket          | Machines sit behind NAT or a firewall; no inbound port is needed.                                                         |
| Own protocol instead of raw ACP              | The hub and the UI stay independent of ACP details and of single agents.                                                  |
| better-auth                                  | Login and session code is security-critical; a maintained library replaces own code.                                      |
| TanStack Router and Query                    | Typed routing and a server-state cache without a framework server.                                                        |
| Fine package cut                             | Clear boundaries; `db` and `acp` are testable alone.                                                                      |

The section ends with: the founding stack is approved with change 004; `@agentclientprotocol/sdk`
is an approved exception to the age threshold of constitution rule 13; replacing or removing
a choice needs an ADR.

#### B2 · `docs/architecture.md`

`Status: target state`. Sections, in this order:

1. **Overview** — what pulk is, and one Mermaid diagram with browser, hub, database, daemon, and agent processes and the direction of each connection. The diagram's validity is not machine-checked; the verifier reads it.
2. **Components** — one subsection per workspace with its responsibility and what it must not do:
   - `apps/hub`: HTTP API, WebSocket endpoints for browsers and daemons, authentication, persistence. Serves the built web UI as static files from the build output of `apps/web`; that is a file path and a build order, not an import.
   - `apps/web`: the React single-page app. Talks only to the hub.
   - `apps/daemon`: runs on each machine, starts and supervises agent processes, speaks ACP to them and the pulk protocol to the hub.
   - `packages/protocol`: Zod schemas and types of the daemon–hub messages, the browser–hub WebSocket messages, and the hub HTTP API.
   - `packages/db`: schema, migrations, and the repository interface with its SQLite implementation.
   - `packages/acp`: ACP client and one adapter per agent (Claude Code, Codex, Cursor).
   - `packages/ui`: `hx-` components, theme, tokens.
   - `packages/shared`: small helpers without npm dependencies.
3. **Dependency rules** — exactly this matrix (row imports column), and the sentence that every import not marked is forbidden:

   |                     | protocol | db  | acp | ui  | shared |
   | ------------------- | -------- | --- | --- | --- | ------ |
   | `apps/hub`          | yes      | yes | no  | no  | yes    |
   | `apps/web`          | yes      | no  | no  | yes | yes    |
   | `apps/daemon`       | yes      | no  | yes | no  | yes    |
   | `packages/protocol` | —        | no  | no  | no  | yes    |
   | `packages/db`       | no       | —   | no  | no  | yes    |
   | `packages/acp`      | no       | no  | —   | no  | yes    |
   | `packages/ui`       | no       | no  | no  | —   | yes    |
   | `packages/shared`   | no       | no  | no  | no  | —      |

   No workspace imports an app.
4. **Daemon–hub connection** — the daemon opens one outgoing, persistent WebSocket; `wss://` is required except for `ws://` to `localhost` in development; no inbound port on the machine; typed JSON envelopes from `packages/protocol`, validated on both sides; reconnect with exponential backoff; the hub never receives raw ACP messages. The daemon sends its protocol version when it connects, and the hub refuses a version it does not support with a message that names both versions.
5. **Pairing and authentication** — users sign in through better-auth with a session cookie. A machine pairs with a one-time code shown in the UI and receives a long-lived token that the hub can revoke. The daemon stores the token on the machine.
6. **Command approval** — a permission request travels agent → daemon → hub → browser and the answer travels back the same way. The daemon does not answer a permission request with "allow" before the hub recorded the approval.
7. **Bot states** — the seven states `idle`, `thinking`, `working`, `waiting`, `blocked`, `done`, `offline`. The daemon reports state changes; the hub sets `offline` when the daemon's connection is lost.
8. **Live updates to the UI** — the browser holds one WebSocket to the hub for bot states, chat output, and approval requests; everything else uses the HTTP API.
9. **Data** — the entities user, session, account and verification (the last three owned by better-auth, which writes them through its own Drizzle adapter, not through the repository interface), machine, pairing code, machine token, bot, conversation, message, approval, with one line each. No column-level schema. Migrations only move forward and run automatically when the hub starts.
10. **Open points** — exactly these and the one that B10 adds, each marked as a future ADR: how the daemon is distributed and updated; multi-user roles; retention of chat history; what happens to a pending approval and a running agent while the hub is unreachable; who terminates TLS (hub or reverse proxy); whether an RPC layer (tRPC or oRPC) replaces hand-written calls between the web UI and the hub, decided with the first change that builds API routes (until then the contract is Zod schemas in `packages/protocol` and plain Hono routes); which protocol versions a hub accepts from older daemons; which library carries the UI texts in German and English.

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

#### B10 · Quality gates in configuration

- `biome.json` sets three lint rules to error level, in this shape (verified on Biome 2.6.9 in throwaway workspaces, 2026-11-28): `complexity.noExcessiveCognitiveComplexity` as `{ "level": "error", "options": { "maxAllowedComplexity": 15 } }`; `correctness.noUndeclaredDependencies` as `"error"`; and `style.noRestrictedImports` as `{ "level": "error", "options": { "patterns": [{ "group": ["**/packages/**", "**/apps/**"], "message": "Import other workspaces by package name, never by relative path." }] } }`. `bun run check` exits 0 on the repository after the change.
- Observation for the complexity gate: in a throwaway directory with the repository's `biome.json`, a function of cognitive complexity above 15 makes `biome check` exit non-zero and name the rule; a simple function passes.
- Observation for the boundary gates: in a throwaway workspace with the repository's `biome.json`, an import of an undeclared `@pulk/*` package exits non-zero through `noUndeclaredDependencies`, a relative import into another workspace exits non-zero through `noRestrictedImports`, and a relative import inside the same workspace passes.
- Together the gates enforce the import matrix of B2.3: a workspace lists only the `workspace:*` dependencies the matrix allows; an undeclared import fails; a relative path into another workspace fails. Every package that a workspace imports, also a development tool such as Playwright, is declared in that workspace's `package.json`. Not machine-checked: a deep import by package name past the `exports` field, which Bun rejects at run time.
- A new `bunfig.toml` at the repository root sets `[test]` `coverage = true`, `coverageSkipTestFiles = true`, and `coverageThreshold = { lines = 0.8, functions = 0.8 }`. The threshold applies to each file that a test run loads, not to the average; a file that no test loads is not measured (verified in a throwaway directory, 2026-11-28).
- Observation for the coverage gate: in a throwaway directory with a copy of `bunfig.toml`, `bun test` exits non-zero when one loaded file is below 80 % and 0 when all are at or above it. In the repository, `bunx lefthook run pre-push --force` still exits 0 while no test file exists.
- `docs/tech-stack.md` lists SonarQube as `planned` with the note "after CI and a server exist; adds duplication, coverage history and security analysis", and does not list Sheriff. `docs/architecture.md` adds the open point "Sheriff for module boundaries inside a package, once it supports TypeScript 7". `docs/code-conventions.md` gains three rules, each with the file that enforces it: "a function stays at or below cognitive complexity 15"; "each file that a test loads keeps at least 80 % of its lines and functions covered"; "another workspace is imported by its package name, never by a relative path".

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

- `docs/tech-stack.md`
- `docs/architecture.md`
- `docs/security.md`

**Out of bounds:** every other file.
**Workspace:** `<worktree>`, branch `004-project-docs`. Do not commit; leave edits in the working tree.

## Acceptance criteria

- [x] 1. The three files exist; each carries the line `Status: target state` directly under its title (tech-stack lists planned choices, so the general rule applies to it too)
- [x] 2. Each new Markdown file under `docs/` opens with the frontmatter block of B9, and `node <docs.mjs> query -t <one of its tags> --root <repo> --limit 1000` and `query -k <one of its keywords> ...` each return the file. This task seeds the tag vocabulary: reuse one tag across the three files where it fits, and list every tag in the report
- [x] 3. `docs/tech-stack.md`: every row of the B1 table is present with the same choice and status; the SonarQube row of B10 is present as `planned` with its note; `grep -ci sheriff docs/tech-stack.md` → 0; a version appears only where B1 allows it; the "Founding decisions" section has the eight rows with the reasons of B1 and ends with the three statements of B1's last paragraph
- [x] 4. `docs/architecture.md`: the ten sections of B2 in order; one fenced `mermaid` block in the overview (read for syntax and connection directions); the import matrix is cell for cell the matrix of B2.3 with the sentence that every unmarked import is forbidden and that no workspace imports an app; sections 4 to 9 contain every statement of B2; the open points are exactly the eight of B2.10 plus the Sheriff point of B10, each marked as a future ADR; sections 5 and 6 link to `security.md`; the B10 sentence on what is and is not machine-checked for boundaries is present
- [x] 5. `docs/security.md`: the four sections of B11 in order; the assets and the five attackers; exactly the eleven fixed rules; exactly the five known limits, each marked as a future ADR
- [x] 6. Only the parts of B11 and B10 that concern these three files are in scope: `SECURITY.md`, `config.yml`, `docs/code-conventions.md`, `docs/README.md`, `biome.json` and `bunfig.toml` are not touched (`git status --short` lists only the three files)
- [x] 7. Read: no file states anything that contradicts or goes beyond the copied spec text in substance; every "exactly these" list is checked item by item, with no item missing and none added
- [x] 8. `bun run fix` was run and `bun run check` exits 0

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
- **Message:** `004-project-docs task 01: Foundation documents`

## Verify log

| Attempt | Criteria met | Baseline held | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------- | ------------ | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | 1–8          | yes           | 1: `Status: target state` on line 11 of each file, under the title. 2: frontmatter 4/5/5 tags, 10/10/10 keywords, no emphasis characters; `query -t tooling` and `-k drizzle` → tech-stack.md, `-t protocol` and `-k "import matrix"` → architecture.md, `-t threat-model` and `-k "prompt injection"` → security.md (all `--limit 1000`). 3: twelve B1 areas present with the same choices and statuses (Bun 1.4.x and `bun:test` as two rows of one area table); SonarQube `planned` with the B10 note; `grep -ci sheriff docs/tech-stack.md` → 0; versions only Bun 1.4.x, React 19, Tailwind v4, Biome 2 and the root `package.json` pins TypeScript 7.0.2, Biome 2.6.9, Lefthook 2.2.4, every other entry "pinned when added"; eight founding decisions with the B1 reasons verbatim; closing paragraph with the three statements (rule 13 is the dependency rule of B8 A1). 4: ten sections in B2 order; one `mermaid` flowchart (valid syntax; browser → hub, hub → database, daemon → hub, daemon → agents, arrows from the opening side); matrix identical cell by cell to B2.3 plus the forbidden sentence and "No workspace imports an app."; sections 4–9 hold every B2 statement; nine open points (eight of B2.10 in order plus Sheriff), each "(future ADR)"; sections 5 and 6 link `security.md`; B10 machine-check sentence present. 5: four B11 sections in order; five assets; four boundaries, five attackers; eleven fixed rules; five limits, each "(future ADR)". 6: `git status --short` → only the three files. 7: read item by item, nothing missing, added or changed in substance. 8: `bun run check` → "Checked 21 files … No fixes applied.", exit 0. |

**Verifier:** requested `opus`, effective Opus 5.5 (`claude-opus-5-5`, self-reported), cold context
**Verdict:** met

## Task review

| Question                                              | Answer | Evidence                                                                                                                                                                                                                                                                                                          |
| ----------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Were copied rules obeyed?                             | yes    | §3.1: all text English. §3.3: only `bun` and `node` (docs.mjs) used. §3.5: `bun run check` exit 0. §3.7: no hook skipped. Spec general: status line in all three. B9: flow lists, 3–6 tags, 5–10 keywords, blank line after `---`. Plan: rule 13 judged against B8 A1; `adr/README.md` link targets a later task. |
| Did edits stay within the task surface?               | yes    | `git status --short` before the records → `?? docs/architecture.md`, `?? docs/security.md`, `?? docs/tech-stack.md`; no other file changed.                                                                                                                                                                       |
| Is the work finished?                                 | yes    | Criteria 1–8 met; no placeholder, `TODO` or `pending` in the three files.                                                                                                                                                                                                                                         |
| Is the diff legible without its author's explanation? | yes    | Every section maps to a numbered item of B1, B2, B10 or B11; the "Must not" lines of B2.2 restate the matrix and B2.4.                                                                                                                                                                                            |

Notes (info, carry to the branch review):

- Tag vocabulary seeded: `architecture` (all three), `hub`, `daemon` (architecture, security), `security` (architecture, security), `protocol`, `tech-stack`, `dependencies`, `tooling`, `threat-model`.
- `docs/tech-stack.md` links `adr/README.md` and `docs/CONSTITUTION.md` ("rule 13"): the ADR index comes with a later task, and rule 13 exists only after task 03; the link check of task 04 must confirm both.
- `docs/architecture.md` B2.2 "Must not" lines are derived from the matrix, B2.2 and B2.4 (hub: no raw ACP; daemon: no inbound port, no raw ACP to the hub; shared: no npm package). Wording choice, no new rule.
- `docs/tech-stack.md` intro says a `planned` choice "arrives with the first change that needs it", and gives each library a purpose cell. Wording that explains the status and purpose columns of B1; not a new rule.
- The Mermaid diagram does not draw the hub serving the built web UI; B2.1 does not ask for it, and the Components section states it.

**Task review verdict:** clean (no blocking finding).
