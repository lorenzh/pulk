---

title: "0006 UI texts with Paraglide JS"
description: "The English and German texts of the web UI are compiled by Paraglide JS from one JSON file per language into typed message functions, which settles the open point of docs/architecture.md."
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

Change 050 compared two libraries that pass rule 13 on 2026-11-29: Paraglide JS 3.2.2 and i18next 27.2.10 with react-i18next 18.0.3. In its trial, the same React 19 component with two messages in two languages, built with Bun 1.4.4 and minified, weighed 69,128 bytes gzip with Paraglide JS and 84,044 bytes with i18next, against 65,430 bytes without either.

## Decision

- Paraglide JS compiles the texts of the web UI. Each language has one file, `messages/en.json` and `messages/de.json`, in the inlang message format; `en` is the base locale.
- Components call typed message functions (`m.bot_list_title()`); a missing key or a missing parameter is a type error that `bun run typecheck` reports.
- The compiled output is generated code: the Vite plugin of Paraglide JS writes it during development and build, and it is not committed. It has no runtime dependency, so `@inlang/paraglide-js` and `@inlang/plugin-message-format` are development dependencies.
- `project.inlang/settings.json` loads the message-format plugin from `node_modules`, never from a URL, so a build fetches no code from a CDN.
- Switching the language stores the choice in a cookie and reloads the page (Paraglide's default strategy `cookie`, `globalVariable`, `baseLocale`).

## Consequences

- Texts are checked by the typecheck and only the messages in use reach the bundle.
- A language switch reloads the page; the app reconnects its WebSocket and refetches through TanStack Query. Unsaved input in an open form is lost, so the switch lives in the settings, not next to a form.
- Plurals are written as variants of the inlang message format, not with i18next's `_one`/`_other` suffixes; the trial of change 050 did not try them, so the change that writes the first plural message shows the pattern in the `README.md` of `apps/web`.
- Fewer people know Paraglide JS than i18next (1.36 million weekly downloads against 35.7 million on 2026-11-29).
- Documents that change: `docs/architecture.md` (the open point is removed and `apps/web` names this ADR) and `docs/tech-stack.md` (a row "UI texts").

## Alternatives considered

- i18next with react-i18next: the most used choice, with plurals, formatting and a language switch without reload built in; but message keys are strings that the typecheck checks only with an extra declaration, all messages of a namespace ship, and the runtime adds about 18.6 KB gzip in the trial against about 3.7 KB.
- Own lookup tables (a typed object per language): no dependency, but plurals, parameters and the check that both languages have the same keys would be own code.
