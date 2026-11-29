# Spec: Cut workspaces by domain

**Change request:** issue #48, "Decide a domain-driven package structure in an ADR": cut the workspaces by domain instead of only by technical layer, with the hub and the web app composing domains. https://github.com/lorenzh/pulk/issues/48
**Lane:** full (draft). The change sets the shared contract every later product package implements (the module interfaces, contracts and events between domains), changes the dependency rules of all three components and of every library (cross-component impact), and fixes where tables and migrations live (data integrity). Section 5 of the constitution makes the full lane mandatory for each of these. It is documentation only, so no project disqualifier applies to code, but rule 14 requires an ADR (dependency rules, the place where the messages of the pulk protocol are defined).

## In one minute

- **Entscheidung (ADR 0005, Status `proposed`):** Bibliotheken werden nach Domäne geschnitten, je Seite ein eigenes Paket: `<domain>-core` (Typen, Zod-Schemas, Events, Verträge, reine Logik), `<domain>-api` (Hub-Seite: Routen, Message-Handler, Listener, Tabellen, Migrationen), `<domain>-ui` (Seiten und Hooks) und `<domain>-daemon` (Daemon-Seite). Namen `@pulk/auth-api` usw., flach unter `packages/`.
- **Warum Pakete statt Subpath-Exports:** Das Grenz-Skript aus #10 und Biome prüfen pro `package.json`. Nur mit getrennten Paketen werden deine Leitplanken C1 (Domänen nur über Verträge/Events) und C5 (`*-ui` importieren sich nicht) maschinell geprüft; die Web-Bundles ziehen keinen Server-Code.
- **Erste Domänen (Vorschlag):** `auth`, `machines` (inkl. Pairing und Token), `bots`, `chat`, `approvals`.
- **Kernel bleibt geschichtet:** `protocol` (nur noch Envelope, Version, Größenlimit), `db` (Verbindung, Migrations-Runner), `acp`, `ui` (Design-System, shadcn/ui + Tailwind v4), `shared` (+ `Context`-Typ). Neu: `hub-kit`, `web-kit`, `daemon-kit` mit den Modul-Schnittstellen und `composeHub`/`composeWeb`/`composeDaemon`. Die Apps verdrahten nur.
- **Modul-Schnittstelle des Hubs:** Name, Migrationen, Routen unter `/api/<name>` (standardmäßig hinter Auth), Message-Handler mit Domänen-Präfix, Listener, bereitgestellte und benötigte Verträge. In-Process oder remote ist Konfiguration.
- **Deine fünf Leitplanken** stehen als C1–C5 mit dir als Quelle (2026-11-29) im ADR und kommen nach `docs/architecture.md`. Skript prüft C1 (Importrichtung) und C5; Review prüft C2 und C4; C3 teils das Skript (Apps dürfen `protocol`/`db` nicht mehr importieren).
- **Matrix:** Die maschinenlesbare Tabelle behält das Format aus ADR 0004 (Kernel-Spalten); Domänenpakete folgen einer Rollentabelle. Ein Folge-Issue lässt das Skript die Rollentabelle lesen, bevor das erste Domänenpaket entsteht.
- **Module Federation:** vorerst abgelehnt (ein Hub, ein Build, ein Team); wieder offen bei Drittanbieter-Plugins zur Laufzeit oder unabhängig deployenden Teams.
- **Bitte entscheiden:** (1) Domänenliste, (2) Daemon-Seite als `<domain>-daemon`-Pakete oder Ordner in `apps/daemon`, (3) API-Vertrag im `-core` statt Hono-RPC-Typen aus dem `-api` (betrifft #50).
- **Unverändert:** kein Code, keine Abhängigkeit, kein Paket wird angelegt; das Grenz-Skript bleibt, wie es ist.

## Problem

`docs/architecture.md` cuts the libraries by layer. One feature spreads over `protocol`, `db`, the hub, the web app and the daemon, and nothing groups it. No product package exists yet (issue #34 creates the first), so the first ones would set the structure by accident. The owner wants domain packages and a hub that only registers and listens, and a later SaaS offer must not be blocked.

## Current behaviour

**Read at:** `a25b236` (origin/main, after the merge of change 010)

- Workspaces: `packages/design-export` and `packages/check-boundaries`, both development tools. `apps/` is empty.
- `docs/architecture.md`, section "Dependency rules": a matrix with the columns `protocol`, `db`, `acp`, `ui`, `shared` and one row per workspace path, including the planned `apps/hub`, `apps/web`, `apps/daemon` and the five libraries. `apps/hub` may import `protocol`, `db` and `shared`.
- The boundary script (change 010, ADR 0004, `bun run boundaries`, part of `bun run check`) reads the first Markdown table after `## Dependency rules`. Row labels must match `` `apps/<name>` `` or `` `packages/<name>` ``; a row for a workspace that does not exist is accepted; a workspace without a row fails rule 3. It checks declared `@pulk/` dependencies against the matrix (rule 2) and relative imports that leave a workspace (rule 1), per workspace, not per folder.
- `docs/tech-stack.md`, founding decisions: "Fine package cut — Clear boundaries; `db` and `acp` are testable alone."
- `CLAUDE.md`, Layout: `apps/*` and `packages/*` as Bun workspaces; nothing on domains.
- Issue #10 is closed by change 010. Issue #34 (first package), #49 (structure rules, already names `*-ui` and `*-api` packages) and #50 (web stack, proposes the Hono RPC client) are open.
- Baseline at `a25b236`: `bun run check` exit 0 (`boundaries: ok (2 workspaces, 37 files)`), `bun run typecheck` exit 0, `bun test` 125 pass, 0 fail (`log.md`).

## Behaviour after the change

### B1 · ADR 0005

`docs/adr/0005-cut-workspaces-by-domain.md`, written in Specify with the status `proposed`. Spec approval sets the status to `accepted`; nothing else in it changes after approval. It holds, in the sections of `docs/adr/0000-template.md`:

- Context with the five constraints C1 to C5 of the owner (source: owner, 2026-11-29).
- Decision: 1 domains and sides, with the reasons for separate packages over subpath exports; 2 naming; 3 the shared kernel and what moves; 4 the module interfaces `HubModule`, `UiModule`, `DaemonModule` and the composition by the apps; 5 eight rules between domains; 6 the import matrix with the role table; 7 what the boundary script checks and the follow-up.
- Consequences, including the documents that change.
- Alternatives considered: layered packages, one package per domain with subpath exports, folders inside the apps, nested directories, module federation (rejected for now, with the condition that reopens it).

### B2 · `docs/architecture.md`

Proposed under rule 15 (see "Proposed changes to project documents"). The documentation task applies:

- **Overview:** one paragraph that the libraries are cut by domain around a layered kernel, linking ADR 0005.
- **Components:** `apps/hub`, `apps/web` and `apps/daemon` become composition roots: each passes its side's domain modules to its kit and holds no domain logic. Their "Must not" lines follow the matrix below. `packages/protocol` and `packages/db` lose what moves to the domains (ADR 0005, decision 3). New sections for `packages/hub-kit`, `packages/web-kit` and `packages/daemon-kit`, and one section "Domain packages" that names the four sides, the first domains with the data each owns, and the naming rule.
- **Dependency rules:** the first table after the heading, verbatim in content (Biome may realign the columns):

  |                             | protocol | db  | acp | ui  | shared | hub-kit | web-kit | daemon-kit |
  | --------------------------- | -------- | --- | --- | --- | ------ | ------- | ------- | ---------- |
  | `apps/hub`                  | no       | no  | no  | no  | yes    | yes     | no      | no         |
  | `apps/web`                  | no       | no  | no  | yes | yes    | no      | yes     | no         |
  | `apps/daemon`               | no       | no  | no  | no  | yes    | no      | no      | yes        |
  | `packages/protocol`         | —        | no  | no  | no  | yes    | no      | no      | no         |
  | `packages/db`               | no       | —   | no  | no  | yes    | no      | no      | no         |
  | `packages/acp`              | no       | no  | —   | no  | yes    | no      | no      | no         |
  | `packages/ui`               | no       | no  | no  | —   | yes    | no      | no      | no         |
  | `packages/shared`           | no       | no  | no  | no  | —      | no      | no      | no         |
  | `packages/hub-kit`          | yes      | yes | no  | no  | yes    | —       | no      | no         |
  | `packages/web-kit`          | yes      | no  | no  | no  | yes    | no      | —       | no         |
  | `packages/daemon-kit`       | yes      | no  | no  | no  | yes    | no      | no      | —          |
  | `packages/design-export`    | no       | no  | no  | no  | no     | no      | no      | no         |
  | `packages/check-boundaries` | no       | no  | no  | no  | no     | no      | no      | no         |

  Under it, a subsection "Domain packages" with the role table of ADR 0005, decision 6, identical in content; a subsection "Domain rules" with C1 to C5 (source: owner, 2026-11-29) and the eight rules of decision 5; and the check table of decision 7. The subsection "Development tools" says that the role table is checked by the follow-up of B5 once it lands, and by review until then.
- **Daemon–hub connection:** messages are envelopes from `packages/protocol` whose payload schemas come from the `-core` of the domain that owns the message type; the hub dispatches by type to the owning module.
- **Live updates:** the one browser WebSocket is held by `web-kit` and served by `hub-kit`; modules publish to it.
- **Data:** each entity is listed under its owning domain; no foreign key and no join across domains; table names start with the domain name; migrations run at hub start in the order of registration, one ledger per module.
- **Open points:** a new point "What happens to an event when the hub stops between the commit and the listener (future ADR)"; the RPC point names rule 8 of ADR 0005 (the HTTP contract lives in `-core`).

### B3 · `CLAUDE.md`

Proposed under rule 15. The section "Layout" gains one bullet: libraries are cut by domain into `packages/<domain>-<side>` (`core`, `api`, `ui`, `daemon`) around the kernel (`protocol`, `db`, `acp`, `ui`, `shared`, `hub-kit`, `web-kit`, `daemon-kit`); the apps only compose; link to ADR 0005 and to the dependency rules of `docs/architecture.md`. The sentence "The repository is a monorepo skeleton with one development tool, the workspace `packages/design-export`" names both development tools, because it is wrong since change 010.

### B4 · Other documents

Proposed under rule 15:

- `docs/tech-stack.md`, founding decisions: the row "Fine package cut" becomes "Domain packages around a layered kernel" with the reason "A feature lives in one domain; the boundary script checks domains and sides; a domain stays extractable; see ADR 0005."
- `docs/code-conventions.md`, "Files and names": one bullet "A domain package is named `@pulk/<domain>-<side>`, with `<side>` one of `core`, `api`, `ui`, `daemon` (ADR 0005)."
- `docs/README.md`: one index line for ADR 0005, and the glossary terms "domain" and "kernel".

### B5 · GitHub, at delivery

Requests for the delivering session; this spec performs none of them:

- File the follow-up issue "Check domain packages against the role table" with the headings of the planned-work form: the script reads the role table, derives the rows and columns of every `<domain>-<side>` workspace, rejects a `-core` cycle, keeps the ADR 0004 format for the other rows; it blocks the first domain package. Its number goes into `docs/architecture.md` (B2) before the documentation task, as in change 006 (E2).
- Comment on #34 that `packages/ui` is a kernel library under ADR 0005, with its matrix row; comment on #50 that rule 8 of ADR 0005 excludes route types imported from an `-api` package; comment on #49 that its rules for `*-api` and `*-ui` match ADR 0005. This satisfies the criterion of #48 that #10 (closed, so through the follow-up) and #34 name the packages they apply to.

### Failure and boundary cases

- A matrix that the script cannot parse (a role-table row first under the heading, a label with `<d>`) fails `bun run check` with exit code 2; the role table therefore never comes first.
- A role table in `docs/architecture.md` that differs in content from the one in ADR 0005 fails the change.
- An ADR that names any status other than `proposed` before approval, or that changes after approval except its status line, fails the change.
- A document that says domain packages exist, or that the script already reads the role table, fails the change.

## Acceptance criteria

Rule 9 exemption: documentation only; each criterion is an executable observation, run at branch head.

1. The ADR has the template's sections: `grep -c '^## \(Status\|Date\|Context\|Decision\|Consequences\|Alternatives considered\)$' docs/adr/0005-cut-workspaces-by-domain.md` prints `6`, and its status line after approval is `accepted`.
2. The ADR states C1 to C5 with the owner as source and the five alternatives: `grep -c '^- \*\*C[1-5] ·' docs/adr/0005-cut-workspaces-by-domain.md` prints `5`; `grep -c 'owner, 2026-11-29' …` prints at least `1`; the section "Alternatives considered" names layered packages, subpath exports, folders inside the apps, nested directories and module federation.
3. The machine-read matrix is the one of B2: `bun run boundaries` exits 0, and the table after `## Dependency rules` equals the B2 table after whitespace is squeezed (`awk` extraction of both tables, `tr -s ' '`, `diff` empty).
4. The role table is the same in both files: the table that starts with `| Row imports column` extracted from `docs/adr/0005-cut-workspaces-by-domain.md` and from `docs/architecture.md`, whitespace squeezed, `diff` empty.
5. `docs/architecture.md` holds C1 to C5 and the new open point: `grep -c '^- \*\*C[1-5] ·' docs/architecture.md` prints `5`; `grep -c 'between the commit and the listener' docs/architecture.md` prints `1`.
6. `CLAUDE.md`, `docs/tech-stack.md`, `docs/code-conventions.md` and `docs/README.md` carry B3 and B4: `grep -l '0005-cut-workspaces-by-domain' CLAUDE.md docs/tech-stack.md docs/code-conventions.md docs/README.md` lists all four files.
7. Every relative Markdown link in the changed files resolves: for each changed file, every link target without a scheme, stripped of its `#` anchor, exists relative to the file's directory (a shell loop with `test -e`; no output).
8. `bun run check` exits 0; `bun run typecheck` and `bun test` give the baseline result (no code changed).
9. Frontmatter of the ADR and of each changed document under `docs/` has `title`, `description`, 3 to 6 `tags` and 5 to 10 `keywords` (rule 18).

## Trust boundaries (rule 20)

- **Browser–hub.** Threat: a module mounts a route without authentication, or one domain trusts another domain's ID without checking the owner. Considered: routes sit behind the authenticator unless marked public (decision 4); a query filters by the owner from the `Context` (rule 6, `docs/security.md` rule 2); CSRF and `Origin` checks are applied by `hub-kit` to every module.
- **Hub–daemon.** Threat: a message type handled by two modules, or a payload that reaches a handler unparsed. Considered: one owner per message type, a duplicate stops the hub at start; the owning `-core` schema parses the payload before the handler; the envelope keeps the size limit.
- **Command approval.** The gate of `docs/security.md` rule 1 stays whole: both halves live in the `approvals` domain (`approvals-api` records, `approvals-daemon` waits for the record).
- No fixed rule of `docs/security.md` changes.

## Proposed changes to project documents (rule 15)

| Document                   | Change                                | Reason                                                                  | ADR        |
| -------------------------- | ------------------------------------- | ----------------------------------------------------------------------- | ---------- |
| `docs/architecture.md`     | B2                                    | The dependency rules and the components change                          | 0005       |
| `CLAUDE.md`                | B3                                    | The layout names the domain cut; the development-tool sentence is stale | 0005       |
| `docs/tech-stack.md`       | B4, the founding decision row         | "Fine package cut" is replaced by the domain cut                        | 0005       |
| `docs/code-conventions.md` | B4, one naming bullet                 | Package names of domain packages                                        | 0005       |
| `docs/README.md`           | B4, index line and two glossary terms | Index of ADRs; new terms                                                | not needed |

## Out of scope

- Creating any package, kit or app; product code; the script extension (B5 files it).
- The bundler, router, form and i18n choices (#50) and the structure rules inside a package (#49).
- Multi-tenancy itself, remote module bindings, event delivery guarantees (open point).
- The constitution: no amendment.

## Resolved decisions

| #   | Question                  | Answer                                                                                                                                       | Source                         | Acceptance impact |
| --- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------------- |
| 1   | Cut by domain or by layer | By domain, with packages such as `auth-*`                                                                                                    | owner, 2026-11-29 (issue #48)  | B1, B2            |
| 2   | Role of the hub           | Registration layer and listener only                                                                                                         | owner, 2026-11-29              | B1 (C3), B2       |
| 3   | `packages/ui`             | Stays one shared design-system package (shadcn/ui and Tailwind v4, #49, #50)                                                                 | owner, 2026-11-29              | B1, B2            |
| 4   | SaaS                      | Not a goal, but must not be blocked; the five constraints C1 to C5 record it; C1 and C5 machine-checked, C2 and C4 in review                 | owner, 2026-11-29 (guardrails) | B1, B2, 2, 5      |
| 5   | Module federation         | Rejected for now (one self-hosted hub, one build, one team); reopen for run-time loaded third-party plugins or independently deploying teams | owner, 2026-11-29              | B1, 2             |

**Author proposals, confirmed by Spec approval** (not individually asked):

| #   | Proposal                                                                                                                                            | Where               |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| P1  | One package per side (`-core`, `-api`, `-ui`, `-daemon`) instead of one package per domain with subpath exports                                     | ADR 1               |
| P2  | Flat names `packages/<domain>-<side>`, `@pulk/<domain>-<side>`; the four side suffixes are reserved                                                 | ADR 2               |
| P3  | Three new kernel kits `hub-kit`, `web-kit`, `daemon-kit` that hold the module interfaces and the composition; `Context` in `shared`                 | ADR 3, 4            |
| P4  | What moves: payload and HTTP schemas from `protocol` to `-core`; tables, migrations and repositories from `db` to `-api`; `acp` and `ui` unchanged  | ADR 3               |
| P5  | The fields of `HubModule`, `UiModule` and `DaemonModule`, with start-time errors for duplicate names, duplicate message types and missing contracts | ADR 4               |
| P6  | The eight rules between domains, including table-name prefixes, events after commit, an acyclic `-core` graph                                       | ADR 5               |
| P7  | The machine-read matrix keeps the ADR 0004 format; domain packages follow a role table; the apps lose direct `protocol`, `db` and `acp` imports     | ADR 6, B2           |
| P8  | The script follow-up of B5 lands before the first domain package                                                                                    | ADR 7, B5           |
| P9  | A security review under rule 20 after the last task, because the ADR moves where authentication, message dispatch and the approval gate are defined | Execution agreement |

**Open questions** (the owner chooses; the recommendation is in the ADR and becomes final with the answer):

1. **The first domains.** Recommended: `auth`, `machines` (with pairing and machine tokens), `bots`, `chat`, `approvals`. Alternatives: `pairing` as a domain of its own; `chat` inside `bots`.
2. **The daemon side.** Recommended: `<domain>-daemon` packages for the domains with daemon behaviour (`machines`, `bots`, `chat`, `approvals`), composed by `apps/daemon` through `daemon-kit`; the script then checks their boundaries and a feature stays in its domain. Alternative: one app `apps/daemon` with a folder per domain for now; fewer workspaces, but boundaries inside it only in review (until Sheriff supports TypeScript 7).
3. **The HTTP contract between `-ui` and `-api`.** Recommended: the contract lives in the domain's `-core` (Zod route contracts, or a contract-first RPC such as oRPC decided under the RPC open point), so a `-ui` never depends on an `-api`. Alternative: allow a `-ui` a type-only dependency on its own `-api` for the Hono RPC client of #50; the script cannot tell a type-only dependency apart, so C5's separation of UI and server code would rest on review.

## Execution agreement

**Inherited policy:** `docs/CONSTITUTION.md` at `a25b236` (ratified 2026-11-27, amended through K10), sections 3 to 7. Rule 9: documentation only, executable observations replace tests. Rule 13: no dependency. Rule 14: ADR 0005 is carried by this spec. Rule 15: the proposals above. Rule 16: no task is expected to rate high. Rule 18: frontmatter of the ADR and of the changed documents. Rule 20: P9.
**Rating (provisional, for the cold challenge):** medium — documentation only, but it introduces the pattern every product package follows. Cold spec challenge at the deep tier (Fable 5.2).
**New policy answers and permanence:** none; no constitution amendment.

| Rule                          | Agreed value                                                                                                                                                                                                                                                                                | Source          |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| Role bindings and ceiling     | quick = Sonnet 5.5, standard = Opus 5.5, deep = Fable 5.2, by the constitution's role table                                                                                                                                                                                                 | Constitution §7 |
| Requested/effective evidence  | Requested model and self-reported effective model in each worker record                                                                                                                                                                                                                     | Constitution §7 |
| Ordered fallbacks             | Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure                                                                                                                                                                                               | Constitution §7 |
| Unexpected decisions          | Anything that contradicts or goes beyond ADR 0005, B1 to B5, decisions 1 to 5, P1 to P9 or the answers to the open questions in substance (a package, a side, a matrix cell, a rule between domains, a constraint) is asked of the Spec approver. Wording inside the documents is technical | Constitution §7 |
| Task attempts / branch cycles | 3 / 3                                                                                                                                                                                                                                                                                       | Constitution §7 |
| Required human gates          | Spec approval by Lorenz Hilpert, which also sets ADR 0005 to `accepted`. No human Plan approval                                                                                                                                                                                             | Constitution §6 |
| Publication                   | Draft PR to `main` before the Spec gate, body from `pr.md` with `Closes #48`; ready at delivery; the agent never merges                                                                                                                                                                     | Constitution §6 |

Limitations: all workers are Anthropic models, so no cross-provider review exists. ADR number 0005 is free on `main` and on every remote branch at 2026-11-29; a parallel change that also writes an ADR (for example #50 for the bundler) must take the next number.

## Cold spec challenge

Pending.

## Approval

- Gate state: draft, not presented
- Presented version: —
- Approved by: —

## Execution decisions

None yet.
