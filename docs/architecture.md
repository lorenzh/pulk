---

title: Architecture
description: Components of pulk, the domain packages and the kernel, the import rules between workspaces, the daemon-hub connection, pairing, command approval, bot states, live updates, data and open points.
tags: [architecture, hub, daemon, protocol, security]
keywords: [components, import matrix, dependency rules, domain packages, websocket, pairing, command approval, bot states, entities, open points]
---

# Architecture

Status: target state

## Overview

pulk is a self-hosted platform for AI bots. A daemon on each machine starts coding agents
(Claude Code, Codex, Cursor) over the Agent Client Protocol (ACP). A hub serves the web UI,
which shows the bot list, the chat and a detail panel. Users pair machines with the hub, create
bots on them and approve the commands a bot wants to run.

The hub and web libraries are cut by domain around a layered kernel. A domain, such as `auth` or
`machines`, owns its data and behaviour and is split into up to three packages, one per side:
`<domain>-core`, `<domain>-api` and `<domain>-ui`. The kernel holds what has no domain: the
libraries `protocol`, `db`, `acp`, `ui` and `shared` and the two kits `hub-kit` and `web-kit`.
`apps/hub` and `apps/web` only compose the domain modules through their kit, and the daemon stays
one app, cut by responsibility. The decision is
[ADR 0005](adr/0005-cut-workspaces-by-domain.md).

Each arrow points from the side that opens the connection to the side that accepts it.

```mermaid
flowchart LR
	browser["Browser (apps/web)"]
	hub["Hub (apps/hub)"]
	db[("Database (SQLite)")]
	daemon["Daemon (apps/daemon), one per machine"]
	agents["Agent processes (Claude Code, Codex, Cursor)"]

	browser -- "HTTP API and WebSocket" --> hub
	hub -- "reads and writes" --> db
	daemon -- "outgoing WebSocket, pulk protocol" --> hub
	daemon -- "starts, speaks ACP" --> agents
```

## Components

### `apps/hub`

Responsibility: the composition root of the hub. It passes the `*-api` modules and its
configuration to `composeHub` of `packages/hub-kit` and holds no domain logic. Composed, the hub
serves the HTTP API, the WebSocket endpoints for browsers and daemons, authentication and
persistence. The hub serves the built web UI as static files from the build output of
`apps/web`; that is a file path and a build order, not an import.

Must not: import `apps/web` or any other app, import `packages/protocol`, `packages/db`,
`packages/acp`, `packages/ui` or `packages/web-kit`, import a `-core` or `-ui` package, hold domain
logic, or receive raw ACP messages.

### `apps/web`

Responsibility: the React single-page app, as the composition root of the web UI. It passes the
`*-ui` modules to `composeWeb` of `packages/web-kit` and holds no domain logic. The English and German texts of the web UI are compiled by Paraglide JS; each workspace that renders text keeps its own messages ([ADR 0006](adr/0006-ui-texts-with-paraglide.md)).

Must not: talk to anything other than the hub, import `packages/protocol`, `packages/db`,
`packages/acp` or `packages/hub-kit`, import a `-core` or `-api` package, or hold domain logic.

### `apps/daemon`

Responsibility: runs on each machine, starts and supervises agent processes, speaks ACP to them
and the pulk protocol to the hub. It is one app, cut by responsibility into modules of its own:
process start, the approval module and the hub connection; it has no domain packages. It imports
the `-core` packages for the message schemas. The adapters, one per harness (Claude Code, Codex,
Cursor), live only in `packages/acp`. Every permission request goes from the adapter to the
approval module of `apps/daemon`; only that module answers the agent, and it answers "allow" only
after the hub has recorded the approval and sent it ([security.md](security.md), rule 1). When the
hub is unreachable, the request stays unanswered. The boundaries inside `apps/daemon` are checked
in review.

Must not: forward raw ACP messages to the hub, open an inbound port, answer a permission request
anywhere but in its approval module, or import `packages/db`, `packages/ui`, `packages/hub-kit`,
`packages/web-kit` or a `-api` or `-ui` package.

