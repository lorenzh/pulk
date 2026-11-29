---

title: Code conventions
description: Rules for writing code in pulk, from file names and TypeScript to errors, tests, dependencies, UI texts, logging and security, with the quality gates and the files that enforce them.
tags: [code-conventions, testing, quality-gates, tooling, security]
keywords: [typescript, naming, zod, error handling, bun test, coverage, cognitive complexity, workspace imports, logging, accessibility]
---

# Code conventions

Status: target state

These rules apply to all code in `apps/*` and `packages/*`. Rules that Biome reports at error
level are not repeated here, except the quality gates that this repository adds in
[`biome.json`](../biome.json).

## Files and names

- File names are kebab-case.
- Workspaces are named `@pulk/<name>`.
- A domain package is named `@pulk/<domain>-<side>`, with `<side>` one of `core`, `api`, `ui` ([ADR 0005](adr/0005-cut-workspaces-by-domain.md)).
- Code outside a package imports only the paths listed in that package's `exports` in `package.json`.

## TypeScript

- Do not use `any`.
- Do not use a non-null assertion without a comment that says why.
- Use named exports only, except where a tool requires a default export.
- Relative imports carry the `.ts` or `.tsx` extension.

## Boundaries

- All data that enters a process (HTTP, WebSocket, ACP, environment, files) is parsed with Zod before use.

## Errors

- Throw `Error` subclasses whose message names what failed.
- Never swallow an error.
- Log an error once, at the boundary where it is handled.

## What to test

This list follows constitution rule 19.

Tested from the start:

- Every acceptance criterion, as behaviour through the public interface of the package.
- Logic with real decisions, such as state changes, protocol messages and calculations.
- Failure cases that occur in operation, such as a lost connection, invalid outside data or a denied approval.
- Security-critical paths including their rejections: sign-in, pairing, command approval.

Not tested from the start:

- States that the type system or an earlier Zod parse excludes.
- Defensive branches.
- Wiring, re-exports, configuration and trivial accessors.
- The behaviour of libraries.
- The same behaviour twice, as unit and end-to-end test.

When an omitted case occurs as a bug, a test that reproduces it is written first, then the fix.

Coverage is a floor, never the reason for a test.

## Tests

- Unit tests use `bun:test` and live next to the code they test as `<name>.test.ts`.
- Unit tests are written first for each acceptance criterion, as constitution rule 9 requires.
- Playwright tests live under `e2e/` in the app they exercise and are named `<name>.e2e.ts`, which `bun test` does not pick up.

## Quality gates

- A function stays at or below cognitive complexity 15 (enforced by [`biome.json`](../biome.json)).
- Each file that a test loads keeps at least 80 % of its lines and functions covered (enforced by [`bunfig.toml`](../bunfig.toml)).
- Another workspace is imported by its package name, never by a relative path; the boundary script `bun run boundaries` ([`packages/check-boundaries`](../packages/check-boundaries/README.md), part of `bun run check`) enforces this.

## Dependencies

- A dependency is added with `bun add --exact --cwd <workspace>`.
- A new runtime or development dependency follows constitution rule 13.

## Comments and language

- Code and comments are written in English.
- A comment says why, not what.

## UI texts

- Component code contains no user-visible text; every text comes from the translation files for German and English.

## Accessibility

- Every control works with the keyboard and has an accessible name.
- A state is never shown by colour alone.

## Logging

- Logs are structured (one JSON object per line) with the levels `debug`, `info`, `warn` and `error`.

## Security

These are rules for code; the threat model and the fixed rules of the system are in [security.md](security.md).

- Processes are started with an argument array, never with a shell string built from input.
- A path from outside is normalised and checked against its allowed root before use.
- Secrets come from the environment or a secret file and are never committed.
- Tokens are compared in constant time.
- Errors and logs carry no secret and no personal data.
- Do not use `eval` or any other dynamic code. Exception: `packages/design-export` runs a screen's script with `new Function` inside its offline browser page (`src/sandbox.ts`), never in Bun; the line carries a code comment with this reason.
- HTML from agents or users is never injected into the page.

## UI

UI code follows the design system in [`design-system.md`](design-system.md) and the screens in [`screens/`](screens/README.md).

## Git

Branches, commits and pull requests follow section 6 of the [constitution](CONSTITUTION.md).
