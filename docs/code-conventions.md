---

title: Code conventions
description: Rules for writing code in pulk, from structure for all workspaces and for web, hub and daemon to file names, TypeScript, errors, tests, dependencies, UI texts, logging and security, with the quality gates and the tools that enforce them.
tags: [code-conventions, structure, testing, quality-gates, tooling, security]
keywords: [single responsibility, react, tailwind, typescript, zod, error handling, bun test, cognitive complexity, workspace imports, accessibility]
---

# Code conventions

Status: target state

These rules apply to all code in `apps/*` and `packages/*`. Rules that Biome reports at error
level are not repeated here, except the quality gates that this repository adds in
[`biome.json`](../biome.json).

## Files and names

- File names are kebab-case (Biome `useFilenamingConvention`).
- A file whose name, default export or re-exports a tool prescribes, such as a route file, a story or a configuration file, gets an override in [`biome.json`](../biome.json) from the change that adds it. A generated file, such as a route tree or translation messages, is ignored there instead.
- Workspaces are named `@pulk/<name>`.
- A domain package is named `@pulk/<domain>-<side>`, with `<side>` one of `core`, `api`, `ui` ([ADR 0005](adr/0005-cut-workspaces-by-domain.md)).
- Code outside a package imports only the paths listed in that package's `exports` in `package.json`.

## Structure

Keep it simple: each file, component and service does one thing and does it well. These rules
apply to every workspace, the development tools included. The part of a rule that a tool checks is
checked by that tool; everything else is checked in the review. When a change edits a file written
before these rules, the code it touches follows them.

- One file holds one main thing (a component, a hook, a service, an adapter) and is named after
  it in kebab-case (Biome `useFilenamingConvention`). Its test sits next to it.
- Logic is pure. Input and output (network, storage, time, processes) stay at the edges, in
  clients, services, hooks or adapters, and reach the logic as data or as a function passed in.
- No abstraction in advance: a helper is extracted on its third use, not before.
- Early returns instead of nesting. A function stays at or below cognitive complexity 15 (see
  [Quality gates](#quality-gates)).
- No barrel files: only a package's `src/index.ts` re-exports (`export … from`), as the public
  interface of the package (Biome `noBarrelFile`, switched off for `**/src/index.ts`).
- Dependencies are passed as parameters, for example `createApproveCommand({ repo, events })`.
  No dependency injection framework, and no module-level singleton that holds state or a
  connection, except the stores for global UI state of the web UI (see [Web](#web)).
- An app's entry point (`src/index.ts`, `src/main.ts` or `src/main.tsx`) only wires: it reads the
  configuration, creates the parts, connects them and starts. It holds no logic.
- Size: a file stays around 200 lines and a function stays small. This is a guideline that the
  review checks; a longer file needs a reason. The hard limit is cognitive complexity 15.

## TypeScript

- Do not use `any`.
- Do not use a non-null assertion without a comment that says why.
- Use named exports only (Biome `noDefaultExport`), except where an override of [Files and names](#files-and-names) applies.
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
- Beyond Biome's recommended rules, [`biome.json`](../biome.json) enables at error level the rules named in [Files and names](#files-and-names), [TypeScript](#typescript), [Structure](#structure) and [Web](#web): `noBarrelFile`, `useFilenamingConvention`, `noDefaultExport`, `useReactFunctionComponents`, `noRestrictedGlobals` for `fetch` in `.tsx` files, and the Tailwind rules `noTailwindRawColors`, `noTailwindRestyledComponents` and `noTailwindRestrictedClasses`.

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

## Web

These rules apply to the React code of the web UI: `packages/ui` and every workspace that renders
React. UI code also follows the design system in [`design-system.md`](design-system.md) and the
screens in [`screens/`](screens/README.md).

- Three roles: components display, hooks (`use-<name>.ts`) hold state and logic, clients talk to
  the hub. Hooks reach the clients through the server-state cache of
  [`tech-stack.md`](tech-stack.md). A component calls neither `fetch` nor a client (Biome
  `noRestrictedGlobals` reports the global `fetch` in `.tsx` files, but not `window.fetch`,
  `globalThis.fetch` or a client call).
- `packages/ui` is presentational: the shadcn/ui components adapted to the design system, and
  own components in the same style (for example the state mark, `BotAvatar`, `Composer`,
  `ApprovalCard`, `EmptyState`). It holds no data access and no app state, and it imports no
  workspace except `packages/shared` (`bun run boundaries`). Variants are typed props, not free
  class strings. The doc comment of each component names its `hx-` counterpart in
  [`design/bundle.css`](design/bundle.css) and its section in
  [`design-system.md`](design-system.md); `bun run drift` compares the computed
  styles of every component case with its counterpart and needs Chromium
  ([`packages/ui`](../packages/ui/README.md)); the review still reads a changed component against
  that counterpart.
- Styling: only `packages/ui` sets the look with Tailwind classes. Other UI code uses its
  components and adds layout only: layout utilities on its own elements (`flex`, `grid`, `gap-*`,
  `p-*`, `max-w-*`), and margins and sizes on components, never its own colours, radii, borders,
  shadows or typography; alignment such as `text-center` is layout. Biome checks part of this in
  `.ts` and `.tsx` files outside `packages/ui`: `noTailwindRestyledComponents` reports colour,
  spacing, type, shape, effect and motion utilities on a component, and
  `noTailwindRestrictedClasses` reports `bg-*`, `border-*`, `divide-*`, `outline-*`, `ring-*`,
  `rounded-*`, `shadow-*`, `font-*`, `leading-*`, `tracking-*`, the text sizes and every colour of
  the theme on any utility. `noTailwindRawColors` reports Tailwind's palette colours everywhere:
  colours come from the tokens. A change that adds a colour token adds it to that list in
  [`biome.json`](../biome.json). The tools do not see class strings outside `className` and class
  helpers such as `cn(…)`, arbitrary values such as `text-[#555]` or `[color:red]`, or `style`
  attributes.
- Composition over configuration: a component that needs more than about five props, or boolean
  props that exclude each other, is split or takes `children` or slots.
- Components are function components with named exports (Biome `useReactFunctionComponents` and
  `noDefaultExport`). Their props type is `<Name>Props`, in the same file.
- State stays as local as possible. A derived value is computed during render, not copied into
  state by `useEffect`; an effect only synchronises with the outside world. Server state lives in
  the server-state cache; global UI state lives in one small store per concern. Both use libraries
  listed in [`tech-stack.md`](tech-stack.md).
- A page (the component that a route renders) only composes components and hooks.
- Component tests find elements by role and visible text, as a user does, and hooks are tested on
  their own. No snapshot test of a whole page.

## Hub

These rules apply to the hub and to every workspace that holds its routes, message handlers or
storage.

- A route or message handler parses its input with Zod, calls one service and maps the result to
  the response. It holds no logic and no database access.
- A service does one task and is named after it: `approve-command.ts`, not a `bot-service.ts`
  with twenty methods.
- A repository is the only code that reads or writes its tables; services reach the database
  through it. better-auth writes its own tables through its adapter (see
  [`architecture.md`](architecture.md#data)). `bun run boundaries` keeps `packages/db` out of the
  web UI and the daemon.

## Daemon

- One adapter per agent (Claude Code, Codex, Cursor) behind one narrow interface; an adapter only
  translates. Starting processes, forwarding approvals and the connection to the hub are modules
  of their own.
- The state logic (when a bot is `waiting`, what needs approval) is pure and is tested without a
  started process.

## Git

Branches, commits and pull requests follow section 6 of the [constitution](CONSTITUTION.md).
