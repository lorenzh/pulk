---

title: Architecture
description: Components of pulk, the import rules between workspaces, the daemon-hub connection, pairing, command approval, bot states, live updates, data and open points.
tags: [architecture, hub, daemon, protocol, security]
keywords: [components, import matrix, dependency rules, websocket, pairing, command approval, bot states, entities, open points, mermaid]
---

# Architecture

Status: target state

## Overview

pulk is a self-hosted platform for AI bots. A daemon on each machine starts coding agents
(Claude Code, Codex, Cursor) over the Agent Client Protocol (ACP). A hub serves the web UI,
which shows the bot list, the chat and a detail panel. Users pair machines with the hub, create
bots on them and approve the commands a bot wants to run.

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

Responsibility: the HTTP API, the WebSocket endpoints for browsers and daemons, authentication
and persistence. The hub serves the built web UI as static files from the build output of
`apps/web`; that is a file path and a build order, not an import.

Must not: import `apps/web` or any other app, import `packages/acp` or `packages/ui`, or receive
raw ACP messages.

### `apps/web`

Responsibility: the React single-page app. The English and German texts of the web UI are compiled by Paraglide JS; each workspace that renders text keeps its own messages ([ADR 0006](adr/0006-ui-texts-with-paraglide.md)).

Must not: talk to anything other than the hub, or import `packages/db` or `packages/acp`.

### `apps/daemon`

Responsibility: runs on each machine, starts and supervises agent processes, speaks ACP to them
and the pulk protocol to the hub.

Must not: forward raw ACP messages to the hub, open an inbound port, or import `packages/db` or
`packages/ui`.

### `packages/protocol`

Responsibility: the Zod schemas and types of the pulk protocol messages between daemon and hub, the browser–hub WebSocket
messages and the hub HTTP API.

Must not: import any workspace other than `packages/shared`.

### `packages/db`

Responsibility: the schema, the migrations, and the repository interface with its SQLite
implementation.

Must not: import any workspace other than `packages/shared`.

### `packages/acp`

Responsibility: the ACP client and one adapter per agent (Claude Code, Codex, Cursor).

Must not: import any workspace other than `packages/shared`.

### `packages/ui`

Responsibility: the components of the design system as React components built with Tailwind v4
and shadcn/ui, the theme and the tokens. The `hx-` components of `docs/design/bundle.css` are their
reference.

Must not: import any workspace other than `packages/shared`.

### `packages/shared`

Responsibility: small helpers without npm dependencies.

Must not: import any other workspace or depend on an npm package.

## Dependency rules

Terms: a workspace is any directory under `apps/*` or `packages/*`. An app is a workspace under `apps/*`. A library is a workspace under `packages/*`. A package is an npm package; every workspace is one, named `@pulk/<name>`.

The matrix shows which workspace may import which library (row imports column). Every import that
is not marked `yes` is forbidden.

|                             | protocol | db  | acp | ui  | shared |
| --------------------------- | -------- | --- | --- | --- | ------ |
| `apps/hub`                  | yes      | yes | no  | no  | yes    |
| `apps/web`                  | yes      | no  | no  | yes | yes    |
| `apps/daemon`               | yes      | no  | yes | no  | yes    |
| `packages/protocol`         | —        | no  | no  | no  | yes    |
| `packages/db`               | no       | —   | no  | no  | yes    |
| `packages/acp`              | no       | no  | —   | no  | yes    |
| `packages/ui`               | no       | no  | no  | —   | yes    |
| `packages/shared`           | no       | no  | no  | no  | —      |
| `packages/design-export`    | no       | no  | no  | no  | no     |
| `packages/check-boundaries` | no       | no  | no  | no  | no     |

No workspace imports an app.

### Development tools

`packages/design-export` is a development tool: it imports no workspace, no workspace imports it,
and it declares `zod` and `playwright-core`. `packages/check-boundaries` is a development tool: it
imports no workspace, no workspace imports it, declares no dependency.

Biome checks undeclared dependencies: an import of a package that the workspace's `package.json`
does not declare fails (`noUndeclaredDependencies` in `biome.json`). The script `bun run boundaries`
(part of `bun run check`) checks relative imports that leave a workspace, workspace dependencies
against the matrix, matrix rows and names. Not machine-checked: the deep import by package name past
the `exports` field (Bun rejects it at run time), `/// <reference path>`, the type-position
`import("x").T` and an import with a non-literal argument.

Every package that a workspace imports, also a development tool such as Playwright, is declared
in that workspace's `package.json`.

## Daemon–hub connection

- The daemon opens one outgoing, persistent WebSocket to the hub. The pulk protocol runs over it: the message set between daemon and hub, implemented in the package `@pulk/protocol`. The machine needs no inbound
  port.
- `wss://` is required, except for `ws://` to `localhost` in development.
- Messages are typed JSON envelopes from `packages/protocol`, validated on both sides.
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

The browser holds one WebSocket to the hub for bot states, chat output and approval requests.
Everything else uses the HTTP API.

## Data

The hub stores these entities. This document does not fix a column-level schema.

- **user**: a person who signs in to the hub.
- **session**: a signed-in session of a user. Owned by better-auth.
- **account**: the sign-in credentials of a user. Owned by better-auth.
- **verification**: a verification value that better-auth issues. Owned by better-auth.
- **machine**: a computer that runs the daemon and is paired with the hub.
- **pairing code**: the one-time code with which a machine pairs.
- **machine token**: the long-lived, revocable token a paired machine uses to connect.
- **bot**: an agent that a user created on a machine.
- **conversation**: the chat with a bot.
- **message**: one entry in a conversation.
- **approval**: a permission request of an agent and the answer to it.

better-auth writes session, account and verification through its own Drizzle adapter, not
through the repository interface.

Migrations only move forward and run automatically when the hub starts.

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
  hub, decided with the first change that builds API routes. Until then the contract is Zod
  schemas in `packages/protocol` and plain Hono routes (future ADR).
- Which protocol versions a hub accepts from older daemons (future ADR).
- Sheriff, a tool that checks module boundaries from a configuration file, for boundaries inside
  a workspace, once it supports TypeScript 7 (future ADR).
