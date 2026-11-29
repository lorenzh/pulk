# Spec: Cut workspaces by domain

**Change request:** issue #48, "Decide a domain-driven package structure in an ADR": cut the workspaces by domain instead of only by technical layer, with the hub and the web app composing domains. https://github.com/lorenzh/pulk/issues/48
**Lane:** full (draft). The change sets the shared contract every later product package implements (the module interfaces, contracts and events between domains), changes the dependency rules of all three components and of every library (cross-component impact), and fixes where tables and migrations live (data integrity). It also moves where the messages of the pulk protocol are defined (the owning domain's `-core`) and dispatched (the owning domain's module), so the project disqualifier "the pulk protocol" applies, although the wire format does not change. Rule 14 requires an ADR (dependency rules, design of the pulk protocol).

## In one minute

- **Entscheidung (ADR 0005, Status `proposed`):** Hub- und Web-Bibliotheken werden nach Domäne geschnitten, je Seite ein Paket: `<domain>-core` (Typen, Zod-Schemas, Events, Verträge, reine Logik), `<domain>-api` (Hub-Seite: Routen, Message-Handler, Listener, Tabellen, Migrationen), `<domain>-ui` (Seiten und Hooks). Namen `@pulk/auth-api` usw., flach unter `packages/`.
- **Domänen (von dir bestätigt):** `auth`, `machines` (inkl. Pairing und Token), `bots`, `chat`, `approvals`.
- **Daemon (deine Entscheidung):** bleibt eine App `apps/daemon`, innen nach Verantwortung geschnitten (Prozessstart, Freigaben, Hub-Verbindung, wie in #49); die Adapter je Harness liegen in `packages/acp`. Kein `<domain>-daemon`, kein `daemon-kit`. C1–C5 verlieren nichts: Der Daemon ist ein Binary (ADR 0002), ein SaaS-Schnitt betrifft Hub und Web. Grenzen im Daemon prüft das Review.
- **HTTP-Vertrag (deine Entscheidung):** Zod-Schemas im `-core`, ein kleiner typisierter Client in `web-kit`; `-ui` hängt nie von `-api` ab. Damit fällt `hono/client` aus #50.
- **Kernel bleibt geschichtet:** `protocol` (Envelope, Version, Größenlimit), `db` (Verbindung, Migrations-Runner), `acp`, `ui` (Design-System), `shared` (+ `Context`). Neu: `hub-kit`, `web-kit`. Apps verdrahten nur.
- **Hub-Modul:** Name, Migrationen, Routen unter `/api/<name>` (standardmäßig hinter Auth), Daemon-Message-Handler, Listener, Verträge. Browser: alles per HTTP, WebSocket nur für Live-Updates.
- **Grenz-Skript – ehrlich:** Heute prüft es weder C1 noch C5 für Domänenpakete; es kennt sie gar nicht. Erst ein Folge-Issue lässt es die Rollentabelle lesen. Bis dahin kann kein Domänenpaket angelegt werden, und die Regeln prüft das Review.
- **Sicherheit:** Besitzer-Prüfungen über Domänen hinweg schlagen geschlossen fehl; Security-Review nach Regel 20 ist Pflicht.
- **Module Federation:** vorerst abgelehnt; wieder offen bei Drittanbieter-Plugins zur Laufzeit oder unabhängig deployenden Teams.
- **Offene Fragen:** keine.

## Problem

`docs/architecture.md` cuts the libraries by layer. One feature spreads over `protocol`, `db`, the hub, the web app and the daemon, and nothing groups it. No product package exists yet (issue #34 creates the first), so the first ones would set the structure by accident. The owner wants domain packages and a hub that only registers and listens, and a later SaaS offer must not be blocked.

## Current behaviour

**Read at:** `a25b236` (origin/main, after the merge of change 010)

- Workspaces: `packages/design-export` and `packages/check-boundaries`, both development tools. `apps/` is empty.
- `docs/architecture.md`, section "Dependency rules": a matrix with the columns `protocol`, `db`, `acp`, `ui`, `shared` and one row per workspace path, including the planned `apps/hub`, `apps/web`, `apps/daemon` and the five libraries. `apps/hub` may import `protocol`, `db` and `shared`; `apps/daemon` `protocol`, `acp` and `shared`.
- "Live updates to the UI": the browser holds one WebSocket for bot states, chat output and approval requests; everything else uses the HTTP API.
- The boundary script (change 010, ADR 0004, `bun run boundaries`, part of `bun run check`) reads the first Markdown table after `## Dependency rules`. Row labels must match `` `apps/<name>` `` or `` `packages/<name>` ``; a row for a workspace that does not exist is accepted; a workspace without a row fails rule 3, and a declared `@pulk/` dependency without a `yes` cell (also one without a column) fails rule 2. The challenge reproduced both for `auth-core`, `auth-api`, `auth-ui` and for `apps/hub` declaring `@pulk/auth-api`. It works per workspace, not per folder.
- `docs/tech-stack.md`, founding decisions: "Fine package cut — Clear boundaries; `db` and `acp` are testable alone."
- `CLAUDE.md`, Layout: `apps/*` and `packages/*` as Bun workspaces; nothing on domains.
- Issue #10 is closed by change 010. Issue #34 (first package), #49 (structure rules, names `*-api` and `*-ui` packages and the daemon's cut by responsibility) and #50 (web stack, proposes `hono/client` and file-based TanStack routes) are open.
- Baseline at `a25b236`: `bun run check` exit 0 (`boundaries: ok (2 workspaces, 37 files)`), `bun run typecheck` exit 0, `bun test` 125 pass, 0 fail (`log.md`).

## Behaviour after the change

### B1 · ADR 0005

`docs/adr/0005-cut-workspaces-by-domain.md`, written in Specify with the status `proposed`. Spec approval sets the status to `accepted`; nothing else in it changes after approval. It holds, in the sections of `docs/adr/0000-template.md`:

- Context with the five constraints C1 to C5 of the owner (source: owner, 2026-11-29) and what the script can check today.
- Decision: 1 domains and sides (`-core`, `-api`, `-ui`), the daemon as one app, the reasons for separate packages over subpath exports; 2 naming; 3 the shared kernel and what moves; 4 the module interfaces `HubModule` and `UiModule`, the browser's use of HTTP and the WebSocket, and the composition by the apps; 5 nine rules between domains; 6 the import matrix with the role table; 7 what the boundary script checks now and after the follow-up.
- Consequences, including the documents that change.
- Alternatives considered: layered packages, one package per domain with subpath exports, folders inside the apps, domain packages on the daemon side, nested directories, module federation (rejected for now, with the condition that reopens it).

### B2 · `docs/architecture.md`

Proposed under rule 15 (see "Proposed changes to project documents"). The documentation task applies:

- **Overview:** one paragraph that the hub and web libraries are cut by domain around a layered kernel and the daemon stays one app, linking ADR 0005.
- **Components:** `apps/hub` and `apps/web` become composition roots: each passes its side's domain modules to its kit and holds no domain logic. `apps/daemon` stays one app, cut by responsibility (process start, the approval module, the hub connection), and imports the `-core` packages for message schemas; the adapters, one per harness, stay in `packages/acp` only. Every permission request goes from the adapter to the approval module of `apps/daemon`, and only that module answers the agent, after the hub has recorded the approval and sent it (`docs/security.md` rule 1). The "Must not" lines follow the matrix below. `packages/protocol` and `packages/db` lose what moves to the domains (ADR 0005, decision 3). New sections for `packages/hub-kit` and `packages/web-kit`, and one section "Domain packages" that names the three sides, the five domains with the data each owns, and the naming rule.
- **Dependency rules:** the first table after the heading, the same in content (Biome may realign the columns):

  |                             | protocol | db  | acp | ui  | shared | hub-kit | web-kit |
  | --------------------------- | -------- | --- | --- | --- | ------ | ------- | ------- |
  | `apps/hub`                  | no       | no  | no  | no  | yes    | yes     | no      |
  | `apps/web`                  | no       | no  | no  | yes | yes    | no      | yes     |
  | `apps/daemon`               | yes      | no  | yes | no  | yes    | no      | no      |
  | `packages/protocol`         | —        | no  | no  | no  | yes    | no      | no      |
  | `packages/db`               | no       | —   | no  | no  | yes    | no      | no      |
  | `packages/acp`              | no       | no  | —   | no  | yes    | no      | no      |
  | `packages/ui`               | no       | no  | no  | —   | yes    | no      | no      |
  | `packages/shared`           | no       | no  | no  | no  | —      | no      | no      |
  | `packages/hub-kit`          | yes      | yes | no  | no  | yes    | —       | no      |
  | `packages/web-kit`          | yes      | no  | no  | no  | yes    | no      | —       |
  | `packages/design-export`    | no       | no  | no  | no  | no     | no      | no      |
  | `packages/check-boundaries` | no       | no  | no  | no  | no     | no      | no      |

  Under it, a subsection "Domain packages" with the role table of ADR 0005, decision 6, identical in content; a subsection "Domain rules" with C1 to C5 (source: owner, 2026-11-29) and the nine rules of decision 5; and the check table of decision 7. The subsection "Development tools" says that the script does not know domain packages yet, that none can be added until the follow-up of B5 (named by its issue number) lands, and that review checks the domain rules until then.
- **Daemon–hub connection:** messages are envelopes from `packages/protocol` whose payload schemas come from the `-core` of the domain that owns the message type; the hub dispatches by type to the owning module, and a module sends to a daemon through the `send(machineId, message)` capability of `hub-kit` (ADR 0005, decision 4), which reports "not delivered" when the machine is not connected.
- **Live updates:** unchanged in substance: the browser uses HTTP for every request and action; the one WebSocket, held by `web-kit` and served by `hub-kit`, carries only live updates from the hub; modules publish to it.
- **Data:** each entity is listed under its owning domain; no foreign key and no join across domains; table names start with the domain name; migrations run at hub start in the order of registration, one ledger per module; a reference to a removed row of another domain fails closed.
- **Open points:** a new point "What happens to an event when the hub stops between the commit and the listener (future ADR); proposed default: an outbox row written in the same SQLite transaction as the change"; the RPC point names rule 9 of ADR 0005 (the HTTP contract is Zod schemas in `-core` with a small typed client; `hono/client` is not used).

### B3 · `CLAUDE.md`

Proposed under rule 15. The section "Layout" gains one bullet: hub and web libraries are cut by domain into `packages/<domain>-<side>` (`core`, `api`, `ui`) around the kernel (`protocol`, `db`, `acp`, `ui`, `shared`, `hub-kit`, `web-kit`); the apps only compose; the daemon is one app; link to ADR 0005 and to the dependency rules of `docs/architecture.md`. The sentence "The repository is a monorepo skeleton with one development tool, the workspace `packages/design-export`" names both development tools, because it is wrong since change 010.

### B4 · Other documents

Proposed under rule 15:

- `docs/tech-stack.md`, founding decisions: the row "Fine package cut" becomes "Domain packages around a layered kernel" with the reason "A feature lives in one domain; a domain stays extractable; the boundary script checks domains and sides once it reads the role table; see ADR 0005."
- `docs/code-conventions.md`, "Files and names": one bullet "A domain package is named `@pulk/<domain>-<side>`, with `<side>` one of `core`, `api`, `ui` (ADR 0005)."
- `docs/README.md`: one index line for ADR 0005, and the glossary terms "domain" and "kernel".

### B5 · GitHub

Requests for the main session; this spec performs none of them:

- Before the documentation task, file the follow-up issue "Check domain packages against the role table" with the headings of the planned-work form: the script reads the role table, derives the rows and columns of every `<domain>-<side>` workspace and the apps' domain cells, rejects a `-core` cycle, keeps the ADR 0004 format for the other rows; it blocks the first domain package. Its number goes into `docs/architecture.md` (B2), as in change 006 (E2).
- At delivery, comment on #34 that `packages/ui` is a kernel library under ADR 0005, with its matrix row; on #50 that rule 9 of ADR 0005 drops `hono/client` (a small typed client on the `-core` Zod schemas takes its place) and that the `-ui` routes are composed in code with TanStack Router, not file-based across packages; on #49 that its rules for `*-api`, `*-ui` and the daemon match ADR 0005. With the follow-up issue for the closed #10, this meets the criterion of #48 that #10 and #34 name the packages they apply to.

### Failure and boundary cases

- A role table placed as the first table under `## Dependency rules` fails `bun run check` with exit code 2 (its header cell `Row imports column` is not empty), so the role table never comes first. A label such as `` `packages/<d>-core` `` alone is accepted by the label pattern; the role table is still not read as the matrix.
- A role table in `docs/architecture.md` that differs in content from the one in ADR 0005 fails the change.
- An ADR that names any status other than `proposed` before approval, or that changes after approval except its status line, fails the change.
- A document that says domain packages exist, that the script checks C1 or C5 before the follow-up lands, or that names `<domain>-daemon` or `daemon-kit` as planned, fails the change.

## Acceptance criteria

Rule 9 exemption: documentation only; each criterion is an executable observation, run at branch head from the repository root. Run `ADR=docs/adr/0005-cut-workspaces-by-domain.md` first.

1. The ADR has the template's sections and, after approval, the status `accepted`:

   ```sh
   grep -c '^## \(Status\|Date\|Context\|Decision\|Consequences\|Alternatives considered\)$' "$ADR"   # 6
   awk '/^## Status$/{f=1;next} f&&NF{print;exit}' "$ADR"                                             # accepted
   ```

2. The ADR states C1 to C5 with the owner as source and the six alternatives:

   ```sh
   grep -c '^- \*\*C[1-5] ·' "$ADR"                 # 5
   grep -c 'source: owner, 2026-11-29' "$ADR"       # 1
   awk '/^## Alternatives considered$/{f=1;next} f' "$ADR" | grep -c '^- \(Layered packages\|One package per domain with subpath exports\|Domains as folders inside the apps\|Domain packages on the daemon side\|Nested domain directories\|Module federation\)'   # 6
   ```

3. The machine-read matrix is the one of B2, and the script reads it:

   ```sh
   bun run boundaries   # exit 0
   norm() { tr -s ' ' | sed 's/-\{3,\}/---/g'; }
   diff <(awk '/^## Dependency rules$/{f=1;next} f&&/^\|/{print;t=1;next} t{exit}' docs/architecture.md | norm) \
        <(awk '/^### B2 /{f=1;next} f&&/^  \|/{sub(/^  /,"");print;t=1;next} t{exit}' docs/specs/048-domain-packages/spec.md | norm)   # no output
   ```

4. The role table is the same in both files:

   ```sh
   role() { awk '/^\| Row imports column/{f=1} f&&/^\|/{print;next} f{exit}' "$1" | tr -s ' ' | sed 's/-\{3,\}/---/g'; }
   diff <(role "$ADR") <(role docs/architecture.md)   # no output
   ```

5. `docs/architecture.md` holds C1 to C5, the new open point and no daemon packages: `grep -c '^- \*\*C[1-5] ·' docs/architecture.md` prints `5`; `grep -c 'between the commit and the listener' docs/architecture.md` prints at least `1`; `grep -c 'daemon-kit\|<d>-daemon\|<domain>-daemon\|DaemonModule' docs/architecture.md` prints `0`.
6. `CLAUDE.md`, `docs/tech-stack.md`, `docs/code-conventions.md` and `docs/README.md` carry B3 and B4: `grep -l '0005-cut-workspaces-by-domain' CLAUDE.md docs/tech-stack.md docs/code-conventions.md docs/README.md` lists all four files.
7. Every relative Markdown link in the changed files resolves (no output):

   ```sh
   for f in "$ADR" docs/architecture.md CLAUDE.md docs/tech-stack.md docs/code-conventions.md docs/README.md; do
     grep -o '](\([^)]*\))' "$f" | sed 's/^](//;s/)$//;s/#.*//' | grep -v '^https\?:' |
       while read -r l; do [ -z "$l" ] || [ -e "$(dirname "$f")/$l" ] || echo "$f: broken $l"; done
   done
   ```

8. `bun run check` exits 0; `bun run typecheck` and `bun test` give the baseline result (no code changed).
9. Frontmatter (rule 18) of the ADR and of each changed document under `docs/` (no output):

   ```sh
   for f in "$ADR" docs/architecture.md docs/tech-stack.md docs/code-conventions.md docs/README.md; do
     t=$(grep -m1 '^tags:' "$f" | tr -cd , | wc -c); k=$(grep -m1 '^keywords:' "$f" | tr -cd , | wc -c)
     grep -q '^title:' "$f" && grep -q '^description:' "$f" && [ "$t" -ge 2 ] && [ "$t" -le 5 ] && [ "$k" -ge 4 ] && [ "$k" -le 9 ] || echo "$f: frontmatter"
   done
   ```

10. B5 at delivery (`<n>` is the follow-up's number): `gh api repos/lorenzh/pulk/issues/<n> -q .title` prints `Check domain packages against the role table`; `grep -c '#<n>' docs/architecture.md` prints at least `1`; for each of 34, 49 and 50, `gh api repos/lorenzh/pulk/issues/<i>/comments -q '.[].body' | grep -c '0005-cut-workspaces-by-domain'` prints at least `1`; the comment on #50 names `hono/client` and TanStack Router.

## Trust boundaries (rule 20)

- **Browser–hub.** Threat: a module mounts a route without authentication; one domain trusts another domain's ID without checking the owner; a browser sends a message over the WebSocket that no one validates. Considered: routes sit behind the authenticator unless marked public (decision 4); a query filters by the owner from the `Context` (rule 6, `docs/security.md` rule 2); a cross-domain owner check fails closed when the row is missing or the contract call fails (rule 7); CSRF and `Origin` checks are applied by `hub-kit` to every module; the browser WebSocket carries only hub-to-browser live updates, so no browser message reaches a handler.
- **Hub–daemon.** Threat: a message type handled by two modules, or a payload that reaches a handler unparsed. Considered: one owner per message type, a duplicate stops the hub at start; the owning `-core` schema parses the payload before the handler; the envelope keeps the size limit.
- **Command approval.** The gate of `docs/security.md` rule 1 stays whole: `approvals-api` records the approval and sends it with the `send` capability of `hub-kit`; the adapters in `packages/acp` hand every permission request to the approval module of `apps/daemon`, which alone answers the agent and answers "allow" only after that record has arrived. An undelivered message leaves the request unanswered.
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
- The bundler, form and i18n choices (#50) and the structure rules inside a package (#49).
- Multi-tenancy itself, remote module bindings, the outbox (open point with a proposed default).
- The constitution: no amendment.

## Resolved decisions

| #   | Question                               | Answer                                                                                                                                                                                                                                                                                                                                              | Source                         | Acceptance impact |
| --- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------------- |
| 1   | Cut by domain or by layer              | By domain, with packages such as `auth-*`                                                                                                                                                                                                                                                                                                           | owner, 2026-11-29 (issue #48)  | B1, B2            |
| 2   | Role of the hub                        | Registration layer and listener only                                                                                                                                                                                                                                                                                                                | owner, 2026-11-29              | B1 (C3), B2       |
| 3   | `packages/ui`                          | Stays one shared design-system package (shadcn/ui and Tailwind v4, #49, #50)                                                                                                                                                                                                                                                                        | owner, 2026-11-29              | B1, B2            |
| 4   | SaaS                                   | Not a goal, but must not be blocked; the five constraints C1 to C5 record it. C1's import direction and C5 are checked by the script once the follow-up of B5 lands; until then no domain package can be added and the rules are checked in review. C2 and C4 are checked in review                                                                 | owner, 2026-11-29 (guardrails) | B1, B2, 2, 5      |
| 5   | Module federation                      | Rejected for now (one self-hosted hub, one build, one team); reopen for run-time loaded third-party plugins or independently deploying teams                                                                                                                                                                                                        | owner, 2026-11-29              | B1, 2             |
| 6   | The first domains                      | `auth`, `machines`, `bots`, `chat`, `approvals`                                                                                                                                                                                                                                                                                                     | owner, 2026-11-29              | B1, B2            |
| 7   | The daemon side                        | One app `apps/daemon`, cut inside by responsibility (process start, approvals, hub connection; #49); the adapters per harness live in `packages/acp`. No `<domain>-daemon`, no `daemon-kit`, no `DaemonModule`. C1 to C5 lose nothing (one binary, ADR 0002; a SaaS split concerns hub and web); boundaries inside the daemon are checked in review | owner, 2026-11-29              | B1, B2, 2, 3, 5   |
| 8   | HTTP contract between `-ui` and `-api` | Zod schemas in `<domain>-core`; a `-ui` never depends on an `-api`; a small typed client on those schemas instead of the Hono RPC client                                                                                                                                                                                                            | owner, 2026-11-29              | B1, B2, B5, 10    |

**Author proposals, confirmed by Spec approval** (not individually asked):

| #   | Proposal                                                                                                                                                     | Where            |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| P1  | One package per side (`-core`, `-api`, `-ui`) instead of one package per domain with subpath exports                                                         | ADR 1            |
| P2  | Flat names `packages/<domain>-<side>`, `@pulk/<domain>-<side>`; the three side suffixes are reserved                                                         | ADR 2            |
| P3  | Two new kernel kits `hub-kit` and `web-kit` that hold the module interfaces and the composition; `Context` in `shared`                                       | ADR 3, 4         |
| P4  | What moves: payload and HTTP schemas from `protocol` to `-core`; tables, migrations and repositories from `db` to `-api`; `acp` and `ui` unchanged           | ADR 3            |
| P5  | The fields of `HubModule` and `UiModule`, with start-time errors for duplicate names, duplicate message types and missing contracts; routes composed in code | ADR 4            |
| P6  | The browser keeps HTTP for every request and action; its WebSocket carries only live updates, so `HubModule.messages` handles daemon messages only           | ADR 4, B2        |
| P7  | The nine rules between domains, including table-name prefixes, fail-closed owner checks across domains, an acyclic `-core` graph                             | ADR 5            |
| P8  | The machine-read matrix keeps the ADR 0004 format; domain packages follow a role table; `apps/hub` loses `protocol` and `db`, `apps/web` loses `protocol`    | ADR 6, B2        |
| P9  | The script follow-up of B5 lands before the first domain package; the outbox in the same SQLite transaction as the proposed default of the new open point    | ADR 5, 7, B2, B5 |

**Open questions:** None.

## Execution agreement

**Inherited policy:** `docs/CONSTITUTION.md` at `a25b236` (ratified 2026-11-27, amended through K10), sections 3 to 7. Rule 9: documentation only, executable observations replace tests. Rule 13: no dependency. Rule 14: ADR 0005 is carried by this spec. Rule 15: the proposals above. Rule 16: no task rated high, so no competition. Rule 18: frontmatter of the ADR and of the changed documents. Rule 20: the change moves where the messages of the pulk protocol are defined and dispatched and where authentication and the approval gate are wired, so the security review is required: a cold worker at the deep tier after the last task and before the branch review, saved as `security-review.md`; a proven finding blocks like a `fix` finding.
**Rating:** medium. High means "changes dependent contracts", and the boundary script consumes the matrix. The change keeps the format the script reads (criterion 3 runs `bun run boundaries`), changes only rows of workspaces that do not exist yet, and no code consumes the module interfaces yet; the role table becomes a dependent contract only with the follow-up of B5, which is its own change. Plan may rate a task high if it finds otherwise.
**New policy answers and permanence:** none; no constitution amendment.

| Rule                          | Agreed value                                                                                                                                                                                                                                             | Source          |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| Role bindings and ceiling     | quick = Sonnet 5.5, standard = Opus 5.5, deep = Fable 5.2, by the constitution's role table                                                                                                                                                              | Constitution §7 |
| Requested/effective evidence  | Requested model and self-reported effective model in each worker record                                                                                                                                                                                  | Constitution §7 |
| Ordered fallbacks             | Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure                                                                                                                                                            | Constitution §7 |
| Security review (rule 20)     | Required, deep tier (Fable 5.2; Opus 5.5 as fallback with the limitation recorded), after the last task, before the branch review                                                                                                                        | Constitution §3 |
| Unexpected decisions          | Anything that contradicts or goes beyond ADR 0005, B1 to B5, decisions 1 to 8 or P1 to P9 in substance (a package, a side, a matrix cell, a rule between domains, a constraint) is asked of the Spec approver. Wording inside the documents is technical | Constitution §7 |
| Task attempts / branch cycles | 3 / 3                                                                                                                                                                                                                                                    | Constitution §7 |
| Required human gates          | Spec approval by Lorenz Hilpert, which also sets ADR 0005 to `accepted`. No human Plan approval                                                                                                                                                          | Constitution §6 |
| Publication                   | Draft PR to `main` before the Spec gate, body from `pr.md` with `Closes #48`; ready at delivery; the agent never merges                                                                                                                                  | Constitution §6 |

Limitations: all workers are Anthropic models, so no cross-provider review exists. The cold spec challenge requested Fable 5.2 and ran on Opus 5.5 as its fallback, the same model as the spec author, in a separate cold context; this is recorded as a limitation. ADR number 0005 is free on `main` and on every remote branch at 2026-11-29; a parallel change that also writes an ADR (for example #50 for the bundler) must take the next number.

## Cold spec challenge

**Reviewer:** requested `fable`, effective Opus 5.5 (fallback; self-reported), native Agent tool, cold context; same model as the spec author.
**Verdict:** not-ready at `006fdf3` — 2 blocking findings: (1) `DaemonModule` had no contracts or events, and the approval gate was split between `bots-daemon` (holding the ACP client, receiving permission requests) and `approvals-daemon` ("waits for the record"), so `docs/security.md` rule 1 depended on an undefined link; resolved by the owner's decision 7 (one app, no `<domain>-daemon`, no `daemon-kit`, no `DaemonModule`); (2) the spec claimed that the boundary script checks C1 and C5, which it cannot before it reads the role table (scratch evidence: `auth-core`, `auth-api`, `auth-ui` have no row; `apps/hub` declaring `@pulk/auth-api` is forbidden); corrected in the summary, decision 4, ADR decision 7 and the ADR consequences. Non-blocking findings worked in: routes composed in code and named in the B5 comment for #50; browser actions over HTTP, WebSocket for live updates only; fail-closed cross-domain owner checks; the security review made required; the outbox as proposed default and fail-closed orphan references; lane and rating reasons; exact commands for criteria 1 to 4, 7 and 9 and a new criterion 10 for B5.
**Focused recheck 1:** not-ready at `aabe215` — 2 blocking: (1) the verdict above described finding 1 too vaguely; (2) the approval gate's home was stated only in the trust-boundary section, and the ADR placed the adapters both in `packages/acp` and in `apps/daemon`. Resolved: ADR decision 1 and B2 now say that the adapters live only in `packages/acp` and hand every permission request to the approval module of `apps/daemon`, which alone answers after the hub's record. Non-blocking resolved: the failure case on `<d>` labels corrected (only a role table placed first gives exit code 2); criterion 5 also greps `<domain>-daemon` and `DaemonModule`; `hub-kit` gains a `send(machineId, message)` capability for messages to daemons (ADR decision 4, B2).
**Focused recheck 2:** not-ready at `9ef2c2c` (Opus 5.5, self-reported) — 1 blocking: the summary and resolved decision 7 still placed the adapters inside the daemon; fixed by the main session (adapters in `packages/acp`). Non-blocking: `send` now requires the owner check with the request's `Context` (ADR 0005). Verdict after the fix: ready.

## Approval

- Gate state: approved
- Presented version: `67ee9fe` (draft PR #52, https://github.com/lorenzh/pulk/pull/52)
- Approved by: Lorenz Hilpert, 2026-11-29 ("52 approved"); ADR 0005 set to `accepted`

## Execution decisions

Recorded by the main session after the plan review accepted it (plan, Execution decisions); the approved contract is unchanged by it.

| #   | Decision                                                                                                                                                                                                                                                                                                                                                                                                                                   | Source                                                      | Reason                                                                                                                                                                                                                                  | Impact                                                                        |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| E1  | Departure from constitution §7, which gives the delivery of a one-task change to the one-task verifier: the main session performs every GitHub write of the change (the follow-up issue before task 01, the comments on #34, #49 and #50, pushes, marking the PR ready) and writes the final `pr.md`. The one-task verifier owns the task verdicts, the branch review and the head gates, and its gate evidence is quoted in the delivery. | spec B5 (approved at `67ee9fe`); agent decision, 2026-11-29 | Spec B5 names these writes "requests for the main session", while §7 gives delivery of a one-task change to the verifier. Keeping outward actions in the main session follows B5 and keeps cold workers without write access to GitHub. | B5; spec criterion 10 is settled at delivery, after the branch review (below) |
