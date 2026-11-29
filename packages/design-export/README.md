---

title: "@pulk/design-export"
description: "A development tool that generates tokens.css from the design system and renders and lists the copy of screens from the Screens artifact for docs/screens."
tags: ["design-system", "screens", "tooling", "cli"]
keywords: ["design export", "tokens.css", "render", "copy", "class map", "sandbox", "playwright-core", "zod"]
---

# @pulk/design-export

## Purpose

`@pulk/design-export` does the mechanical part of the skill `exporting-design`
([`.claude/skills/exporting-design/SKILL.md`](../../.claude/skills/exporting-design/SKILL.md)):

- it generates `docs/design/tokens.css` from `docs/design/tokens.json`;
- it renders a screen of the Screens artifact (a `.dc.html` file) with its template values filled
  in, cleaned of styles and design-only parts, and with its local class names translated into the
  `hx-` classes of [`docs/design-system.md`](../../docs/design-system.md);
- it lists the copy of rendered markup as a table for English and German.

It is a development tool. No workspace imports it, and it imports no workspace. It is not part of
pulk at run time.

## Installation

The tool is not imported by other workspaces. It is installed with the repository:

```sh
bun install
```

The `exports` field names `src/index.ts`, which re-exports the functions below; a workspace that
needed them would add `"@pulk/design-export": "workspace:*"` to its `dependencies`.

## Public API or commands

Run the commands from the repository root:

```sh
bun packages/design-export/src/cli.ts <command> …
```

- `tokens-css <tokens.json> [--out <file>]` writes `tokens.css`. Without `--out` it prints to
  standard output. An invalid `tokens.json` fails with the Zod path of the first error, for example
  `color.tokens`. The format:
  - Encoding and whitespace: UTF-8, `\n` line ends, two-space indent, one blank line between
    blocks, one final newline, no trailing spaces.
  - Line 1 is `/* pulk Design System — generated from tokens.json */`, then a blank line.
  - Block 1 opens with `:root, [data-theme="light"] {`. It has one line `  --<name>: <value>;`
    per entry of `color.tokens` in file order, with its `light` value, then the same for
    `shadow.tokens` in file order, then `}`.
  - Block 2 opens with `[data-theme="dark"], .dark {`. It has the same lines with the `dark`
    values, then `}`.
  - Block 3 opens with `:root {`, then:
    - one line per entry of `spacing.tokens`, in file order;
    - one line per entry of `radius.tokens`, in file order (the first is `--radius: 0.5rem;`);
    - `  --font-sans: <type.families.sans>;` and `  --font-mono: <type.families.mono>;`;
    - then `}`.
  - Values are written raw as they appear in `tokens.json`, with JSON escapes decoded, so
    `\"Geist Mono\"` becomes `"Geist Mono"`.
  - The first lines of the file:

    ```css
    /* pulk Design System — generated from tokens.json */

    :root, [data-theme="light"] {
      --background: oklch(1 0 0);
      --foreground: oklch(0.21 0.04 255);
    ```

- `render <screen.dc.html> [--select <css selector>] [--out <file>]` prints the screen's markup:
  - It runs `renderVals()` of the screen's `Component` once, with empty props, in the sandbox
    described below, and fills `{{path}}` holes, `<sc-if>` and `<sc-for>` with the result.
  - It removes `<helmet>`, every `<script>` and `<link>`, every `style` attribute, `hint-*`
    attributes and attributes bound to functions, and replaces the penguin figure by
    `<!-- penguin -->`. Icon `<svg>` elements stay.
  - It translates local classes with the class map. A class that is neither mapped, nor an `hx-`
    class defined in `docs/design/bundle.css`, nor `pg`, `pg-eyes`, `num` or `t-*`, is listed on
    standard error. A hole without a value is written as `{{?path}}` and listed on standard error.
  - It writes each class of an element once, in the order of first appearance, so
    `class="sh-seg hx-seg"` becomes `class="hx-seg hx-seg--fill"`.
  - `--select` prints the first element that matches a tag, `.class` (after the class map), `#id`
    or `[attr=value]`, for example `--select .hx-shell-main` or `--select main`.
- `copy <rendered.html>` prints every visible text (text nodes, `aria-label`, `placeholder`,
  `title`, `alt`) in document order, without duplicates, as a Markdown table with the columns
  English and German; the German cells stay empty. A numeric entity outside Unicode, such as
  `&#99999999;`, stays as text.

