---

title: "0005 Cut workspaces by domain"
description: "Libraries are cut by domain into <domain>-core, <domain>-api, <domain>-ui and <domain>-daemon packages around a small layered kernel, and the hub, the web app and the daemon only compose them."
tags: ["adr", "architecture", "hub", "daemon"]
keywords: ["domain packages", "import matrix", "module interface", "composition root", "shared kernel", "dependency rules", "module federation", "boundaries"]
---

# 0005. Cut workspaces by domain

## Status

proposed

One of `proposed`, `accepted` or `superseded by NNNN`. Spec approval of change 048 sets it to `accepted`.

## Date

2026-11-29

## Context

[`docs/architecture.md`](../architecture.md) cuts the libraries by technical layer: `packages/protocol`, `db`, `acp`, `ui` and `shared`, with an import matrix that the boundary script of [ADR 0004](0004-check-boundaries-with-a-script.md) reads. With that cut one feature, such as pairing a machine, spreads over `protocol` (its messages), `db` (its tables), `apps/hub` (its routes and logic), `apps/web` (its pages) and `apps/daemon`, and nothing groups it. No product package exists yet, so the first ones would set the structure by accident ([issue #48](https://github.com/lorenzh/pulk/issues/48)).

The owner asked on 2026-11-29 for domain packages (for example `auth-*`), for the hub as a registration layer and listener only, and for `packages/ui` to stay one shared design-system package ([issue #49](https://github.com/lorenzh/pulk/issues/49), [issue #34](https://github.com/lorenzh/pulk/issues/34)). A later SaaS offer is not a goal, but it must not be blocked: it could update areas separately or run single domains as services. The owner set five constraints for this (source: owner, 2026-11-29; "kein Ziel, aber nicht verbauen"):

- **C1 · Domains stay extractable.** Domains talk only through contracts in `*-core` or through events, never through direct calls into another domain's internals. These interfaces are serializable, so that they could become network calls.
- **C2 · Each domain owns its data.** Own tables and migrations, no join and no foreign key across domains; shared data goes through IDs and contracts.
- **C3 · The hub only wires.** It registers modules and holds no domain logic; whether a module runs in-process or remote is configuration.
- **C4 · Multi-tenancy is not blocked.** No global singleton state ("the one user", "the one organisation"); the context is passed through.
- **C5 · The frontend stays cut by domain.** `*-ui` packages are self-contained and do not import each other, so separate delivery stays possible later without module federation today.

The boundary script checks workspaces, not folders: it compares each `package.json` with the matrix and rejects relative imports that leave a workspace. A boundary that is not a workspace boundary is checked only in review, because Sheriff does not support TypeScript 7 yet (open point of `docs/architecture.md`). Constitution rule 14 requires an ADR, because this changes the dependency rules and where the messages of the pulk protocol are defined.

## Decision

### 1 · Domains and sides

A domain is one area of the product with its own data and behaviour. The first domains are:

| Domain      | Owns                                                                       |
| ----------- | -------------------------------------------------------------------------- |
| `auth`      | user, session, account, verification (better-auth), sign-in                |
| `machines`  | machine, pairing code, machine token, the state of the daemon's connection |
| `bots`      | bot, bot state, starting and supervising agents                            |
| `chat`      | conversation, message, chat output                                         |
| `approvals` | approval: the permission request of an agent and the answer to it          |

A domain is split into one package per side. Each side is a workspace of its own:

| Package           | Holds                                                                                                                                                                                      | Must not hold                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| `<domain>-core`   | IDs and types, Zod schemas of the domain's protocol messages and HTTP API, its events, its contracts (the interfaces other domains may call), pure logic such as the bot state transitions | I/O, framework code (Hono, React, Drizzle), Bun APIs        |
| `<domain>-api`    | The hub side: Hono routes, message handlers, event listeners, the domain's tables, migrations and repository, the implementation of its contracts; exported as one `HubModule`             | UI code, code of another domain's `-api`                    |
| `<domain>-ui`     | The web side: pages, hooks and the domain's client calls, built from `packages/ui` components; exported as one `UiModule`                                                                  | Styling of its own (it stays in `packages/ui`), server code |
| `<domain>-daemon` | The daemon side: handlers for messages from the hub, the use of ACP; exported as one `DaemonModule`                                                                                        | UI code, database code                                      |

A package is created only for a side the domain has. `auth` has no daemon side, for example.

Separate packages per side are chosen over one package per domain with subpath exports (`@pulk/auth/api`, `@pulk/auth/ui`), because:

- The boundary script and Biome's `noUndeclaredDependencies` work per `package.json`. With one manifest per domain, server code could import React and UI code could import Drizzle or another domain's server code, and neither tool would see it. With one package per side, C1 and C5 become entries of the matrix that the script checks.
- Each side declares only the npm packages of its runtime, so the web bundle cannot pull server code in by accident.
- A side is the unit a later SaaS offer would deploy or update separately (C3, C5).

The cost is more workspaces: up to four per domain, each with a `package.json` and a README (constitution rule 11).

### 2 · Naming

- Directory `packages/<domain>-<side>`, package name `@pulk/<domain>-<side>`, for example `@pulk/auth-api`. The directory is flat, so the workspace globs `apps/*` and `packages/*` and rule 3 of the boundary script (`@pulk/<directory name>`) stay as they are.
- `<side>` is one of `core`, `api`, `ui`, `daemon`. `<domain>` is one lowercase word in kebab-case, a plural noun where one fits (`machines`, `bots`, `approvals`), and never the name of a kernel library.
- A library whose name does not end in one of the four side suffixes is a kernel library or a development tool.

### 3 · The shared kernel

The kernel stays layered. It holds what has no domain:

| Library               | Keeps or gains                                                                                                                                       | Moves out                                                                                   |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `packages/protocol`   | The message envelope, the protocol version and its check, the size limit, the helpers with which a `-core` defines a message or an event             | The payload schemas of the messages and the HTTP API schemas, to the owning `<domain>-core` |
| `packages/db`         | The connection (`bun:sqlite` with Drizzle), the migration runner with one ledger per module, the transaction helper                                  | The tables, migrations and repositories, to the owning `<domain>-api`                       |
| `packages/acp`        | Unchanged: the ACP client and one adapter per agent                                                                                                  | Nothing                                                                                     |
| `packages/ui`         | Unchanged in role: the design-system components (shadcn/ui and Tailwind v4 as decided in #49 and #50), presentational only, no data, no app state    | Nothing                                                                                     |
| `packages/shared`     | Small helpers without npm dependencies, and the `Context` type that every contract and handler receives                                              | Nothing                                                                                     |
| `packages/hub-kit`    | New. The `HubModule` interface and `composeHub`: validates and registers modules, runs migrations, mounts routes, dispatches messages, the event bus | —                                                                                           |
| `packages/web-kit`    | New. The `UiModule` interface and `composeWeb`: the router tree, slots, the API client, the one browser WebSocket                                    | —                                                                                           |
| `packages/daemon-kit` | New. The `DaemonModule` interface and `composeDaemon`: the connection to the hub with reconnect and version, message dispatch                        | —                                                                                           |

The three kits hold the technical part of composition, so that each app stays an entry point that only wires (C3), and so that the same modules can later be composed into another process.

### 4 · The module interfaces

The fields below are the contract; their TypeScript form is written with the first kit.

`HubModule`, exported by each `<domain>-api`:

- `name`: the domain name. Two modules with the same name stop the hub at start.
- `migrations`: the module's forward-only migrations. `composeHub` runs them at start in the order of registration, each module with its own ledger.
- `routes`: a Hono sub-app, mounted under `/api/<name>`. Every route sits behind the authenticator unless the module marks it public (sign-in, pairing). CSRF protection and the `Origin` check apply to every module (`docs/security.md`, rules 8 and 9).
- `messages`: handlers for the message types the module owns, from daemons and from browsers. A message type carries the domain name as prefix (`bots.state`); a type with two handlers stops the hub at start. The payload is parsed with the owning `-core` schema before the handler runs.
- `listeners`: handlers for events of other domains, by event name.
- `provides` and `requires`: the contracts the module implements and the contracts it needs. `composeHub` binds each required contract to its provider; a missing provider stops the hub at start. A binding may later point to a remote client instead, which is configuration (C3).
- `authenticators`, optional: `auth-api` provides the authenticator of browser requests and `machines-api` the one of daemon connections. Exactly one module provides each.

`UiModule`, exported by each `<domain>-ui`:

- `name`, `routes` (a function that receives the parent route and returns the domain's route subtree), optional `nav` entries and `slots`.
- A slot is a named place in another domain's page, such as the approvals section of the bot detail panel. The host domain names the slot and the type of its props in its `-core`; the contributing domain renders a component for it. `apps/web` connects them through `composeWeb`. No `-ui` imports another `-ui` (C5).

`DaemonModule`, exported by each `<domain>-daemon`: `name`, `messages` (handlers for the message types from the hub that it owns), and `start` and `stop`.

The apps are composition roots: `apps/hub` passes the `*-api` modules and its configuration to `composeHub`, `apps/web` the `*-ui` modules to `composeWeb`, and `apps/daemon` the `*-daemon` modules to `composeDaemon`.

### 5 · Rules between domains

1. A domain uses another domain only through the other's `-core`: its types, schemas, events and contract interfaces. It never imports another domain's `-api`, `-ui` or `-daemon`, and imports another package only through that package's `exports` (C1).
2. A contract is an interface whose functions take the `Context` first and a Zod-parsed, serializable input, and return a serializable result (C1).
3. An event has a name with the domain prefix and a Zod schema in the publisher's `-core`. It is published after the publisher's transaction commits; a listener does not change the publisher's result and handles the same event twice without harm (C1).
4. Each table belongs to exactly one domain and its name starts with the domain name (`machines_token`); better-auth's tables are configured to `auth_` names. No join and no foreign key crosses domains; a reference to another domain's row is its ID, and the reaction to its removal is a listener (C2).
5. The apps and the kits hold no domain logic (C3).
6. No module keeps "the one user" or "the one organisation" in module state; the actor comes from the `Context` of each call, and a query filters by the owner it names (C4, and `docs/security.md` rule 2).
7. The `-core` packages form an acyclic graph.
8. A `-ui` reaches its `-api` only through the HTTP contract in its `-core` and the API client of `web-kit`, never through an import of the `-api` package.

### 6 · Import matrix

The machine-read matrix of `docs/architecture.md` keeps the format of ADR 0004 and lists the kernel libraries as columns and the apps, the kernel libraries and the development tools as rows. The domain packages follow this role table, which `docs/architecture.md` carries under the matrix. `own core` is the `-core` of the same domain, `other core` the `-core` of another domain; `*-api`, `*-ui` and `*-daemon` mean the package of any domain.

| Row imports column    | protocol | db  | acp | ui  | shared | hub-kit | web-kit | daemon-kit | own core | other core | `*-api` | `*-ui` | `*-daemon` |
| --------------------- | -------- | --- | --- | --- | ------ | ------- | ------- | ---------- | -------- | ---------- | ------- | ------ | ---------- |
| `apps/hub`            | no       | no  | no  | no  | yes    | yes     | no      | no         | no       | no         | yes     | no     | no         |
| `apps/web`            | no       | no  | no  | yes | yes    | no      | yes     | no         | no       | no         | no      | yes    | no         |
| `apps/daemon`         | no       | no  | no  | no  | yes    | no      | no      | yes        | no       | no         | no      | no     | yes        |
| `packages/<d>-core`   | yes      | no  | no  | no  | yes    | no      | no      | no         | —        | yes        | no      | no     | no         |
| `packages/<d>-api`    | yes      | yes | no  | no  | yes    | yes     | no      | no         | yes      | yes        | no      | no     | no         |
| `packages/<d>-ui`     | no       | no  | no  | yes | yes    | no      | yes     | no         | yes      | yes        | no      | no     | no         |
| `packages/<d>-daemon` | yes      | no  | yes | no  | yes    | no      | no      | yes        | yes      | yes        | no      | no     | no         |

The kernel rows: `protocol`, `db`, `acp` and `ui` import only `shared`; `shared` imports nothing; `hub-kit` imports `protocol`, `db` and `shared`; `web-kit` and `daemon-kit` import `protocol` and `shared`. The development tools import no workspace. No workspace imports an app.

Compared with today, `apps/hub` loses `protocol` and `db`, `apps/web` loses `protocol`, and `apps/daemon` loses `protocol` and `acp`: the apps reach them only through their kit and their domain packages, which makes C3 visible in the matrix.

### 7 · What the boundary script checks

| Constraint or rule                                                                             | Check                                                                                                     |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| C1, import direction (rules 1 and 8): no import of another domain's `-api`, `-ui` or `-daemon` | Script, rule 2 (declared dependencies) with Biome's `noUndeclaredDependencies`; rule 1 for relative paths |
| C1, no deep import past `exports`                                                              | Bun rejects it at run time; not checked by the script (gap of ADR 0004)                                   |
| C1, contracts and events serializable (rules 2 and 3)                                          | Review; contracts are Zod schemas                                                                         |
| C2, data ownership (rule 4)                                                                    | Review                                                                                                    |
| C3, the apps only wire (rule 5)                                                                | Partly the script (the apps may not import `protocol` or `db`), otherwise review                          |
| C4, no global singleton state (rule 6)                                                         | Review                                                                                                    |
| C5, `-ui` packages do not import each other                                                    | Script, rule 2                                                                                            |
| Rule 7, acyclic `-core` graph                                                                  | Review until the follow-up below                                                                          |

A follow-up change extends the script before the first domain package is created: it reads the role table, derives the rows and columns of every workspace named `<domain>-<side>` from it and checks them like the matrix today, rejects a `-core` cycle, and keeps the matrix format of ADR 0004 for the other rows. Without it, the machine-read matrix would need one row and one column per domain package.

## Consequences

- A feature lives in its domain's packages; the hub, the web app and the daemon change only when a domain is added.
- C1 and C5 are checked by the script; C2 and C4 are checked in review, so the review checklist names them.
- More workspaces: up to four per domain, each with a README and a matrix entry through the role table.
- The messages of the pulk protocol are defined in the `-core` of the domain that owns them; the envelope, the version and the size limit stay in `packages/protocol`. The wire format does not change.
- Without foreign keys across domains, a removed row can leave references in other domains until a listener reacts. What happens to an event when the hub stops between the commit and the listener is not decided; `docs/architecture.md` gets it as an open point.
- The typed Hono RPC client (`hono/client`, proposed in #50) needs the type of the server's routes, which would make a `-ui` import its `-api`. Under rule 8 the HTTP contract lives in the `-core`, so #50 and the RPC open point of `docs/architecture.md` must choose a contract-first form.
- With TanStack Router, `apps/web` composes code-based route subtrees from the `-ui` packages; file-based routes would live in one app and are not used across packages.
- `packages/ui` stays the only place for styling; `-ui` packages use its components (#49).
- Documents that change: `docs/architecture.md` (components, dependency rules, the five constraints, connection, data, open points), `CLAUDE.md` (layout), `docs/tech-stack.md` (the founding decision "Fine package cut"), `docs/code-conventions.md` (naming), `docs/README.md` (index and glossary).

## Alternatives considered

- Layered packages as today (`protocol`, `db`, `acp`, `ui`, `shared` plus the apps): a feature stays spread over five workspaces, the hub collects the domain logic, and no domain boundary is checkable. Extracting a domain later would mean cutting through every layer.
- One package per domain with subpath exports (`@pulk/auth` with `./core`, `./api`, `./ui`): fewer workspaces and a smaller matrix, but one `package.json` per domain, so neither the script nor `noUndeclaredDependencies` can keep server code out of UI code or one domain's server code out of another's (C1, C5 unchecked), and the web build depends on the domain's server dependencies.
- Domains as folders inside the apps (`apps/hub/src/auth`): the fewest workspaces, but no boundary between domains is checked before Sheriff supports TypeScript 7, and a domain cannot be composed into another process.
- Nested domain directories (`packages/auth/core`): readable grouping, but the workspace globs and rule 3 of the boundary script would change, for no gain over the flat `<domain>-<side>` name.
- Module federation (frontends loaded at run time): rejected for now. pulk is one self-hosted hub with one build and one team, so run-time loading adds version skew, a loader and a second build mode without a user. C5 keeps the `-ui` packages separate, so it stays possible. Reopen it for third-party plugins loaded at run time or for teams that deploy independently.
