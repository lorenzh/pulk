---

title: Tech stack
description: The libraries and tools of pulk per area, with purpose and status, and the founding decisions with their reasons.
tags: [tech-stack, dependencies, tooling, architecture]
keywords: [bun, hono, react, react router, sqlite, drizzle, better-auth, zod, playwright, library choice]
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

| Choice                                                                                                                                                                                                                                                                                                               | Purpose                  | Status                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| React 19.3.1 (`react`, `react-dom`) single-page app with the React Compiler (`babel-plugin-react-compiler` with `@babel/core` in a Bun plugin, pinned when added), bundled and served in development by Bun, Tailwind through `@tailwindcss/cli` 4.3.5; see [ADR 0007](adr/0007-web-ui-with-bun-and-react-router.md) | The web UI of `apps/web` | in use (React and Tailwind in `packages/ui` and its catalog, which runs without the React Compiler); the app and the compiler planned |

### UI routing and server state

| Choice                                                                                        | Purpose                                                                                                                                                                                              | Status  |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| React Router 8 in data mode with routes composed in code, TanStack Query 5, pinned when added | Routing and a server-state cache in the web UI; route and search parameters are parsed with Zod at the page, links to other domains use typed path helpers; server data lives only in TanStack Query | planned |

### UI client state

| Choice                       | Purpose                                                                                                                                                                                                                        | Status  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| Zustand 5, pinned when added | Global UI state of the app's UI code only, such as the open navigation or the theme: one small store per concern, read with a selector; never server data, never state one component or route can hold, never in `packages/ui` | planned |

### Forms

| Choice                                              | Purpose                                                                     | Status  |
| --------------------------------------------------- | --------------------------------------------------------------------------- | ------- |
| TanStack Form 1 with Zod schemas, pinned when added | Forms of the web UI, validated with the Zod schemas of the domain's `-core` | planned |

### UI texts

| Choice                                                                                                                                           | Purpose                                                                | Status  |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- | ------- |
| Paraglide JS 3 with the inlang message format, messages per UI workspace, pinned when added; see [ADR 0006](adr/0006-ui-texts-with-paraglide.md) | The English and German texts of the web UI, from one file per language | planned |

### UI styling and components

| Choice                                                                                                                     | Purpose                                                                                                                                                                                                                                                                                         | Status                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Tailwind v4 (`tailwindcss` 4.3.5), shadcn/ui theme, `hx-` components (reference), Geist and Geist Mono (pinned when added) | Styling and components of the web UI, after the design system: `packages/ui` implements the `hx-` components of [`design/bundle.css`](design/bundle.css) as React components with Tailwind v4 and shadcn/ui and is the only workspace that styles ([code conventions](code-conventions.md#web)) | in use (Tailwind and the token stylesheet in `packages/ui`; the Geist font files are not shipped yet) |

### UI building blocks

| Choice                                                    | Purpose                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Status |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| `radix-ui` 1.8.1, `tailwind-merge` 3.7.1 and `cmdk` 1.1.1 | Accessible primitives and class merging for the shadcn/ui components of `packages/ui`; `cmdk` gives the command menu (`CommandMenu`) its combobox, grouped listbox and keyboard, as shadcn/ui builds its `Command` on it (the `Composer` lists are hand-built, because their focus stays in the text field). `cmdk` was added with an exception to the thresholds of rule 13: its last release (2025-03-14) is older than twelve months; the Spec approver granted it in change 060 (spec decision D6). No animation package and no icon set: the 28 icons are inline SVG in `Icon` (design system: Motion, Icons) | in use |

### Component catalog

| Choice                                                                                                                              | Purpose                                                                                                                                                                                                                                      | Status |
| ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Own catalog page `demo/` in `packages/ui`, served by Bun's dev server; see [ADR 0007](adr/0007-web-ui-with-bun-and-react-router.md) | One typed story per component of `packages/ui`: a shell with sidebar, presets, controls, copyable JSX and isolated preview; `#/all` shows every case in both themes and on the three devices for the drift check against `design/bundle.css` | in use |

### UI unit tests

| Choice                                                                                                                                                                                                                                                                                                                                      | Purpose                                                | Status |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------ |
| happy-dom through `@happy-dom/global-registrator` preloaded by `bun:test`, Testing Library (`@testing-library/react`, `@testing-library/dom`, `@testing-library/user-event`): `@happy-dom/global-registrator` and `happy-dom` 21.0.4, `@testing-library/react` 16.3.3, `@testing-library/dom` 10.4.2, `@testing-library/user-event` 14.6.13 | Tests of components and hooks by role and visible text | in use |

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

| Choice                        | Purpose                                  | Status                                                                                                                                                                     |
| ----------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright, pinned when added | End-to-end tests against the started app | in use (`playwright-core` 1.63.0 in `packages/design-export` for the design export and in `packages/ui` for the drift check against the catalog); end-to-end tests planned |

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

| Decision                                          | Reason                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React single-page app bundled by Bun; Hono on Bun | The UI is a signed-in live app without a need for server rendering; one hub process and one port are simple to self-host.                                                                                                                                                                                                          |
| SQLite behind a repository interface              | No database server for the self-hoster; the interface keeps PostgreSQL possible.                                                                                                                                                                                                                                                   |
| Drizzle                                           | Typed queries and migrations for SQLite and PostgreSQL; better-auth has an adapter for it.                                                                                                                                                                                                                                         |
| Daemon dials the hub over WebSocket               | Machines sit behind NAT or a firewall; no inbound port is needed.                                                                                                                                                                                                                                                                  |
| Own protocol instead of raw ACP                   | The hub and the UI stay independent of ACP details and of single agents.                                                                                                                                                                                                                                                           |
| better-auth                                       | Login and session code is security-critical; a maintained library replaces own code.                                                                                                                                                                                                                                               |
| React Router and TanStack Query                   | Routing and a server-state cache without a framework server; see [ADR 0007](adr/0007-web-ui-with-bun-and-react-router.md).                                                                                                                                                                                                         |
| Bun's bundler instead of Vite (change 050)        | In the trials of change 050, Bun with React Router ran everything the web UI needs and was faster than Vite in every measurement; with TanStack Router Bun's dev server failed, and Storybook would have kept Vite, so React Router and an own catalog replace them. See [ADR 0007](adr/0007-web-ui-with-bun-and-react-router.md). |
| Domain packages around a layered kernel           | A feature lives in one domain; a domain stays extractable; the boundary script checks domains and sides once it reads the role table; see [ADR 0005](adr/0005-cut-workspaces-by-domain.md).                                                                                                                                        |

The founding stack is approved with change 004. `@agentclientprotocol/sdk` is an approved
exception to the age threshold of rule 13 of the [constitution](CONSTITUTION.md). Replacing or
removing a choice needs an [ADR](adr/README.md).
