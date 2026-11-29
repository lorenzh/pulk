---

title: Tech stack
description: The libraries and tools of pulk per area, with purpose and status, and the founding decisions with their reasons.
tags: [tech-stack, dependencies, tooling, architecture]
keywords: [bun, hono, react, vite, sqlite, drizzle, better-auth, zod, playwright, library choice]
---

# Tech stack

Status: target state

This document lists the libraries and tools of pulk. A choice with the status `in use` is in the
repository now. A choice with the status `planned` arrives with the first change that needs it.
A version is given only where the root `package.json` pins it or where a decision fixes the
major version. Every other entry says "pinned when added".

## Choices

### Runtime, package manager, unit test runner

| Choice     | Purpose                                    | Status |
| ---------- | ------------------------------------------ | ------ |
| Bun 1.4.x  | Runtime, package manager and script runner | in use |
| `bun:test` | Unit test runner, part of Bun              | in use |

### Language

| Choice                                                               | Purpose                                                  | Status |
| -------------------------------------------------------------------- | -------------------------------------------------------- | ------ |
| TypeScript 7.0.2, strict; no build step for server code and packages | Language of all workspaces; Bun runs TypeScript directly | in use |

### Lint and format, git hooks

| Choice                      | Purpose                                                                                                                                              | Status |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Biome 2 (2.6.9)             | Lint and format, including Markdown                                                                                                                  | in use |
| Lefthook 2.2.4              | Git hooks: `pre-commit` runs Biome, `pre-push` runs the typecheck, the tests and the boundary script                                                 | in use |
| `packages/check-boundaries` | Script that checks relative imports and workspace dependencies against the import matrix; see [ADR 0004](adr/0004-check-boundaries-with-a-script.md) | in use |

### CI

| Choice                                                               | Purpose                                                 | Status |
| -------------------------------------------------------------------- | ------------------------------------------------------- | ------ |
| GitHub Actions with `actions/checkout@v7` and `oven-sh/setup-bun@v2` | Runs the workflows `CI` and `Audit`; see [ci.md](ci.md) | in use |

### Hub HTTP and WebSocket server

| Choice                                 | Purpose                                     | Status  |
| -------------------------------------- | ------------------------------------------- | ------- |
| Hono on `Bun.serve`, pinned when added | HTTP API and WebSocket endpoints of the hub | planned |

### Web UI

| Choice                                                       | Purpose                  | Status  |
| ------------------------------------------------------------ | ------------------------ | ------- |
| React 19 single-page app, built with Vite, pinned when added | The web UI of `apps/web` | planned |

### UI routing and server state

| Choice                                             | Purpose                                              | Status  |
| -------------------------------------------------- | ---------------------------------------------------- | ------- |
| TanStack Router, TanStack Query, pinned when added | Typed routing and a server-state cache in the web UI | planned |

### UI styling and components

| Choice                                                                                              | Purpose                                                                                                                                                                                                                                                                                         | Status  |
| --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| Tailwind v4, shadcn/ui theme, `hx-` components (reference), Geist and Geist Mono, pinned when added | Styling and components of the web UI, after the design system: `packages/ui` implements the `hx-` components of [`design/bundle.css`](design/bundle.css) as React components with Tailwind v4 and shadcn/ui and is the only workspace that styles ([code conventions](code-conventions.md#web)) | planned |

### Validation and wire types

| Choice                 | Purpose                                                                     | Status                                     |
| ---------------------- | --------------------------------------------------------------------------- | ------------------------------------------ |
| Zod, pinned when added | Schemas and types of the messages and the HTTP API; parsing of outside data | in use (4.6.7 in `packages/design-export`) |

### Persistence

| Choice                                                                                     | Purpose            | Status  |
| ------------------------------------------------------------------------------------------ | ------------------ | ------- |
| SQLite through `bun:sqlite`, Drizzle ORM, behind a repository interface, pinned when added | Storage of the hub | planned |

### Authentication

| Choice                                                    | Purpose                           | Status  |
| --------------------------------------------------------- | --------------------------------- | ------- |
| better-auth, e-mail and password first, pinned when added | Sign-in and sessions of the users | planned |

### Agent protocol

| Choice                                                                               | Purpose                                              | Status  |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------- | ------- |
| Agent Client Protocol TypeScript SDK (`@agentclientprotocol/sdk`), pinned when added | The daemon speaks ACP to the agent processes with it | planned |

### End-to-end tests

| Choice                        | Purpose                                  | Status                                                                                                        |
| ----------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Playwright, pinned when added | End-to-end tests against the started app | in use (`playwright-core` 1.63.0 in `packages/design-export` for the design export); end-to-end tests planned |

### Code quality analysis

| Choice                       | Purpose                                                                         | Status  |
| ---------------------------- | ------------------------------------------------------------------------------- | ------- |
| SonarQube, pinned when added | After a server exists; adds duplication, coverage history and security analysis | planned |

### Releases

| Choice                                                       | Purpose                                                                                              | Status  |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- | ------- |
| SemVer, one version for the product                          | One version for hub and daemon; see [ADR 0001](adr/0001-one-semver-version-and-changesets.md)        | planned |
| changesets with the release pull request action              | Changelog and release by pull request; see [ADR 0001](adr/0001-one-semver-version-and-changesets.md) | planned |
| Container image in the GitHub Container Registry for the hub | Distribution of the hub; see [ADR 0002](adr/0002-hub-image-and-daemon-binary.md)                     | planned |
| `bun build --compile` single binary for the daemon           | Distribution of the daemon; see [ADR 0002](adr/0002-hub-image-and-daemon-binary.md)                  | planned |
| Nightly build of `main`                                      | A build of every new state of `main`; see [ADR 0003](adr/0003-nightly-build-of-main.md)              | planned |

## Founding decisions

| Decision                                     | Reason                                                                                                                                                                                      |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React single-page app with Vite; Hono on Bun | The UI is a signed-in live app without a need for server rendering; one hub process and one port are simple to self-host.                                                                   |
| SQLite behind a repository interface         | No database server for the self-hoster; the interface keeps PostgreSQL possible.                                                                                                            |
| Drizzle                                      | Typed queries and migrations for SQLite and PostgreSQL; better-auth has an adapter for it.                                                                                                  |
| Daemon dials the hub over WebSocket          | Machines sit behind NAT or a firewall; no inbound port is needed.                                                                                                                           |
| Own protocol instead of raw ACP              | The hub and the UI stay independent of ACP details and of single agents.                                                                                                                    |
| better-auth                                  | Login and session code is security-critical; a maintained library replaces own code.                                                                                                        |
| TanStack Router and Query                    | Typed routing and a server-state cache without a framework server.                                                                                                                          |
| Domain packages around a layered kernel      | A feature lives in one domain; a domain stays extractable; the boundary script checks domains and sides once it reads the role table; see [ADR 0005](adr/0005-cut-workspaces-by-domain.md). |

The founding stack is approved with change 004. `@agentclientprotocol/sdk` is an approved
exception to the age threshold of rule 13 of the [constitution](CONSTITUTION.md). Replacing or
removing a choice needs an [ADR](adr/README.md).