Every command prints its usage and exits 1 on an unknown command or a missing argument, and exits 1
with a message that names the file and the cause on invalid input or when `--out` cannot be written
(`<file>: cannot write (<code>)`).

`src/index.ts` exports the pure functions behind the commands: `tokensCss`, `parseTokens`,
`parseHtml`, `formatHtml`, `readDcFile`, `expandTemplate`, `cleanMarkup`, `mapClasses`,
`definedClasses`, `renderTemplate`, `serializeValues`, `parseValues`, `valuesSchema`, `listCopy`,
`copyTable`, `classMap` and `runScreenScript`.

### The class map

`src/class-map.ts` maps the local class names of the screens (`sh-*`, `mg-*`, `ch-*`, `ap-*`,
`nd-*`, `st-*`, `lg-*`) to the `hx-` classes that Design System version 31 promoted them to. It has
114 entries; an empty target drops the class (`sh-slot`, `mg-foot-in`). Its unit test checks the
entries against the digest of the reviewed map and that every target is defined in
`docs/design/bundle.css`. When a new Design System version renames or adds a promoted class, update
the map and the digest in its test in the same change (skill `exporting-design`, workflow "Sync the
design system", step 5).

### The sandbox

A screen's script is code from the artifact. `render` never runs it in Bun. `src/sandbox.ts` runs
it in headless Chromium through `playwright-core`:

- Chromium starts with `--proxy-server=http://127.0.0.1:9`, `--proxy-bypass-list=<-loopback>` and
  `--force-webrtc-ip-handling-policy=disable_non_proxied_udp`;
- the browser context is offline, every request is aborted and every WebSocket closed, and blocked
  requests and Content-Security-Policy refusals are printed on standard error;
- the page has the Content-Security-Policy `default-src 'none'; script-src 'unsafe-eval'`;
- the script becomes code inside the page with `new Function`, the only dynamic code of the
  repository (an exception in `docs/code-conventions.md`), with a minimal `DCLogic` stub;
- the evaluation ends after 10 s with a timeout error, and the browser is closed.

The boundary is page isolation plus no network. Chromium's OS sandbox is off, because Playwright
starts Chromium with `--no-sandbox` by default and a launch with the OS sandbox fails as root. The
page-side code avoids DOM types, because `tsconfig.json` has no DOM lib.

### Dependencies

- `zod` 4.6.7 parses `tokens.json`, the `data-props` of a screen and the values that come back from
  the page.
- `playwright-core` 1.63.0 runs the sandbox. The core is used because the tool needs no test
  runner. Version 1.63.0, not the latest release, is pinned because the cloud sessions have its
  Chromium build (1243) pre-installed; another version would not find its browser.

Alternatives considered:

- Bun's own runtime for the screen scripts: rejected, no isolation.
- `node:vm`: rejected, not a security boundary.
- Hand-written checks instead of Zod: rejected by the code conventions.
- An HTML parser package: not needed. The `.dc.html` files close every non-void element and quote
  every attribute value, so a small tokenizer in `src/html.ts` reads them.

## Configuration

- `PLAYWRIGHT_CHROMIUM_EXECUTABLE`: optional path to the Chromium binary. Without it, Playwright
  looks for its browser under `PLAYWRIGHT_BROWSERS_PATH` or its default cache. A failed launch names
  this variable.
- `render` reads `docs/design/bundle.css` of the repository for the defined `hx-` classes.

## Example

```sh
bun packages/design-export/src/cli.ts tokens-css docs/design/tokens.json --out docs/design/tokens.css
bun packages/design-export/src/cli.ts render <scratch>/login-desktop-sign-in.dc.html --select main --out <scratch>/sign-in.html
bun packages/design-export/src/cli.ts copy <scratch>/sign-in.html
```

```ts
import { readFileSync } from "node:fs";
import { tokensCss } from "@pulk/design-export";

const css = tokensCss(
	JSON.parse(readFileSync("docs/design/tokens.json", "utf8")),
);
```

## Tests

```sh
bun test packages/design-export
```

`src/sandbox.ts` and `src/cli.ts` are wiring around Playwright and the command line. They are left
out of coverage in `bunfig.toml` and are checked by running the commands.
