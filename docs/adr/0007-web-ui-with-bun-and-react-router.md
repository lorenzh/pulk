---

title: "0007 Web UI with Bun's bundler and React Router"
description: "The web UI is bundled and served in development by Bun instead of Vite, routes with React Router in data mode instead of TanStack Router, and packages/ui shows its components in an own catalog page instead of Storybook."
tags: ["adr", "architecture", "web-ui", "tooling"]
keywords: ["bun bundler", "vite", "react router", "tanstack router", "storybook", "component catalog", "hot reload", "react compiler", "tailwind cli"]
---

# 0007. Web UI with Bun's bundler and React Router

## Status

proposed

One of `proposed`, `accepted` or `superseded by NNNN`. Spec approval of change 050 sets it to `accepted`.

## Date

2026-11-29

## Context

`docs/tech-stack.md` plans "React 19 single-page app, built with Vite" and "TanStack Router, TanStack Query", with the founding decisions "React single-page app with Vite" and "TanStack Router and Query". pulk runs on Bun, and the owner prefers Bun's own bundler and dev server over Vite if everything works with it (issue #50, 2026-11-29). Rule 14 of the constitution requires an ADR to replace a choice of `docs/tech-stack.md`.

Change 050 ran two trials with the same mini app (React 19.3.1, TanStack Query, Zustand, Tailwind 4.3.5, a shadcn/ui Button and Dialog, the React Compiler, Paraglide JS):

- **Trial 1, TanStack Router 1.170.46.** With Vite 8.4.0 everything worked. Bun 1.4.4 built it, but its dev server did not start the app: `@tanstack/router-core` has an import cycle since 1.171.16 that Bun's hot-reload module format does not resolve (`Cannot read properties of null (reading 'replaceRouteChunk')`, also on Bun 1.4.5). Code-based routes do not help, because the cycle is inside `router-core`; on Bun only router 1.170.18 or a dev server without hot reload worked. `bun-plugin-tailwind` failed rule 13 and carried its own Tailwind 4.1.14.
- **Trial 2, React Router 7.18.7 in data mode with code-based routes, on Bun 1.4.4.** Tailwind through `@tailwindcss/cli` 4.3.5, the React Compiler through a small Bun plugin that calls Babel. Everything worked: the dev server showed the first page after 989 ms (Vite with TanStack Router in trial 1: 2,220 ms), component edits hot-reloaded in 32 ms with state kept, the production build took 608 ms (Vite: 1,586 ms), and the compiler's memo cache was in the bundle. React Router 8.5.3 ran the same code unchanged. Editing the routes module reloads the page; it does so with Vite and code-based TanStack routes too.

Change 048 (ADR 0005, cut workspaces by domain) composes the routes of the `-ui` packages in code, so file-based routes, TanStack Router's main generator, are not used.

## Decision

- **Bundler and dev server: Bun.** `apps/web` has an `index.html` entry. `bun ./index.html` serves it in development with hot reload and React Fast Refresh; a `build.ts` calls `Bun.build` with `minify: true`, `publicPath: "/"` (deep links such as `/bots/b1` load their assets) and `process.env.NODE_ENV` defined as `"production"`. Plugins are listed in `bunfig.toml` under `[serve.static]` for the dev server and passed to `Bun.build` for the build; the `bun build` CLI does not run plugins.
- **React Compiler:** a Bun plugin of about 20 lines in `apps/web` runs `babel-plugin-react-compiler` through `@babel/core` on the `.tsx` files of `apps/web` and of the UI workspaces, and returns the code to Bun, which then applies JSX and Fast Refresh.
- **Tailwind:** `@tailwindcss/cli` writes the CSS file the page links; in development it runs with `--watch=always` next to the dev server.
- **Routing: React Router 8 in data mode** (`createBrowserRouter`, `RouterProvider`), routes composed in code. Route parameters and search parameters are parsed with Zod schemas of the domain's `-core` where a page reads them, and links to another domain's page are built by typed path helpers, because React Router types neither outside its framework mode.
- **Server state stays TanStack Query.**
- **Component catalog instead of Storybook:** `packages/ui` has a `demo/` page, served by `bun ./demo/index.html`, that shows every component in all variants and states, in both themes (`data-theme`) and on the three devices (`data-device`); each case carries a stable `data-case` id. The drift check of `packages/ui` (issue #34) compares the computed styles of that page with `docs/design/bundle.css`. The catalog runs without the React Compiler: `packages/ui` does not use the plugin of `apps/web` (the import matrix forbids it), and the compiler changes no style; `apps/web` compiles the components of `packages/ui` when it bundles them.
- **No Vite** remains in the repository.
- This replaces the words "with TanStack Router" in the Consequences of ADR 0005 (cut workspaces by domain, change 048). The rest of ADR 0005 stands, and its status stays `accepted`.

## Consequences

- One tool less: the runtime, package manager, test runner and bundler are all Bun, and no workspace needs Node.
- Development runs three processes: the dev server, the Tailwind watcher and the message compiler of [ADR 0006](0006-ui-texts-with-paraglide.md); a `dev` script of `apps/web` starts them together.
- Less type safety than TanStack Router: a wrong path in `<Link to>` or a missing route parameter is not a type error. The Zod parse and the path helpers make a bad parameter a runtime error at the page's edge, and the end-to-end tests cover navigation.
- Editing the routes module reloads the page; components in their own files hot-reload, so a route file only wires (issue #49, pages compose components and hooks).
- Bun's bundler is younger than Vite and has fewer plugins; a later need such as a bundle analyser has to be met with Bun's own options. The import cycle of trial 1 shows that a library can break Bun's dev server while Vite runs it; such a break is reported upstream and, until fixed, met by pinning the last working version.
- The catalog is own code (about 60 lines for two components in the trial) instead of a Storybook setup; it has no add-ons such as controls or documentation pages.
- Documents that change: `docs/tech-stack.md` (rows Web UI, routing, the component catalog, the founding decisions), `CLAUDE.md` (the sentence on the web UI build).

## Alternatives considered

- Vite 8 with TanStack Router (trial 1): everything worked and the routing is fully typed, but it keeps a second build tool, and Storybook would add a third configuration.
- Bun with TanStack Router pinned at 1.170.18: works today, but blocks every router update until Bun or TanStack fixes the cycle.
- Bun with `bun-plugin-tailwind`: fails rule 13 (first release 2025-01-21, last release 2025-10-09) and lags Tailwind; the CLI passes.
- React Router in framework mode: typed routes through its type generation, but that needs its Vite plugin and file conventions.
- Storybook with its Vite builder for `packages/ui` only: a rich workshop, but it brings Vite back, runs on Node (its dev server failed under `bun --bun`), and needed a `glob` override for a clean `bun audit`.
- The Rust port of the React Compiler (`oxc-transform-react`) instead of Babel: worked in the trial, but fails rule 13 (first release 2026-08-04) and is experimental.
