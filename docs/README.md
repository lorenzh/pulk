---

title: Documentation index
description: Entry point to the pulk documentation, with one line for every document under docs and a glossary of the terms hub, daemon, machine, agent, bot, pairing, approval, conversation, domain and kernel.
tags: [architecture, security, code-conventions, adr, sdd]
keywords: [documentation, glossary, hub, daemon, machine, agent, bot, pairing, approval, conversation]
---

# Documentation index

Status: target state

Read [architecture.md](architecture.md) first.

A document with the line `Status: target state` describes what will be built, not what exists; it becomes current as changes build it.

## Documents

- [architecture.md](architecture.md): the components of pulk, the import rules between workspaces, the daemon–hub connection, pairing, command approval, bot states, live updates, data and open points.
- [tech-stack.md](tech-stack.md): the libraries and tools of pulk.
- [code-conventions.md](code-conventions.md): the rules for writing code in pulk.
- [ci.md](ci.md): the CI workflows, how to run their jobs locally, how to read a red run, and the branch protection of `main`.
- [security.md](security.md): the assets, trust boundaries, attackers, fixed security rules and known limits.
- [design-system.md](design-system.md): the design system, its tokens, components, bot states and copy rules, with the files in [design/](design/).
- [screens/README.md](screens/README.md): the format of a feature's screens and when they are added.
- [CONSTITUTION.md](CONSTITUTION.md): the project rules for spec-driven changes.
- [adr/](adr/): the architecture decision records.
  - [adr/README.md](adr/README.md): when pulk needs an architecture decision record.
  - [adr/0000-template.md](adr/0000-template.md): the template for an architecture decision record.
  - [adr/0001-one-semver-version-and-changesets.md](adr/0001-one-semver-version-and-changesets.md): one SemVer version for the product, changesets and the release pull request.
  - [adr/0002-hub-image-and-daemon-binary.md](adr/0002-hub-image-and-daemon-binary.md): the hub as a container image and the daemon as a single binary.
  - [adr/0003-nightly-build-of-main.md](adr/0003-nightly-build-of-main.md): the nightly build of every new state of `main`.
  - [adr/0004-check-boundaries-with-a-script.md](adr/0004-check-boundaries-with-a-script.md): the script that checks relative imports and workspace dependencies against the import matrix, in place of a Biome path rule.
  - [adr/0005-cut-workspaces-by-domain.md](adr/0005-cut-workspaces-by-domain.md): the hub and web libraries cut by domain into `<domain>-core`, `<domain>-api` and `<domain>-ui` packages around a layered kernel, with the apps as composition roots and the daemon as one app.
  - [adr/0006-ui-texts-with-paraglide.md](adr/0006-ui-texts-with-paraglide.md): the English and German texts of the web UI with Paraglide JS, compiled before the typecheck, messages per workspace.
  - [adr/0007-web-ui-with-bun-and-react-router.md](adr/0007-web-ui-with-bun-and-react-router.md): the web UI bundled by Bun with React Router, an own component catalog instead of Storybook, no Vite.
- [templates/](templates/): the templates.
  - [templates/package-readme.md](templates/package-readme.md): the template for the README of a workspace.
- [specs/](specs/): the specs of changes.
- [README.md](README.md): this index.
- [../SECURITY.md](../SECURITY.md): how to report a security vulnerability.

## Glossary

- hub: serves the web UI, the HTTP API and the WebSocket endpoints for browsers and daemons, and handles authentication and persistence.
- daemon: runs on each machine, starts and supervises agent processes, and speaks ACP to them and the pulk protocol to the hub.
- machine: a computer that runs the daemon and is paired with the hub.
- agent: a coding agent (Claude Code, Codex, Cursor) that the daemon starts over the Agent Client Protocol (ACP).
- bot: an agent that a user created on a machine.
- pairing: a machine pairs with the hub with a one-time code that the UI shows, and then receives a long-lived token that the hub can revoke.
- approval: a permission request of an agent and the answer to it.
- conversation: the chat with a bot.
- domain: one area of the product with its own data and behaviour, such as `auth` or `machines`; on the hub and web side it is split into the packages `<domain>-core`, `<domain>-api` and `<domain>-ui` ([ADR 0005](adr/0005-cut-workspaces-by-domain.md)).
- kernel: the libraries without a domain: `protocol`, `db`, `acp`, `ui`, `shared`, `hub-kit` and `web-kit`. The domain packages build on all of them except `acp`, which only `apps/daemon` uses.
