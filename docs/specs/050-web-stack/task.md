# Task 01: Choose the web UI stack, with a trial of Bun's bundler instead of Vite

**Origin:** minor-lane request (issue #50, https://github.com/lorenzh/pulk/issues/50), with the owner's decisions of 2026-11-29 in the issue
**Lane triage:** minor lane. Documentation only: rows of `docs/tech-stack.md` (rule 15), the section `apps/web` and one open point of `docs/architecture.md`, and a new ADR. No product code, no workspace, no installed dependency (packages are installed with the workspace that needs them), no workflow, no protocol, pairing, command approval or agent start, no trust boundary (rule 20). Vite stays (proposal P1), so no choice of `docs/tech-stack.md` is replaced; settling the open point "Which library carries the UI texts" needs an ADR under rule 14, so the change carries [ADR 0006](../../adr/0006-ui-texts-with-paraglide.md). Adding libraries under rule 13 needs no ADR.
**Path:** normal (minor lane, not fast). Two existing files change and one file is added.
**Status:** Specify (draft, not approved)
**Verify attempts:** 0 / 3
**Compiled against constitution ratified:** 2026-11-27, amended through K10 (`a25b236`)
**Complexity:** low. The text is copied verbatim from Appendix A and B of this contract; the research is done here. The main session rates it.
**Implement tier:** quick (Sonnet 5.5) · **Verify and task review tier:** standard (Opus 5.5; the one-task verifier row, low)
**Routes:**

- Cold spec challenge: native Agent tool / Anthropic / Opus 5.5 (`opus`) / inherited effort (standard tier, low row).
- Implement: Sonnet 5.5 (`sonnet`).
- One-task verifier: Opus 5.5 (`opus`).
- Branch review (rule 17): Opus 5.5 (`opus`), cold, after the verifier's commit.
- Main session: Opus 5.5.

**Fallbacks and limits:** Sonnet → Opus; Opus → Fable; Fable → Opus with the limitation recorded; then terminal failure. 3 task attempts, 3 branch cycles, 3 publication attempts; one packet repair and one unusable-output retry per task before the fallback route.
**Recovery:** a failed verify returns the task to a fresh implementer with the verifier's findings, up to 3 attempts; a `fix first` branch review starts a new branch cycle.
**Terminal failure:** the PR stays a draft marked incomplete, with the unmet checks listed; the main session records the state in `log.md` and reports to the owner.

## Goal

`docs/tech-stack.md` lists the web UI stack chosen from a trial: the bundler, the React Compiler, routing, server and client state, forms, UI texts, the shadcn/ui building blocks, Storybook and the UI unit tests, each with purpose and status; `docs/architecture.md` no longer has the open point on UI texts, which ADR 0006 settles; the trial's results and the rule-13 facts of every chosen package are recorded in this file.

## Current state at `a25b236`

Read by the main session on 2026-11-29:

1. **`docs/tech-stack.md`.**
   - Line 57: "React 19 single-page app, built with Vite, pinned when added" — "The web UI of `apps/web`" — `planned`.
   - Line 63: "TanStack Router, TanStack Query, pinned when added" — "Typed routing and a server-state cache in the web UI" — `planned`.
   - Line 69 (styling): "Tailwind v4, shadcn/ui theme, `hx-` components, Geist and Geist Mono, pinned when added". Change 049 (branch `049-code-conventions`, not approved) rewrites this row; this change leaves it alone.
   - Founding decisions: "React single-page app with Vite; Hono on Bun" and "TanStack Router and Query". "Replacing or removing a choice needs an ADR."
   - The frontmatter has 4 tags and 10 keywords; rule 18 allows at most 10 keywords, so the frontmatter stays.
2. **`docs/architecture.md`.**
   - Line 49: `apps/web` — "Responsibility: the React single-page app."
   - Line 207, open point: "Which library carries the UI texts in German and English (future ADR)."
   - Lines 202–204, open point: "Whether an RPC layer (tRPC or oRPC) replaces hand-written calls between the web UI and the hub, decided with the first change that builds API routes." The Hono RPC client (`hono/client`) of issue #50 falls under this point, so this change does not decide it (decision 8).
3. **Other documents that stay true.** `CLAUDE.md:32` ("the web UI will be built with Vite"), `docs/code-conventions.md` (UI texts come from the translation files for German and English), constitution section 1 (the web UI has a build step).
4. **Parallel changes.**
   - Change 048 (branch `origin/048-domain-packages`, not on `main`) adds `docs/adr/0005-cut-workspaces-by-domain.md`. `docs/adr/` on `main` ends with 0004, so this change takes 0006.
   - Change 049 edits the styling row of `docs/tech-stack.md`, the section `packages/ui` of `docs/architecture.md` and `biome.json`. Its proposed Biome rules touch this stack: `noDefaultExport` (Storybook's CSF stories, `.storybook/main.ts` and `vite.config.ts` use default exports) and `useFilenamingConvention` in kebab-case (TanStack Router file names such as `__root.tsx` and `$botId.tsx`; 049 observed that a camelCase `$param` fails). Change 049 or #34 needs overrides for these files; this change records the fact only.
5. **Advisory database access.** `gh api /advisories` is not available in this session (403, sessions are bound to their repositories). The facts below use the npm bulk advisory endpoint, which serves the GitHub Advisory Database, and `bun audit` in the trial projects.

## Trial

Run by the main session on 2026-11-29 in scratch folders outside the repository (removed afterwards), on Linux with 4 vCPU (Intel Xeon 2.1 GHz) and 15 GB RAM; Bun 1.4.4 (Bun 1.4.5 for one check), Node 22.23.5, Chromium of Playwright 1.63.0 headless. All installs with `bun add --exact`.

**The mini app** (the same `src/` in both builds): `index.html` with a module script `src/main.tsx`; React 19.3.1; TanStack Router 1.170.46 with file-based routes (`__root.tsx`, `index.tsx`, `about.tsx`); TanStack Query 5.108.4 (a query for a bot list); Zustand 5.1.0 (one store, the open navigation); Tailwind 4.3.5 with an `@theme` colour; shadcn/ui Button and Dialog (from `radix-ui` 1.8.1, `class-variance-authority` 0.7.1, `clsx` 2.1.1, `tailwind-merge` 3.7.1); Paraglide JS 3.2.2 with two locales; a `Counter` component with state for the hot-reload test; the React Compiler (`babel-plugin-react-compiler` 1.0.0 with `@babel/core` 8.1.4).

**Build A, Bun.**

- Dev server `bun ./index.html` with `bunfig.toml` `[serve.static] plugins = ["bun-plugin-tailwind", "./react-compiler-plugin.ts"]`.
- Production build `Bun.build({ entrypoints: ["./index.html"], minify: true, splitting: true, plugins: [tailwind, reactCompiler], define: { "process.env.NODE_ENV": '"production"' } })`; plugins work only through the JS API, not the `bun build` CLI (Bun documentation).
- The React Compiler runs through a 20-line Bun plugin: `onLoad` for `src/**/*.tsx` calls `transformAsync` of `@babel/core` with `parserOpts.plugins: ["typescript", "jsx"]` and `babel-plugin-react-compiler`, and returns the result with `loader: "tsx"`, so Bun strips the types and applies JSX and React Fast Refresh afterwards. A second variant calls `transform` of `oxc-transform-react` 0.158.0, a Rust port of the compiler, with `jsx: "preserve"`, without Babel.
- Routes and messages are generated by two separate steps: `tsr generate` (`@tanstack/router-cli` 1.168.1; `tsr watch` in development) and `paraglide-js compile` (`--watch` in development).

**Build B, Vite.** Vite 8.4.0 (Rolldown 1.3.4) with `@vitejs/plugin-react` 6.3.0, `@tailwindcss/vite` 4.3.5, `tanstackRouter({ target: "react", autoCodeSplitting: false })` from `@tanstack/router-plugin` 1.170.0 and `paraglideVitePlugin` from `@inlang/paraglide-js`. Three compiler variants: `@rolldown/plugin-babel` 0.3.2 with `reactCompilerPreset()` (the way the plugin's README documents), a local Vite plugin with `enforce: "pre"` that calls `@babel/core` like the Bun plugin, and `react({ compiler: true })` with `oxc-transform-react` 0.156.0 (the plugin's peer range is `>=0.152.0 <0.157.0`). Vite runs on Node through its bin, or on Bun with `bun --bun`.

**Measurements.** Dev numbers come from a Playwright script that starts the server, polls `/` until HTTP 200, opens the page and waits for the bot list (first render), reloads it (warm reload), clicks the counter twice, sets `window.__marker`, then edits the label in `Counter.tsx` five times and waits for the new text; "state kept" means the counter still shows 2 and the marker is still set (no full reload). The "new class" step adds `text-[rgb(1,2,3)]` to the label and waits for the computed colour. Build times are wall times, median of 5. Sizes are bytes of the minified output, gzip `-9`.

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
2. **Route files.** Bun's React Fast Refresh treats a route file, which exports `Route`, as no refresh boundary: every edit of a route file reloads the page. The TanStack Router plugin, which exists for Vite, Webpack, Rspack and esbuild but not for Bun, hot-updates it.
3. **Tailwind on Bun.** `bun-plugin-tailwind` 0.1.2 fails rule 13 (first release 2025-01-21, last release 2025-10-09), carries its own Tailwind 4.1.14, and scans the source of every bundled module, `node_modules` included, so the CSS grows from 10 to 38 KB unless `source(none)` limits it.
4. **Extra steps on Bun.** Route generation and message compilation run as two watchers next to the dev server; Vite runs both as plugins.
5. **Speed.** Bun builds 2.5 times faster (708 against 1,759 ms) and shows the first page about twice as fast; hot reload is equal within noise.
6. **The React Compiler works in both**, in development and production, and React Fast Refresh keeps state with it. Without Babel only `oxc-transform-react` exists, which fails rule 13 (first release 2026-08-04) and is marked experimental.
7. **Vite on Bun.** `bun --bun vite` and `bun --bun vite build` worked (dev server, hot reload with state kept, build); `vite` itself declares Node `^20.19.0 || >=22.12.0`.
8. **Paraglide JS.** The project template of `paraglide-js init` (`dist/cli/defaults.js`) lists `modules` as URLs on `cdn.jsdelivr.net` (`@inlang/plugin-message-format@4.5.0` and `@inlang/plugin-m-function-matcher@2.3.0`); the inlang SDK fetches each URL with `fetch` when it loads the project, through a cache (here the host was blocked). A path to the installed package, `"./node_modules/@inlang/plugin-message-format/dist/index.js"` (relative to the project folder that holds `project.inlang`), works in the CLI and in the Vite plugin. The compiled output imports nothing, so both inlang packages are development dependencies.
9. **TypeScript 7.0.2** typechecks the app (exit 0) once `*.css` imports have a declaration (`vite/client` types or a `declare module "*.css"`).
10. **Unit tests.** `bun:test` with `@happy-dom/global-registrator` 21.0.4 preloaded and Testing Library (`@testing-library/react` 16.3.3, `@testing-library/user-event` 14.6.13) rendered the Paraglide-backed `Counter`, clicked it and passed (1 pass).

**Storybook** for a folder shaped like `packages/ui` (React, the Button, `src/styles.css` with Tailwind, one story file with two stories):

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

## Rule 13 facts

Read on 2026-11-29 from the npm registry (package documents), its search API (weekly downloads) and its bulk advisory endpoint (GitHub Advisory Database) for the chosen version. The bulk endpoint returned no advisory for any version below (checked against `lodash` 4.17.15 and `vite` 5.0.0, which it reports). None of the packages has a `preinstall`, `install` or `postinstall` script.

| Package                         | Use                                    | First release | License    | Weekly downloads | Last release | Version to pin | Passes |
| ------------------------------- | -------------------------------------- | ------------- | ---------- | ---------------- | ------------ | -------------- | ------ |
| `react`                         | web, ui                                | 2011-10-26    | MIT        | 255,226,541      | 2026-11-26   | 19.3.1         | yes    |
| `react-dom`                     | web, ui                                | 2014-05-06    | MIT        | 238,756,890      | 2026-11-26   | 19.3.1         | yes    |
| `@tanstack/react-router`        | web                                    | 2022-10-17    | MIT        | 28,085,196       | 2026-10-22   | 1.170.46       | yes    |
| `@tanstack/router-plugin`       | web, dev                               | 2024-06-19    | MIT        | 22,392,384       | 2026-11-28   | 1.170.0        | yes    |
| `@tanstack/react-query`         | web                                    | 2022-07-19    | MIT        | 83,693,333       | 2026-11-23   | 5.108.4        | yes    |
| `zustand`                       | web                                    | 2019-04-09    | MIT        | 89,266,000       | 2026-11-06   | 5.1.0          | yes    |
| `@tanstack/react-form`          | web (Q1 A)                             | 2023-04-25    | MIT        | 6,269,761        | 2026-11-26   | 1.33.6         | yes    |
| `react-hook-form`               | web (Q1 B)                             | 2019-03-20    | MIT        | 61,530,203       | 2026-11-11   | 7.92.0         | yes    |
| `@hookform/resolvers`           | web (Q1 B)                             | 2020-05-20    | MIT        | 50,447,512       | 2026-11-24   | 7.0.9          | yes    |
| `@inlang/paraglide-js`          | web, dev (Q2 A)                        | 2023-10-16    | MIT        | 1,360,881        | 2026-11-10   | 3.2.2          | yes    |
| `@inlang/plugin-message-format` | web, dev (Q2 A)                        | 2023-10-16    | MIT        | 627,306          | 2026-11-24   | 4.6.2          | yes    |
| `i18next`                       | web (Q2 B)                             | 2012-01-03    | MIT        | 35,710,145       | 2026-11-27   | 27.2.10        | yes    |
| `react-i18next`                 | web (Q2 B)                             | 2015-12-12    | MIT        | 26,487,516       | 2026-11-19   | 18.0.3         | yes    |
| `radix-ui`                      | ui                                     | 2022-08-01    | MIT        | 26,162,369       | 2026-10-14   | 1.8.1          | yes    |
| `tailwind-merge`                | ui                                     | 2021-07-18    | MIT        | 107,854,123      | 2026-11-20   | 3.7.1          | yes    |
| `tailwindcss`                   | web, ui, dev                           | 2017-10-06    | MIT        | 174,803,994      | 2026-11-25   | 4.3.5          | yes    |
| `@tailwindcss/vite`             | web, ui, dev                           | 2024-02-02    | MIT        | 65,655,924       | 2026-11-25   | 4.3.5          | yes    |
| `vite`                          | web, ui, dev                           | 2020-04-21    | MIT        | 268,027,757      | 2026-11-26   | 8.4.0          | yes    |
| `@vitejs/plugin-react`          | web, dev                               | 2021-09-20    | MIT        | 131,425,503      | 2026-11-09   | 6.3.0          | yes    |
| `babel-plugin-react-compiler`   | web, dev                               | 2024-03-20    | MIT        | 28,183,461       | 2026-05-08   | 1.0.0          | Q3     |
| `@babel/core`                   | web, dev                               | 2017-10-30    | MIT        | 249,599,787      | 2026-11-27   | 8.1.4          | yes    |
| `storybook`                     | ui, dev                                | 2016-04-04    | MIT        | 35,424,612       | 2026-11-26   | 10.6.9         | yes    |
| `@storybook/react-vite`         | ui, dev                                | 2022-08-25    | MIT        | 25,844,129       | 2026-11-26   | 10.6.9         | yes    |
| `@happy-dom/global-registrator` | web, ui, dev                           | 2021-04-28    | MIT        | 5,977,430        | 2026-10-20   | 21.0.4         | yes    |
| `@testing-library/react`        | web, ui, dev                           | 2019-05-30    | MIT        | 93,144,275       | 2026-08-27   | 16.3.3         | yes    |
| `@testing-library/dom`          | web, ui, dev                           | 2019-05-30    | MIT        | 115,636,125      | 2026-09-13   | 10.4.2         | yes    |
| `@testing-library/user-event`   | web, ui, dev                           | 2019-06-06    | MIT        | 86,549,337       | 2026-11-18   | 14.6.13        | yes    |
| `@types/react`                  | web, ui, dev                           | 2016-05-17    | MIT        | 231,818,902      | 2026-11-25   | 19.3.3         | yes    |
| `@types/react-dom`              | web, ui, dev                           | 2016-05-17    | MIT        | 194,713,797      | 2026-09-09   | 19.3.0         | yes    |
| `hono` (`hono/client`)          | not chosen here (decision 8)           | 2021-12-14    | MIT        | 105,997,933      | 2026-11-26   | 4.13.23        | yes    |
| `@playwright/test`              | not chosen here (Playwright is listed) | 2020-09-24    | Apache-2.0 | 131,391,584      | 2026-11-29   | 1.65.1         | yes    |

"Last release" counts every published version, prereleases included. `babel-plugin-react-compiler`: its last stable release, 1.0.0, is from 2025-10-07 (13.7 months); the React team published experimental builds until `0.0.0-experimental-a1856f3-20260507` (2026-05-08) (question Q3). `react` and `react-dom` 19.3.1 are from 2026-10-14; the last release counted is a canary. "Use": web = `apps/web`, ui = `packages/ui`, dev = development dependency.

**Packages that fail, with the alternative:**

| Package                    | Fails                                                                      | Alternative                                                                                                                    |
| -------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `bun-plugin-tailwind`      | first release 2025-01-21; last release 2025-10-09                          | not needed with Vite (`@tailwindcss/vite`)                                                                                     |
| `@rolldown/plugin-babel`   | first release 2026-02-26                                                   | a local Vite plugin calling `@babel/core` (P2), measured in the trial                                                          |
| `oxc-transform-react`      | first release 2026-08-04; experimental                                     | Babel; revisit when it is two years old                                                                                        |
| `class-variance-authority` | last release 2024-11-26 (Apache-2.0, 78.9 million weekly)                  | typed variant maps (`satisfies Record<Variant, string>`) and `tailwind-merge`, or an exception (Q4)                            |
| `clsx`                     | last release 2024-04-23 (MIT, 161.9 million weekly)                        | `twMerge` of `tailwind-merge` accepts strings, arrays and falsy values; or an exception (Q4)                                   |
| `tw-animate-css`           | first release 2025-03-10                                                   | none needed: `docs/design-system.md` (Motion) moves only state marks, the loader and the navigation, so dialogs do not animate |
| `lucide-react`             | passes, but `docs/design-system.md` (Icons) forbids a third-party icon set | the 28 own icons of the design system                                                                                          |
| `glob` 14.0.6 (override)   | transitive only; license BlueOak-1.0.0, like the 13.x it replaces          | rule 13 applies to direct dependencies; the override only raises the version Storybook already pulls in                        |

## Open pairs

**Q1, forms: TanStack Form or React Hook Form, each with Zod.**

| TanStack Form 1.33.6 (A, recommended)                                                                                                                 | React Hook Form 7.92.0 with `@hookform/resolvers` 7.0.9 (B)                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| + Takes a Zod 4 schema directly (Standard Schema): one package.                                                                                       | + The most used form library (61.5 million weekly downloads), many examples; shadcn/ui's older Form component builds on it.                                                                                                                                                   |
| + Field names and values are typed from `defaultValues`; same family and style as TanStack Router and Query.                                          | + Uncontrolled inputs, few re-renders; smaller (+14.3 KB gzip over Zod in the trial).                                                                                                                                                                                         |
| + No entry in the React Compiler's list of incompatible libraries.                                                                                    | − `babel-plugin-react-compiler` 1.0.0 lists it as known-incompatible: "React Hook Form's `useForm()` API returns a `watch()` function which cannot be memoized safely." Components that use `watch` are not optimised; the rule would be "use `useWatch`", checked in review. |
| − Render-prop fields (`<form.Field>{(field) => …}</form.Field>`) are more verbose; larger (+19.1 KB gzip over Zod); fewer users (6.3 million weekly). | − Two packages (the Zod resolver is separate).                                                                                                                                                                                                                                |

**Q2, UI texts: Paraglide JS or i18next.** The answer settles the open point of `docs/architecture.md` and decides ADR 0006.

| Paraglide JS 3.2.2 (A, recommended)                                                                                                                       | i18next 27.2.10 with react-i18next 18.0.3 (B)                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| + Messages compile to typed functions: a wrong key or a missing parameter fails `bun run typecheck`; only used messages ship (+3.7 KB gzip in the trial). | + The most used library (35.7 million weekly), plurals, context and formatting built in, lazy loading by namespace. |
| + No provider or hook; plain function calls, which the React Compiler handles.                                                                            | + Language switch without reload (`useTranslation` re-renders).                                                     |
| + Development dependency only; the generated code imports nothing.                                                                                        | − Keys are strings; typed keys need a `CustomTypeOptions` declaration.                                              |
| − `setLocale()` reloads the page by default; the escape hatch `{ reload: false }` is documented as narrow.                                                | − +18.6 KB gzip runtime in the trial; an `init` call and a provider.                                                |
| − Plurals are variants of the inlang message format (not tried in the trial); fewer users (1.36 million weekly).                                          |                                                                                                                     |
| − `paraglide-js init` points its plugins at CDN URLs that the compiler fetches; the setting must name the installed package (P7).                         |                                                                                                                     |

## In one minute

- Probelauf mit derselben Mini-App (React 19, TanStack Router und Query, Zustand, Tailwind v4, shadcn Button und Dialog, React Compiler, Paraglide) einmal mit Bun, einmal mit Vite 8. Zahlen im Abschnitt Trial.
- Bun ist schneller (Build 0,7 s statt 1,8 s, erste Seite 1,1 s statt 2,2 s), aber nicht alles funktioniert: Der Bun-Dev-Server bricht mit dem aktuellen TanStack Router ab (Importzyklus, den Buns Hot-Reload-Format nicht auflöst), Änderungen an Routen-Dateien laden die Seite neu und verlieren den Zustand, und `bun-plugin-tailwind` fällt durch Regel 13 und bringt sein eigenes Tailwind 4.1.14 mit.
- Deshalb Vorschlag: Vite bleibt (kein ADR für den Bundler nötig). Der React Compiler läuft in beiden; bei Vite über ein kleines eigenes Plugin mit `@babel/core`, weil das dokumentierte `@rolldown/plugin-babel` zu jung ist.
- Storybook nutzt den Vite-Builder (für Bun gibt es keinen), läuft auf Node und braucht für ein grünes `bun audit` ein Override `glob` 14.0.6.
- Zustand nur für globalen UI-Zustand in der App, ein kleiner Store pro Anliegen, nie Serverdaten, nie in `packages/ui`.
- Deine Wahl: Q1 Formulare (Empfehlung TanStack Form, React Hook Form gilt beim Compiler als inkompatibel), Q2 Texte (Empfehlung Paraglide, ADR 0006 schließt den offenen Punkt der Architektur), Q3 ob die experimentellen Releases des React Compilers als „Release in 12 Monaten" zählen, Q4 `class-variance-authority` und `clsx` ersetzen (Empfehlung) oder Ausnahme.
- Neue Zeilen in `docs/tech-stack.md` (Appendix A); installiert wird erst mit `packages/ui` (#34) und `apps/web`.

## Minor-lane approval contract

**Resolved decisions:**

| #   | Question                        | Answer                                                                                                                                                                                    | Source                                                                                  | Acceptance impact |
| --- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------- |
| 1   | Scope                           | Choose the web UI stack by a trial; record the rule-13 facts; update `docs/tech-stack.md`                                                                                                 | issue #50                                                                               | criteria 1–4      |
| 2   | Client state                    | Zustand, kept to the few global UI states; server state stays in TanStack Query                                                                                                           | owner decision 2026-11-29 ("Ich hätte gerne Zustand"), issue #50                        | criterion 2       |
| 3   | Component workshop              | Storybook for the design-system components of `packages/ui`                                                                                                                               | owner decision 2026-11-29 ("Storybook macht Sinn um die design system Komponenten")     | criterion 2       |
| 4   | Bundler rule                    | Bun's bundler instead of Vite only if everything works; otherwise Vite, naming what failed                                                                                                | owner decision 2026-11-29 ("Würde auf Vite verzichten, wenn das alles so funktioniert") | criteria 1, 2     |
| 5   | Styling                         | Tailwind v4 and shadcn/ui; the styling row belongs to change 049                                                                                                                          | issue #49                                                                               | criterion 5       |
| 6   | Installation                    | Nothing is installed here; each package is installed, pinned exactly and re-checked under rule 13 by the change that creates its workspace (#34 `packages/ui`, `apps/web` later)          | issue #50, proposal 5; rule 13                                                          | criterion 5       |
| 7   | Tests                           | No unit test: a documentation change; executable observations                                                                                                                             | rule 9, rule 19                                                                         | criteria 1–7      |
| 8   | Hono RPC client (`hono/client`) | Not decided here: it is an RPC layer between web UI and hub, an open point of `docs/architecture.md` decided with the first change that builds API routes. Its rule-13 facts are recorded | `docs/architecture.md` lines 202–204                                                    | criterion 3       |

**Author proposals, confirmed by Spec approval:**

| #   | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | **Bundler: Vite stays.** The trial fails decision 4 on three points: the Bun dev server does not run the app with the current TanStack Router (finding 1), it reloads the page on every route-file edit (finding 2), and its Tailwind plugin fails rule 13 and lags Tailwind (finding 3). `apps/web` builds with Vite 8 and `@vitejs/plugin-react`, run with `bun --bun vite` and `bun --bun vite build` (finding 7), so the app needs no Node. No ADR: no choice of `docs/tech-stack.md` is replaced. The founding decisions get a row with the reason (Appendix A). Rejected alternative: Bun with workarounds (router pinned at 1.170.18, full reloads on route edits, an exception for `bun-plugin-tailwind`, Vite kept for Storybook anyway). Revisit when Bun's dev server runs the current router with hot reload and a Tailwind plugin for Bun passes rule 13. |
| P2  | **React Compiler:** `babel-plugin-react-compiler` 1.0.0 with `@babel/core` 8.1.4, run by a local Vite plugin of about 20 lines (`enforce: "pre"`, `transformAsync` with `parserOpts.plugins: ["typescript", "jsx"]`) on the `.tsx` files of `apps/web/src` and `packages/*/src`, before `@vitejs/plugin-react`. Rejected: `@rolldown/plugin-babel` (fails rule 13, first release 2026-02-26) and `react({ compiler: true })` with `oxc-transform-react` (fails rule 13, experimental, peer range behind the latest release).                                                                                                                                                                                                                                                                                                                                           |
| P3  | **Storybook:** `storybook` 10.6.9 and `@storybook/react-vite` 10.6.9 (builder Vite), development dependencies of `packages/ui` only, with `vite`, `@vitejs/plugin-react`, `tailwindcss` and `@tailwindcss/vite` at the versions of P5. Configuration as in the trial: `viteFinal` adds `@tailwindcss/vite` and `optimizeDeps.include: ["react"]`. It runs on Node (its bin's shebang; the dev server fails under `bun --bun`), so Node 20.19 or later, or 22.12 or later, is a development requirement of `packages/ui` (the range `vite` declares). The root `package.json` gets `"overrides": { "glob": "14.0.6" }` with the first Storybook install, so `bun audit` stays green; the override is removed when Storybook's dependency allows a patched `glob`. Storybook 11 is raised in a change of its own.                                                        |
| P4  | **Zustand, where:** only for global UI state of the app's UI code (`apps/web`, or the UI workspaces that #48 introduces): state that several distant components share and that is not server data, such as the open navigation, the theme or the device. One small store per concern, in its own file `use-<concern>-store.ts`, read with a selector (`useNavigationStore((s) => s.open)`). Never server data (TanStack Query owns it), never state that one component or one route can hold (`useState`, search parameters), never in `packages/ui` (presentational, issue #49) and never in hub or daemon.                                                                                                                                                                                                                                                           |
| P5  | **Versions to pin when installed** (exact, rule 13): the "Version to pin" column of Rule 13 facts for the answers of Q1 and Q2. A newer version at install time is re-checked under rule 13 by that change.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| P6  | **shadcn/ui building blocks:** `radix-ui` 1.8.1 and `tailwind-merge` 3.7.1 in `packages/ui`. No `tw-animate-css` (design system Motion), no icon set (design system Icons), and per Q4 no `class-variance-authority` and `clsx`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| P7  | **Paraglide setup** (if Q2 = A): `project.inlang/settings.json` names `./node_modules/@inlang/plugin-message-format/dist/index.js` in `modules`, never a URL; the compiled folder is generated and not committed; `@inlang/paraglide-js` and `@inlang/plugin-message-format` are development dependencies.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| P8  | **`docs/tech-stack.md`:** the rows of Appendix A, in the answers' variant. The styling row (line 69) and the frontmatter stay.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| P9  | **`docs/architecture.md`:** line 49 becomes "Responsibility: the React single-page app. Its English and German texts are compiled by Paraglide JS (`[ADR 0006](adr/0006-ui-texts-with-paraglide.md)`)." (with Q2 = B: "… are carried by i18next (`[ADR 0006](adr/0006-ui-texts-with-i18next.md)`)."); line 207, the open point on UI texts, is removed. The other open points stay.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| P10 | **ADR 0006** as in this change (`docs/adr/0006-ui-texts-with-paraglide.md`), status `accepted` at Spec approval; with Q2 = B it is rewritten before approval as `0006-ui-texts-with-i18next.md`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| P11 | **Follow-ups on GitHub after approval** (main session, at delivery): a comment on #34 and on #49 that names the chosen libraries and links the approved rows of `docs/tech-stack.md` (issue #50, acceptance criterion 4), with the Storybook configuration of P3, the `glob` override and the Biome overrides of Current state 4 for #34.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

**Open questions:**

- **Q1 — Forms.** (A, recommended) TanStack Form with Zod: one package, typed fields, no conflict with the React Compiler. (B) React Hook Form with `@hookform/resolvers` and Zod: more users and smaller, but the React Compiler lists `useForm().watch` as incompatible. See Open pairs.
- **Q2 — UI texts.** (A, recommended) Paraglide JS: typed messages checked by the typecheck, smallest runtime, but a language switch reloads the page. (B) i18next with react-i18next: most used, switch without reload, larger, string keys. The answer decides ADR 0006 and P9.
- **Q3 — `babel-plugin-react-compiler` and "a release within the last twelve months".** Its last stable release, 1.0.0, is 13.7 months old; experimental builds of the same package were published until 2026-05-08. (A, recommended) Count the experimental builds as releases, as rule 13 says "a release"; the package passes. (B) Count only stable releases; then the Spec approver grants an exception for 1.0.0, recorded here.
- **Q4 — `class-variance-authority` and `clsx`.** Both fail "a release within the last twelve months" (2024-11-26, 2024-04-23). (A, recommended) Do without: variants as typed maps (issue #49 asks for typed variant props anyway) and `twMerge` for joining classes; no exception. (B) Grant an exception for both, so shadcn/ui components can be copied unchanged.

**New policy answers and permanence:** P1 to P10 are permanent project documentation once approved (rule 15, rule 14 for ADR 0006). P4 is a usage rule for Zustand recorded in the purpose of its `docs/tech-stack.md` row. An exception under Q3 B or Q4 B is recorded in this file with the approver and the date. No constitution amendment.

**Execution agreement:**

- **Inherited policy:** `docs/CONSTITUTION.md` at `a25b236`, sections 3 to 7. Notably:
  - rule 9: documentation, so executable observations replace tests;
  - rule 12: documentation is the final criterion;
  - rule 13: nothing is installed by this change; the facts are recorded here;
  - rule 14: ADR 0006 for the open point; none for the bundler (Vite stays);
  - rule 17: the branch review follows `lorenzh:reviewing-changes`, saved as `review.md`;
  - rule 18: frontmatter of ADR 0006 with 4 tags and 9 keywords; the frontmatter of the two edited documents stays;
  - rule 20: no trust boundary is touched.
- **Surface and limitation:** native Agent tool, Anthropic models only, separate contexts.
- **Unexpected decisions:** a change to the styling row, to `CLAUDE.md`, to `docs/code-conventions.md`, to `package.json` or `bun.lock`, or to any file outside the list is not yours to decide: ask and wait.
- **ADR number:** 0006 assumes change 048 merges first with ADR 0005. If this change merges first, the main session renames the ADR to 0005 and its links before the merge and records it as an execution decision; if 048 lands first, nothing changes.
- **Overlap:** change 049 edits `docs/tech-stack.md` (styling row) and `docs/architecture.md` (section `packages/ui`); change 048 may rename workspaces in `docs/architecture.md`. Whichever change merges second merges `main` into its branch and keeps both edits.
- **Required human gate:** Spec approval by Lorenz Hilpert, with answers to Q1 to Q4.
- **Publication:**
  - A draft PR with `Closes #50` from `050-web-stack`.
  - The verifier commits; a cold branch review follows (rule 17). The main session marks the PR ready after the local gates and the review (K7), then observes CI.
  - The agent does not merge unless the owner asks.
- **Limits:** 3 attempts, 3 branch cycles, 3 publication attempts.

**Cold spec verdict:** pending
**Gate state:** pending (Specify draft)
**Presented version:** —
**Publication evidence:** —
**Approved by:** —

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
| Contract           | Never write a local path into a repository file. Install nothing. The text of Appendix A and B is copied verbatim in the variant of the answers to Q1 and Q2. Anything beyond the listed files is not yours to decide: stop and report.                                              |

## Files to read

- `docs/tech-stack.md`, `docs/architecture.md` (section `apps/web`, Open points), `docs/adr/README.md`, `docs/adr/0006-ui-texts-with-paraglide.md`
- This file: Appendix A and B, P8 to P10

## Files this task may change

- `docs/tech-stack.md`
- `docs/architecture.md`
- `docs/adr/0006-ui-texts-with-paraglide.md` (only the status line, set at Spec approval, or the rewrite of P10)

**Out of bounds:** everything else, including the styling row of `docs/tech-stack.md`, `CLAUDE.md`, `docs/code-conventions.md`, `package.json`, `bun.lock`, `biome.json`, `.github/` and the workspaces. **Workspace:** the repository root; do not commit.

## Acceptance criteria

`BASE` is `$(git merge-base HEAD origin/main)`.

1. **Trial and facts recorded.** This file's sections Trial and Rule 13 facts hold, for both bundlers, the rows dev server with the current router, start, first render, hot reload, route-file edit, production build time, JavaScript and CSS size, Tailwind version and React Compiler output, and a dated fact row for every package named in `docs/tech-stack.md` by this change (`grep -c` of each package name in this file is at least 1). Checked at Spec approval and by the verifier.
2. **Tech stack.** Each Choice cell of Appendix A, in the answers' variant, occurs verbatim in `docs/tech-stack.md` (`grep -F` exits 0 for each), and so does the founding-decision row; `git diff -w BASE -- docs/tech-stack.md` touches only the tables named in Appendix A and the new sections (Biome re-aligns their header and separator rows); the styling row and the frontmatter are byte-identical to `BASE` (`git diff BASE -- docs/tech-stack.md | grep -c "shadcn/ui theme"` is 0).
3. **Architecture.** `grep -n "Which library carries the UI texts" docs/architecture.md` exits 1; line 49's paragraph reads as P9 in the answer's variant; `grep -n "tRPC or oRPC" docs/architecture.md` still finds the RPC open point; `git diff -w BASE -- docs/architecture.md` has hunks only for these two places.
4. **ADR.** `docs/adr/0006-ui-texts-with-*.md` exists with status `accepted`, 3 to 6 tags and 5 to 10 keywords in its frontmatter, and its Decision matches the answer to Q2.
5. **Scope.** `git diff --name-only BASE -- . ':!docs/specs/050-web-stack'` lists only files from "Files this task may change"; `git diff BASE -- package.json bun.lock` is empty; `ls apps/web packages/ui` fails (no workspace was created).
6. **Links and privacy.** Every relative link in the changed Markdown files resolves (each path exists relative to its file, each `#anchor` matches a heading); `git diff BASE -- . ':!docs/specs/050-web-stack' | grep -nE "/home/|/root/|/tmp/|/Users/"` exits 1, and so does `grep -rnE "(/home|/root|/tmp|/Users)/[a-z]" docs/specs/050-web-stack`.
7. **Gates.** `bun run fix` leaves `git diff` unchanged; `bun run check`, `bun run typecheck`, `bun test` and `./node_modules/.bin/lefthook run pre-push --force` exit 0.
8. **Delivery.** After the PR is marked ready (K7), the job `ci` of its head commit is `success`; the comments of P11 exist on #34 and #49 (`gh api repos/lorenzh/pulk/issues/34/comments` and `…/49/comments` contain `docs/tech-stack.md`). Observed by delivery.

## Baseline commands for this surface

**Captured at:** `a25b236`, before Spec approval: see `log.md`, row "Baseline".

## On success

The verifier writes the Verify log, Task review and Outcome, and the log row, and commits the files of the task, this task file, `log.md` and `review.md`. The branch review appends its report to `review.md`. The main session delivers.

- **Message:** `050-web-stack task 01: Record the web UI stack in the tech stack`

## Appendix A: rows of `docs/tech-stack.md`

Each row is Choice — Purpose — Status. Table header and separator rows as in the file; Biome aligns them. A link inside a quote is given in backticks and is written as plain Markdown, without the backticks; its path is relative to `docs/`.

1. Section "Web UI", the row of line 57 becomes:
   - Choice: "React 19 single-page app with the React Compiler (`babel-plugin-react-compiler` with `@babel/core` in a local Vite plugin), built with Vite 8 and `@vitejs/plugin-react`, run with `bun --bun vite`, pinned when added"
   - Purpose: "The web UI of `apps/web`; Tailwind through `@tailwindcss/vite`"
   - Status: `planned`
2. Section "UI routing and server state", the row of line 63 becomes:
   - Choice: "TanStack Router 1 with file-based routes (`@tanstack/router-plugin`), TanStack Query 5, pinned when added"
   - Purpose: "Typed routing and a server-state cache in the web UI; server data lives only in TanStack Query"
   - Status: `planned`
3. New section "UI client state" after "UI routing and server state":
   - Choice: "Zustand 5, pinned when added"
   - Purpose: "Global UI state of the app's UI code only, such as the open navigation or the theme: one small store per concern, read with a selector; never server data, never state one component or route can hold, never in `packages/ui`"
   - Status: `planned`
4. New section "Forms" after "UI client state":
   - Q1 = A: Choice "TanStack Form 1 with Zod schemas, pinned when added"; Q1 = B: Choice "React Hook Form 7 with `@hookform/resolvers` and Zod schemas, pinned when added; `useWatch` instead of `watch` (React Compiler)"
   - Purpose: "Forms of the web UI, validated with the Zod schemas of the API"
   - Status: `planned`
5. New section "UI texts" after "Forms":
   - Q2 = A: Choice "Paraglide JS 3 with the inlang message format, pinned when added; see `[ADR 0006](adr/0006-ui-texts-with-paraglide.md)`"; Q2 = B: Choice "i18next with react-i18next, pinned when added; see `[ADR 0006](adr/0006-ui-texts-with-i18next.md)`"
   - Purpose: "The English and German texts of the web UI, from one file per language"
   - Status: `planned`
6. New section "UI building blocks" after "UI styling and components":
   - Choice (Q4 = A): "`radix-ui` and `tailwind-merge`, pinned when added"; (Q4 = B): "`radix-ui`, `tailwind-merge`, `class-variance-authority` and `clsx`, pinned when added (rule-13 exception of change 050)"
   - Purpose: "Accessible primitives and class merging for the shadcn/ui components of `packages/ui`; no animation package and no icon set (design system: Motion, Icons)"
   - Status: `planned`
7. New section "Component workshop" after "UI building blocks":
   - Choice: "Storybook 10 with the Vite builder (`@storybook/react-vite`), pinned when added"
   - Purpose: "Development tool of `packages/ui`: the design-system components as stories; runs on Node"
   - Status: `planned`
8. New section "UI unit tests" after "Component workshop":
   - Choice: "happy-dom through `@happy-dom/global-registrator` preloaded by `bun:test`, Testing Library (`@testing-library/react`, `@testing-library/dom`, `@testing-library/user-event`), pinned when added"
   - Purpose: "Tests of components and hooks by role and visible text"
   - Status: `planned`
9. Founding decisions, a row after "TanStack Router and Query":
   - Decision: "Vite, not Bun's bundler, for the web UI (change 050)"
   - Reason: "In the trial of change 050, Bun's dev server did not run the app with the current TanStack Router, reloaded the page on every route edit, and needed a Tailwind plugin that fails rule 13; Vite ran all of it. Bun built 2.5 times faster, which does not outweigh this."

## Appendix B: `docs/architecture.md`

A link inside a quote is written as plain Markdown, without the backticks.

- Line 49, Q2 = A: "Responsibility: the React single-page app. Its English and German texts are compiled by Paraglide JS (`[ADR 0006](adr/0006-ui-texts-with-paraglide.md)`)."
- Line 49, Q2 = B: "Responsibility: the React single-page app. Its English and German texts are carried by i18next (`[ADR 0006](adr/0006-ui-texts-with-i18next.md)`)."
- Line 207, "- Which library carries the UI texts in German and English (future ADR).", is removed.