### `packages/protocol`

Responsibility: the message envelope of the pulk protocol, the protocol version and its check, the
size limit, and the helpers with which a `-core` defines a message or an event. The payload schemas
of the messages and the schemas of the HTTP API live in the `-core` of the domain that owns them.

Must not: import any workspace other than `packages/shared`.

### `packages/db`

Responsibility: the connection (`bun:sqlite` with Drizzle), the migration runner with one ledger
per module, and the transaction helper. The tables, migrations and repositories live in the
`-api` of the domain that owns them.

Must not: import any workspace other than `packages/shared`.

### `packages/acp`

Responsibility: the ACP client and one adapter per agent (Claude Code, Codex, Cursor), used by
`apps/daemon` only. An adapter only translates and hands every permission request of its agent to
the approval module of `apps/daemon`.

Must not: import any workspace other than `packages/shared`.

### `packages/ui`

Responsibility: the components of the design system as React components built with Tailwind v4
and shadcn/ui, the theme and the tokens. The `hx-` components of `docs/design/bundle.css` are their
reference.

Must not: import any workspace other than `packages/shared`.

### `packages/shared`

Responsibility: small helpers without npm dependencies, and the `Context` type that every
contract and handler receives.

Must not: import any other workspace or depend on an npm package.

### `packages/hub-kit`

The library composes in-process modules. It checks registrations and requires exactly one
browser authenticator and one daemon authenticator before it returns a hub. It mounts module
routes under `/api/<name>`. A route is public only when its module declares it public and the
composition root allows that exact HTTP method and mounted pathname. The kit applies the
configured rate limit, CSRF check and browser live connection origin policy.

The kit dispatches daemon messages by type to the owning module. It gives each route, daemon
handler and listener invocation its own context. The kit scopes browser updates and daemon
sends to that context's owner. Modules check ownership of domain resources before applying
effects. See the [Hub Kit README](../packages/hub-kit/README.md).

