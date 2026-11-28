# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What pulk is

pulk is a self-hosted platform for AI bots. A daemon on each machine starts coding agents (Claude Code, Codex, Cursor) over the Agent Client Protocol. A hub serves the web UI, which shows the bot list, the chat and a detail panel. Users pair machines with the hub, create bots on them and approve the commands a bot wants to run.

The repository is a fresh monorepo skeleton. No package exists yet, so nothing below describes code architecture.

## Commands

The runtime and package manager is Bun (1.4.x). Do not use npm, pnpm or yarn.

| Task                              | Command                               |
| --------------------------------- | ------------------------------------- |
| Install                           | `bun install`                         |
| Lint and format check             | `bun run check`                       |
| Lint and format with fixes        | `bun run fix`                         |
| Typecheck                         | `bun run typecheck`                   |
| All tests                         | `bun test`                            |
| One test file                     | `bun test path/to/file.test.ts`       |
| Tests matching a name             | `bun test -t "name pattern"`          |
| Add a dependency to one workspace | `bun add <pkg> --cwd packages/<name>` |

`bun run typecheck` and `bun test` run by hand fail while the repo has no TypeScript file and no test file. Both pass once the first package has them. The `pre-push` hook is more lenient, see below.

## Layout

- `apps/*` holds deployable programs, `packages/*` holds shared libraries. Both are Bun workspaces declared in the root `package.json`.
- Workspaces depend on each other with `"workspace:*"`.
- One root `tsconfig.json` covers all workspaces: strict, `moduleResolution: bundler`, `noEmit`, and `.ts` import extensions allowed. Bun runs TypeScript directly, so server code and packages have no build step; the web UI will be built with Vite.
- Dev tools are pinned to exact versions in the root `package.json`.

## Formatting and hooks

- Biome 2 formats and lints: tabs, double quotes, recommended rules, organized imports. It respects `.gitignore`.
- Lefthook installs the git hooks through the `prepare` script.
  - `pre-commit` runs `biome check --write` on staged files and re-stages the fixes.
  - `pre-push` runs the typecheck and `bun test --pass-with-no-tests`. It skips the typecheck while git tracks no `.ts`, `.tsx`, `.mts` or `.cts` file under `apps` or `packages`.
- The `pre-commit` hook does not cover Markdown. Run `bun run fix` on changed Markdown files.
- GitHub Actions runs the workflows `CI` (job `ci`) and `Audit` (job `audit`). See [docs/ci.md](docs/ci.md). `main` is protected: a change reaches `main` only through a pull request whose head commit has passed the job `ci` and is up to date with `main`; no approval is required; force pushes and deletion of `main` are rejected. Draft pull requests are not tested: marking a pull request ready starts the runs, so a result exists only after that.

## Constitution and issues

- Spec-driven changes follow `docs/CONSTITUTION.md`.
- Artifacts live in `docs/specs/<NNN>-<slug>/`. The branch has the same name.
- Every change needs a GitHub issue. Create it first if none exists. Its number is `<NNN>`.
- Unit tests use `bun:test` and are written test-first.
- Every package has a developer `README.md`. The last task of a change updates the READMEs and `docs/`.

## Documentation

The documentation lives in `docs/`. Start with [docs/README.md](docs/README.md). [docs/architecture.md](docs/architecture.md) describes the target state: the components and the rules between them, before the code exists.

## Design references

The UI design lives in three Claude artifacts, not in this repository. Read them with the Artifact tool before building UI.

- pulk Design System: https://claude.ai/artifact/QHmsH3Q5BhkuyGP6uUCcv5. Start with its `project/README.md`, then `project/tokens.json` and `project/components/bundle.css`.
- pulk Web UI – Screens: https://claude.ai/artifact/NKRLvdFYxW9ZRFiPCAY589. Static screens for login, sign-up, shell, chat, bots, machines, needs and settings, each for desktop, tablet and phone.
- pulk Web UI – Klick-Dummy: https://claude.ai/artifact/Jt5e1nM7xQ2uWxv916XA6x. Interactive prototype with the click paths.

Rules from the design system that shape the code:

- It is a shadcn/ui theme. The CSS variables use the shadcn names with `oklch()` values, plus extensions for bot states (`state-*`), `brand`, `code` and `terminal-*`. Its README contains the block for `app/globals.css` under Tailwind v4.
- Components are plain CSS with the prefix `hx-`. The theme switches through `data-theme="light|dark"`, or the class `.dark` in a shadcn project.
- A bot has one of seven states: `idle`, `thinking`, `working`, `waiting`, `blocked`, `done`, `offline`. Each state shows as a small mark plus a fixed word, never as colour alone.
- Fonts are Geist and Geist Mono. Paths, commands, IDs and output are set in mono.
- The design system's copy is German in the informal "du" form. The Screens artifact is English and has a language switcher for English and German.
