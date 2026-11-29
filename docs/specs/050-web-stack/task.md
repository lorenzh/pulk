# Task 01: Choose the web UI stack, with a trial of Bun's bundler instead of Vite

**Origin:** minor-lane request (issue #50, https://github.com/lorenzh/pulk/issues/50), with the owner's decisions of 2026-11-29 in the issue and in the Specify conversation
**Lane triage:** minor lane. Documentation only: rows of `docs/tech-stack.md` (rule 15), the section `apps/web` and one open point of `docs/architecture.md`, one sentence of `CLAUDE.md`, and two ADRs. No product code, no workspace, no installed dependency (packages are installed with the workspace that needs them), no workflow, no protocol, pairing, command approval or agent start, no trust boundary (rule 20). Replacing Vite and TanStack Router in `docs/tech-stack.md` needs an ADR under rule 14 ([ADR 0007](../../adr/0007-web-ui-with-bun-and-react-router.md)); settling the open point "Which library carries the UI texts" needs one too ([ADR 0006](../../adr/0006-ui-texts-with-paraglide.md)). Adding libraries under rule 13 needs no ADR.
**Path:** normal (minor lane, not fast). Three existing files change and two files are added.
**Status:** approved, in implementation
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended through K10 (`a25b236`)
**Complexity:** medium. The text is copied verbatim from Appendix A to C, but two ADRs replace founding decisions of `docs/tech-stack.md`. The main session rates it.
**Implement tier:** standard (Opus 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row, medium)
**Routes:**

- Cold spec challenge: native Agent tool / Anthropic / Fable 5.2 (`fable`) / inherited effort (deep tier, medium row); fallback Opus 5.5 with the limitation recorded.
- Implement: Opus 5.5 (`opus`).
- One-task verifier: Opus 5.5 (`opus`).
- Branch review (rule 17): Opus 5.5 (`opus`), cold, after the verifier's commit.
- Main session: Opus 5.5.

**Fallbacks and limits:** Fable → Opus with the limitation recorded; Opus → Fable; then terminal failure. 3 task attempts, 3 branch cycles, 3 publication attempts; one packet repair and one unusable-output retry per task before the fallback route.
**Recovery:** a failed verify returns the task to a fresh implementer with the verifier's findings, up to 3 attempts; a `fix first` branch review starts a new branch cycle.
**Terminal failure:** the PR stays a draft marked incomplete, with the unmet checks listed; the main session records the state in `log.md` and reports to the owner.

## Goal

`docs/tech-stack.md` lists the web UI stack chosen from two trials: Bun's bundler and dev server with React Router, the React Compiler, Tailwind through its CLI, server and client state, forms, UI texts, the shadcn/ui building blocks, the component catalog of `packages/ui` and the UI unit tests, each with purpose and status; ADR 0007 replaces Vite and TanStack Router, ADR 0006 settles the open point on UI texts; the trials' results and the rule-13 facts of every chosen package are recorded in this file.

## Current state at `a25b236`

Read by the main session on 2026-11-29:

1. **`docs/tech-stack.md`.**
   - Line 57: "React 19 single-page app, built with Vite, pinned when added" — "The web UI of `apps/web`" — `planned`.
   - Line 63: "TanStack Router, TanStack Query, pinned when added" — "Typed routing and a server-state cache in the web UI" — `planned`.
   - Line 69 (styling): "Tailwind v4, shadcn/ui theme, `hx-` components, Geist and Geist Mono, pinned when added". Change 049 (branch `049-code-conventions`, not approved) rewrites this row; this change leaves it alone.
   - Founding decisions: "React single-page app with Vite; Hono on Bun" and "TanStack Router and Query". "Replacing or removing a choice needs an ADR."
   - The frontmatter keywords include `vite`; there are 10, the maximum of rule 18.
2. **`docs/architecture.md`.**
   - Section `apps/web`: "Responsibility: the React single-page app." Change 048 rewrites this section (composition root), so this change targets the text, not a line number.
   - Open point: "Which library carries the UI texts in German and English (future ADR)."
   - Open point: "Whether an RPC layer (tRPC or oRPC) replaces hand-written calls between the web UI and the hub …". Change 048 rewords it to name rule 9 of its ADR 0005; this change does not touch it.
3. **`CLAUDE.md:32`:** "… so server code and libraries have no build step; the web UI will be built with Vite." It becomes wrong with ADR 0007. Still true: constitution section 1 (the web UI has a build step), `docs/code-conventions.md` (UI texts come from the translation files).
4. **Parallel changes.**
   - Change 048 (branch `origin/048-domain-packages` at `0a2151d`, approved, not yet on `main`) adds ADR 0005 with status `accepted`, which cuts the web side into `<domain>-ui` packages that import neither an app nor each other, composed by `packages/web-kit` with a code-based router tree, and rejects `hono/client` (its rule 9: Zod contracts in `<domain>-core` and a small typed client in `web-kit`). Its Consequences say that `apps/web` composes the routes "in code with TanStack Router". An accepted ADR is never edited (`docs/adr/README.md`), so ADR 0007 states in its Decision that it replaces these words and that the rest of ADR 0005 stands.
   - Change 049 edits the styling row of `docs/tech-stack.md`, the section `packages/ui` of `docs/architecture.md` and `biome.json`. Its proposed Biome rule `noDefaultExport` would hit `build.ts` only if it used a default export (the trial's did not); the Bun plugin files export a default plugin object, which the rule reports, so #34 or the first app change adds an override for `*-plugin.ts`.
   - ADR numbers: `docs/adr/` on `main` ends with 0004; 048 holds 0005. This change takes 0006 and 0007 regardless of the merge order.
5. **Advisory database access.** `gh api /advisories` is not available in this session (403, sessions are bound to their repositories). The facts below use the npm bulk advisory endpoint, which serves the GitHub Advisory Database, and `bun audit` in the trial projects.

## Trials

Both trials ran on 2026-11-29 in scratch folders outside the repository (removed afterwards, `node_modules` included, no server left running), on Linux with 4 vCPU (Intel Xeon 2.1 GHz) and 15 GB RAM; Bun 1.4.4 (Bun 1.4.5 for one check), Node 22.23.5, Chromium of Playwright 1.63.0 headless. All installs with `bun add --exact`. Dev numbers come from a Playwright script that starts the server, polls `/` until HTTP 200, opens the page and waits for the bot list (first render), reloads it (warm reload), clicks the counter twice, sets `window.__marker` (and in trial 2 closes the navigation, a Zustand state), then edits the label in the counter component five times and waits for the new text; "state kept" means the counter still shows 2, the marker is still set and (trial 2) the navigation is still closed. The "new class" step adds `text-[rgb(1,2,3)]` and waits for the computed colour. Build times are wall times, median of 5. Sizes are bytes of the minified output, gzip `-9`.

### Trial 1: TanStack Router, Bun against Vite

**The mini app** (the same `src/` in both builds): `index.html` with a module script `src/main.tsx`; React 19.3.1; TanStack Router 1.170.46 with file-based routes (`__root.tsx`, `index.tsx`, `about.tsx`); TanStack Query 5.108.4 (a query for a bot list); Zustand 5.1.0 (one store, the open navigation); Tailwind 4.3.5 with an `@theme` colour; shadcn/ui Button and Dialog (from `radix-ui` 1.8.1, `class-variance-authority` 0.7.1, `clsx` 2.1.1, `tailwind-merge` 3.7.1); Paraglide JS 3.2.2 with two locales; a `Counter` component with state for the hot-reload test; the React Compiler (`babel-plugin-react-compiler` 1.0.0 with `@babel/core` 8.1.4).

**Build A, Bun.**

- Dev server `bun ./index.html` with `bunfig.toml` `[serve.static] plugins = ["bun-plugin-tailwind", "./react-compiler-plugin.ts"]`.
- Production build `Bun.build({ entrypoints: ["./index.html"], minify: true, splitting: true, plugins: [tailwind, reactCompiler], define: { "process.env.NODE_ENV": '"production"' } })`; plugins work only through the JS API, not the `bun build` CLI (Bun documentation).
- The React Compiler runs through a 20-line Bun plugin: `onLoad` for `src/**/*.tsx` calls `transformAsync` of `@babel/core` with `parserOpts.plugins: ["typescript", "jsx"]` and `babel-plugin-react-compiler`, and returns the result with `loader: "tsx"`, so Bun strips the types and applies JSX and React Fast Refresh afterwards. A second variant calls `transform` of `oxc-transform-react` 0.158.0, a Rust port of the compiler, with `jsx: "preserve"`, without Babel.
- Routes and messages are generated by two separate steps: `tsr generate` (`@tanstack/router-cli` 1.168.1; `tsr watch` in development) and `paraglide-js compile` (`--watch` in development).

**Build B, Vite.** Vite 8.4.0 (Rolldown 1.3.4) with `@vitejs/plugin-react` 6.3.0, `@tailwindcss/vite` 4.3.5, `tanstackRouter({ target: "react", autoCodeSplitting: false })` from `@tanstack/router-plugin` 1.170.0 and `paraglideVitePlugin` from `@inlang/paraglide-js`. Three compiler variants: `@rolldown/plugin-babel` 0.3.2 with `reactCompilerPreset()` (the way the plugin's README documents), a local Vite plugin with `enforce: "pre"` that calls `@babel/core` like the Bun plugin, and `react({ compiler: true })` with `oxc-transform-react` 0.156.0 (the plugin's peer range is `>=0.152.0 <0.157.0`). Vite runs on Node through its bin, or on Bun with `bun --bun`.

| Measurement                                               | Bun 1.4.4                                                                                                                                                         | Vite 8.4.0                                                                                      |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Dev server with hot reload, TanStack Router 1.170.46      | **fails**: the page stays empty, `TypeError: Cannot read properties of null (reading 'replaceRouteChunk')` in `router-core/dist/esm/router.js`; also on Bun 1.4.5 | runs                                                                                            |
| Dev server start to HTTP 200, median of 3                 | 742 ms (router 1.170.18; the first request bundles)                                                                                                               | 926 ms (Node, dependency cache warm); 1,128 ms cold                                             |
| Start to first render, median of 3                        | 1,063 ms (router 1.170.18)                                                                                                                                        | 2,220 ms warm; 2,671 ms cold                                                                    |
| Warm page reload, median of 3                             | 107 ms                                                                                                                                                            | 160 ms                                                                                          |
| Hot reload of a component edit, 15 edits                  | median 56 ms (49–66), state kept 15 of 15                                                                                                                         | median 61 ms (55–84), state kept 15 of 15                                                       |
| New Tailwind class in a component, 3 runs                 | median 65 ms                                                                                                                                                      | median 66 ms                                                                                    |
| Edit of a route file (`routes/index.tsx`)                 | full page reload, 291 ms; `useState` and Zustand state lost                                                                                                       | hot update, 136 ms; state kept                                                                  |
| Production build, React Compiler through Babel            | 708 ms (+ `tsr generate` 489 ms and `paraglide-js compile` 133 ms as separate steps)                                                                              | 1,759 ms with `@rolldown/plugin-babel`; 1,586 ms with the local plugin; 1,603 ms on `bun --bun` |
| Production build, compiler through `oxc-transform-react`  | 346 ms                                                                                                                                                            | 1,270 ms; 1,083 ms on `bun --bun`                                                               |
| Production build without compiler                         | 313 ms                                                                                                                                                            | 1,289 ms                                                                                        |
| JavaScript, raw / gzip                                    | 419,918 / 134,056 bytes                                                                                                                                           | 404,288 / 127,980 bytes                                                                         |
| CSS, raw / gzip                                           | 38,032 / 5,389 bytes (11,868 raw with `@import "tailwindcss" source(none); @source "./";`)                                                                        | 10,412 / 2,902 bytes                                                                            |
| Tailwind compiler that ran                                | 4.1.14, bundled inside `bun-plugin-tailwind` 0.1.2 (banner `tailwindcss v4.1.14`); the installed `tailwindcss` 4.3.5 is not used                                  | 4.3.5                                                                                           |
| React Compiler output present                             | yes: 6 occurrences of `react.memo_cache_sentinel` and `$[n]` cache slots in `Counter`, against 1 (React's own) without the compiler; also in the dev bundle       | yes: 6 against 1; the dev module imports `react/compiler-runtime`                               |
| React Compiler through `oxc-transform-react`              | yes, 11 occurrences; the built app renders                                                                                                                        | yes, 11 occurrences                                                                             |
| Production build in Chromium (list, dialog, route, store) | passes, no console error                                                                                                                                          | passes, no console error                                                                        |
| `bun audit` of the trial project                          | 278 packages, no finding                                                                                                                                          | 320 packages, no finding                                                                        |

**Findings.**

1. **The Bun dev server and TanStack Router.** `@tanstack/router-core` has an import cycle since 1.171.16 (published 2026-08-04 with `@tanstack/react-router` 1.170.19): `index.js` imports `load-client.js` first, which imports `router.js`, whose top level reads `replaceRouteChunk` from the unfinished `load-client.js` in development builds. Under ECMAScript module rules the function declaration is already initialised, so Vite and `Bun.build` work; Bun's hot-reload module format leaves the namespace `null`. With `@tanstack/react-router` 1.170.18 (router-core 1.171.15) the Bun dev server runs the app, and with hot reload off (`Bun.serve({ development: { hmr: false } })`) the current router runs too. Using Bun would mean pinning the router at 1.170.18 (2026-07-13) or giving up hot reload until Bun or TanStack changes.
2. **Route files.** Bun's React Fast Refresh treats a route file, which exports `Route`, as no refresh boundary: every edit of a route file reloads the page. The TanStack Router plugin, which exists for Vite, Webpack, Rspack and esbuild but not for Bun, hot-updates file-based route files; with code-based routes, which change 048 uses, Vite also reloads the page (cold challenge of `3d587e0`), so this is no difference between the bundlers.
3. **Tailwind on Bun.** `bun-plugin-tailwind` 0.1.2 fails rule 13 (first release 2025-01-21, last release 2025-10-09), carries its own Tailwind 4.1.14, and scans the source of every bundled module, `node_modules` included, so the CSS grows from 10 to 38 KB unless `source(none)` limits it.
4. **Extra steps on Bun.** Route generation and message compilation run as two watchers next to the dev server; Vite runs both as plugins.
5. **Speed.** Bun builds 2.5 times faster (708 against 1,759 ms) and shows the first page about twice as fast; hot reload is equal within noise.
6. **The React Compiler works in both**, in development and production, and React Fast Refresh keeps state with it. Without Babel only `oxc-transform-react` exists, which fails rule 13 (first release 2026-08-04) and is marked experimental.
7. **Vite on Bun.** `bun --bun vite` and `bun --bun vite build` worked (dev server, hot reload with state kept, build); `vite` itself declares Node `^20.19.0 || >=22.12.0`.
8. **Paraglide JS.** The project template of `paraglide-js init` (`dist/cli/defaults.js`) lists `modules` as URLs on `cdn.jsdelivr.net` (`@inlang/plugin-message-format@4.5.0` and `@inlang/plugin-m-function-matcher@2.3.0`); the inlang SDK fetches each URL with `fetch` when it loads the project, through a cache (here the host was blocked). A path to the installed package, `"./node_modules/@inlang/plugin-message-format/dist/index.js"` (relative to the project folder that holds `project.inlang`), works in the CLI and in the Vite plugin. The compiled output imports nothing, so both inlang packages are development dependencies.
9. **TypeScript 7.0.2** typechecks the app (exit 0) once `*.css` imports have a declaration (`vite/client` types or a `declare module "*.css"`).
10. **Unit tests.** `bun:test` with `@happy-dom/global-registrator` 21.0.4 preloaded and Testing Library (`@testing-library/react` 16.3.3, `@testing-library/user-event` 14.6.13) rendered the Paraglide-backed `Counter`, clicked it and passed (1 pass).

**Storybook** (trial 1; replaced by the catalog of decision 5 once Bun works) for a folder shaped like `packages/ui` (React, the Button, `src/styles.css` with Tailwind, one story file with two stories):

| Measurement                      | Result                                                                                                                                                                                                                                                                                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Builders available               | `@storybook/builder-vite` and `@storybook/builder-webpack5` (official), `storybook-builder-rsbuild` (community); none for Bun's bundler (npm registry search, 2026-11-29)                                                                                                                                                                        |
| Static build `storybook build`   | Node: 2,692 ms; `bun --bun`: 3,656 ms; output 6.7 MB                                                                                                                                                                                                                                                                                             |
| Dev server `storybook dev`, Node | `index.json` after 1,973 ms, story rendered after 3,733 ms, Button background `oklch(0.55 0.2 260)` from Tailwind                                                                                                                                                                                                                                |
| Dev server under `bun --bun`     | fails: "Unable to find a free port for Storybook's dev server" (its `detect-port` step) for every port tried                                                                                                                                                                                                                                     |
| Configuration needed             | `.storybook/main.ts` with `framework: "@storybook/react-vite"`, `viteFinal` adding `@tailwindcss/vite`, and `optimizeDeps.include: ["react"]` (without it the story fails: "The requested module '/node_modules/react/index.js' does not provide an export named 'default'"); `.storybook/preview.ts` imports the CSS                            |
| `bun audit`                      | exit 1: two moderate advisories, `glob` 13.0.7 (GHSA-3g3m-2fjr-6pw4) and `minimatch` 10.2.6 (GHSA-g3hv-75wg-m249), through `@storybook/react-vite` → `@joshwooding/vite-plugin-react-docgen-typescript` 0.7.0 (`glob ^13.0.1`, no patched 13.x). With `"overrides": { "glob": "14.0.6" }`: 370 packages, no finding, build and docgen still work |
| Storybook 11                     | `11.0.0-rc.1` was published on 2026-11-26                                                                                                                                                                                                                                                                                                        |

**Size of the open pairs** (one component, Bun build, minified, gzip `-9`, React 19.3.1 alone = 65,430 bytes): Paraglide JS 69,128 (+3,698); i18next with react-i18next 84,044 (+18,614); Zod 4.6.7 alone 88,416; React Hook Form with `@hookform/resolvers` and Zod 102,688 (+14,272 over Zod); TanStack Form with Zod 107,479 (+19,063 over Zod); `hono/client` 67,355 (+1,925).

### Trial 2: React Router 7 on Bun

Run after the owner's decision "Bun + React Router 7 testen" (2026-11-29).

**The mini app:** the same pages as trial 1, with React Router 7.18.7 in data mode instead of TanStack Router: `src/routes.tsx` builds the routes in code with `createBrowserRouter` (a root layout with a loader, an index page, `about`, `bots/:botId`), `RouterProvider` from `react-router/dom`; the pages are components in their own files. TanStack Query 5.108.4, Zustand 5.1.0, the shadcn/ui Button (variants as a typed map with `twMerge`, no `class-variance-authority` or `clsx`) and Dialog from `radix-ui` 1.8.1, Paraglide JS 3.2.2, the React Compiler (`babel-plugin-react-compiler` 1.0.0 with `@babel/core` 8.1.4).

**Configuration:**

- `index.html` links `./src/generated.css` and loads `./src/main.tsx`.
- Tailwind: `@tailwindcss/cli` 4.3.5, `tailwindcss -i src/index.css -o src/generated.css` (`--watch=always` in development, `--minify` for the build); `generated.css` is git-ignored, so Tailwind does not scan it.
- React Compiler: the Bun plugin of trial 1 (`onLoad` → `transformAsync` of `@babel/core` → `loader: "tsx"`), listed in `bunfig.toml` under `[serve.static] plugins` and passed to `Bun.build`.
- Development: `tailwindcss … --watch=always & paraglide-js compile … --watch & bun ./index.html`, three processes.
- Build: Tailwind CLI, then `paraglide-js compile`, then `Bun.build({ entrypoints: ["./index.html"], minify: true, publicPath: "/", splitting: true, plugins: [reactCompiler], define: { "process.env.NODE_ENV": '"production"' } })`. Without `publicPath: "/"` Bun writes `./chunk-….js` into `index.html`, and a deep link such as `/bots/b7` loads no script.

**Results:**

| Measurement                                          | Bun 1.4.4 with React Router 7.18.7                                                                                                 | Vite 8.4.0 with TanStack Router (trial 1, for comparison)                     |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Dev server with hot reload                           | runs, no console error                                                                                                             | runs                                                                          |
| Start to HTTP 200, median of 3                       | 632 ms (the first request bundles)                                                                                                 | 926 ms                                                                        |
| Start to first render, median of 3                   | 989 ms                                                                                                                             | 2,220 ms                                                                      |
| Warm page reload, median of 3                        | 89 ms                                                                                                                              | 160 ms                                                                        |
| Hot reload of a component edit, 15 edits             | median 32 ms (25–50), state kept 15 of 15, Zustand state included                                                                  | median 61 ms (55–84), state kept 15 of 15                                     |
| New Tailwind class, 3 runs (CLI watcher, then Bun)   | median 66 ms (31–70), state kept                                                                                                   | median 66 ms                                                                  |
| Edit of the routes module (`src/routes.tsx`), 3 runs | full page reload, median 382 ms (374–404); `useState`, Zustand state and marker lost                                               | with code-based routes also a full reload (cold challenge of 3d587e0)         |
| Production build with the compiler                   | 608 ms for `Bun.build`; Tailwind CLI 263 ms and `paraglide-js compile` 137 ms before it; all three in sequence 927 ms              | 1,586 ms (local Babel plugin), Tailwind and messages included                 |
| Production build without the compiler                | 200 ms                                                                                                                             | 1,289 ms                                                                      |
| JavaScript, raw / gzip                               | 436,520 / 138,339 bytes                                                                                                            | 404,288 / 127,980 bytes (TanStack Router, `class-variance-authority`, `clsx`) |
| CSS, raw / gzip                                      | 10,318 / 2,676 bytes; Tailwind 4.3.5                                                                                               | 10,412 / 2,902 bytes                                                          |
| React Compiler output present                        | yes: 6 occurrences of `react.memo_cache_sentinel` against 1 without the compiler; 7 in the dev bundle                              | yes: 6 against 1                                                              |
| Production build in Chromium                         | passes: list, dialog, Tailwind colour, navigation, deep link `/bots/b7?tab=log` renders `b7 log`, Zustand toggle; no console error | passes                                                                        |
| `tsc` 7.0.2 over `src`                               | exit 0 (with `declare module "*.css"`)                                                                                             | exit 0                                                                        |
| `bun audit`                                          | 264 packages, no finding                                                                                                           | 320 packages, no finding                                                      |
| React Router 8.5.3 instead of 7.18.7                 | the same code ran unchanged: dev server, hot reload with state kept, routes-module edit reloads, build                             | —                                                                             |

**Findings:**

1. **Everything of the issue's list works on Bun with React Router:** dev server, hot reload with React Fast Refresh and the compiler, Tailwind, the production build. Bun is faster than Vite in every measurement and the bundle is 10,359 bytes gzip larger (React Router against TanStack Router; the trials also differ in `class-variance-authority` and `clsx`).
2. **The routes-module edit is not a Bun difference.** Bun reloads the page when `src/routes.tsx` changes, because the module exports a router object, not a component. The cold challenge measured that Vite does the same with code-based TanStack routes. Trial 1's finding 2 (Vite hot-updates route files) holds only for file-based routes, which change 048 does not use.
3. **Code-based TanStack routes do not fix Bun** (cold challenge): the import cycle is inside `router-core`, so on Bun only TanStack Router 1.170.18 or a dev server with `hmr: false` work.
4. **Type safety is lower than with TanStack Router.** Probed with `tsc` in data mode: `useParams<"botId">()` gives `botId: string | undefined`; `useSearchParams().get("tab")` gives `string | null` without a schema; `<Link to="/does-not-exist">` and `href("/bots/:botId", { botId })` compile without error, because React Router types routes only through the type generation of its framework mode, which needs its Vite plugin. TanStack Router types the path of every `Link`, the parameters per route and the search parameters through `validateSearch`. On Bun the gap is closed at the edges: a page parses its parameters and search with a Zod schema of its domain's `-core`, and links come from typed path helpers (P2).
5. **Tailwind through the CLI** passes rule 13 and uses the installed Tailwind 4.3.5. Its dependency `@parcel/watcher` 2.6.0 has an `install` script (`node scripts/build-from-source.js`) that Bun blocks by default (`bun pm untrusted`); the watcher worked without it through its prebuilt binary.
6. **React Router 8.** 8.0.0 was published on 2026-06-17 and 8.5.3, the `latest` tag, on 2026-11-24; 7.18.7 (tag `version-7`, 2026-11-24) is still released. Both pass rule 13 as the package `react-router`; the owner chose 8 (decision 13).

### Component catalog of `packages/ui` on Bun

Run after the owner's decision that `packages/ui` gets its own catalog instead of Storybook if Bun works (2026-11-29). A folder shaped like `packages/ui` with two components: `Button` (variants `primary`, `outline`, `ghost` as a typed map, and `disabled`) and `StateMark` (the seven bot states as mark plus word); `src/styles.css` with Tailwind, the theme tokens under `[data-theme="light"]` and `[data-theme="dark"]` and a control height per `[data-device]`. The catalog is `demo/index.html` (5 lines) and `demo/catalog.tsx` (57 lines): a `Matrix` helper renders each component in every variant or state for 2 themes × 3 devices, and every case carries `data-case="<component>-<theme>-<device>-<variant>"`.

| Measurement                                | Result                                                                                                                                |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Served by                                  | `tailwindcss -i src/styles.css -o demo/generated.css --watch=always & bun ./demo/index.html`                                          |
| Cases on the page                          | 66 (2 themes × 3 devices × (4 button cases + 7 state marks))                                                                          |
| Start to first render, 3 runs              | median 455 ms (438–496)                                                                                                               |
| Computed styles read by Playwright         | primary background `oklch(0.55 0.2 260)` light and `oklch(0.7 0.15 260)` dark; button height 36 px desktop, 40 px tablet, 44 px phone |
| Hot reload of an edit in `src/button.tsx`  | the new class reached all 18 primary cases, median 36 ms (20–71), no page reload                                                      |
| Static build `bun build ./demo/index.html` | 58 ms                                                                                                                                 |
| `tsc` over `src` and `demo`; `bun audit`   | exit 0; 170 packages, no finding                                                                                                      |

The drift check of #34 can read these computed styles per `data-case` and compare them with `docs/design/bundle.css`.

### Paraglide JS in several workspaces

For ADR 0006: two Paraglide outputs (two projects with their own messages) on one page, served by Bun. Before the switch both showed English; `setLocale("de")` of the first runtime reloaded the page and both showed German (`Über`, `Hallo aus pkg2`). Bundled, one runtime gave 3,888 bytes gzip and two gave 4,965. Compiling twice gave the same sha256 over all files; one output is 24 files and 159 KB (`runtime.js` 87,222 bytes) and carries its own `.gitignore` (`*`). In a scratch Bun workspace, `bun install` and `bun install --frozen-lockfile` ran the root `prepare` script, and a root script `bun run --filter '*' messages` ran the `messages` script of the workspace that had one and skipped the one without it.

## Rule 13 facts

Read on 2026-11-29 from the npm registry (package documents), its search API (weekly downloads) and its bulk advisory endpoint (GitHub Advisory Database) for the chosen version. The bulk endpoint returned no advisory for any version below (checked against `lodash` 4.17.15 and `vite` 5.0.0, which it reports). None of the packages has a `preinstall`, `install` or `postinstall` script.

| Package                         | Use                      | First release | License | Weekly downloads | Last release | Version to pin | Passes |
| ------------------------------- | ------------------------ | ------------- | ------- | ---------------- | ------------ | -------------- | ------ |
| `react`                         | web, ui                  | 2011-10-26    | MIT     | 255,226,541      | 2026-11-26   | 19.3.1         | yes    |
| `react-dom`                     | web, ui                  | 2014-05-06    | MIT     | 238,756,890      | 2026-11-26   | 19.3.1         | yes    |
| `react-router`                  | web, `-ui`               | 2014-02-02    | MIT     | 75,177,843       | 2026-11-24   | 8.5.3          | yes    |
| `@tanstack/react-query`         | web, `-ui`               | 2022-07-19    | MIT     | 83,693,333       | 2026-11-23   | 5.108.4        | yes    |
| `zustand`                       | web, `-ui`               | 2019-04-09    | MIT     | 89,266,000       | 2026-11-06   | 5.1.0          | yes    |
| `@tanstack/react-form`          | `-ui`                    | 2023-04-25    | MIT     | 6,269,761        | 2026-11-26   | 1.33.6         | yes    |
| `react-hook-form`               | not chosen (decision 14) | 2019-03-20    | MIT     | 61,530,203       | 2026-11-11   | 7.92.0         | yes    |
| `@hookform/resolvers`           | not chosen (decision 14) | 2020-05-20    | MIT     | 50,447,512       | 2026-11-24   | 7.0.9          | yes    |
| `@inlang/paraglide-js`          | dev of web, ui, `-ui`    | 2023-10-16    | MIT     | 1,360,881        | 2026-11-10   | 3.2.2          | yes    |
| `@inlang/plugin-message-format` | dev of web, ui, `-ui`    | 2023-10-16    | MIT     | 627,306          | 2026-11-24   | 4.6.2          | yes    |
| `i18next`                       | not chosen (decision 15) | 2012-01-03    | MIT     | 35,710,145       | 2026-11-27   | 27.2.10        | yes    |
| `react-i18next`                 | not chosen (decision 15) | 2015-12-12    | MIT     | 26,487,516       | 2026-11-19   | 18.0.3         | yes    |
| `radix-ui`                      | ui                       | 2022-08-01    | MIT     | 26,162,369       | 2026-10-14   | 1.8.1          | yes    |
| `tailwind-merge`                | ui                       | 2021-07-18    | MIT     | 107,854,123      | 2026-11-20   | 3.7.1          | yes    |
| `tailwindcss`                   | dev of web, ui           | 2017-10-06    | MIT     | 174,803,994      | 2026-11-25   | 4.3.5          | yes    |
| `@tailwindcss/cli`              | dev of web, ui           | 2020-11-20    | MIT     | 4,007,006        | 2026-11-25   | 4.3.5          | yes    |
| `babel-plugin-react-compiler`   | dev of web               | 2024-03-20    | MIT     | 28,183,461       | 2026-05-08   | 1.0.0          | Q3     |
| `@babel/core`                   | dev of web               | 2017-10-30    | MIT     | 249,599,787      | 2026-11-27   | 8.1.4          | yes    |
| `@happy-dom/global-registrator` | dev                      | 2021-04-28    | MIT     | 5,977,430        | 2026-10-20   | 21.0.4         | yes    |
| `@testing-library/react`        | dev                      | 2019-05-30    | MIT     | 93,144,275       | 2026-08-27   | 16.3.3         | yes    |
| `@testing-library/dom`          | dev                      | 2019-05-30    | MIT     | 115,636,125      | 2026-09-13   | 10.4.2         | yes    |
| `@testing-library/user-event`   | dev                      | 2019-06-06    | MIT     | 86,549,337       | 2026-11-18   | 14.6.13        | yes    |
| `@types/react`                  | dev                      | 2016-05-17    | MIT     | 231,818,902      | 2026-11-25   | 19.3.3         | yes    |
| `@types/react-dom`              | dev                      | 2016-05-17    | MIT     | 194,713,797      | 2026-09-09   | 19.3.0         | yes    |

"Last release" counts every published version, prereleases included. `react-router`: the weekly downloads count all majors of the package; 8.5.3 and 7.18.7 were both published on 2026-11-24, and the bulk endpoint lists no advisory for either. `babel-plugin-react-compiler`: its last stable release, 1.0.0, is from 2025-10-07 (13.7 months); the React team published experimental builds until `0.0.0-experimental-a1856f3-20260507` (2026-05-08) (question Q3). `@tailwindcss/cli` has no install script itself; its dependency `@parcel/watcher` 2.6.0 (MIT, first release 2018-12-18, 57.8 million weekly, no advisory) has one, which Bun blocks unless it is trusted; it is not trusted. "Use": web = `apps/web`, ui = `packages/ui`, `-ui` = the domain UI packages of change 048, dev = development dependency.

**Not chosen, with the reason:**

| Package                                                                     | Reason                                                                                                                               |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`                         | pass rule 13; replaced by Bun (ADR 0007)                                                                                             |
| `@tanstack/react-router`, `@tanstack/router-plugin`, `@tanstack/router-cli` | pass rule 13; Bun's dev server fails with the current router (trial 1); file-based routes are not used (change 048)                  |
| `storybook`, `@storybook/react-vite`                                        | pass rule 13; replaced by the own catalog (owner decision 2026-11-29); would bring Vite back and needed a `glob` override            |
| `hono` (`hono/client`)                                                      | rejected by change 048 (ADR 0005, rule 9): a small typed client in `web-kit` on the `-core` schemas; no dependency                   |
| `bun-plugin-tailwind`                                                       | fails rule 13 (first release 2025-01-21, last release 2025-10-09) and carries Tailwind 4.1.14; `@tailwindcss/cli` instead            |
| `@rolldown/plugin-babel`, `oxc-transform-react`                             | fail rule 13 (first releases 2026-02-26 and 2026-08-04)                                                                              |
| `class-variance-authority`, `clsx`                                          | fail "a release within twelve months" (2024-11-26, 2024-04-23); typed variant maps and `twMerge` (Q4), as in trial 2                 |
| `tw-animate-css`                                                            | fails the age threshold (2025-03-10); `docs/design-system.md` (Motion) animates no dialog                                            |
| `lucide-react`                                                              | passes, but `docs/design-system.md` (Icons) forbids a third-party icon set                                                           |
| `@playwright/test`                                                          | passes (Apache-2.0, 131.4 million weekly, 1.65.1); Playwright is already listed, the runner is chosen by the first end-to-end change |

## Open pairs

**Forms: TanStack Form or React Hook Form, each with Zod.** Decided by the owner on 2026-11-29: TanStack Form (decision 14).

| TanStack Form 1.33.6 (chosen)                                                                                                                         | React Hook Form 7.92.0 with `@hookform/resolvers` 7.0.9 (B)                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + Takes a Zod 4 schema directly (Standard Schema): one package.                                                                                       | + The most used form library (61.5 million weekly downloads), many examples; shadcn/ui's older Form component builds on it.                                                                                                                                                   |
| + Field names and values are typed from `defaultValues`; same family and style as TanStack Query.                                                     | + Uncontrolled inputs, few re-renders; smaller (+14.3 KB gzip over Zod in trial 1).                                                                                                                                                                                           |
| + No entry in the React Compiler's list of incompatible libraries.                                                                                    | − `babel-plugin-react-compiler` 1.0.0 lists it as known-incompatible: "React Hook Form's `useForm()` API returns a `watch()` function which cannot be memoized safely." Components that use `watch` are not optimised; the rule would be "use `useWatch`", checked in review. |
| − Render-prop fields (`<form.Field>{(field) => …}</form.Field>`) are more verbose; larger (+19.1 KB gzip over Zod); fewer users (6.3 million weekly). | − Two packages (the Zod resolver is separate).                                                                                                                                                                                                                                |

**UI texts: Paraglide JS or i18next.** Decided by the owner on 2026-11-29: Paraglide JS (decision 15, ADR 0006).

| Paraglide JS 3.2.2 (chosen)                                                                                                                             | i18next 27.2.10 with react-i18next 18.0.3 (B)                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| + Messages compile to typed functions: a wrong key or a missing parameter fails `bun run typecheck`; only used messages ship (+3.7 KB gzip in trial 1). | + The most used library (35.7 million weekly), plurals, context and formatting built in, lazy loading by namespace. |
| + No provider or hook; plain function calls, which the React Compiler handles.                                                                          | + Language switch without reload (`useTranslation` re-renders).                                                     |
| + Development dependency only; one output per workspace, the runtimes switch together (+1.1 KB gzip each).                                              | + No compile step before `tsc`.                                                                                     |
| − A compile step before `tsc` (ADR 0006); `setLocale()` reloads the page by default.                                                                    | − Keys are strings; typed keys need a `CustomTypeOptions` declaration.                                              |
| − Plurals are variants of the inlang message format (not tried); fewer users (1.36 million weekly).                                                     | − +18.6 KB gzip runtime in trial 1; an `init` call and a provider.                                                  |
| − `paraglide-js init` points its plugins at CDN URLs that the compiler fetches; the setting must name the installed package (P7).                       |                                                                                                                     |

## In one minute

- Zweiter Probelauf nach deiner Entscheidung: dieselbe Mini-App mit React Router 7 (Data-Mode, Routen im Code), Tailwind über `@tailwindcss/cli`, React Compiler, TanStack Query, Zustand, shadcn Button und Dialog, Paraglide, alles auf Buns Dev-Server und `Bun.build`. Ergebnis: alles funktioniert.
- Zahlen gegen Vite mit TanStack Router: erste Seite 1,0 s statt 2,2 s, Hot Reload 32 ms statt 61 ms mit erhaltenem Zustand, Build 0,6 s (0,9 s mit Tailwind und Texten) statt 1,6 s; das Bundle ist 10 KB gzip größer. Änderungen am Routen-Modul laden die Seite neu, bei Vite mit Code-Routen ebenso (Befund der Prüfung).
- ADR 0007: Bun statt Vite, React Router statt TanStack Router. Kein Vite mehr: `packages/ui` bekommt statt Storybook einen eigenen Katalog (`demo/`, im Probelauf 62 Zeilen, 66 Fälle über Varianten × Theme × Gerät, Hot Reload, Stile per Playwright lesbar für den Drift-Check von #34).
- Preis: React Router prüft Pfade, Parameter und Suchparameter nicht im Typsystem (nur im Framework-Mode mit Vite). Ausgleich: Zod-Parse am Seitenrand und typisierte Pfad-Helfer.
- ADR 0006 (Paraglide): jede UI-Workspace hat eigene Texte, der Compile-Schritt läuft vor `tsc` über `prepare` und `typecheck`; nichts Generiertes wird eingecheckt.
- Deine Entscheidungen sind eingetragen: Bun mit React Router 8 ohne Vite, eigener Katalog statt Storybook, TanStack Form mit Zod, Paraglide. `hono/client` entfällt (048).
- Zur Bestätigung mit der Spec-Freigabe: Q3 (experimentelle Releases des React Compilers zählen als Release) und Q4 (`cva` und `clsx` durch typisierte Varianten und `twMerge` ersetzen), jeweils die empfohlene Option A.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question           | Answer                                                                                                                                                                                                                                 | Source                                                                                  | Acceptance impact |
| --- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------- |
| 1   | Scope              | Choose the web UI stack by trials; record the rule-13 facts; update `docs/tech-stack.md`                                                                                                                                               | issue #50                                                                               | criteria 1–4      |
| 2   | Client state       | Zustand, kept to the few global UI states; server state stays in TanStack Query                                                                                                                                                        | owner decision 2026-11-29 ("Ich hätte gerne Zustand"), issue #50                        | criterion 2       |
| 3   | Bundler rule       | Bun's bundler instead of Vite only if everything works; otherwise Vite, naming what failed                                                                                                                                             | owner decision 2026-11-29 ("Würde auf Vite verzichten, wenn das alles so funktioniert") | criteria 1, 2     |
| 4   | Second trial       | Bun with React Router 7 instead of TanStack Router                                                                                                                                                                                     | owner decision 2026-11-29 ("Bun + React Router 7 testen")                               | criterion 1       |
| 5   | Component workshop | If Bun with React Router works, no Storybook: `packages/ui` gets an own catalog page served by Bun, in all variants, states, both themes and three devices, and the drift check of #34 runs against it; if Vite stays, Storybook stays | owner decision 2026-11-29 (replaces the issue's "Storybook für `packages/ui`")          | criteria 2, 4     |
| 6   | Styling            | Tailwind v4 and shadcn/ui; the styling row belongs to change 049                                                                                                                                                                       | issue #49                                                                               | criterion 5       |
| 7   | Installation       | Nothing is installed here; each package is installed, pinned exactly and re-checked under rule 13 by the change that creates its workspace (#34 `packages/ui`, `apps/web` and the `-ui` packages later)                                | issue #50, proposal 5; rule 13                                                          | criterion 5       |
| 8   | Tests              | No unit test: a documentation change; executable observations                                                                                                                                                                          | rule 9, rule 19                                                                         | criteria 1–7      |
| 9   | Typed API client   | `hono/client` is rejected and no dependency is added: the HTTP contract is Zod schemas in `<domain>-core` with a small own typed client in `web-kit`                                                                                   | owner decision 2026-11-29 in change 048 (ADR 0005, rule 9)                              | criterion 3       |
| 10  | Routes             | Code-based routes, composed from the `-ui` packages; no file-based routes and no route generator                                                                                                                                       | change 048 (ADR 0005, decision 4)                                                       | criterion 2       |
| 11  | Stack              | Bun's bundler and dev server with React Router, no Vite; the own component catalog instead of Storybook (ADR 0007)                                                                                                                     | owner decision 2026-11-29, after trial 2                                                | criteria 2, 4     |
| 12  | Storybook          | Dropped; decision 5 applies because Bun works                                                                                                                                                                                          | owner decision 2026-11-29                                                               | criterion 2       |
| 13  | React Router major | React Router 8 (8.5.3 to pin)                                                                                                                                                                                                          | owner decision 2026-11-29 (former Q5)                                                   | criterion 2       |
| 14  | Forms              | TanStack Form with Zod                                                                                                                                                                                                                 | owner decision 2026-11-29 (former Q1)                                                   | criterion 2       |
| 15  | UI texts           | Paraglide JS (ADR 0006)                                                                                                                                                                                                                | owner decision 2026-11-29 (former Q2)                                                   | criteria 2–4      |

**Author proposals, confirmed by Spec approval:**

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | **Bundler: Bun, no Vite** ([ADR 0007](../../adr/0007-web-ui-with-bun-and-react-router.md)). Decision 3 is met by trial 2: everything of the issue's list worked on Bun with React Router. The differences that decide it are real ones: with TanStack Router Bun's dev server fails (trial 1, finding 1; code-based routes do not help, finding 3 of trial 2); with React Router it works and is faster in every measurement; the Tailwind plugin for Bun fails rule 13, and `@tailwindcss/cli` (passes) replaces it; Storybook has no Bun builder, and the own catalog replaces it (decision 5). The routes-module reload is no difference (finding 2 of trial 2). Rejected alternatives: Vite 8 with TanStack Router (worked, fully typed routing, but a second build tool plus Storybook); Bun with TanStack Router pinned at 1.170.18; Bun with `bun-plugin-tailwind`. |
| P2  | **Routing: React Router in data mode** (`createBrowserRouter`, `RouterProvider` from `react-router/dom`), routes composed in code by `web-kit` from the `-ui` packages. A page that reads route or search parameters parses them with a Zod schema of its domain's `-core`; a link to another domain's page uses a typed path helper of that domain's `-core` (for example `botPath(botId)`), because React Router does not type paths outside its framework mode. Route files only wire; pages are components in their own files, which hot-reload.                                                                                                                                                                                                                                                                                                                       |
| P3  | **React Compiler:** `babel-plugin-react-compiler` 1.0.0 with `@babel/core` 8.1.4, run by a Bun plugin of about 20 lines in `apps/web` (`onLoad` for `.tsx` of `apps/web/src` and `packages/*/src`, which `apps/web` bundles, `transformAsync` with `parserOpts.plugins: ["typescript", "jsx"]`, returned with `loader: "tsx"`), listed in `bunfig.toml` `[serve.static] plugins` and passed to `Bun.build`. The catalog of `packages/ui` (P5) runs without the compiler: it cannot use the plugin of `apps/web` (import matrix), and the compiler changes no style. Rejected: `oxc-transform-react` (fails rule 13, experimental).                                                                                                                                                                                                                                         |
| P4  | **Build configuration of `apps/web`:** `index.html` as entry; `build.ts` with `Bun.build({ entrypoints: ["./index.html"], minify: true, publicPath: "/", splitting: true, plugins: [reactCompiler], define: { "process.env.NODE_ENV": '"production"' } })`, after the Tailwind CLI (`--minify`) and the message compile; a `dev` script starts the dev server, the Tailwind watcher (`--watch=always`) and the message watcher together. The generated CSS is git-ignored. `@parcel/watcher` stays untrusted (its install script is not needed).                                                                                                                                                                                                                                                                                                                           |
| P5  | **Component catalog of `packages/ui`:** `demo/index.html` and `demo/catalog.tsx`, served by `bun ./demo/index.html` with the Tailwind watcher; every component in every variant and state, in both themes (`data-theme`) and on the three devices (`data-device`); each case has a stable `data-case="<component>-<theme>-<device>-<case>"`. The catalog is not exported from the package. The drift check of #34 runs Playwright against it and compares computed styles with `docs/design/bundle.css`.                                                                                                                                                                                                                                                                                                                                                                   |
| P6  | **Zustand, where:** only for global UI state of the app's UI code (`apps/web` and the `-ui` packages of change 048): state that several distant components share and that is not server data, such as the open navigation, the theme or the device. One small store per concern, in its own file `use-<concern>-store.ts`, read with a selector (`useNavigationStore((s) => s.open)`). Never server data (TanStack Query owns it), never state that one component or one route can hold (`useState`, search parameters), never in `packages/ui` (presentational, issue #49) and never in hub or daemon.                                                                                                                                                                                                                                                                    |
| P7  | **Paraglide setup**, as ADR 0006 decides: messages per workspace that renders text; `project.inlang/settings.json` names `./node_modules/@inlang/plugin-message-format/dist/index.js`, never a URL; output not committed; a `messages` script per workspace, run by the root scripts `prepare` and `typecheck` through `bun run --filter '*' messages`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| P8  | **Versions to pin when installed** (exact, rule 13): the "Version to pin" column of Rule 13 facts for the chosen packages. A newer version at install time is re-checked under rule 13 by that change.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| P9  | **shadcn/ui building blocks:** `radix-ui` 1.8.1 and `tailwind-merge` 3.7.1 in `packages/ui`. No `tw-animate-css` (design system Motion), no icon set (design system Icons), and per Q4 no `class-variance-authority` and `clsx`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| P10 | **`docs/tech-stack.md`:** the rows of Appendix A, in the answers' variant; in the frontmatter the keyword `vite` becomes `react router`. The styling row stays.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| P11 | **`docs/architecture.md`** and **`CLAUDE.md`:** Appendix B and C.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| P12 | **ADRs 0006 and 0007** as in this change, status `accepted` at Spec approval.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| P13 | **Follow-ups after approval** (main session, at delivery): a comment on #34 and on #49 that names the chosen libraries and links the approved rows of `docs/tech-stack.md` (issue #50, acceptance criterion 4), with P5 (catalog instead of Storybook) and the Biome override note of Current state 4 for #34.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

**Open questions:** none open. Q1, Q2 and Q5 were answered by the owner (decisions 13 to 15). Q3 and Q4 were not answered separately; the contract proposes their option A, which Spec approval confirms:

- **Q3 — `babel-plugin-react-compiler` and "a release within the last twelve months".** Its last stable release, 1.0.0, is 13.7 months old; experimental builds of the same package were published until 2026-05-08. Proposed (A): the experimental builds count as releases, as rule 13 says "a release"; the package passes. Not proposed (B): count only stable releases and grant an exception for 1.0.0.
- **Q4 — `class-variance-authority` and `clsx`.** Both fail "a release within the last twelve months" (2024-11-26, 2024-04-23). Proposed (A): do without them: variants as typed maps (issue #49 asks for typed variant props; trial 2 used one) and `twMerge` for joining classes; no exception. Not proposed (B): an exception for both.

**New policy answers and permanence:** P1 to P12 are permanent project documentation once approved (rule 15; rule 14 for ADRs 0006 and 0007). P6 is a usage rule for Zustand recorded in the purpose of its `docs/tech-stack.md` row. Q3 and Q4 take option A, so no rule-13 exception is needed. No constitution amendment.

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `a25b236`, sections 3 to 7. Notably:
  - rule 9: documentation, so executable observations replace tests;
  - rule 12: documentation is the final criterion;
  - rule 13: nothing is installed by this change; the facts are recorded here;
  - rule 14: ADR 0007 replaces Vite and TanStack Router; ADR 0006 settles the open point;
  - rule 17: the branch review follows `lorenzh:reviewing-changes`, saved as `review.md`;
  - rule 18: frontmatter of both ADRs with 4 tags and 9 keywords; `docs/tech-stack.md` swaps one keyword, `docs/architecture.md` keeps its frontmatter;
  - rule 20: no trust boundary is touched.
- **Surface and limitation:** native Agent tool, Anthropic models only, separate contexts.
- **Unexpected decisions:** a change to the styling row, to `docs/code-conventions.md`, to any other line of `CLAUDE.md`, to `package.json` or `bun.lock`, or to any file outside the list is not yours to decide: ask and wait.
- **ADR numbers:** 0006 and 0007 stay whatever the merge order; 0005 belongs to change 048.
- **Overlap:** change 049 edits `docs/tech-stack.md` (styling row) and `docs/architecture.md` (section `packages/ui`); change 048 edits `docs/architecture.md` (section `apps/web`, the RPC open point, new sections) and the founding decision "Fine package cut". Whichever change merges second merges `main` into its branch and keeps both edits.
- **Required human gate:** Spec approval by Lorenz Hilpert, confirming Q3 A and Q4 A.
- **Publication:**
  - A draft PR with `Closes #50` from `050-web-stack`.
  - The verifier commits; a cold branch review follows (rule 17). The main session marks the PR ready after the local gates and the review (K7), then observes CI.
  - The agent does not merge unless the owner asks.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts.

**Cold spec verdict:** not-ready at `3d587e0` (requested Fable 5.2, effective Opus 5.5 as the fallback, self-reported); blocking: (1) file-based routes and the `@tanstack/router-plugin` row contradict the code-based route composition of change 048, and with code-based routes Vite also reloads on a routes-module edit, so P1 rested partly on a non-difference; (2) `hono/client` is rejected by change 048 (ADR 0005, rule 9), so decision 8 and criterion 3 must cite it; (3) ADR 0006 did not say in which workspace the messages live under ADR 0005, nor how `tsc` without a bundler sees the generated code. Resolved: a second trial per the owner's decision (Bun with React Router 7, catalog instead of Storybook); P1 rests on the dev-server failure, the Tailwind plugin and the Storybook builder; decisions 9 and 10; ADR 0006 names the workspaces and the compile step through `prepare` and `typecheck`. Non-blocking notes worked in: fixed ADR numbers, `@tailwindcss/cli` named, criterion 1 made checkable, target text instead of line numbers.
**Focused recheck:** not-ready at `1345ecd` (Opus 5.5, self-reported); it reproduced Bun with React Router 8 (dev server, hot reload with state, compiler output, `Bun.build`, `@tailwindcss/cli`); blocking: accepted ADR 0005 of change 048 still says that `apps/web` composes the routes "in code with TanStack Router", and accepted ADRs are never edited. Resolved: ADR 0007's Decision replaces these words and keeps the rest of ADR 0005; Current state 4 and P13 corrected. Non-blocking notes worked in: the dates of React Router 8, the catalog without the compiler (P3), the Markdown of criterion 1. Owner decisions 11 to 15 recorded.
**Gate state:** approved
**Presented version:** `28b61ee`
**Publication evidence:** draft PR #53 (https://github.com/lorenzh/pulk/pull/53)
**Approved by:** Lorenz Hilpert, 2026-11-29 ("50 und 47 freigegeben"); Q3 and Q4 confirmed as option A; ADRs 0006 and 0007 set to `accepted`

## Execution decisions

None yet.

# Context packet

## Rules in force

| Source             | Rule, verbatim                                                                                                                                                                                                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Constitution §3.9  | […] Pure documentation and configuration changes are exempt and use an executable observation instead.                                                                                                                                                                               |
| Constitution §3.13 | […] The spec records these facts from the npm registry with their date. A package that fails a threshold needs an explicit exception by the Spec approver, recorded in the spec. […] After Spec approval a worker does not add a dependency that the approved spec does not name […] |
| Constitution §3.14 | An ADR under `docs/adr/`, written during Specify and approved with the spec, is needed for: replacing or removing a choice listed in `docs/tech-stack.md`; […] or an open point of `docs/architecture.md` […]                                                                        |
| Constitution §3.15 | A spec may propose a change to `docs/architecture.md`, `docs/tech-stack.md`, […]. The documentation task of that change updates the documents.                                                                                                                                       |
| Constitution §3.18 | Every Markdown document under `docs/` except `docs/specs/`, and every package `README.md`, opens with a frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10).                                                                                     |
| Contract           | Never write a local path into a repository file. Install nothing. The text of Appendix A to C is copied verbatim. Anything beyond the listed files is not yours to decide: stop and report.                                                                                          |

## Files to read

- `docs/tech-stack.md`, `docs/architecture.md` (section `apps/web`, Open points), `CLAUDE.md` (section Layout), `docs/adr/README.md`, `docs/adr/0006-ui-texts-with-paraglide.md`, `docs/adr/0007-web-ui-with-bun-and-react-router.md`
- This file: Appendix A to C, P10 to P12

## Files this task may change

- `docs/tech-stack.md`
- `docs/architecture.md`
- `CLAUDE.md` (only the sentence of Appendix C)
- `docs/adr/0006-ui-texts-with-paraglide.md` and `docs/adr/0007-web-ui-with-bun-and-react-router.md` (only the status line, set at Spec approval, or the rewrite of P12)

**Out of bounds:** everything else, including the styling row of `docs/tech-stack.md`, `docs/code-conventions.md`, `package.json`, `bun.lock`, `biome.json`, `.github/` and the workspaces. **Workspace:** the repository root; do not commit.

## Acceptance criteria

`BASE` is `$(git merge-base HEAD origin/main)`.

1. **Trials and facts recorded.** In this file: the section Trials has the tables of trial 1, trial 2 and the catalog, and each of these rows carries a number for its bundler: "Start to first render", "Hot reload of a component edit", "Edit of the routes module" (trial 2), "Production build with the compiler", "JavaScript, raw / gzip", "React Compiler output present"; the command `for p in react-router @tanstack/react-query zustand @tanstack/react-form @tailwindcss/cli babel-plugin-react-compiler @babel/core radix-ui tailwind-merge @inlang/paraglide-js; do grep -c "^| \`$p\`" docs/specs/050-web-stack/task.md; done`prints`1` for each package (one dated fact row per package named in Appendix A). Checked at Spec approval and by the verifier.
2. **Tech stack.** Each Choice cell of Appendix A occurs verbatim in `docs/tech-stack.md` (`grep -F` exits 0 for each), and so do the two founding-decision rows; `grep -n -i "vite\|tanstack router\|storybook" docs/tech-stack.md` finds only the row of Appendix A 10; `git diff -w BASE -- docs/tech-stack.md` touches only the tables named in Appendix A, the new sections and the keyword of P10; `git diff BASE -- docs/tech-stack.md | grep -c "shadcn/ui theme"` is 0.
3. **Architecture.** `grep -n "Which library carries the UI texts" docs/architecture.md` exits 1; the section `apps/web` contains the sentence of Appendix B; `git diff -w BASE -- docs/architecture.md` has hunks only for these two places, so the RPC open point is untouched (change 048 rewords it); `grep -rn "hono/client" docs/tech-stack.md` exits 1.
4. **ADRs and CLAUDE.md.** `docs/adr/0006-ui-texts-with-paraglide.md` and `docs/adr/0007-web-ui-with-bun-and-react-router.md` exist with status `accepted`, 3 to 6 tags and 5 to 10 keywords; ADR 0007's Decision contains the sentence on ADR 0005, and `grep -c "0005" docs/adr/0007-web-ui-with-bun-and-react-router.md` is at least 1 without a link to a file that does not exist on the branch; `CLAUDE.md` contains the sentence of Appendix C and `grep -n "built with Vite" CLAUDE.md` exits 1.
5. **Scope.** `git diff --name-only BASE -- . ':!docs/specs/050-web-stack'` lists only files from "Files this task may change"; `git diff BASE -- package.json bun.lock` is empty; `ls apps/web packages/ui` fails (no workspace was created).
6. **Links and privacy.** Every relative link in the changed Markdown files resolves (each path exists relative to its file, each `#anchor` matches a heading); `git diff BASE -- . ':!docs/specs/050-web-stack' | grep -nE "/home/|/root/|/tmp/|/Users/"` exits 1, and so does `grep -rnE "(/home|/root|/tmp|/Users)/[a-z]" docs/specs/050-web-stack`.
7. **Gates.** `bun run fix` leaves `git diff` unchanged; `bun run check`, `bun run typecheck`, `bun test` and `./node_modules/.bin/lefthook run pre-push --force` exit 0.
8. **Delivery.** After the PR is marked ready (K7), the job `ci` of its head commit is `success`; the comments of P13 exist on #34 and #49 (`gh api repos/lorenzh/pulk/issues/34/comments` and `…/49/comments` contain `docs/tech-stack.md`). Observed by delivery.

## Baseline commands for this surface

**Captured at:** `a25b236`, before Spec approval: see `log.md`, row "Baseline".

## On success

The verifier writes the Verify log, Task review and Outcome, and the log row, and commits the files of the task, this task file, `log.md` and `review.md`. The branch review appends its report to `review.md`. The main session delivers.

- **Message:** `050-web-stack task 01: Record the web UI stack in the tech stack`

## Appendix A: rows of `docs/tech-stack.md`

Each row is Choice — Purpose — Status. Table header and separator rows as in the file; Biome aligns them. A link inside a quote is given in backticks and is written as plain Markdown, without the backticks; its path is relative to `docs/`.

1. Section "Web UI", the row of "React 19 single-page app, built with Vite" becomes:
   - Choice: "React 19 single-page app with the React Compiler (`babel-plugin-react-compiler` with `@babel/core` in a Bun plugin), bundled and served in development by Bun, Tailwind through `@tailwindcss/cli`, pinned when added; see `[ADR 0007](adr/0007-web-ui-with-bun-and-react-router.md)`"
   - Purpose: "The web UI of `apps/web`"
   - Status: `planned`
2. Section "UI routing and server state", the row of "TanStack Router, TanStack Query" becomes:
   - Choice: "React Router 8 in data mode with routes composed in code, TanStack Query 5, pinned when added"
   - Purpose: "Routing and a server-state cache in the web UI; route and search parameters are parsed with Zod at the page, links to other domains use typed path helpers; server data lives only in TanStack Query"
   - Status: `planned`
3. New section "UI client state" after "UI routing and server state":
   - Choice: "Zustand 5, pinned when added"
   - Purpose: "Global UI state of the app's UI code only, such as the open navigation or the theme: one small store per concern, read with a selector; never server data, never state one component or route can hold, never in `packages/ui`"
   - Status: `planned`
4. New section "Forms" after "UI client state":
   - Choice: "TanStack Form 1 with Zod schemas, pinned when added"
   - Purpose: "Forms of the web UI, validated with the Zod schemas of the domain's `-core`"
   - Status: `planned`
5. New section "UI texts" after "Forms":
   - Choice: "Paraglide JS 3 with the inlang message format, messages per UI workspace, pinned when added; see `[ADR 0006](adr/0006-ui-texts-with-paraglide.md)`"
   - Purpose: "The English and German texts of the web UI, from one file per language"
   - Status: `planned`
6. New section "UI building blocks" after "UI styling and components":
   - Choice: "`radix-ui` and `tailwind-merge`, pinned when added"
   - Purpose: "Accessible primitives and class merging for the shadcn/ui components of `packages/ui`; no animation package and no icon set (design system: Motion, Icons)"
   - Status: `planned`
7. New section "Component catalog" after "UI building blocks":
   - Choice: "Own catalog page `demo/` in `packages/ui`, served by Bun's dev server; see `[ADR 0007](adr/0007-web-ui-with-bun-and-react-router.md)`"
   - Purpose: "Every component of `packages/ui` in all variants and states, both themes and the three devices; the page the drift check against `design/bundle.css` reads"
   - Status: `planned`
8. New section "UI unit tests" after "Component catalog":
   - Choice: "happy-dom through `@happy-dom/global-registrator` preloaded by `bun:test`, Testing Library (`@testing-library/react`, `@testing-library/dom`, `@testing-library/user-event`), pinned when added"
   - Purpose: "Tests of components and hooks by role and visible text"
   - Status: `planned`
9. Founding decisions: the row "React single-page app with Vite; Hono on Bun" becomes "React single-page app bundled by Bun; Hono on Bun", its Reason unchanged; the row "TanStack Router and Query" becomes "React Router and TanStack Query" — "Routing and a server-state cache without a framework server; see `[ADR 0007](adr/0007-web-ui-with-bun-and-react-router.md)`."
10. Founding decisions, a new row after it:
    - Decision: "Bun's bundler instead of Vite (change 050)"
    - Reason: "In the trials of change 050, Bun with React Router ran everything the web UI needs and was faster than Vite in every measurement; with TanStack Router Bun's dev server failed, and Storybook would have kept Vite, so React Router and an own catalog replace them. See `[ADR 0007](adr/0007-web-ui-with-bun-and-react-router.md)`."

## Appendix B: `docs/architecture.md`

A link inside a quote is written as plain Markdown, without the backticks.

- In the section `apps/web`, after the sentence that starts with "Responsibility:" (whatever its wording after change 048), a new sentence: "The English and German texts of the web UI are compiled by Paraglide JS; each workspace that renders text keeps its own messages (`[ADR 0006](adr/0006-ui-texts-with-paraglide.md)`)."
- The open point "- Which library carries the UI texts in German and English (future ADR)." is removed.

## Appendix C: `CLAUDE.md`

In the bullet of the section "Layout" that starts with "One root `tsconfig.json`", the clause "the web UI will be built with Vite." becomes "the web UI is bundled by Bun (`[ADR 0007](docs/adr/0007-web-ui-with-bun-and-react-router.md)`)." The link is written as plain Markdown, without the backticks.
