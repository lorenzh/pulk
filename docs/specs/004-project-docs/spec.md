# Spec: Project documentation

**Change request:** "Als nächstes möchte ich eine architecture, code-conventions, Tech-Stack, issue template, readme template, und eine readme für die docs anlegen." Extended on 2026-11-27 by an ADR template, the issue forms of a reference repository as the model, and constitution amendments. Issue: https://github.com/lorenzh/pulk/issues/4
**Lane:** full — the architecture document fixes shared contracts (package boundaries, the daemon–hub protocol, auth) for every later change, and the constitution is amended.

## In one minute

- **Neu, alles englisch:** `docs/README.md` mit Glossar, `architecture.md`, `tech-stack.md`, `code-conventions.md`, `security.md`, ADR-Vorlage, README-Vorlage für Pakete, `SECURITY.md`, drei Issue-Formulare nach dem Vorbild von a reference repository.
- **Tech-Stack:** React-SPA mit Vite, Hub als ein Bun-Prozess mit Hono, SQLite mit Drizzle (Postgres bleibt möglich), better-auth, Zod, ACP-SDK, Playwright. SonarQube später; Sheriff erst mit TypeScript-7-Unterstützung; tRPC/oRPC offen bis zur ersten API-Änderung.
- **Architektur:** Der Daemon wählt sich per WebSocket beim Hub ein und meldet seine Protokollversion. Paketschnitt mit fester Import-Tabelle. Der Daemon beantwortet keine Freigabe-Anfrage eines Agenten mit „erlaubt", bevor der Hub die Freigabe gespeichert hat.
- **Sofort wirksame Grenzen:** `biome.json` macht Funktionen über Komplexität 15, nicht deklarierte Importe und relative Importe in andere Pakete zu Fehlern. `bunfig.toml` verlangt 80 % Abdeckung je Datei, die ein Test lädt.
- **Constitution, Regeln 13 bis 20:** npm-Pakete nach festen Kriterien; ADR-Pflicht bei Grundsatzänderungen; Specs dürfen Doku-Änderungen vorschlagen; Wettbewerb bei „high" (Opus gegen Fable, Verlierer gelöscht); Review nach `lorenzh:reviewing-changes`; Doku mit `managing-docs` und Kopfblock; sinnvoll statt viel testen; Security-Regeln mit eigenem Security-Review.
- **Unverändert:** kein Anwendungscode, keine Pakete, keine Abhängigkeiten, kein CI (Issues #6 bis #9). Die neuen Regeln gelten ab der nächsten Änderung; nur Review- und Doku-Regel gelten schon jetzt.
- **Bitte prüfen, Paket-Kriterien:** zwei Jahre alt, 100 000 Downloads pro Woche, Release in zwölf Monaten, freie Lizenz, keine schweren Lücken, exakt gepinnt. Ausnahmen nur ausdrücklich in der Spec; erste Ausnahme ist das ACP-SDK.
- **Bitte prüfen, Coverage:** Die Grenze gilt je Datei, nicht im Schnitt. Reine Verdrahtungs-Dateien dürfen mit Begründung im Task-Protokoll von der Messung ausgenommen werden; die Grenze selbst ändert nur ein ADR.
- **Bitte prüfen, Security:** Bedrohungsmodell, elf feste Regeln und die Sieben-Tage-Zusage in `SECURITY.md` sind mein Vorschlag. Bekannte Grenze: Die Freigabe greift nur, wenn der Agent überhaupt fragt.
- **Bitte prüfen, meine übrigen Vorschläge:** Liste P1 bis P24 in der Spec (z. B. Drizzle, TanStack, Code-Regeln, Datenobjekte, offene Punkte).
- **Dein Handgriff danach:** vertrauliche Sicherheitsmeldungen in den GitHub-Einstellungen einschalten.
- **Lücke:** Die Design-Artefakte konnte ich nicht lesen; zur UI steht nur, was `CLAUDE.md` sagt.

## Problem

pulk has a constitution but no project documentation. A developer or agent who builds the
first package has no source for the architecture, the libraries to use, the conventions,
or the form of an issue, a package README or a decision record. Each later change would
decide these again.

## Current behaviour

**Read at:** f1f3240 (origin/main)

- `docs/` holds only `CONSTITUTION.md` and `specs/` (`git ls-tree -r --name-only origin/main`).
- No `.github/` directory exists, so the repository has no issue template.
- No package exists under `apps/` or `packages/`; no README exists anywhere.
- `CLAUDE.md` states the known facts: Bun 1.4.x, strict TypeScript, "Bun runs TypeScript directly, so there is no build step", Biome 2, Lefthook, a daemon per machine that starts coding agents (Claude Code, Codex, Cursor) over the Agent Client Protocol, a hub that serves the web UI, a shadcn/ui theme under Tailwind v4, `hx-` components, seven bot states, Geist fonts.
- Constitution rules that bind the content: rule 5 (Biome), 9 (`bun:test`, test first), 10 (Playwright), 11 (developer README per package), 12 (documentation task last).
- Biome 2.6.9 formats Markdown and parses YAML under `.github/`; it does not check Mermaid content or relative links (tested by the cold challenger with throwaway files, 2026-11-27). The `pre-commit` hook covers neither `.md` nor `.yml`.
- GitHub labels `bug`, `enhancement` and `documentation` exist (`gh label list`).
- npm registry, 2026-11-27: `@agentclientprotocol/sdk` was first published 2025-10-10. hono (2021), drizzle-orm (2021), zod (2020), @tanstack/react-router (2022) and better-auth (2024-04-22) are older than two years.
- The three design artifacts named in `CLAUDE.md` cannot be read from this session (no Artifact tool; the docs connector answers `deny / access`). UI statements come from `CLAUDE.md` only.
- Nothing of the request exists yet.

## Behaviour after the change

All documents are English Markdown or YAML. Changed Markdown and YAML files are formatted
with `bun run fix`, and `bun run check` exits 0. A document that describes code that does
not exist yet carries the line `Status: target state` under its title.

### B1 · `docs/tech-stack.md`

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

### B2 · `docs/architecture.md`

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

### B3 · `docs/code-conventions.md`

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

### B4 · `docs/adr/`

- `docs/adr/0000-template.md` with the sections Title, Status (`proposed`, `accepted`, `superseded by NNNN`), Date, Context, Decision, Consequences, Alternatives considered.
- `docs/adr/README.md` says when an ADR is required (the wording of constitution rule 14), how files are named (`NNNN-kebab-title.md`, four digits, counting from 0001), that an ADR is written during Specify and approved with its spec, and that an accepted ADR is never edited, only superseded.

### B5 · `docs/templates/package-readme.md`

A template with the sections of constitution rule 11 (purpose, public API or commands, configuration, an example) plus two more: installation inside the monorepo, and how to run the package's tests. Placeholders are written as `{{placeholder}}`. An HTML comment directly below the frontmatter block says how to use the template.

### B6 · GitHub issue forms

The forms follow the structure of the issue forms in a reference repository (read 2026-11-27), adapted to pulk. No delivered file outside `docs/specs/` names that repository.

- `.github/ISSUE_TEMPLATE/planned_work.yml` — "Planned work". Required: user story (one line per role: user, self-hoster, maintainer, agent author), "In one minute" (3 to 6 bullets), problem, proposal. Optional: acceptance criteria, out of scope, dependencies (blockers, related issues, and the spec `docs/specs/<NNN>-<slug>`). The description tells the author to add the label `enhancement` or `documentation` and to name the affected packages.
- `.github/ISSUE_TEMPLATE/bug_report.yml` — "Bug report", label `bug`. Fields: what happened, what you expected, steps to reproduce, versions (pulk, Bun, OS, browser, agent), error output, configuration excerpt. Descriptions ask for the removal of private data.
- `.github/ISSUE_TEMPLATE/feedback.yml` — "Feedback", label `enhancement`. Fields: your feedback, example, pulk version.
- `.github/ISSUE_TEMPLATE/config.yml` — `blank_issues_enabled: false` and a contact link to the documentation (B11 adds a second link) with `name`, `url` (`https://github.com/lorenzh/pulk/tree/main/docs`) and `about`. Issues filed through the API or `gh issue create --body` are not affected by this setting.
- Each form parses as YAML and has the top-level keys `name`, `description`, and `body`; every element of `body` is of type `textarea` or `input` and has an `id` that is unique within its form.

### B7 · `docs/README.md` and pointers (documentation task, last)

- `docs/README.md` lists every document under `docs/` with one line each, including `CONSTITUTION.md`, `specs/`, `adr/`, and `templates/`, and names `architecture.md` as the first to read. It has a section "Glossary" with one line each for exactly these terms: hub, daemon, machine, agent, bot, pairing, approval, conversation.
- `CLAUDE.md` gains a section "Documentation" that points to `docs/README.md` and to `docs/architecture.md` as the target state. Its sentence "The repository is a fresh monorepo skeleton. No package exists yet, so nothing below describes code architecture." stays. Its sentence "Bun runs TypeScript directly, so there is no build step." becomes "Bun runs TypeScript directly, so server code and packages have no build step; the web UI will be built with Vite."
- Every relative Markdown link in the files this change adds or edits resolves to an existing file. Anchors are not checked. The verifier checks this with a shell loop over the link targets and records its output.

### B11 · Security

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

### B10 · Quality gates in configuration

- `biome.json` sets three lint rules to error level, in this shape (verified on Biome 2.6.9 in throwaway workspaces, 2026-11-28): `complexity.noExcessiveCognitiveComplexity` as `{ "level": "error", "options": { "maxAllowedComplexity": 15 } }`; `correctness.noUndeclaredDependencies` as `"error"`; and `style.noRestrictedImports` as `{ "level": "error", "options": { "patterns": [{ "group": ["**/packages/**", "**/apps/**"], "message": "Import other workspaces by package name, never by relative path." }] } }`. `bun run check` exits 0 on the repository after the change.
- Observation for the complexity gate: in a throwaway directory with the repository's `biome.json`, a function of cognitive complexity above 15 makes `biome check` exit non-zero and name the rule; a simple function passes.
- Observation for the boundary gates: in a throwaway workspace with the repository's `biome.json`, an import of an undeclared `@pulk/*` package exits non-zero through `noUndeclaredDependencies`, a relative import into another workspace exits non-zero through `noRestrictedImports`, and a relative import inside the same workspace passes.
- Together the gates enforce the import matrix of B2.3: a workspace lists only the `workspace:*` dependencies the matrix allows; an undeclared import fails; a relative path into another workspace fails. Every package that a workspace imports, also a development tool such as Playwright, is declared in that workspace's `package.json`. Not machine-checked: a deep import by package name past the `exports` field, which Bun rejects at run time.
- A new `bunfig.toml` at the repository root sets `[test]` `coverage = true`, `coverageSkipTestFiles = true`, and `coverageThreshold = { lines = 0.8, functions = 0.8 }`. The threshold applies to each file that a test run loads, not to the average; a file that no test loads is not measured (verified in a throwaway directory, 2026-11-28).
- Observation for the coverage gate: in a throwaway directory with a copy of `bunfig.toml`, `bun test` exits non-zero when one loaded file is below 80 % and 0 when all are at or above it. In the repository, `bunx lefthook run pre-push --force` still exits 0 while no test file exists.
- `docs/tech-stack.md` lists SonarQube as `planned` with the note "after CI and a server exist; adds duplication, coverage history and security analysis", and does not list Sheriff. `docs/architecture.md` adds the open point "Sheriff for module boundaries inside a package, once it supports TypeScript 7". `docs/code-conventions.md` gains three rules, each with the file that enforces it: "a function stays at or below cognitive complexity 15"; "each file that a test loads keeps at least 80 % of its lines and functions covered"; "another workspace is imported by its package name, never by a relative path".

### B9 · Frontmatter and findability

- Each of `docs/README.md`, `docs/architecture.md`, `docs/tech-stack.md`, `docs/code-conventions.md`, `docs/security.md`, `docs/adr/README.md` and `docs/CONSTITUTION.md` opens with a frontmatter block with a non-empty `title` and `description`, 3 to 6 `tags` and 5 to 10 `keywords`, in flow list form. The two templates carry the same block with placeholder values.
- The tag vocabulary is seeded by this change; the delivery report names every tag.
- `node <skill>/scripts/docs.mjs query -t <tag> --root <repo>` and `query -k <keyword> --root <repo>` return each of the seven documents for one of its tags and one of its keywords. `list-tags` reports no document under `docs/` outside `docs/specs/` and the templates as unannotated.
- The block is written, then `bun run fix` is run: Biome treats the block as Markdown and inserts a blank line after the opening `---`, which is expected. Values contain no Markdown emphasis characters. `bun run check` then exits 0.
- The `list-tags` and `query` observations pass `--limit 1000`.

### B8 · Constitution amendments

A dedicated task applies the amendments to `docs/CONSTITUTION.md` after the documents of
B1 to B6 exist and before the documentation task. The text below is applied verbatim. The
Source cell of a new or changed row is `interview <date>, change 004` for A1, A6 to A12
(2026-11-27 for A1 and A6 to A10, 2026-11-28 for A11 and A12) and
`proposal approved with change 004` for A2, A4 and A5; A3 states its own. Section 8 gets
one row per amendment with the approval date and approver. Rules 13 to 16, 19 and 20 and
the section 4 additions bind changes that start after this change is merged. Rules 17 and
18 already apply to change 004.

- **A1 · New rule 13, dependencies:** "A runtime or development dependency from npm may be proposed during Specify when it saves real work or risk compared with the built-ins of Bun and the platform. The spec names the package, its purpose, and the built-in or alternative that was considered. A direct dependency qualifies only if its first release is at least two years old, it has at least 100,000 weekly npm downloads, it had a release within the last twelve months, its license is MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC or 0BSD, and the GitHub Advisory Database lists no unpatched high or critical advisory for the chosen version. The spec records these facts from the npm registry with their date. A package that fails a threshold needs an explicit exception by the Spec approver, recorded in the spec. The dependency is pinned to an exact version, and `bun audit` passes after it is added. After Spec approval a worker does not add a dependency that the approved spec does not name; it asks the Spec approver. Example: `date-fns`."
- **A2 · Section 2, authoritative sources.** New rows: `docs/architecture.md` — "Components, dependency rules, protocol, pairing, authentication and approval design. Wins over `CLAUDE.md` for these topics."; `docs/tech-stack.md` — "Libraries and tools. Wins over `CLAUDE.md` for these topics."; `docs/code-conventions.md` — "Rules for code. Wins over `CLAUDE.md` for these topics; Biome configuration wins over it for formatting."; `docs/adr/` — "Decisions that change one of the three documents. An accepted ADR wins over the document it changes until the document is updated." The `CLAUDE.md` row changes to: "Commands, repository layout, hooks, design rules. Wins over this file for those topics."
- **A3 · Section 1.** The "Language/runtime" value changes from "TypeScript (strict, no build step) on Bun 1.4.x." to "TypeScript (strict; no build step for server code and packages) on Bun 1.4.x."; the row keeps its source and appends "; proposal approved with change 004 (build-step wording)". The source of the "Source and tests" row changes to "established: `package.json`, `CLAUDE.md` (layout); proposal approved with change 004 (test location, see `docs/code-conventions.md`)".
- **A4 · New rule 14, decision records:** "An ADR under `docs/adr/`, written during Specify and approved with the spec, is needed for: replacing or removing a choice listed in `docs/tech-stack.md`; changing a dependency rule, the daemon–hub protocol design, pairing, authentication, command approval, or an open point of `docs/architecture.md`; changing a fixed rule of `docs/security.md`; and lowering the coverage threshold, raising the complexity limit, or disabling a boundary rule of section 4. Adding a library under rule 13 needs no ADR."
- **A5 · Rule 8, issues.** This sentence is appended: "Issues use the forms under `.github/ISSUE_TEMPLATE/`; an issue created through the CLI carries the fields of the planned-work form as headings."
- **A6 · New rule 15, proposals to the project documents:** "A spec may propose a change to `docs/architecture.md`, `docs/tech-stack.md`, `docs/code-conventions.md`, or the templates. The spec names the proposed change and its reason in a section of its own; Spec approval approves it, and where rule 14 applies the spec carries the ADR. The documentation task of that change updates the documents. Without such a proposal in the approved spec, the documentation task only describes what the change built, and a worker who finds that the documents must change in substance asks the Spec approver."
- **A7 · New rule 16, competitions:** "A task rated high is implemented as a competition: two implementers on different models work from the same packet and base in separate temporary worktrees and cannot see each other's work; a third worker in a cold context scores both blind against the packet and names the winner; the winner's work is brought into the change's worktree and continues to verification; the loser's worktree and branch are deleted after the verdict. If one competitor returns unusable output after its recovery limit, the other wins without a score. A competition counts as one task attempt; if the winner fails verification, later attempts are fixes of the winner by one implementer, without a new competition. The plan of a change rated high is written the same way: two cold planners write competing plans, the judge scores both blind, the main session adopts the winner, and the losing plan is deleted; the normal plan review round then reviews the adopted plan. The procedure follows the `lorenzh:competing-implementations` skill where it is installed; where the skill and this constitution differ, the constitution wins: no separate pull request, and the judge's report is saved as `competition-<task>.md` or `competition-plan.md` in the change folder." Section 7 changes with it, verbatim:
  - "The main session authors the spec, plan, and preparation" becomes "The main session authors the spec and preparation, and the plan unless rule 16 applies".
  - "Spec authoring, planning, preparation, and multi-task delivery run in the main session" becomes "Spec authoring, planning unless rule 16 applies, preparation, and multi-task delivery run in the main session".
  - "Complexity is rated in Plan:" becomes "The main session rates the change low, medium or high at the end of Specify in the execution agreement; Plan rates each task:".
  - In the role table, the high cell of the Implement row becomes "deep and standard (competition, rule 16)", and the new row "Competition judge | — | — | deep" is added.
  - The policy table gains the row "Competitions | Rule 16. Implementers and planners: Fable 5.2 and Opus 5.5. Judge: Fable 5.2 in a cold context. If only one model is available, two cold contexts of it, with the limitation recorded. | interview 2026-11-27, change 004; permanent".
  - In section 6, the worktree row gains the sentence "Temporary competition worktrees under rule 16 are an exception and are removed after the verdict."

- **A8 · New rule 17, branch review:** "The branch review follows the `lorenzh:reviewing-changes` skill where it is installed: every finding carries a proof, an unproven suspicion is discarded, and the report holds the check results of the reviewed commit, the acceptance criteria with their evidence, the reviewing models, and one verdict. The report is saved as `review.md` in the change folder. The verdict `fix first` sends its blocking findings back as `fix` or `gap`; `approve` and `approve with suggestions` count as clean, and can-fix findings become one follow-up issue. The review is run by the worker that owns correctness, never by the implementer. Each branch cycle appends its report to `review.md` under a heading with the cycle number. The comprehension review stays a separate question." Rule 17 already applies to the branch review of change 004.

- **A9 · New rule 18, documentation lookup and authoring:** "Project documents are found and written with the `managing-docs` skill where it is installed. Every Markdown document under `docs/` except `docs/specs/`, and every package `README.md`, opens with a frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10). Specify looks up existing documents with the skill before it asks the human, and the documentation task writes and updates documents with it and confirms that each new document is found by a tag and a keyword filter." Rule 18 already applies to change 004; `docs/CONSTITUTION.md` gets its frontmatter block with this amendment.

- **A10 · Section 4, testing.** The table gains the row "Coverage | `bun test` with `bunfig.toml`: each file that the test run loads keeps at least 80 % of its lines and functions covered; test files are excluded; files that no test loads are not measured | part of the unit test run | interview 2026-11-27, change 004". The command cell of the "Lint and format" row gains "(includes cognitive complexity at most 15 and the package boundary rules)". In section 6, "the three commands of section 4" becomes "the commands of section 4".

- **A11 · Rule 9 and new rule 19, what to test.** In rule 9, "the implementer writes a failing `bun:test` unit test first" becomes "the implementer writes a failing `bun:test` unit test first for each acceptance criterion of the task, not for each function; for a criterion that is observable only through the web UI, the Playwright test of rule 10 is the failing-first test"; the row keeps its source and appends "; interview 2026-11-28, change 004". New rule 19: "Unit tests are written for what can realistically fail. Tested from the start: every acceptance criterion as behaviour through the public interface of the package; logic with real decisions such as state changes, protocol messages and calculations; failure cases that occur in operation such as a lost connection, invalid outside data or a denied approval; and security-critical paths including their rejections: sign-in, pairing, command approval. Not tested from the start: states that the type system or an earlier Zod parse excludes; defensive branches; wiring, re-exports, configuration and trivial accessors; the behaviour of libraries; the same behaviour twice as unit and end-to-end test. When an omitted case occurs as a bug, a test that reproduces it is written first, then the fix. Coverage is a floor, never the reason for a test. When a file falls below the threshold, one of three things is true: a test for real behaviour is missing and is written; the code is unnecessary and is removed; or the file is wiring that this rule leaves untested, and its path is added to `coveragePathIgnorePatterns` in `bunfig.toml` with the reason in the task record, which needs no ADR. A test that serves no criterion and no realistic failure fails the task review; the implementer removes it in the next attempt."

- **A12 · New rule 20, security, and sections 2, 4 and 7.** New rule 20: "No secret enters the repository, a log, or an SDD artifact. A spec that touches a trust boundary of `docs/security.md` names the boundary and the threat it considered. A change to authentication, pairing, command approval, the daemon–hub protocol, or the start of agent processes gets a security review after its last task and before the branch review: a cold worker at the deep tier follows the `security-review` skill where it is installed and saves its findings with proof as `security-review.md` in the change folder; a proven finding blocks like a `fix` finding of the branch review." Section 4 gains the row "Dependencies | `bun audit` | under 5 s, needs the network | interview 2026-11-28, change 004" and the bullet "`bun audit` runs at branch head with the other head gates." Section 2 gains the row `docs/security.md` — "Threat model and fixed security rules. Wins over `CLAUDE.md` and the other project documents for these topics." Section 7's role table gains the row "Security review | deep | deep | deep". The commit cadence table gains the row "Security review complete | `security-review.md`, log".

No other constitution text changes.

### Failure and boundary cases

- A document that states an unbuilt thing as existing without the status line fails B1 or B2.
- A relative link to a missing file fails B7.
- A form with a missing top-level key, an element without a unique `id`, or a `markdown` element fails B6.
- A statement that contradicts `CLAUDE.md` (after the B7 edit) or the constitution (after B8) fails the change.
- A document statement that goes beyond this spec in substance fails the change (see the execution agreement).

## Out of scope

- Application code, packages, `package.json` changes, dependencies, CI, GitHub labels. The only configuration files that change are `biome.json` and the new `bunfig.toml`.
- Any SonarQube or Sheriff configuration.
- Any change to `docs/CONSTITUTION.md` beyond amendments A1 to A12. Findings 1 and 3 of issue #3 stay open.
- Column-level database schema, message-level protocol definition, API routes.
- UI documentation beyond what `CLAUDE.md` states.
- A pull request template.
- ADRs for the founding decisions.

## Resolved decisions

| #   | Question                           | Answer                                                                                                                                                                                                                                                                                        | Source                                                                                                                                      | Acceptance impact         |
| --- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| 1   | How to get the content             | The author proposes from `CLAUDE.md`; the user corrects; only real alternatives are asked                                                                                                                                                                                                     | interview 2026-11-27                                                                                                                        | "Please check" lists      |
| 2   | Web UI of the hub                  | React 19 single-page app built with Vite; the hub is one Bun process with Hono for HTTP API and WebSockets and serves the built UI                                                                                                                                                            | interview                                                                                                                                   | B1, B2                    |
| 3   | Persistence                        | SQLite (`bun:sqlite`) as the default; data layer behind an interface so PostgreSQL can be added later by ADR                                                                                                                                                                                  | interview                                                                                                                                   | B1, B2                    |
| 4   | Daemon–hub transport               | The daemon opens an outgoing, persistent WebSocket (TLS); typed JSON envelopes validated with Zod in a shared protocol package; reconnect with backoff; the hub does not see raw ACP                                                                                                          | interview                                                                                                                                   | B2.4                      |
| 5   | Authentication                     | better-auth for user login and sessions (e-mail and password first). A machine pairs with a one-time code and receives a long-lived, revocable token                                                                                                                                          | interview                                                                                                                                   | B1, B2.5                  |
| 6   | Monorepo cut                       | `apps/hub`, `apps/web`, `apps/daemon`; `packages/protocol`, `ui`, `shared`, `db`, `acp`. Apps import packages only                                                                                                                                                                            | interview                                                                                                                                   | B2.2, B2.3                |
| 7   | Issue template                     | Two issue forms, "Change" and "Bug"; blank issues stay enabled                                                                                                                                                                                                                                | interview                                                                                                                                   | superseded by 9           |
| 8   | ADR template                       | Added to the scope                                                                                                                                                                                                                                                                            | user message 2026-11-27                                                                                                                     | B4                        |
| 9   | Model for the issue forms          | Use the issue templates of a reference repository as the model                                                                                                                                                                                                                                | user message                                                                                                                                | B6                        |
| 10  | Constitution amendment             | Amend the constitution with this change. npm packages may be brought in during Specify where it makes sense, as long as they are safe, established, and have a good community (example: `date-fns`)                                                                                           | user message                                                                                                                                | B8 A1                     |
| 11  | Proposals to the project documents | Changes to architecture, tech stack, code conventions and the like may also be proposed in specs                                                                                                                                                                                              | user message                                                                                                                                | B8 A6                     |
| 12  | Competitions                       | Complicated tasks use `lorenzh:competing-implementations`, and the loser is deleted; the same for the plan                                                                                                                                                                                    | user messages                                                                                                                               | B8 A7                     |
| 13  | Review phase                       | The review phase uses `lorenzh:reviewing-changes`                                                                                                                                                                                                                                             | user message 2026-11-27                                                                                                                     | B8 A8                     |
| 14  | Documentation lookup and authoring | Writing and finding docs uses `managing-docs`. Author's reading: every project document gets the skill's frontmatter block, including the constitution; spec artifacts are exempt; the rule applies to change 004 already                                                                     | user message 2026-11-27                                                                                                                     | B9, B8 A9                 |
| 15  | SonarQube and Sheriff              | Goal: code must not get too complex and package boundaries must hold. Outcome after research: no Sheriff until it supports TypeScript 7; SonarQube later; Biome enforces the complexity limit and the boundary rules now                                                                      | user messages 2026-11-27; npm registry: `@softarc/sheriff-core` peer `typescript >=4.8 <7`, `@sonar/scan` LGPL-3.0-only, created 2025-02-18 | B10                       |
| 16  | Coverage threshold                 | Introduce one: 80 % of lines and functions, enforced by `bun test` through `bunfig.toml`                                                                                                                                                                                                      | interview 2026-11-27; throwaway test: exit 1 at 50 %, exit 0 at 100 %                                                                       | B10, A10                  |
| 17  | What to unit test                  | Test only what makes sense; leave out what probably cannot happen; if it does occur as a bug, add the test then. Coverage threshold stays at 80 %. The author's lists of what is and is not tested, the coverage-as-floor sentence and the verifier's check were accepted ("nimm das so auf") | interview 2026-11-28                                                                                                                        | B3, A11                   |
| 18  | tRPC                               | Not fixed now. The web UI would have to import the hub's router type, which breaks the import matrix. An RPC layer (tRPC or oRPC) is an open point, decided by ADR with the first change that builds API routes                                                                               | interview 2026-11-28; npm registry: `@trpc/server` MIT 2021, `@orpc/contract` created 2024-11-16                                            | B2.10                     |
| 19  | Security                           | Add all four: `docs/security.md` with a threat model, security rules in the constitution, `SECURITY.md` for reports, and a security section in the code conventions                                                                                                                           | interview 2026-11-28                                                                                                                        | B11, A12                  |
| 20  | What was forgotten                 | Take six small points into this change (protocol version, migrations, UI texts, accessibility, logging, glossary) and file CI, license, design export and releases as issues #6 to #9. Run one more cold challenge on the blocks added after the recheck                                      | interview 2026-11-28                                                                                                                        | B2.4, B2.9, B2.10, B3, B7 |

**Author proposals, confirmed by Spec approval** (not individually asked):

| #   | Proposal                                                                                                                                                                                           | Where             |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| P1  | Drizzle as the ORM                                                                                                                                                                                 | B1                |
| P2  | TanStack Router and TanStack Query                                                                                                                                                                 | B1                |
| P3  | Browser–hub live updates over one WebSocket                                                                                                                                                        | B2.8              |
| P4  | Package names `@pulk/<name>`                                                                                                                                                                       | B3                |
| P5  | Unit tests next to the code as `<name>.test.ts`; Playwright tests under `e2e/` as `<name>.e2e.ts`                                                                                                  | B3                |
| P6  | ADR format, numbering from 0001, never edited after acceptance                                                                                                                                     | B4                |
| P7  | Founding decisions live in `docs/tech-stack.md`, not as ADRs                                                                                                                                       | B1                |
| P8  | File locations as named in B1 to B7                                                                                                                                                                | all               |
| P9  | The import matrix beyond "apps import packages only"                                                                                                                                               | B2.3              |
| P10 | All code rules of B3 other than P4 and P5                                                                                                                                                          | B3                |
| P11 | Approval rule: the daemon allows nothing before the hub recorded the approval                                                                                                                      | B2.6              |
| P12 | The hub sets `offline` on a lost connection                                                                                                                                                        | B2.7              |
| P13 | The entity list, with better-auth owning its own tables                                                                                                                                            | B2.9              |
| P14 | The open points of B2.10                                                                                                                                                                           | B2.10             |
| P15 | `wss://` required, `ws://` only to `localhost`                                                                                                                                                     | B2.4              |
| P16 | All three forms of the model, blank web issues disabled, the four user-story roles, the labels named                                                                                               | B6                |
| P17 | Thresholds and exception path of rule 13; the ACP SDK as the first exception                                                                                                                       | B8 A1, B1         |
| P18 | A2 precedence, A3 wording, A4 (no ADR for a rule-13 library), A5                                                                                                                                   | B8                |
| P19 | Competition mechanics: "complicated" means rated high; models; blind judge; one attempt                                                                                                            | B8 A7             |
| P20 | The `CLAUDE.md` wording change on the build step                                                                                                                                                   | B7                |
| P21 | Review mapping: `fix first` blocks, both approve verdicts count as clean, can-fix findings become one follow-up issue; applies to change 004 already                                               | B8 A8             |
| P22 | Complexity limit 15; relative imports across workspaces forbidden; a gate is lowered or disabled only by ADR; wiring files may be excluded from coverage with a reason                             | B10, A4, A10, A11 |
| P23 | Content of the threat model, the eleven fixed rules, the five known limits, the seven security code rules, the seven-day acknowledgement, `bun audit` as a gate, and the security review mechanics | B11, A12          |
| P24 | The wording of the six small points of decision 20                                                                                                                                                 | B2, B3, B7        |

**Open questions:** None.

## Execution agreement

**Inherited policy:** `docs/CONSTITUTION.md` as ratified 2026-11-27 (f1f3240), sections 3 to 7.
**New policy answers and permanence:** Amendments A1 to A12 are permanent constitution policy. A1, A6, A7, A8, A9, A10, A11 and A12 come from the user (decisions 10 to 19); their details and A2 to A5 are author proposals P17 to P19 and P21 to P24, confirmed by Spec approval. They bind later changes only, except rules 17 and 18. Agreed deviation for change 004: a task applies the amendments, not the approval commit that the constitution's commit cadence names, because A2 and A3 cite files that exist only after the document tasks.

| Surface / provider            | Model / effort                    | Status and evidence                                              | Access and isolation                                      |
| ----------------------------- | --------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------- |
| Native Agent tool / Anthropic | Sonnet 5.5 (`sonnet`) / inherited | confirmed: answered as Sonnet 5.5 in change 001, 2026-11-27      | fresh context per worker, shared worktree, read and write |
| Native Agent tool / Anthropic | Opus 5.5 (`opus`) / inherited     | confirmed: answered as Opus 5.5 in change 001                    | same                                                      |
| Native Agent tool / Anthropic | Fable 5.2 (`fable`) / inherited   | confirmed: answered as Fable 5.2 in this change's cold challenge | same                                                      |

| Rule                           | Agreed value                                                                                                                                                                                                                                                                                                                                   | Source          |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| Role bindings and ceiling      | quick = Sonnet 5.5, standard = Opus 5.5, deep = Fable 5.2, by the constitution's role table. The medium rating used for the cold challenge is provisional; Plan rates the tasks                                                                                                                                                                | Constitution §7 |
| Requested/effective evidence   | Requested model and self-reported effective model in each worker record; the surface returns no model field                                                                                                                                                                                                                                    | Constitution §7 |
| Ordered fallbacks              | Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure                                                                                                                                                                                                                                                  | Constitution §7 |
| Unexpected decisions           | Any statement that contradicts or goes beyond B1 to B11, decisions 2 to 20, P1 to P24 or A1 to A12 in substance (a new rule, component duty, dependency rule, entity, library, or constitution wording) is product behaviour: ask the Spec approver and wait. Wording, order and structure inside a section are technical: decide and document | Constitution §7 |
| Task attempts / branch cycles  | 3 / 3                                                                                                                                                                                                                                                                                                                                          | Constitution §7 |
| Packet/dispatch recovery bound | One packet repair and one unusable-output retry per task before the fallback                                                                                                                                                                                                                                                                   | Constitution §7 |
| Terminal failure disposition   | PR stays a draft marked incomplete; local branch and failure report if publication is impossible                                                                                                                                                                                                                                               | Constitution §7 |
| Required human gates           | Spec approval by Lorenz Hilpert. No human Plan approval                                                                                                                                                                                                                                                                                        | Constitution §6 |
| Publication                    | Draft PR to `main` before the Spec gate, body from `pr.md` with `Closes #4`; ready at delivery; the agent does not merge                                                                                                                                                                                                                       | Constitution §6 |
| Publication attempts           | 3 per checkpoint                                                                                                                                                                                                                                                                                                                               | Constitution §7 |
| Commit/push cadence            | The constitution's commit cadence table                                                                                                                                                                                                                                                                                                        | Constitution §6 |

Limitations: all workers are Anthropic models, so no cross-provider review exists. The spec author and the cold challenger are both Fable 5.2, in separate contexts. Rule 9 (test first) does not apply: the change is documentation and configuration only and uses executable observations; B10 names them. Rule 10 (Playwright) does not apply: no user-visible path changes. Rule 12 applies: the last task is the documentation task (B7).

## Cold spec challenge

**Reviewer:** requested `fable`, effective Fable 5.2 (self-reported), native Agent tool, cold context
**Verdict:** not-ready at `305383a` — 6 blocking, 10 non-blocking findings
**Focused recheck:** at `e2157bd`: findings 1 to 16 resolved. Not-ready on amendment A7 only (two blocking: the plan competition contradicted section 7 and had no trigger; an Opus implementer on a high task broke the tier table) plus non-blocking points R1 to R5, A7-3 to A7-5 and A8-1. All were corrected in the next commit by writing the section 6 and 7 replacements into A7, source labels into B8, and the append and comprehension sentences into A8. One non-blocking point stays open: what happens when an existing dependency later fails a rule-13 threshold. The one permitted recheck is used; the corrections after it, and decisions 14 to 19 with B9, B10, B11 and A9 to A12, were challenged in a second cold challenge, recorded below.

| #   | Finding                                                                     | Resolution                                                                                                                                                                                                                |
| --- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Rule 13's age threshold disqualifies the ACP SDK                            | Exception path added to A1; founding stack approved with the change; ACP SDK recorded as the first exception (B1, P17)                                                                                                    |
| 2   | A1 and A4 overlap; A6 lets specs change approval and pairing without an ADR | A4 says a rule-13 library needs no ADR and now names pairing, authentication and command approval                                                                                                                         |
| 3   | Import table undefined                                                      | Full matrix in B2.3 (P9)                                                                                                                                                                                                  |
| 4   | B1 version rule and "no build step" contradict the stack                    | Major versions fixed by a decision are allowed; `CLAUDE.md` and constitution §1 wording corrected (B7, A3, P20)                                                                                                           |
| 5   | Unexpected-decisions row too narrow                                         | Row rewritten: anything beyond the spec in substance is asked                                                                                                                                                             |
| 6   | Binding content neither asked nor listed                                    | P9 to P20 added and named in the summary; B2 and B3 lists are now exact, not "at least"                                                                                                                                   |
| 7   | Rule 13 thresholds not checkable                                            | Download threshold, SPDX ids, source of the facts, scope (direct dependencies) and the verbatim example added                                                                                                             |
| 8   | Amendments not verbatim                                                     | A2 cell texts and precedence, Source cells, A3 wording, A6 against rule 12 written out                                                                                                                                    |
| 9   | When are the amendments applied                                             | A dedicated task before the documentation task; rules 13 to 16 bind later changes                                                                                                                                         |
| 10  | Biome does not check Mermaid or links; hooks skip Markdown and YAML         | `bun run fix` on Markdown and YAML; link check by shell loop; diagram read by the verifier                                                                                                                                |
| 11  | Form schema details                                                         | Element types and `id` rule corrected; contact link fields and labels named; wording on the model repository narrowed                                                                                                     |
| 12  | B3 contradictions                                                           | Biome clause defined by error level; `--exact`; `exports` instead of `src/index.ts`; `.e2e.ts`; "one sentence each"                                                                                                       |
| 13  | README template                                                             | "rule 11 plus two"; `{{placeholder}}`                                                                                                                                                                                     |
| 14  | Architecture soundness                                                      | Approval rule reworded; unreachable hub and TLS termination added as open points; better-auth tables, pairing code and token entities, browser–hub schemas in `protocol`, static serving and `ws://` for localhost stated |
| 15  | Records                                                                     | Log corrected by a new row; same-model limitation recorded; complexity provisional; reasons for the founding decisions written into B1; B7 clause simplified                                                              |
| 16  | Summary                                                                     | Rewritten to match the contract; task order removed                                                                                                                                                                       |

### Second cold challenge (ordered by the approver, decision 20)

**Reviewer:** requested `fable`, effective Fable 5.2 (self-reported), cold context, scope: additions after `e2157bd`
**Verdict:** not-ready at `e57110e` — 2 blocking, 13 non-blocking findings; all corrected in the next commit and not rechecked

| #      | Finding                                                                              | Resolution                                                                                                                |
| ------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| 1      | `noPrivateImports` does not enforce `exports`; relative cross-workspace imports pass | Replaced by `noRestrictedImports` with a path pattern, tested in a throwaway workspace; the remaining gap is named in B10 |
| 2      | The coverage threshold is per file and contradicted rule 19                          | B10, A10 and the summary say "each file"; rule 19 gains the third case with `coveragePathIgnorePatterns`                  |
| 3, 4   | Frontmatter formatting; `list-tags` limit                                            | Stated in B9                                                                                                              |
| 5      | Root dev dependencies are flagged in workspaces                                      | Stated in B10                                                                                                             |
| 6, 7   | Rule 9 against rules 10 and 19; no actor for removing tests                          | Precedence sentence in rule 9; rule 19 names the task review and the implementer                                          |
| 8, 9   | A10 and A12 not verbatim                                                             | Rule 14 written in full in A4; A12 gives the row, bullet, artifact name, order and cadence row                            |
| 10     | Which rules bind change 004                                                          | One sentence in B8; source dates corrected                                                                                |
| 11     | A7 left one contradicting sentence                                                   | Replacement added                                                                                                         |
| 12     | "Exactly these" lists against later additions                                        | Lists reworded; P14 updated                                                                                               |
| 13, 14 | Security rules not true as stated; missing Origin check and gate limit               | Rules reworded; Origin rule and fifth known limit added                                                                   |
| 15     | Summary too long                                                                     | Rewritten to twelve bullets                                                                                               |

## Approval

- Gate state: approved
- Presented version: `013c959` (earlier: `5ef3305`, `ee5ea23`, `2246c41`, `04d8d03`, `a2fb098`)
- Publication evidence: draft https://github.com/lorenzh/pulk/pull/5, head `013c959`, target `main`, draft; `gh pr view`; 0/3 failed attempts
- Approved by: Lorenz Hilpert on 2026-11-28
- Approved version: `013c959`
- Scope: behaviour B1 to B11, resolved decisions, author proposals P1 to P24, the execution agreement, and constitution amendments A1 to A12.
- Rework rounds: 5

## Execution decisions

Decisions after the Spec approval of `013c959`. The approved contract above is unchanged.

| #   | Decision                                                                                                                                                                                                                                                                                                                                                                                                      | Source                                                                                    | Reason                                                                                                                                                                                     | Impact                                                                                                                                                                                           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| E1  | The documents state exactly what the boundary gate catches. `noRestrictedImports` stays in its approved shape. A check script closes the gap in its own change (issue #10)                                                                                                                                                                                                                                    | Lorenz Hilpert, 2026-11-28 (escalated product question, branch review cycle 1, finding 1) | The review proved that a relative import between two workspaces of the same folder passes the gate, so the B10 sentence "a relative path into another workspace fails" is false as written | `docs/architecture.md` section 3 and the boundary rule in `docs/code-conventions.md` are reworded (task 05). B10's boundary observation holds only for paths that contain `packages/` or `apps/` |
| E2  | Section 8 Reason cells of amendments A3 and A6 in `docs/CONSTITUTION.md` are corrected to say what the amendments do                                                                                                                                                                                                                                                                                          | agent decision, 2026-11-28 (branch review cycle 1, finding 2)                             | The cells contradicted rule 15 and section 1; the spec gives no wording for these cells                                                                                                    | Task 05; no rule text changes                                                                                                                                                                    |
| E3  | Wording clarifications from the comprehension review: Sheriff is explained in one clause; `docs/security.md` and the Security section of the code conventions link to each other; `docs/README.md` explains `Status: target state` and names the root `SECURITY.md`; `docs/adr/README.md` says that Spec approval sets the status `accepted` and that superseding changes only the Status line of the old ADR | agent decision, 2026-11-28 (comprehension review, findings 1, 3, 6, 7)                    | A new reader could not tell what the terms mean; the ADR sentences resolve the tension between "never edited" and the status value `superseded by NNNN`                                    | Task 05. The other comprehension findings (naming of the protocol and of workspace against package, required fields of the forms, frontmatter in the ADR template guide) go to a follow-up issue |
