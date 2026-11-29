---

title: "0006 UI texts with Paraglide JS"
description: "The English and German texts of the web UI are compiled by Paraglide JS into typed message functions, each UI workspace keeps its own messages, and a compile step runs before the typecheck; this settles the open point of docs/architecture.md."
tags: ["adr", "architecture", "web-ui", "i18n"]
keywords: ["paraglide", "i18n", "translation", "german", "english", "message functions", "inlang", "i18next", "ui texts"]
---

# 0006. UI texts with Paraglide JS

## Status

proposed

One of `proposed`, `accepted` or `superseded by NNNN`. Spec approval of change 050 sets it to `accepted`. If the Spec approver answers question Q2 of change 050 with i18next, this file is rewritten before approval with i18next as the decision and Paraglide JS as the alternative.

## Date

2026-11-29

## Context

The web UI is in English and German, English is the default (`CLAUDE.md`), and component code contains no user-visible text: every text comes from the translation files (`docs/code-conventions.md`, UI texts). `docs/architecture.md` lists as an open point "Which library carries the UI texts in German and English (future ADR)". Rule 14 of the constitution requires an ADR to settle an open point of `docs/architecture.md`.

Change 048 (ADR 0005, cut workspaces by domain) splits the web side into `<domain>-ui` packages that import neither an app nor each other, around `packages/ui` and `packages/web-kit`. Texts therefore cannot live in `apps/web` alone. `bun run typecheck` runs `tsc` in the `pre-push` hook and in CI without a bundler, so it must find generated message code on its own.

Change 050 compared two libraries that pass rule 13 on 2026-11-29: Paraglide JS 3.2.2 and i18next 27.2.10 with react-i18next 18.0.3. In its trials, the same React 19 component with two messages in two languages, built with Bun 1.4.4 and minified, weighed 69,128 bytes gzip with Paraglide JS and 84,044 bytes with i18next, against 65,430 bytes without either. Two Paraglide outputs in one page switched language together, and the second added 1,077 bytes gzip. Compiling twice gave byte-identical output (24 files, 159 KB per workspace, of which `runtime.js` is 87 KB before bundling).

## Decision

- Paraglide JS compiles the texts of the web UI into typed message functions (`m.bot_list_title()`); a missing key or a missing parameter is a type error.
- **Where the messages live:** each workspace that renders text keeps its own messages: `apps/web` for the shell, each `<domain>-ui` for its pages, `packages/ui` for the texts of its components (for example an accessible name such as "Close"). Each has `project.inlang/settings.json` and `messages/en.json` and `messages/de.json` in the inlang message format, with `en` as the base locale, and compiles to its own `src/paraglide/`. A workspace never imports the messages of another.
- All workspaces use the same locale strategy (Paraglide's default: `cookie`, `globalVariable`, `baseLocale`), so one switch changes every workspace; switching stores the choice in the cookie and reloads the page.
- **Generated code is not committed.** Paraglide writes a `.gitignore` into each output folder. Each workspace with messages has a script `messages` (`paraglide-js compile --project ./project.inlang --outdir ./src/paraglide`). The root script `messages` runs `bun run --filter '*' messages`; the root `prepare` script, which `bun install` runs (also in CI), and the root `typecheck` script run it first. So `tsc`, `bun test` and the bundler always see the compiled code; in development `paraglide-js compile --watch` runs next to the dev server.
- `project.inlang/settings.json` loads the message-format plugin from `node_modules`, never from a URL, so a compile fetches no code from a CDN.
- `@inlang/paraglide-js` and `@inlang/plugin-message-format` are development dependencies; the compiled code imports nothing.

## Consequences

- Texts are checked by the typecheck and only the messages in use reach the bundle.
- Each workspace with texts carries its own small runtime (about 1 KB gzip each after the first).
- A language switch reloads the page; the app reconnects its WebSocket and refetches through TanStack Query. Unsaved input in an open form is lost, so the switch lives in the settings, not next to a form.
- After editing messages without a running watcher, `bun run typecheck` compiles them again; `bun test` alone uses the output of the last compile.
- Plurals are written as variants of the inlang message format, not with i18next's `_one`/`_other` suffixes; the trials of change 050 did not try them, so the change that writes the first plural message shows the pattern in its workspace's `README.md`.
- Fewer people know Paraglide JS than i18next (1.36 million weekly downloads against 35.7 million on 2026-11-29).
- Documents that change: `docs/architecture.md` (the open point is removed and the section `apps/web` names this ADR) and `docs/tech-stack.md` (a row "UI texts"). The root `package.json` scripts change with the first workspace that has messages.

## Alternatives considered

- i18next with react-i18next: the most used choice, with plurals, formatting and a language switch without reload built in; but message keys are strings that the typecheck checks only with an extra declaration, all messages of a namespace ship, and the runtime adds about 18.6 KB gzip in the trial against about 3.7 KB.
- One message workspace for all domains: one runtime, but every domain's texts would live outside its domain, against the cut of ADR 0005.
- Committed Paraglide output: `tsc` would need no compile step, but each workspace would commit about 159 KB of generated files, and an edit of the messages without a compile would leave them stale unnoticed.
- Own lookup tables (a typed object per language): no dependency, but plurals, parameters and the check that both languages have the same keys would be own code.
