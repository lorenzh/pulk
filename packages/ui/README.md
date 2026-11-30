---

title: "@pulk/ui"
description: "The presentational React components of the pulk web UI, the Tailwind v4 token stylesheet of the design system, and the cn class helper."
tags: ["ui", "design-system", "react", "tailwind", "web"]
keywords: ["@pulk/ui", "styles.css", "tokens", "cn", "tailwind-merge", "shadcn/ui", "happy-dom", "data-theme", "data-device"]
---

# @pulk/ui

## Purpose

`@pulk/ui` is the presentational layer of the pulk web UI: the shadcn/ui components adapted to
the design system ([`docs/design-system.md`](../../docs/design-system.md)) and own components in
the same style. It holds no data access and no app state. Only this package sets the look with
Tailwind classes.

At this point the package has the toolchain, the token stylesheet and the `cn` helper. It has no
component yet.

## Public entries

| Entry                 | File             | Content                                                                    |
| --------------------- | ---------------- | -------------------------------------------------------------------------- |
| `@pulk/ui`            | `src/index.ts`   | `cn` and its type `ClassValue`                                             |
| `@pulk/ui/styles.css` | `src/styles.css` | Tailwind v4, the design tokens, the theme mapping, base layer and variants |

### `styles.css`

- imports Tailwind and scans `src` and `demo` for classes;
- defines the variables of [`docs/design/tokens.css`](../../docs/design/tokens.css) for the light
  theme (`:root`) and the dark theme (`[data-theme="dark"]`);
- maps them into Tailwind with `@theme inline` in the shadcn names plus `brand`, `state-*`, `code`
  and `terminal-*`, so `bg-primary` or `text-state-blocked` work;
- has a base layer for box sizing, the body text (14/20, antialiased) and the focus ring;
- has the variants `dark:` and `light:` for `data-theme`, and `desktop:`, `tablet:` and `mobile:`
  for `data-device`.

### `cn`

`cn` joins class values, drops falsy ones and resolves conflicting Tailwind utilities with
`tailwind-merge`: the later one wins.

```ts
import { cn } from "@pulk/ui";

cn("p-2", isOpen && "bg-accent", "p-4"); // "bg-accent p-4" when isOpen, else "p-4"
```

## Commands

Run from the repository root:

| Task                  | Command                |
| --------------------- | ---------------------- |
| Tests of this package | `bun test packages/ui` |
| Typecheck             | `bun run typecheck`    |
| Lint and format       | `bun run check`        |

## Tests

Tests use `bun:test`, `@testing-library/react` and `@testing-library/user-event` with plain
`expect`. The root `bunfig.toml` preloads [`test-setup.ts`](test-setup.ts), which registers
happy-dom as the global DOM for every test of the repository.