Migration execution, module contract binding and production domain packages are deferred.
The first remote binding must define the process trust boundary and how authenticated identity
crosses it. It must define the behavior on failure. Record these decisions in an ADR and
complete the rule 20 security review before shipping the binding. See the
[constitution](CONSTITUTION.md#3--rules).

Must not: import any workspace other than `packages/protocol`, `packages/db` and
`packages/shared`, or hold domain logic.

### `packages/web-kit`

Responsibility: the `UiModule` interface and `composeWeb`: the code-based route tree into which
each `-ui` module adds its routes, the slots through which one domain renders into another
domain's page, the small typed API client built on the HTTP schemas of the `-core` packages, and
the one browser WebSocket for live updates.

Must not: import any workspace other than `packages/protocol` and `packages/shared`, or hold
domain logic.

### Domain packages (`packages/<domain>-<side>`)

A domain is one area of the product with its own data and behaviour. The first domains are:

| Domain      | Owns                                                                       |
| ----------- | -------------------------------------------------------------------------- |
| `auth`      | user, session, account, verification (better-auth), sign-in                |
| `machines`  | machine, pairing code, machine token, the state of the daemon's connection |
| `bots`      | bot, bot state, the requests to start and stop agents                      |
| `chat`      | conversation, message, chat output                                         |
| `approvals` | approval: the permission request of an agent and the answer to it          |

On the hub and web side a domain is split into one workspace per side. A package is created only
for a side the domain has.

- `<domain>-core`: IDs and types, the Zod schemas of the domain's protocol messages and of its
  HTTP API, its events, its contracts (the interfaces other domains may call), and pure logic such
  as the bot state transitions. It holds no I/O, no framework code (Hono, React, Drizzle) and no
  Bun APIs.
- `<domain>-api`: the hub side: Hono routes, message handlers, event listeners, the domain's
  tables, migrations and repository, and the implementation of its contracts, exported as one
  `HubModule`. It holds no UI code and no code of another domain's `-api`.
- `<domain>-ui`: the web side: pages, hooks and the domain's client calls, built from
  `packages/ui` components, exported as one `UiModule`. It holds no styling of its own (that stays
  in `packages/ui`) and no server code.

Naming: the directory is `packages/<domain>-<side>` and the package `@pulk/<domain>-<side>`, for
example `@pulk/auth-api`. `<side>` is one of `core`, `api`, `ui`. `<domain>` is one lowercase word
in kebab-case, a plural noun where one fits, and never the name of a kernel library. A library
whose name does not end in one of the three side suffixes is a kernel library or a development
tool.

## Dependency rules

Terms: a workspace is any directory under `apps/*` or `packages/*`. An app is a workspace under `apps/*`. A library is a workspace under `packages/*`. A package is an npm package; every workspace is one, named `@pulk/<name>`.

The matrix shows which workspace may import which library (row imports column). Every import that
is not marked `yes` is forbidden.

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

No workspace imports an app.

### Domain packages

The domain packages follow this role table, not rows of the matrix above. `own core` is the
`-core` of the same domain, `other core` the `-core` of another domain; for an app, which belongs
to no domain, both mean the `-core` of any domain. `*-api` and `*-ui` mean the package of any
domain. No kernel library and no development tool imports a domain package.

| Row imports column  | protocol | db  | acp | ui  | shared | hub-kit | web-kit | own core | other core | `*-api` | `*-ui` |
| ------------------- | -------- | --- | --- | --- | ------ | ------- | ------- | -------- | ---------- | ------- | ------ |
| `apps/hub`          | no       | no  | no  | no  | yes    | yes     | no      | no       | no         | yes     | no     |
| `apps/web`          | no       | no  | no  | yes | yes    | no      | yes     | no       | no         | no      | yes    |
| `apps/daemon`       | yes      | no  | yes | no  | yes    | no      | no      | yes      | yes        | no      | no     |
| `packages/<d>-core` | yes      | no  | no  | no  | yes    | no      | no      | —        | yes        | no      | no     |
| `packages/<d>-api`  | yes      | yes | no  | no  | yes    | yes     | no      | yes      | yes        | no      | no     |
| `packages/<d>-ui`   | no       | no  | no  | yes | yes    | no      | yes     | yes      | yes        | no      | no     |

### Domain rules

The domains follow five constraints (source: owner, 2026-11-29). A later SaaS offer is not a
goal, but it must not be blocked.

- **C1 · Domains stay extractable.** Domains talk only through contracts in `*-core` or through
  events, never through direct calls into another domain's internals. These interfaces are
  serializable, so that they could become network calls.
- **C2 · Each domain owns its data.** Own tables and migrations, no join and no foreign key across
  domains; shared data goes through IDs and contracts.
- **C3 · The hub only wires.** It registers modules and holds no domain logic; whether a module
  runs in-process or remote is configuration.
- **C4 · Multi-tenancy is not blocked.** No global singleton state ("the one user", "the one
  organisation"); the context is passed through.
- **C5 · The frontend stays cut by domain.** `*-ui` packages are self-contained and do not import
  each other, so separate delivery stays possible later without module federation today.

The rules between domains:

1. A domain uses another domain only through the other's `-core`: its types, schemas, events and
   contract interfaces. It never imports another domain's `-api` or `-ui`, and imports another
   package only through that package's `exports` (C1).
2. A contract is an interface whose functions take the `Context` first and a Zod-parsed,
   serializable input, and return a serializable result (C1).
3. An event has a name with the domain prefix and a Zod schema in the publisher's `-core`. A
   listener does not change the publisher's result and handles the same event twice without harm
   (C1). How an event survives a hub stop between the commit and the listener is an open point;
   the proposed default is an outbox row written in the same SQLite transaction as the change.
4. Each table belongs to exactly one domain and its name starts with the domain name
   (`machines_token`); better-auth's tables are configured to `auth_` names. No join and no
   foreign key crosses domains; a reference to another domain's row is its ID, and the reaction
   to its removal is a listener (C2).
5. The apps and the kits hold no domain logic (C3).
6. No module keeps "the one user" or "the one organisation" in module state; the actor comes from
   the `Context` of each call, and a query filters by the owner it names (C4, and
   [security.md](security.md), rule 2).
7. An owner check that needs another domain's row fails closed: when the contract finds no row, or
   the call fails, the request is denied. A reference whose row is gone is treated as not found.
8. The `-core` packages form an acyclic graph.
9. A `-ui` reaches its `-api` only through the HTTP contract in its `-core` (Zod schemas of path,
   input and output) and the small typed client of `web-kit` built on them, never through an
   import of the `-api` package. The Hono RPC client (`hono/client`) is not used, because it needs
   the type of the server's routes.

How each constraint and rule is checked:

| Constraint or rule                                                                  | Check                                                                                                     |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| C1, import direction (rules 1 and 9): no import of another domain's `-api` or `-ui` | Script rule 2 with Biome's `noUndeclaredDependencies`, and rule 1 for relative paths                      |
| C1, no deep import past `exports`                                                   | Bun rejects it at run time; not checked by the script (gap of ADR 0004)                                   |
| C1, contracts and events serializable (rules 2 and 3)                               | Review; contracts are Zod schemas                                                                         |
| C2, data ownership (rule 4)                                                         | Review                                                                                                    |
| C3, the apps only wire (rule 5)                                                     | Partly the script now: the rows of `apps/hub` and `apps/web` forbid `protocol` and `db`; otherwise review |
| C4, no global singleton state (rules 6 and 7)                                       | Review                                                                                                    |
| C5, `-ui` packages do not import each other                                         | Script rule 2                                                                                             |
| Rule 8, acyclic `-core` graph                                                       | Script rule 4                                                                                             |
| Boundaries inside `apps/daemon`                                                     | Review                                                                                                    |

### Development tools

`packages/design-export` is a development tool: it imports no workspace, no workspace imports it,
and it declares `zod` and `playwright-core`. `packages/check-boundaries` is a development tool: it
imports no workspace, no workspace imports it, declares no dependency.

Biome checks undeclared dependencies: an import of a package that the workspace's `package.json`
does not declare fails (`noUndeclaredDependencies` in `biome.json`). The script `bun run boundaries`
(part of `bun run check`) reads both tables under "Dependency rules". It checks relative imports
that leave a workspace, workspace dependencies against the effective cells, matrix rows and names,
and cycles among domain `-core` packages. Not machine-checked: the deep import by package name past
the `exports` field (Bun rejects it at run time), `/// <reference path>`, the type-position
`import("x").T` and an import with a non-literal argument.

The first table stays the kernel matrix in the ADR 0004 format. The role table under
"Domain packages" supplies the derived row of every `<domain>-<side>` workspace and the domain
cells of the apps. A domain package is recognised from its directory name, so it needs no row of
its own in the kernel matrix. The script rejects a cycle in the `-core` graph (rule 4). Review
still checks the domain rules that the script does not cover.

Every package that a workspace imports, also a development tool such as Playwright, is declared
in that workspace's `package.json`.

## Daemon–hub connection

- The daemon opens one outgoing, persistent WebSocket to the hub. The pulk protocol runs over it: the message set between daemon and hub. Its envelope is implemented in the package `@pulk/protocol`, its payload schemas in the `-core` of the owning domain. The machine needs no inbound
  port.
- `wss://` is required, except for `ws://` to `localhost` in development.
- Messages are typed JSON envelopes from `packages/protocol` whose payload schemas come from the
  `-core` of the domain that owns the message type, validated on both sides. A message type
  carries the domain name as prefix (`bots.state`).
- The hub dispatches each message by type to the module of the owning domain, which parses the
  payload with the owning `-core` schema before its handler runs.
- A module sends to a daemon through the `send(machineId, message)` capability of `hub-kit`
  ([ADR 0005](adr/0005-cut-workspaces-by-domain.md), decision 4), for the message types its
  domain owns. `hub-kit` delivers it over that machine's connection and reports "not delivered"
  when the machine is not connected; nothing on the daemon treats a missing message as "allow".
  Before it sends, the module checks with the request's `Context` that the machine belongs to the
  acting owner ([security.md](security.md), rules 1 and 2); without that check it does not send.
- When the connection breaks, the daemon reconnects with exponential backoff.
- The hub never receives raw ACP messages.
- The daemon sends its protocol version when it connects. The hub refuses a version it does not
  support with a message that names both versions.

## Pairing and authentication

- Users sign in through better-auth and get a session cookie.
- A machine pairs with a one-time code that the UI shows. The machine receives a long-lived
  token that the hub can revoke. The daemon stores the token on the machine.

The security rules for codes, tokens and cookies are in [security.md](security.md).

## Command approval

A permission request travels agent → daemon → hub → browser, and the answer travels back the
same way. The daemon does not answer a permission request with "allow" before the hub recorded
the approval.

The fixed security rule for this gate is in [security.md](security.md).

## Bot states

A bot has one of seven states: `idle`, `thinking`, `working`, `waiting`, `blocked`, `done`,
`offline`. The daemon reports state changes to the hub. The hub sets `offline` when the
daemon's connection is lost.

## Live updates to the UI

The browser uses the HTTP API for every request and action. Its one WebSocket to the hub, held
by `web-kit` and served by `hub-kit`, carries only live updates from the hub: bot states, chat
output and approval requests. Modules publish live updates to it through `hub-kit`; no module
handles a message from a browser.

## Data

The hub stores these entities, each under the domain that owns it. This document does not fix a
column-level schema.

- `auth`:
  - **user**: a person who signs in to the hub.
  - **session**: a signed-in session of a user. Owned by better-auth.
  - **account**: the sign-in credentials of a user. Owned by better-auth.
  - **verification**: a verification value that better-auth issues. Owned by better-auth.
- `machines`:
  - **machine**: a computer that runs the daemon and is paired with the hub.
  - **pairing code**: the one-time code with which a machine pairs.
  - **machine token**: the long-lived, revocable token a paired machine uses to connect.
- `bots`:
  - **bot**: an agent that a user created on a machine.
- `chat`:
  - **conversation**: the chat with a bot.
  - **message**: one entry in a conversation.
- `approvals`:
  - **approval**: a permission request of an agent and the answer to it.

better-auth writes session, account and verification through its own Drizzle adapter, not
through the repository of `auth-api`.

No foreign key and no join crosses domains; a reference to another domain's row is its ID. Each
table name starts with the domain name, such as `machines_token`; better-auth's tables are
configured to `auth_` names. A reference to a removed row of another domain fails closed: it is
treated as not found.

Migrations only move forward and run automatically when the hub starts, in the order in which the
modules are registered, each module with its own ledger.

## Distribution

The hub ships as a container image and the daemon as a single binary, and both carry one product version ([ADR 0001](adr/0001-one-semver-version-and-changesets.md), [ADR 0002](adr/0002-hub-image-and-daemon-binary.md)). Every new state of `main` also produces a nightly build ([ADR 0003](adr/0003-nightly-build-of-main.md)).

## Open points

Each point is decided in a future ADR.

- Multi-user roles (future ADR).
- Retention of chat history (future ADR).
- What happens to a pending approval and a running agent while the hub is unreachable (future
  ADR).
- Who terminates TLS: the hub or a reverse proxy (future ADR).
- Whether an RPC layer (tRPC or oRPC) replaces hand-written calls between the web UI and the
  hub, decided with the first change that builds API routes. Until then rule 9 of
  [ADR 0005](adr/0005-cut-workspaces-by-domain.md) holds: the HTTP contract is Zod schemas in the
  owning `-core`, with plain Hono routes and the small typed client of `web-kit`; `hono/client` is
  not used (future ADR).
- What happens to an event when the hub stops between the commit and the listener (future ADR);
  proposed default: an outbox row written in the same SQLite transaction as the change.
- Which protocol versions a hub accepts from older daemons (future ADR).
- Sheriff, a tool that checks module boundaries from a configuration file, for boundaries inside
  a workspace, once it supports TypeScript 7 (future ADR).
