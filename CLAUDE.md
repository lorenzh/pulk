# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What pulk is

pulk is a self-hosted platform for AI bots. A daemon on each machine starts coding agents (Claude Code, Codex, Cursor) over the Agent Client Protocol. A hub serves the web UI, which shows the bot list, the chat and a detail panel. Users pair machines with the hub, create bots on them and approve the commands a bot wants to run.

The repository is a monorepo skeleton with two development tools, the workspaces `packages/design-export` and `packages/check-boundaries`. The product workspaces are `packages/ui`, a component library, and `packages/hub-kit`, the library for composing in-process hub modules.

## Commands

The runtime and package manager is Bun (1.4.x). Do not use npm, pnpm or yarn.

| Task                              | Command                               |
| --------------------------------- | ------------------------------------- |
| Install                           | `bun install`                         |
| Lint, format and boundary check   | `bun run check`                       |
| Lint and format with fixes        | `bun run fix`                         |
| Typecheck                         | `bun run typecheck`                   |
| All tests                         | `bun test`                            |
| One test file                     | `bun test path/to/file.test.ts`       |
| Tests matching a name             | `bun test -t "name pattern"`          |
| Drift check of `packages/ui`      | `bun run drift`                       |
| Add a dependency to one workspace | `bun add <pkg> --cwd packages/<name>` |

`bun run typecheck` and `bun test` run over the workspaces in `apps/` and `packages/`. The `pre-push` hook is more lenient, see below. `bun run drift` is a head gate: it needs Chromium, and it runs neither in CI nor in the git hooks. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to the Chromium binary where Playwright finds none.

## Layout

- `apps/*` holds deployable programs, `packages/*` holds shared libraries. Both are Bun workspaces declared in the root `package.json`: a workspace is any directory under `apps/*` or `packages/*`, an app is one under `apps/*`, a library one under `packages/*`.
- Workspaces depend on each other with `"workspace:*"`.
- `packages/ui` (`@pulk/ui`) holds the presentational React components of the web UI, the Tailwind token stylesheet and a component catalog; see its [README](packages/ui/README.md).
- `packages/hub-kit` (`@pulk/hub-kit`) holds hub module composition and owner-scoped delivery. See its [README](packages/hub-kit/README.md).
- Hub and web libraries are cut by domain into `packages/<domain>-<side>`, with `<side>` one of `core`, `api`, `ui`, around the kernel (`protocol`, `db`, `acp`, `ui`, `shared`, `hub-kit`, `web-kit`). The apps only compose; the daemon is one app. See [ADR 0005](docs/adr/0005-cut-workspaces-by-domain.md) and the [dependency rules](docs/architecture.md#dependency-rules).
- One root `tsconfig.json` covers all workspaces: strict, `moduleResolution: bundler`, `noEmit`, and `.ts` import extensions allowed. Bun runs TypeScript directly, so server code and libraries have no build step; the web UI is bundled by Bun ([ADR 0007](docs/adr/0007-web-ui-with-bun-and-react-router.md)).
- Dev tools are pinned to exact versions in the root `package.json`.

## Formatting and hooks

- Biome 2 formats and lints: tabs, double quotes, recommended rules, organized imports. It respects `.gitignore`.
- Lefthook installs the git hooks through the `prepare` script.
  - `pre-commit` runs `biome check --write` on every staged file and re-stages the fixes. Biome checks the files `bun run check` checks, Markdown and YAML included, and skips the rest.
  - `pre-push` runs the typecheck, `bun test --pass-with-no-tests` and the boundary check `bun run boundaries`. It skips the typecheck while git tracks no `.ts`, `.tsx`, `.mts` or `.cts` file under `apps` or `packages`.
- GitHub Actions runs the workflows `CI` (job `ci`) and `Audit` (job `audit`). See [docs/ci.md](docs/ci.md). `main` is protected: a change reaches `main` only through a pull request whose head commit has passed the job `ci` and is up to date with `main`; no approval is required; force pushes and deletion of `main` are rejected. Draft pull requests are not tested: marking a pull request ready starts the runs, so a result exists only after that.

## Constitution and issues

- Spec-driven changes follow `docs/CONSTITUTION.md`.
- Artifacts live in `docs/specs/<NNN>-<slug>/`. The branch has the same name.
- Every change needs a GitHub issue. Create it first if none exists. Its number is `<NNN>`.
- Unit tests use `bun:test` and are written test-first.
- Every workspace has a developer `README.md`. The last task of a change updates the READMEs and `docs/`.

## Documentation

The documentation lives in `docs/`. Start with [docs/README.md](docs/README.md). [docs/architecture.md](docs/architecture.md) describes the target state: the components and the rules between them, before the code exists.

## Design

The design system is [docs/design-system.md](docs/design-system.md), with its files in `docs/design/`. Build UI against them. Exporting screens and syncing the design system follow the skill `exporting-design` (`.claude/skills/exporting-design/SKILL.md`).

Screens are in `docs/screens/<area>.md`, in the format of [docs/screens/README.md](docs/screens/README.md). Not all screens are final, so screens enter the repository per feature:

- Whoever creates the GitHub issue for a feature exports that feature's screens from the Screens artifact to `docs/screens/`. This happens in a change of its own, or at the latest in the Specify step of the feature's change, before Spec approval.
- The issue keeps the fields of its form. Its proposal names the area file instead of describing the screens, and links it once the file exists.
- The Spec approver confirms at Spec approval that the screens are final.
- A feature is ready to implement only when its screens are on `main`, or committed under `docs/screens/` on the change's branch at the approved spec version.

Design work happens in three Claude artifacts. Only the session that changes the design, or exports screens or design files, reads them with the Artifact tool; an implementer does not. A design change is made in the artifact first and then copied into `docs/`, with the artifact version in the commit message.

- pulk Design System: https://claude.ai/artifact/QHmsH3Q5BhkuyGP6uUCcv5
- pulk Web UI – Screens: https://claude.ai/artifact/NKRLvdFYxW9ZRFiPCAY589
- pulk Web UI – Klick-Dummy: https://claude.ai/artifact/Jt5e1nM7xQ2uWxv916XA6x

Rules from the design system that shape the code:

- It is a shadcn/ui theme: the CSS variables use the shadcn names with `oklch()` values, plus `brand`, `state-*`, `code` and `terminal-*`. The generated block for `app/globals.css` is in `docs/design-system.md`.
- The `hx-` components of `docs/design/bundle.css` are plain CSS and the reference. The web UI implements them as React components in `packages/ui` with Tailwind v4 and shadcn/ui, and only `packages/ui` styles (section Web of [docs/code-conventions.md](docs/code-conventions.md)). The theme switches through `data-theme`, the device through `data-device`.
- A bot has one of seven states: `idle`, `thinking`, `working`, `waiting`, `blocked`, `done`, `offline`. Each shows as a mark plus a fixed word, never as colour alone. `loading` is a display state, not a bot state.
- Primary blue is for the one primary action of a view, focus, switches, selection, links and mentions. Amber (`brand`) is only for the penguin figure and the logo.
- Fonts are Geist and Geist Mono. Paths, commands, IDs and output are set in mono.
- The UI is in English and German; English is the default.
