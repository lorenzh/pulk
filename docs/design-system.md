---

title: Design system
description: The pulk design system, a shadcn/ui theme with hx- components in plain CSS, with all color tokens per theme, the bot states, typography, sizes, copy rules, logo, avatars, icons, motion and the 36 components.
tags: [design-system, ui, code-conventions, accessibility]
keywords: [design system, tokens, bot states, components, shadcn, oklch, hx- classes, icons, penguin, dark theme]
---

# Design system

Status: target state

pulk is a self-hosted platform for AI bots: one daemon per machine (pulkd) starts coding agents (Claude Code, Codex, Cursor) over the Agent Client Protocol, and the hub serves the web UI with navigation, chat, side panel and management pages. This system is a shadcn/ui theme with extensions for bot states, code surfaces and the penguin figure: dense, calm, technical. The screens ("pulk Web UI – Screens", exported per feature to [`screens/`](screens/README.md)) are authoritative; this system describes their building blocks.

## Use it

The files are in [`design/`](design/):

- [`design/tokens.json`](design/tokens.json): the tokens with values per theme and usage notes. It is the source of every value.
- [`design/tokens.css`](design/tokens.css): the tokens as CSS variables, generated from `tokens.json`; its format is described in the [README of `@pulk/design-export`](../packages/design-export/README.md).
- [`design/bundle.css`](design/bundle.css): the components, plain CSS with the prefix `hx-`.

The components are plain CSS (`bundle.css`, prefix `hx-`) on HTML: no JavaScript bundle, no React needed. Load in this order: the tokens (`tokens.css` or the block below), the two Google Fonts, `bundle.css`. The theme switches through `data-theme="light|dark"` on a parent element (in shadcn projects through the class `.dark`), the device through `data-device="desktop|tablet|mobile"` on the root element (`hx-shell`, `hx-auth` or `hx-root`). Behaviour (menus, tabs, switch, dialogs, dragging the panel, copying) is provided by the page that uses the components; each component guide below says what.

Base classes of `bundle.css` that every page can use:

- `hx-root`: the root element with `background`, `foreground`, the sans font at 14/20; the focus ring (2px solid `ring`, 2px offset) applies inside it and inside `body`.
- `hx-mono`: Geist Mono at 12px. `hx-muted`: text in `muted-foreground`.
- `hx-meta` sets secondary text in muted 12/16 sans. Add `hx-meta--mono` for monospaced metadata or `hx-meta--block` for a separate line.
- `hx-identifier` sets technical identifiers in mono and inherits the surrounding size. Add `hx-identifier--name` for a medium-weight 13/20 name, `hx-identifier--block` for a separate line, or `hx-identifier--truncate` for a single line with an ellipsis when its width is constrained.
- `hx-row`: a wrapping flex row with an 8px gap. `hx-stack`: a flex column with an 8px gap. `hx-grow`: takes the remaining width. `hx-pad`: 20px padding. `hx-sep`: a 1px line in `border`.
- `<b>` and `<strong>` inside `hx-root` are 500. `svg.hx-logo`: the logo, does not shrink, the outline may extend past its edge. `span.hx-icon`: the slot for a 14–16px icon in `muted-foreground`, centred, does not shrink. `hx-sr-only`: visually hidden, for screen readers only. `hx-grid-2`: two equally wide columns with a 12px gap on every device.

For a shadcn/ui project with Tailwind v4, this block goes into `app/globals.css`. It is generated from `tokens.json`; where they differ, `tokens.json` wins. `bundle.css` needs `--space-*`, `--radius-*`, `--font-*` and `--shadow-*` besides the colors; that is why they are in `:root` too.

```css
:root {
  --radius: 0.5rem;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --font-sans: "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --background: oklch(1 0 0);
  --foreground: oklch(0.21 0.04 255);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.21 0.04 255);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.21 0.04 255);
  --primary: oklch(0.505 0.155 261);
  --primary-foreground: oklch(0.99 0.005 255);
  --brand: oklch(0.66 0.145 72);
  --brand-foreground: oklch(0.21 0.04 255);
  --secondary: oklch(0.955 0.006 250);
  --secondary-foreground: oklch(0.26 0.04 255);
  --muted: oklch(0.962 0.005 250);
  --muted-foreground: oklch(0.48 0.015 255);
  --accent: oklch(0.95 0.007 250);
  --accent-foreground: oklch(0.21 0.04 255);
  --destructive: oklch(0.53 0.2 27);
  --destructive-foreground: oklch(0.985 0.004 27);
  --border: oklch(0.915 0.006 250);
  --input: oklch(0.6 0.012 255);
  --ring: oklch(0.505 0.155 261);
  --chart-1: oklch(0.66 0.145 72);
  --chart-2: oklch(0.55 0.11 235);
  --chart-3: oklch(0.42 0.14 265);
  --chart-4: oklch(0.6 0.15 148);
  --chart-5: oklch(0.52 0.19 320);
  --sidebar: oklch(0.975 0.006 240);
  --sidebar-foreground: oklch(0.21 0.04 255);
  --sidebar-primary: oklch(0.505 0.155 261);
  --sidebar-primary-foreground: oklch(0.99 0.005 255);
  --sidebar-accent: oklch(0.935 0.008 250);
  --sidebar-accent-foreground: oklch(0.21 0.04 255);
  --sidebar-border: oklch(0.915 0.006 250);
  --sidebar-ring: oklch(0.505 0.155 261);
  --success: oklch(0.5 0.13 150);
  --success-foreground: oklch(0.985 0.01 150);
  --warning: oklch(0.74 0.16 55);
  --warning-foreground: oklch(0.24 0.05 50);
  --info: oklch(0.5 0.15 258);
  --info-foreground: oklch(0.985 0.004 258);
  --state-idle: oklch(0.5 0.015 255);
  --state-idle-soft: oklch(0.95 0.006 250);
  --state-thinking: oklch(0.58 0.17 298);
  --state-thinking-soft: oklch(0.95 0.022 298);
  --state-working: oklch(0.58 0.1 205);
  --state-working-soft: oklch(0.95 0.03 205);
  --state-waiting: oklch(0.6 0.16 45);
  --state-waiting-soft: oklch(0.955 0.04 55);
  --state-blocked: oklch(0.45 0.18 27);
  --state-blocked-soft: oklch(0.95 0.022 27);
  --state-done: oklch(0.55 0.15 148);
  --state-done-soft: oklch(0.95 0.04 148);
  --state-offline: oklch(0.62 0.01 255);
  --state-offline-soft: oklch(0.962 0.005 250);
  --overlay: oklch(0 0 0 / 45%);
  --code: oklch(0.962 0.005 250);
  --code-foreground: oklch(0.25 0.02 255);
  --terminal: oklch(0.21 0.04 255);
  --terminal-foreground: oklch(0.93 0.008 250);
  --terminal-muted: oklch(0.72 0.015 255);
  --terminal-prompt: oklch(0.82 0.15 80);
  --terminal-ok: oklch(0.8 0.15 150);
  --terminal-error: oklch(0.74 0.15 22);
  --terminal-border: oklch(0.32 0.035 255);
  --shadow-popover: 0 4px 12px -2px rgba(15, 20, 30, 0.12), 0 2px 4px -2px rgba(15, 20, 30, 0.08);
  --shadow-dialog: 0 16px 40px -8px rgba(15, 20, 30, 0.22), 0 4px 12px -4px rgba(15, 20, 30, 0.1);
}

.dark {
  --background: oklch(0.18 0.03 255);
  --foreground: oklch(0.96 0.005 250);
  --card: oklch(0.215 0.032 255);
  --card-foreground: oklch(0.96 0.005 250);
  --popover: oklch(0.24 0.034 255);
  --popover-foreground: oklch(0.96 0.005 250);
  --primary: oklch(0.765 0.1 258);
  --primary-foreground: oklch(0.2 0.04 255);
  --brand: oklch(0.82 0.15 80);
  --brand-foreground: oklch(0.2 0.04 255);
  --secondary: oklch(0.28 0.034 255);
  --secondary-foreground: oklch(0.96 0.005 250);
  --muted: oklch(0.255 0.03 255);
  --muted-foreground: oklch(0.74 0.015 255);
  --accent: oklch(0.29 0.036 255);
  --accent-foreground: oklch(0.96 0.005 250);
  --destructive: oklch(0.7 0.17 22);
  --destructive-foreground: oklch(0.18 0.03 25);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(0.6 0.015 255);
  --ring: oklch(0.765 0.1 258);
  --chart-1: oklch(0.82 0.15 80);
  --chart-2: oklch(0.78 0.1 230);
  --chart-3: oklch(0.62 0.15 262);
  --chart-4: oklch(0.88 0.14 145);
  --chart-5: oklch(0.68 0.17 325);
  --sidebar: oklch(0.15 0.028 255);
  --sidebar-foreground: oklch(0.96 0.005 250);
  --sidebar-primary: oklch(0.765 0.1 258);
  --sidebar-primary-foreground: oklch(0.2 0.04 255);
  --sidebar-accent: oklch(0.25 0.034 255);
  --sidebar-accent-foreground: oklch(0.96 0.005 250);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.765 0.1 258);
  --success: oklch(0.78 0.15 150);
  --success-foreground: oklch(0.18 0.03 150);
  --warning: oklch(0.78 0.15 55);
  --warning-foreground: oklch(0.2 0.04 50);
  --info: oklch(0.74 0.12 252);
  --info-foreground: oklch(0.18 0.03 258);
  --state-idle: oklch(0.74 0.015 255);
  --state-idle-soft: oklch(0.29 0.034 255);
  --state-thinking: oklch(0.7 0.14 300);
  --state-thinking-soft: oklch(0.29 0.05 298);
  --state-working: oklch(0.8 0.1 200);
  --state-working-soft: oklch(0.3 0.05 205);
  --state-waiting: oklch(0.78 0.15 50);
  --state-waiting-soft: oklch(0.3 0.06 45);
  --state-blocked: oklch(0.65 0.19 24);
  --state-blocked-soft: oklch(0.29 0.06 25);
  --state-done: oklch(0.76 0.16 148);
  --state-done-soft: oklch(0.29 0.05 150);
  --state-offline: oklch(0.58 0.012 255);
  --state-offline-soft: oklch(0.255 0.03 255);
  --overlay: oklch(0 0 0 / 60%);
  --code: oklch(0.255 0.03 255);
  --code-foreground: oklch(0.93 0.008 250);
  --terminal: oklch(0.13 0.026 255);
  --terminal-foreground: oklch(0.93 0.008 250);
  --terminal-muted: oklch(0.7 0.015 255);
  --terminal-prompt: oklch(0.82 0.15 80);
  --terminal-ok: oklch(0.8 0.15 150);
  --terminal-error: oklch(0.74 0.15 22);
  --terminal-border: oklch(0.28 0.032 255);
  --shadow-popover: 0 4px 12px -2px rgba(0, 0, 0, 0.5), 0 2px 4px -2px rgba(0, 0, 0, 0.4);
  --shadow-dialog: 0 16px 40px -8px rgba(0, 0, 0, 0.65), 0 4px 12px -4px rgba(0, 0, 0, 0.5);
}

@theme inline {
  --font-sans: "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-brand: var(--brand);
  --color-brand-foreground: var(--brand-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-info: var(--info);
  --color-info-foreground: var(--info-foreground);
  --color-state-idle: var(--state-idle);
  --color-state-idle-soft: var(--state-idle-soft);
  --color-state-thinking: var(--state-thinking);
  --color-state-thinking-soft: var(--state-thinking-soft);
  --color-state-working: var(--state-working);
  --color-state-working-soft: var(--state-working-soft);
  --color-state-waiting: var(--state-waiting);
  --color-state-waiting-soft: var(--state-waiting-soft);
  --color-state-blocked: var(--state-blocked);
  --color-state-blocked-soft: var(--state-blocked-soft);
  --color-state-done: var(--state-done);
  --color-state-done-soft: var(--state-done-soft);
  --color-state-offline: var(--state-offline);
  --color-state-offline-soft: var(--state-offline-soft);
  --color-overlay: var(--overlay);
  --color-code: var(--code);
  --color-code-foreground: var(--code-foreground);
  --color-terminal: var(--terminal);
  --color-terminal-foreground: var(--terminal-foreground);
  --color-terminal-muted: var(--terminal-muted);
  --color-terminal-prompt: var(--terminal-prompt);
  --color-terminal-ok: var(--terminal-ok);
  --color-terminal-error: var(--terminal-error);
  --color-terminal-border: var(--terminal-border);
}
```

After that, the shadcn components work unchanged, and the extensions are available as utilities (`bg-state-waiting-soft`, `text-brand`, `border-state-waiting`).

## Principles

- **One surface, few lines.** Pages sit on `background`. Fixed lines (`border`): right of the navigation, below the 56px head, left of the side panel, above the footer and between sections of a management page. Otherwise space separates.
- **Cards only for things you decide one by one.** Approval, entry under "Needs you", connection, selection option, sign-in card. No card inside a card, no card grid.
- **One accent: primary blue.** `primary` carries the one primary action of a view, the focus ring, the switch turned on, the selected option, checkbox, radio, links and mentions. Amber (`brand`) belongs only to the penguin figure and the logo.
- **State colors only as marks.** A state is a small shape plus a fixed word in `muted-foreground` (`hx-state`). Tinted surfaces only for notes with a consequence (`hx-callout--warn`, `hx-callout--ok`) and soft badges in lists.
- **Chat is the center.** Bot messages on the left without a bubble, your own messages on the right as a bubble on `muted`, column at most 800px. Steps, approvals and attachments hang in the bot's message. The composer sits at the bottom with a status line and a context meter.
- **What needs you is at the top.** The navigation starts with "Needs you" and a counter; approvals, questions and blocks of all bots are there, oldest first.
- **Details on demand.** The side panel is closed and opens through the button on the right of the head; on the desktop it can be dragged.
- **Mono for everything machine-made.** Paths, commands, handles, IDs, versions, token counts and steps are set in Geist Mono. Running details like "Sonnet · effort medium" stay in the sans.
- **Three devices, one system.** Desktop, tablet and phone through `data-device`. Tablet and phone get 44px high controls (sign-in on the phone 48px), the navigation becomes a rail or a drawer, the side panel lies over the page.
- **Why a penguin.** Emperor penguin: ink (back) for text and dark surfaces, ice (belly) for light surfaces, amber (neck patch) for figure and logo. "waiting" sits in orange, "working" in turquoise, so that no state is confused with primary blue.

## Color

- The variable names are exactly those of shadcn/ui (`--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--chart-1…5`, `--sidebar…`, `--radius`). Values in `oklch()`, light in `:root`, dark in `.dark` or `[data-theme="dark"]`.
- Text in `foreground`, secondary text in `muted-foreground`. Both hold 4.5:1 on `background`, `card`, `popover`, `muted`, `sidebar`, `sidebar-accent`, `accent`, `secondary`.
- `border` is decorative. Borders of input fields, checkbox, radio and the switch track take `input` (3:1). The focus ring is 2px solid in `ring` (= primary blue) with a 2px offset.
- Text on a fill always takes its `-foreground`, never plain white: in the dark theme `primary`, `destructive`, `success` and `info` are light and carry dark text.
- Code, commands and tool output sit on `code` and follow the theme. The dark `terminal-*` tokens are an option (`hx-code--terminal`) for instruction pages.
- `accent` and `sidebar-accent` are neutral hover and selection surfaces, not a color accent.
- The dark theme is blue-black (`background` 0.18), the navigation a shade deeper (0.15), with `card` and `popover` above it.
- Fixed colors outside the tokens exist only in the penguin figure and the eight avatar colors (`BotAvatar`).
- `warning` is a light fill with dark text; never use it as a text color.

### Extensions (naming rule)

| Pattern                                        | Meaning                                                                                                      |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `brand`, `brand-foreground`                    | Amber of the figure and the logo. Never for controls.                                                        |
| `state-<state>`                                | Mark of a bot state. At least 3:1 on all surfaces.                                                           |
| `state-<state>-soft`                           | Soft ground: `hx-callout--warn`/`hx-callout--ok`, soft badges, `hx-state--soft`. Text on it is `foreground`. |
| `success` / `warning` / `info` + `-foreground` | Fill and the text on it, like the shadcn pairs.                                                              |
| `destructive-foreground`                       | Text on `destructive`.                                                                                       |
| `code`, `code-foreground`                      | Inline code and code blocks; follows the theme.                                                              |
| `terminal`, `terminal-*`                       | Dark terminal surface as an option; dark in both themes.                                                     |
| `overlay`                                      | Dimming behind dialogs, the drawer and the command menu.                                                     |
| `shadow-popover`, `shadow-dialog`              | Shadows only for floating layers.                                                                            |

### Color tokens

All 64 color tokens of `tokens.json`, in file order.

| Token                        | Light                    | Dark                     | Usage                                                                                                                                                                                                                                                     |
| ---------------------------- | ------------------------ | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `background`                 | `oklch(1 0 0)`           | `oklch(0.18 0.03 255)`   | Page ground of the app and the chat column.                                                                                                                                                                                                               |
| `foreground`                 | `oklch(0.21 0.04 255)`   | `oklch(0.96 0.005 250)`  | Body text and headings on `background`, `card`, `popover`, `muted`, `sidebar`, `accent`, `secondary` and all `state-*-soft`.                                                                                                                              |
| `card`                       | `oklch(1 0 0)`           | `oklch(0.215 0.032 255)` | Ground of cards, the tool call head, the approval card.                                                                                                                                                                                                   |
| `card-foreground`            | `oklch(0.21 0.04 255)`   | `oklch(0.96 0.005 250)`  | Text on `card`.                                                                                                                                                                                                                                           |
| `popover`                    | `oklch(1 0 0)`           | `oklch(0.24 0.034 255)`  | Ground of floating layers: dialog, menu, popover.                                                                                                                                                                                                         |
| `popover-foreground`         | `oklch(0.21 0.04 255)`   | `oklch(0.96 0.005 250)`  | Text on `popover`.                                                                                                                                                                                                                                        |
| `primary`                    | `oklch(0.505 0.155 261)` | `oklch(0.765 0.1 258)`   | Primary blue: the one primary action of a view, focus ring, switch turned on, selected option, checkbox, radio, links and mentions. In the dark theme a light blue with dark text.                                                                        |
| `primary-foreground`         | `oklch(0.99 0.005 255)`  | `oklch(0.2 0.04 255)`    | Text and icons on `primary`.                                                                                                                                                                                                                              |
| `brand`                      | `oklch(0.66 0.145 72)`   | `oklch(0.82 0.15 80)`    | Amber (the neck patch of the emperor penguin): logo, penguin figure and default color of the avatar presets. Not for focus, switches, check marks or mentions; `primary` applies there. Never as a ground for text.                                       |
| `brand-foreground`           | `oklch(0.21 0.04 255)`   | `oklch(0.2 0.04 255)`    | Shapes on `brand` (rare; the figure carries its own colors).                                                                                                                                                                                              |
| `secondary`                  | `oklch(0.955 0.006 250)` | `oklch(0.28 0.034 255)`  | Quiet fill: secondary button, avatar tile, neutral badge.                                                                                                                                                                                                 |
| `secondary-foreground`       | `oklch(0.26 0.04 255)`   | `oklch(0.96 0.005 250)`  | Text on `secondary`.                                                                                                                                                                                                                                      |
| `muted`                      | `oklch(0.962 0.005 250)` | `oklch(0.255 0.03 255)`  | Subdued surface: tab bar, table hover, disabled fields.                                                                                                                                                                                                   |
| `muted-foreground`           | `oklch(0.48 0.015 255)`  | `oklch(0.74 0.015 255)`  | Secondary text, timestamps, placeholders on `background`, `card`, `popover`, `muted`, `sidebar`, `sidebar-accent`, `accent`, `secondary`.                                                                                                                 |
| `accent`                     | `oklch(0.95 0.007 250)`  | `oklch(0.29 0.036 255)`  | Hover ground for ghost and outline buttons, list rows and tool call rows; opened row. Neutral, not a color accent.                                                                                                                                        |
| `accent-foreground`          | `oklch(0.21 0.04 255)`   | `oklch(0.96 0.005 250)`  | Text on `accent`.                                                                                                                                                                                                                                         |
| `destructive`                | `oklch(0.53 0.2 27)`     | `oklch(0.7 0.17 22)`     | Delete, revoke, error text. Readable as text on `background`, `card`, `sidebar`, `muted`.                                                                                                                                                                 |
| `destructive-foreground`     | `oklch(0.985 0.004 27)`  | `oklch(0.18 0.03 25)`    | Text on `destructive` (extension; dark in the dark theme, never plain white).                                                                                                                                                                             |
| `border`                     | `oklch(0.915 0.006 250)` | `oklch(1 0 0 / 10%)`     | The fixed lines: right of the navigation, below the 56px head, left of the side panel, above the footer bar, between the sections of an admin page; border of cards, approval, composer, dialog and outline button. Decorative; carries no meaning alone. |
| `input`                      | `oklch(0.6 0.012 255)`   | `oklch(0.6 0.015 255)`   | Border of input, select, textarea, composer and switch track (off). Holds 3:1 on all surfaces.                                                                                                                                                            |
| `ring`                       | `oklch(0.505 0.155 261)` | `oklch(0.765 0.1 258)`   | Focus ring in primary blue: 2px solid, 2px offset. Holds 3:1 on all surfaces.                                                                                                                                                                             |
| `chart-1`                    | `oklch(0.66 0.145 72)`   | `oklch(0.82 0.15 80)`    | Chart series 1 (amber). Assign series in this order.                                                                                                                                                                                                      |
| `chart-2`                    | `oklch(0.55 0.11 235)`   | `oklch(0.78 0.1 230)`    | Chart series 2 (blue).                                                                                                                                                                                                                                    |
| `chart-3`                    | `oklch(0.42 0.14 265)`   | `oklch(0.62 0.15 262)`   | Chart series 3 (blue, darkest series).                                                                                                                                                                                                                    |
| `chart-4`                    | `oklch(0.6 0.15 148)`    | `oklch(0.88 0.14 145)`   | Chart series 4 (green).                                                                                                                                                                                                                                   |
| `chart-5`                    | `oklch(0.52 0.19 320)`   | `oklch(0.68 0.17 325)`   | Chart series 5 (magenta).                                                                                                                                                                                                                                 |
| `sidebar`                    | `oklch(0.975 0.006 240)` | `oklch(0.15 0.028 255)`  | Ground of the left bot list.                                                                                                                                                                                                                              |
| `sidebar-foreground`         | `oklch(0.21 0.04 255)`   | `oklch(0.96 0.005 250)`  | Text on `sidebar` and `sidebar-accent`.                                                                                                                                                                                                                   |
| `sidebar-primary`            | `oklch(0.505 0.155 261)` | `oklch(0.765 0.1 258)`   | Accent in the sidebar (shadcn pair); the active entry itself lies only on `sidebar-accent`.                                                                                                                                                               |
| `sidebar-primary-foreground` | `oklch(0.99 0.005 255)`  | `oklch(0.2 0.04 255)`    | Text on `sidebar-primary`.                                                                                                                                                                                                                                |
| `sidebar-accent`             | `oklch(0.935 0.008 250)` | `oklch(0.25 0.034 255)`  | Hover and active entry in the sidebar.                                                                                                                                                                                                                    |
| `sidebar-accent-foreground`  | `oklch(0.21 0.04 255)`   | `oklch(0.96 0.005 250)`  | Text on `sidebar-accent`.                                                                                                                                                                                                                                 |
| `sidebar-border`             | `oklch(0.915 0.006 250)` | `oklch(1 0 0 / 10%)`     | Dividing lines in the sidebar. Decorative.                                                                                                                                                                                                                |
| `sidebar-ring`               | `oklch(0.505 0.155 261)` | `oklch(0.765 0.1 258)`   | Focus ring in the sidebar (primary blue).                                                                                                                                                                                                                 |
| `success`                    | `oklch(0.5 0.13 150)`    | `oklch(0.78 0.15 150)`   | Fill for success (badge "connected", "signed in"). As a mark 3:1 on surfaces; in the light theme also as text.                                                                                                                                            |
| `success-foreground`         | `oklch(0.985 0.01 150)`  | `oklch(0.18 0.03 150)`   | Text on `success`.                                                                                                                                                                                                                                        |
| `warning`                    | `oklch(0.74 0.16 55)`    | `oklch(0.78 0.15 55)`    | Fill for warnings and the counter of open approvals. Never as a text color on light surfaces.                                                                                                                                                             |
| `warning-foreground`         | `oklch(0.24 0.05 50)`    | `oklch(0.2 0.04 50)`     | Text on `warning`.                                                                                                                                                                                                                                        |
| `info`                       | `oklch(0.5 0.15 258)`    | `oklch(0.74 0.12 252)`   | Fill for neutral notes (badge "new", hop note).                                                                                                                                                                                                           |
| `info-foreground`            | `oklch(0.985 0.004 258)` | `oklch(0.18 0.03 258)`   | Text on `info`.                                                                                                                                                                                                                                           |
| `state-idle`                 | `oklch(0.5 0.015 255)`   | `oklch(0.74 0.015 255)`  | Mark for idle, "ready" / "bereit" (shape: large grey dot, stands still). At least 3:1 on `background`, `card`, `sidebar`, `muted`, `state-idle-soft`.                                                                                                     |
| `state-idle-soft`            | `oklch(0.95 0.006 250)`  | `oklch(0.29 0.034 255)`  | Ground of `hx-state--soft` "ready" / "bereit" (only in overviews). Text on it: `foreground`.                                                                                                                                                              |
| `state-thinking`             | `oklch(0.58 0.17 298)`   | `oklch(0.7 0.14 300)`    | Mark for thinking, "thinking" / "denkt nach" (shape: small dot, sways).                                                                                                                                                                                   |
| `state-thinking-soft`        | `oklch(0.95 0.022 298)`  | `oklch(0.29 0.05 298)`   | Ground of `hx-state--soft` "thinking" / "denkt nach" (only in overviews).                                                                                                                                                                                 |
| `state-working`              | `oklch(0.58 0.1 205)`    | `oklch(0.8 0.1 200)`     | Mark for working, "working" / "arbeitet" (shape: dot, shrinks and grows). Turquoise, deliberately set apart from the primary blue.                                                                                                                        |
| `state-working-soft`         | `oklch(0.95 0.03 205)`   | `oklch(0.3 0.05 205)`    | Ground of `hx-state--soft` "working" / "arbeitet" (only in overviews).                                                                                                                                                                                    |
| `state-waiting`              | `oklch(0.6 0.16 45)`     | `oklch(0.78 0.15 50)`    | Mark for waiting, "needs approval" / "wartet auf Freigabe", "has a question" / "hat eine Frage" (shape: diamond). Lightest state color.                                                                                                                   |
| `state-waiting-soft`         | `oklch(0.955 0.04 55)`   | `oklch(0.3 0.06 45)`     | Ground of `hx-state--soft` for waiting ("wartet") (only in overviews).                                                                                                                                                                                    |
| `state-blocked`              | `oklch(0.45 0.18 27)`    | `oklch(0.65 0.19 24)`    | Mark for blocked, "blocked" / "blockiert" (shape: square, turned by 90°). Darkest state color.                                                                                                                                                            |
| `state-blocked-soft`         | `oklch(0.95 0.022 27)`   | `oklch(0.29 0.06 25)`    | Ground of `hx-state--soft` "blocked" / "blockiert" (only in overviews).                                                                                                                                                                                   |
| `state-done`                 | `oklch(0.55 0.15 148)`   | `oklch(0.76 0.16 148)`   | Mark for done, "done" / "fertig" (shape: green dot).                                                                                                                                                                                                      |
| `state-done-soft`            | `oklch(0.95 0.04 148)`   | `oklch(0.29 0.05 150)`   | Ground of `hx-state--soft` "done" / "fertig" (only in overviews).                                                                                                                                                                                         |
| `state-offline`              | `oklch(0.62 0.01 255)`   | `oklch(0.58 0.012 255)`  | Mark for offline (shape: hollow ring), dashed avatar border.                                                                                                                                                                                              |
| `state-offline-soft`         | `oklch(0.962 0.005 250)` | `oklch(0.255 0.03 255)`  | Ground of `hx-state--soft` "offline" (only in overviews). Text on it: `muted-foreground`.                                                                                                                                                                 |
| `overlay`                    | `oklch(0 0 0 / 45%)`     | `oklch(0 0 0 / 60%)`     | Dimming behind dialogs, drawer and command menu.                                                                                                                                                                                                          |
| `code`                       | `oklch(0.962 0.005 250)` | `oklch(0.255 0.03 255)`  | Ground of inline code, code blocks and the tool call output. Follows the theme.                                                                                                                                                                           |
| `code-foreground`            | `oklch(0.25 0.02 255)`   | `oklch(0.93 0.008 250)`  | Text on `code`. Also readable on it: `muted-foreground`, `primary`, `success`, `destructive`.                                                                                                                                                             |
| `terminal`                   | `oklch(0.21 0.04 255)`   | `oklch(0.13 0.026 255)`  | Dark terminal surface for `hx-code--terminal` (option for instruction pages). Dark in both themes; in the app interface, output stands on `code`.                                                                                                         |
| `terminal-foreground`        | `oklch(0.93 0.008 250)`  | `oklch(0.93 0.008 250)`  | Output text on `terminal`.                                                                                                                                                                                                                                |
| `terminal-muted`             | `oklch(0.72 0.015 255)`  | `oklch(0.7 0.015 255)`   | Comments and side information on `terminal`.                                                                                                                                                                                                              |
| `terminal-prompt`            | `oklch(0.82 0.15 80)`    | `oklch(0.82 0.15 80)`    | Prompt character `$` and focus ring on `terminal`.                                                                                                                                                                                                        |
| `terminal-ok`                | `oklch(0.8 0.15 150)`    | `oklch(0.8 0.15 150)`    | Success lines on `terminal` (always with a word or ✓).                                                                                                                                                                                                    |
| `terminal-error`             | `oklch(0.74 0.15 22)`    | `oklch(0.74 0.15 22)`    | Error lines on `terminal` (always with a word or ✗).                                                                                                                                                                                                      |
| `terminal-border`            | `oklch(0.32 0.035 255)`  | `oklch(0.28 0.032 255)`  | Dividing line on and around `terminal`. Decorative.                                                                                                                                                                                                       |

### Shadows

Shadows only for floating layers: menus, popover, dialog, command menu and the navigation when it overlays the page.

| Token            | Light                                                                            | Dark                                                                       | Usage                                                                                          |
| ---------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `shadow-popover` | `0 4px 12px -2px rgba(15, 20, 30, 0.12), 0 2px 4px -2px rgba(15, 20, 30, 0.08)`  | `0 4px 12px -2px rgba(0, 0, 0, 0.5), 0 2px 4px -2px rgba(0, 0, 0, 0.4)`    | Menus and popover.                                                                             |
| `shadow-dialog`  | `0 16px 40px -8px rgba(15, 20, 30, 0.22), 0 4px 12px -4px rgba(15, 20, 30, 0.1)` | `0 16px 40px -8px rgba(0, 0, 0, 0.65), 0 4px 12px -4px rgba(0, 0, 0, 0.5)` | Dialogs and command menu over `overlay`; navigation and side panel when they overlay the page. |

## Bot states

A bot has one of seven states. `loading` is a display state, not a bot state: the mark shows it while the state is still unknown.

| `data-state` | English                         | German                               | Mark                                                   |
| ------------ | ------------------------------- | ------------------------------------ | ------------------------------------------------------ |
| `idle`       | ready                           | bereit                               | large grey dot, stands still                           |
| `thinking`   | thinking                        | denkt nach                           | small dot, sways                                       |
| `working`    | working                         | arbeitet                             | dot, shrinks and grows                                 |
| `waiting`    | needs approval · has a question | wartet auf Freigabe · hat eine Frage | diamond                                                |
| `blocked`    | blocked                         | blockiert                            | square, turned by 90°                                  |
| `done`       | done                            | fertig                               | green dot                                              |
| `offline`    | offline                         | offline                              | hollow ring                                            |
| `loading`    | loading                         | lädt                                 | display state: walks through all the shapes (`Loader`) |

The words are fixed and lower case. Never rely on color: use `hx-state` (mark + word) or an avatar with the word next to it. The state colors are staggered in lightness, so that they stay distinguishable without color vision.

## Typography

- Geist for the interface, Geist Mono for data (Google Fonts: `Geist:wght@400;500;600`, `Geist+Mono:wght@400;500;600`).
- Scale: `caption` and `label` 12 · `body-sm` 13 · `body` 14 (chat 14/22) · 15 (`heading`, command menu, breadcrumb) · `title` 16 · 18 (sign-in title; tablet 20, phone 22; title of an empty state 18/26).
- Weights: 400 for text and section labels, 500 for names, titles, form labels and buttons; `<b>` and `<strong>` are 500. 600 only for the word mark "pulk" and the letters in team and service tiles. No italics, no all caps.
- Families: `--font-sans` is `Geist, ui-sans-serif, system-ui, sans-serif`, `--font-mono` is `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace`.

The text styles of `tokens.json`:

| Style     | Family | Size | Line height | Weight | Letter spacing | Usage                                                                              |
| --------- | ------ | ---- | ----------- | ------ | -------------- | ---------------------------------------------------------------------------------- |
| `heading` | sans   | 15px | 20px        | 500    | –              | Page title in the head (`hx-shell-title`).                                         |
| `title`   | sans   | 16px | 24px        | 500    | –              | Dialog title.                                                                      |
| `body`    | sans   | 14px | 22px        | 400    | –              | Chat text (14/22), approval and card text; names and titles in 500.                |
| `body-sm` | sans   | 13px | 20px        | 400    | –              | Default size for controls, lists, tables.                                          |
| `caption` | sans   | 12px | 16px        | 400    | –              | Hints, state word, badges (500).                                                   |
| `label`   | sans   | 12px | 16px        | 400    | –              | Section label in `muted-foreground` (sidebar groups, panel sections). No all caps. |
| `mono`    | mono   | 13px | 20px        | 400    | –              | Pairing code, highlighted commands.                                                |
| `mono-sm` | mono   | 12px | 16px        | 400    | –              | Paths, IDs, timestamps, model names. The chat steps (`hx-steps`) keep 12/18.       |

The title of an empty state (`hx-empty-title`, see `EmptyState`) is 500 18px/26px in the sans; it is a component value, not a text style of `tokens.json`.

## Spacing, radius and sizes

- 4px grid: `space-1` (4) to `space-12` (48). Besides that, fixed values from the screens: 14px in field groups, 18px between form fields, 22px between chat messages, 28px section margin.
- `--radius` is 0.5rem. Steps: `radius-sm` 4 (badges, tabs, checkbox), `radius-md` 6 (buttons, inputs, avatar, attachment), `radius-lg` 8 (cards, approval, composer, lists, code block), `radius-xl` 12 (dialog, command menu, sign-in card). Your own chat bubble has 16px with 4px at the bottom right.
- Controls 32px (small 28, large 36; tablet and phone at least 44, see [Touch sizes](#touch-sizes)). Head 56px. Navigation 280px, as a rail 56px, open on the tablet 320px, on the phone 86 % (at most 320px). Page column 704px (lists 944px), chat column 800px, side panel from 320px, settings 960px with a 200px navigation, sign-in card 400px (tablet 460px).

| Token      | Value  | Usage                                                                                                                                    |
| ---------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `space-1`  | `4px`  | Gap between icon and text, tight rows.                                                                                                   |
| `space-2`  | `8px`  | Default gap in rows, list padding.                                                                                                       |
| `space-3`  | `12px` | Padding of card heads, table cells.                                                                                                      |
| `space-4`  | `16px` | Padding of the approval, sidebar head.                                                                                                   |
| `space-5`  | `20px` | Side margin of the header and the detail panel.                                                                                          |
| `space-6`  | `24px` | Padding of the dialog and the content column; between form fields stand 18px (`hx-fields`).                                              |
| `space-8`  | `32px` | Large gap inside columns. Chat messages stand 22px apart; the sections of an admin page are separated by a fine line with a 28px margin. |
| `space-10` | `40px` | Large white space, empty states.                                                                                                         |
| `space-12` | `48px` | Page head spacing on form pages.                                                                                                         |

| Token       | Value    | Usage                                                                               |
| ----------- | -------- | ----------------------------------------------------------------------------------- |
| `radius`    | `0.5rem` | shadcn base `--radius`. The steps below are derived from it (−4px, −2px, ±0, +4px). |
| `radius-sm` | `4px`    | Badges, tabs, inline code, small avatars.                                           |
| `radius-md` | `6px`    | Buttons, inputs, sidebar entries, avatar tile.                                      |
| `radius-lg` | `8px`    | Cards, approval, composer, lists, code block, tool call output.                     |
| `radius-xl` | `12px`   | Dialog, command menu, sign-in card.                                                 |

### Touch sizes

On tablet and phone every target is at least 44 × 44px, without exceptions. 44px is a minimum: only smaller targets grow to 44px, nothing becomes smaller, and larger targets stay as large as the screens show them. On the desktop the sizes of the components apply; the desktop sizes below 44px (30px, 32px, 36px) are desktop sizes only.

- **G1, the touch rule.** It applies through `data-device` on the root element, with the selectors `[data-device="tablet"] X, [data-device="mobile"] X`:
  - `height: 44px` for `hx-btn`, `hx-sidebar-item`, `hx-tab`, `hx-menu-item` and `hx-attachment`; `width: 44px` for `hx-btn--icon`;
  - `min-height: 44px` for `hx-switch-row`, `hx-quote` and `hx-check`;
  - `hx-switch` is enlarged with `scale(1.3)` and has a 4px margin on the right;
  - fields (`hx-input`, `hx-select`) are 44px high in 16px.
- **Hit areas.** Where the visible size should stay, the target gets an invisible area on tablet and phone (`::before`, centred, at least 44 × 44px; the element is `position: relative`):
  - `hx-switch::before`; the area takes the enlargement into account and is 44 × 44px after `scale(1.3)`;
  - `.hx-crumb a::before`, the links of the breadcrumb;
  - `hx-link::before`, links in text.
- **X1, sign-in.** Phone: fields and buttons of the card and the rows of the language menu (`hx-menu-item`) are 48px high in 16px. Tablet: fields and buttons of the card are 44px high in 15px.
- **X6, larger targets.** On tablet and phone: `hx-option` at least 56px, `hx-grid-row` (not the head) at least 68px, `a.hx-item--link` at least 56px. On the desktop `hx-option` has no minimum height and `hx-grid-row` stays at least 64px.
- **X7, settings.** On the tablet the settings navigation is a tab bar with 44px high entries.
- **Order in `bundle.css`.** So that G1 does not fix a height that a component lets grow, and no desktop size is left over on tablet or phone:
  1. Base and component rules carry the desktop sizes, with specificity 0,2,0 or lower (for example the desktop sizes `.hx-menu--compact .hx-sidebar-item` 30px, `.hx-menu--mention .hx-sidebar-item` and `.hx-cmd-list .hx-sidebar-item` 36px, `.hx-menu-item` 32px, `.hx-attachment` 36px). They come before G1; G1 replaces them on tablet and phone.
  2. G1 follows after all component rules that set the same property with the same specificity.
  3. Refinements follow after G1 and are bound to `data-device` (specificity 0,3,0 or higher): buttons in `hx-empty-actions--stack` and rows in `hx-menu--list` are `height: auto` with `min-height: 44px`, because their text wraps; in addition X1 and X7.
  4. New modifiers that change a property of their block stand compounded with the block (for example `.hx-page-col.hx-page-col--list`, `.hx-item.hx-item--compact`, `.hx-chat-foot.hx-chat-foot--team`, specificity 0,2,0) and after the device rules of the block.

## Language

- The interface exists in English and German; English is the default, switchable on the sign-in page, in the account menu and under Appearance. Bots answer in the language you write in.
- English: short, verb first on buttons ("Create bot", "Approve", "Deny", "Connect a machine"), sentence case instead of Title Case. German: the informal "du" form, just as short ("Bot erstellen", "Erlauben", "Ablehnen", "Maschine verbinden").
- The product name is lower case: pulk; the daemon is called pulkd. Technical terms stay English where developers say them that way: Harness, Effort, Workspace, Memory, Skill, Plugin, MCP server.
- Times in the 24-hour format; decimal comma in German. No exclamation marks, no emoji.
- Errors name the cause and the next step: "Codex is not signed in on build-box. Sign in there once." / "Codex ist auf build-box nicht angemeldet. Melde dich dort einmal an."

## Signs

- Logo: the emperor penguin (`Logo`) with the word mark "pulk" in Geist 600.
- Bot avatars: the same figure with an accessory and a color, 16 presets, or an own photo (`BotAvatar`). Teams: two letters on their color (`hx-team-tile`). Humans: round with an initial or a photo.
- Icons: own stroke icons, 1.5px, `currentColor`, inline (`Icons`). No third-party icon set.
- The state marks are CSS shapes (`hx-mark`), not images.

### Logo

The sign is an emperor penguin from the front: ink `#0E1A2B` for the body, ice `#F4F7FA` for belly and eyes, amber `#F2A91E` for neck patch and beak. Next to it stands the name "pulk" in Geist 600, letter spacing −0.03em.

- The figure has fixed colors in both themes. The outline takes `foreground` (2.2px, `paint-order: stroke`), so that the dark figure also stands on the dark ground.
- Sizes: 16px in the sidebar head (`span.hx-sidebar-brand`) next to "pulk" in `span.hx-sidebar-brand-name` (600 15/20, −0.02em); 56px above the sign-in cards (tablet 64px) with "pulk" in 26px (tablet 30px) below it.
- The figure is the base of the bot avatars (`BotAvatar`); there without the outline and with an accessory.
- The logo is decorative (`aria-hidden`); the name stands next to it as text.
- The SVG carries `hx-logo`: it does not shrink (`flex: none`), and the outline may extend past its edge (`overflow: visible`). The size is set by `width` and `height` on the SVG; no inline styles.

```html
<svg class="hx-logo" width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5C40.5 5 46 11 46 19.5C46 22.5 45.6 24.8 47.2 27.3C51 33 53.5 38.5 53.5 45.5C53.5 54.5 45 59 32 59C19 59 10.5 54.5 10.5 45.5C10.5 38.5 13 33 16.8 27.3C18.4 24.8 18 22.5 18 19.5C18 11 23.5 5 32 5Z" fill="#0E1A2B" stroke="var(--foreground)" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke"/><path d="M32 29C37.5 29 41.5 30.8 44 34.5C46 37.6 47 41.5 47 45.5C47 51.5 41 54.5 32 54.5C23 54.5 17 51.5 17 45.5C17 41.5 18 37.6 20 34.5C22.5 30.8 26.5 29 32 29Z" fill="#F4F7FA"/><path d="M20 34.5C22.5 30.8 26.5 29 32 29C37.5 29 41.5 30.8 44 34.5C44.8 35.8 45.5 37.2 46 38.7C42.3 35.5 37.6 34 32 34C26.4 34 21.7 35.5 18 38.7C18.5 37.2 19.2 35.8 20 34.5Z" fill="#F2A91E"/><circle cx="26" cy="17" r="2.2" fill="#F4F7FA"/><circle cx="38" cy="17" r="2.2" fill="#F4F7FA"/><path d="M32 25.8C30.2 25.8 28.5 23.6 28.5 22C28.5 20.5 30 19.6 32 19.6C34 19.6 35.5 20.5 35.5 22C35.5 23.6 33.8 25.8 32 25.8Z" fill="#F2A91E"/></svg>
```

### Avatars

- A bot avatar is the logo figure without the outline, `viewBox="8 0 48 48"`, with an accessory colored by `--pg`; the ground is `--pg` mixed at 24 % into ice. The 16 presets are named `<accessory>-<color>`.
- Accessories: `ohne` (none), `schal` (scarf), `muetze` (beanie), `brille` (glasses), `kopfhoerer` (headphones), `fliege` (bow tie), `schopf` (crest), `helm` (helmet).
- Colors: `bernstein #F2A91E`, `gletscher #3E8FC2`, `koralle #E5604D`, `violett #8B6FD6`, `gruen #3FA66B`, `rosa #D9609F`, `gelb #E0B100`, `orange #F2801E`.
- Presets: ohne-bernstein, schal-gletscher, muetze-koralle, brille-violett, kopfhoerer-gruen, fliege-rosa, schopf-gelb, helm-orange, schal-koralle, muetze-gletscher, brille-gruen, kopfhoerer-violett, fliege-bernstein, schopf-rosa, helm-gelb, ohne-gletscher.
- Without a choice, the preset is derived stably from the name.
- Photo: `hx-avatar--photo` with `<img alt="">` instead of the figure.
- Humans: `hx-avatar--human` (round) with an initial or a photo, without a mark.
- Teams get no figure but `span.hx-team-tile` with two letters ("Re") on their color (`--pg`).

The figure inside the avatar is `<svg class="pg" viewBox="8 0 48 48" aria-hidden="true"><g class="pg-fig">` + base figure + accessory + `</g></svg>`. The base figure (the eyes are grouped as `pg-eyes`, so that the offline avatar can close them):

```html
<path d="M32 5C40.5 5 46 11 46 19.5C46 22.5 45.6 24.8 47.2 27.3C51 33 53.5 38.5 53.5 45.5C53.5 54.5 45 59 32 59C19 59 10.5 54.5 10.5 45.5C10.5 38.5 13 33 16.8 27.3C18.4 24.8 18 22.5 18 19.5C18 11 23.5 5 32 5Z" fill="#0E1A2B"/><path d="M32 29C37.5 29 41.5 30.8 44 34.5C46 37.6 47 41.5 47 45.5C47 51.5 41 54.5 32 54.5C23 54.5 17 51.5 17 45.5C17 41.5 18 37.6 20 34.5C22.5 30.8 26.5 29 32 29Z" fill="#F4F7FA"/><path d="M20 34.5C22.5 30.8 26.5 29 32 29C37.5 29 41.5 30.8 44 34.5C44.8 35.8 45.5 37.2 46 38.7C42.3 35.5 37.6 34 32 34C26.4 34 21.7 35.5 18 38.7C18.5 37.2 19.2 35.8 20 34.5Z" fill="#F2A91E"/><g class="pg-eyes"><circle cx="26" cy="17" r="2.2" fill="#F4F7FA"/><circle cx="38" cy="17" r="2.2" fill="#F4F7FA"/></g><path d="M32 25.8C30.2 25.8 28.5 23.6 28.5 22C28.5 20.5 30 19.6 32 19.6C34 19.6 35.5 20.5 35.5 22C35.5 23.6 33.8 25.8 32 25.8Z" fill="#F2A91E"/>
```

The accessories (`fill` or `stroke` in `var(--pg)`):

| Accessory    | Shapes                                                                                                                                                                                                                                                                                                   |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ohne`       | none                                                                                                                                                                                                                                                                                                     |
| `schal`      | `<rect x="15.5" y="25.6" width="33" height="6.2" rx="3.1" fill="var(--pg)"/><rect x="38.5" y="28.5" width="6.4" height="12" rx="3.2" fill="var(--pg)"/>`                                                                                                                                                 |
| `muetze`     | `<path d="M18.6 13.5C18.6 7 24.5 3 32 3C39.5 3 45.4 7 45.4 13.5Z" fill="var(--pg)"/><rect x="17" y="10.6" width="30" height="4.8" rx="2.4" fill="#F4F7FA"/><circle cx="32" cy="3.4" r="3.2" fill="#F4F7FA"/>`                                                                                            |
| `brille`     | `<circle cx="26" cy="17" r="4.7" fill="none" stroke="var(--pg)" stroke-width="1.9"/><circle cx="38" cy="17" r="4.7" fill="none" stroke="var(--pg)" stroke-width="1.9"/><path d="M30.7 16.4H33.3" stroke="var(--pg)" stroke-width="1.9" stroke-linecap="round"/>`                                         |
| `kopfhoerer` | `<path d="M17.2 18C17.2 8.5 23.5 3.2 32 3.2C40.5 3.2 46.8 8.5 46.8 18" fill="none" stroke="var(--pg)" stroke-width="2.8" stroke-linecap="round"/><rect x="13.6" y="14.5" width="6.6" height="11" rx="3.3" fill="var(--pg)"/><rect x="43.8" y="14.5" width="6.6" height="11" rx="3.3" fill="var(--pg)"/>` |
| `fliege`     | `<path d="M32 29.5L24.6 25.4C23.6 24.9 22.6 25.5 22.6 26.6V32.4C22.6 33.5 23.6 34.1 24.6 33.6Z" fill="var(--pg)"/><path d="M32 29.5L39.4 25.4C40.4 24.9 41.4 25.5 41.4 26.6V32.4C41.4 33.5 40.4 34.1 39.4 33.6Z" fill="var(--pg)"/><circle cx="32" cy="29.5" r="2.3" fill="var(--pg)"/>`                 |
| `schopf`     | `<path d="M27 11.5C24 9 20.5 8.3 16.5 9.6M28 9.6C25.5 6.6 22.5 5 18.6 4.8M37 11.5C40 9 43.5 8.3 47.5 9.6M36 9.6C38.5 6.6 41.5 5 45.4 4.8" fill="none" stroke="var(--pg)" stroke-width="2.3" stroke-linecap="round"/>`                                                                                    |
| `helm`       | `<path d="M19.6 12.5C19.6 6.4 25 2.8 32 2.8C39 2.8 44.4 6.4 44.4 12.5Z" fill="var(--pg)"/><rect x="15.8" y="11" width="32.4" height="3.8" rx="1.9" fill="var(--pg)"/><rect x="30.4" y="2.4" width="3.2" height="9" rx="1.6" fill="#0E1A2B" opacity=".28"/>`                                              |

### Icons

Own stroke icons as inline SVG: 1.5px stroke in `currentColor`, round ends, no fill (exception: `stop`). They inherit the text color, so always inline, never as `<img>`.

- Frame: `<svg width="16" height="16" viewBox="…" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`. Size 16px in buttons, 14px in sidebar rows (`hx-sidebar-glyph`) and in the command menu, 12px for chevrons and check marks.
- An icon is always `aria-hidden`; the meaning is carried by the label of the button or by an `aria-label` on the icon button.
- Do not mix in a third-party icon set. If an icon is missing, draw it on the same grid (16 area, 1.5px stroke) and add it here.

The 28 icons, with the content of the `<svg>`:

| Name            | viewBox     | Where                                 | Path data                                                                                                                                                   |
| --------------- | ----------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `chevron-right` | `0 0 12 12` | Breadcrumb, row opens the detail      | `<path d="M4.5 3l3 3-3 3"/>`                                                                                                                                |
| `chevron-left`  | `0 0 16 16` | Back (phone head)                     | `<path d="M10 3L5 8l5 5"/>`                                                                                                                                 |
| `chevron-up`    | `0 0 12 12` | Open the account menu                 | `<path d="M3 7.5l3-3 3 3"/>`                                                                                                                                |
| `chevron-down`  | `0 0 12 12` | Menu buttons (language)               | `<path d="M3 4.5l3 3 3-3"/>`                                                                                                                                |
| `check`         | `0 0 16 16` | Selected menu entry                   | `<path d="M3.5 8.5l3 3 6-7"/>`                                                                                                                              |
| `check-small`   | `0 0 12 12` | Completed step, handle is free        | `<path d="M2.5 6.5l2.3 2.3 4.7-5.3"/>`                                                                                                                      |
| `check-circle`  | `0 0 24 24` | Success page (password changed)       | `<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16 9.6"/>`                                                                                         |
| `close`         | `0 0 14 14` | Close, remove                         | `<path d="M3 3l8 8M11 3l-8 8"/>`                                                                                                                            |
| `plus`          | `0 0 16 16` | Add, connect a machine                | `<path d="M8 3v10M3 8h10"/>`                                                                                                                                |
| `menu`          | `0 0 18 18` | Open the navigation (phone)           | `<path d="M3 5h12M3 9h12M3 13h12"/>`                                                                                                                        |
| `sidebar`       | `0 0 16 16` | Collapse and expand the navigation    | `<rect x="2" y="3" width="12" height="10" rx="2"/><path d="M6 3v10"/>`                                                                                      |
| `panel`         | `0 0 16 16` | Show and hide the side panel          | `<rect x="2" y="3" width="12" height="10" rx="2"/><path d="M10 3v10"/>`                                                                                     |
| `search`        | `0 0 16 16` | Search, command menu                  | `<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/>`                                                                                               |
| `gear`          | `0 0 16 16` | Settings, actions in the command menu | `<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v1.7M8 12.5v1.7M1.8 8h1.7M12.5 8h1.7M3.6 3.6l1.2 1.2M11.2 11.2l1.2 1.2M3.6 12.4l1.2-1.2M11.2 4.8l1.2-1.2"/>` |
| `mcp`           | `0 0 16 16` | MCP server                            | `<path d="M6 2v3M10 2v3M4.5 5h7v2.5a3.5 3.5 0 0 1-7 0zM8 11v3"/>`                                                                                           |
| `skill`         | `0 0 16 16` | Skill                                 | `<path d="M3 2.5h7.5a2 2 0 0 1 2 2v9H5a2 2 0 0 1-2-2zM3 11.5a2 2 0 0 1 2-2h7.5"/>`                                                                          |
| `plugin`        | `0 0 16 16` | Plugin                                | `<path d="M2.5 5L8 2.2 13.5 5v6L8 13.8 2.5 11zM2.5 5L8 7.8 13.5 5M8 7.8v6"/>`                                                                               |
| `moon`          | `0 0 16 16` | Switch to the dark theme              | `<path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7z"/>`                                                                                            |
| `sun`           | `0 0 16 16` | Switch to the light theme             | `<circle cx="8" cy="8" r="3"/><path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1"/>`                         |
| `globe`         | `0 0 16 16` | Language                              | `<circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c2 2 2.5 4 2.5 6S10 12 8 14c-2-2-2.5-4-2.5-6S6 4 8 2z"/>`                                                 |
| `file`          | `0 0 16 16` | File, attachment                      | `<path d="M4 2h5l3 3v9H4zM9 2v3h3"/>`                                                                                                                       |
| `image`         | `0 0 16 16` | Photo, image attachment               | `<rect x="2" y="3" width="12" height="10" rx="2"/><circle cx="6" cy="7" r="1.2"/><path d="M3 12l3.5-3 2.5 2 2-1.5 2 2"/>`                                   |
| `camera`        | `0 0 16 16` | Take a photo                          | `<path d="M2.5 5.5h2.5l1-1.5h4l1 1.5h2.5v7h-11z"/><circle cx="8" cy="9" r="2.3"/>`                                                                          |
| `send`          | `0 0 16 16` | Send                                  | `<path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"/>`                                                                                                     |
| `reply`         | `0 0 16 16` | Reply                                 | `<path d="M6.5 4L3 7.5 6.5 11M3 7.5h6a4 4 0 0 1 4 4V12"/>`                                                                                                  |
| `key`           | `0 0 16 16` | Passkey                               | `<circle cx="5.5" cy="6" r="3"/><path d="M8 8l6 0M11.5 8v2.5M14 8v2"/>`                                                                                     |
| `shuffle`       | `0 0 14 14` | Shuffle the avatar                    | `<path d="M1.5 4h2.2c2.6 0 3.6 6 6.4 6h2.4M10.5 8l2 2-2 2M1.5 10h2.2c.9 0 1.6-.7 2.2-1.6M8 5.4c.6-.8 1.3-1.4 2.1-1.4h2.4M10.5 2l2 2-2 2"/>`                 |
| `stop`          | `0 0 10 10` | Stop the bot (filled)                 | `<rect width="10" height="10" rx="2" fill="currentColor" stroke="none"/>`                                                                                   |

## Motion

Only state marks, the loader and the navigation move. Marks change their shape smoothly in 0.3 s; swaying (thinking) and breathing (working) fade in and out meanwhile. The navigation folds in 150ms, controls change in 120ms. With `prefers-reduced-motion: reduce` everything stands still; shape and word remain.

## Components

One subsection per component, in alphabetical order. "The page provides" names the behaviour that `bundle.css` does not contain.

### AppShell

The frame around every page after sign-in: navigation on the left, head and page on the right, optionally the side panel.

**Classes and structure:**

- `div.hx-root.hx-shell[data-device][data-nav]` > `aside.hx-sidebar.hx-shell-side` (navigation, see `SidebarItem`) + `div.hx-shell-main` (`header.hx-shell-head` with title and actions, then the page: `Page` or chat) + optional `aside.hx-shell-panel` with `span.hx-grip` and its own `header.hx-shell-head`.
- `data-device="desktop|tablet|mobile"` and `data-nav="open|rail|closed"` control the behaviour:
  - Desktop: navigation 280px open, or as a rail (`rail`, 56px).
  - Tablet: a rail by default; when open it lies (320px) over the page.
  - Phone: navigation as a drawer (86 %, at most 320px) over `hx-scrim`, opened through the menu button in the head.
- Elements with `hx-shell-x` disappear in the rail (name, state word, group label, logo and word mark).
- Navigation head: `div.hx-sidebar-header` is 56px high, centred, with a 0 16px padding. Inside it `span.hx-sidebar-brand.hx-shell-x` (8px gap) > `svg.hx-logo` (16px) + `span.hx-sidebar-brand-name` ("pulk" in 600 15/20, letter spacing −0.02em), then the spacer `span.hx-grow.hx-shell-x` and the buttons. Groups as `div.hx-sidebar-group` (or `nav.hx-sidebar-group`) with `div.hx-sidebar-label` (see `SidebarItem`).
- Head: 56px, a fine line (`border`) below it, a 0 24px padding and a 10px gap; in the side panel 0 20px, on the phone (page and panel) 0 16px. On the left the page title, or the avatar with name and state; on the right actions as ghost icon buttons. On the phone the menu or back button on the left, actions only as icons.
- Page title: `div.hx-shell-heading` (a column that fills the space) > `h1.hx-shell-title` (500 15/20, `heading`; titles that are too long end with "…") + optional `span.hx-state`, which stands at the left below the title. In the side panel the title is `span.hx-shell-title`. A path stands as `div.hx-crumb` with an `h1` at the end (see `Page`); its separators are `span.hx-icon`.
- `span.hx-icon` is the slot for a 14–16px icon in `muted-foreground` (chevron, separator), centred and without shrinking.
- Side panel: on the right, width from 320px, can be dragged with `hx-grip` (keyboard: arrow keys). Tablet: lies over the page. Phone: full screen. Key-value data in the panel as `dl.hx-dl` (`hx-dl--end` puts the values right-aligned on one line).
- Account row at the bottom of the navigation: `div.hx-sidebar-foot` (8px padding, a line in `sidebar-border` on top) > optional the account menu `div.hx-popover.hx-menu.hx-menu--account` (248px, see `Menu`: name, theme as `SegmentedControl`, language, machines, settings, keyboard shortcuts, sign out) + `button.hx-sidebar-item.hx-sidebar-account`. The row is 44px high on every device and holds `BotAvatar` + `span.hx-sidebar-account-text.hx-shell-x` (a column: `span.hx-sidebar-item-name` and below it `span.hx-sidebar-item-sub` in mono) + `span.hx-icon.hx-shell-x` (chevron).
- Keyboard shortcuts (⌘K search, ⌘B navigation, ⌘. side panel, ? overview) are shown with `kbd.hx-kbd` in `span.hx-keys`; the overview is `KeyboardShortcuts` in `div.hx-shell-layer`.
- Tablet and phone: every button in the head and every row of the navigation is at least 44px high, icon buttons 44 × 44px (G1, see [Touch sizes](#touch-sizes)).
- Loading: `span.hx-skel` bars in place of the content. No connection to the hub: a line below the head with the mark `offline`.

**Older frame classes in `bundle.css`.** The section "App frame" of `bundle.css` keeps a simpler frame from before the screens: `hx-app` (flex frame), `hx-main` (main column), `hx-topbar` with `hx-topbar-title` and `hx-topbar-meta` (56px head), `hx-scroll` (scrolling area), `hx-column` (centered column, at most 720px) with `hx-thread` (gaps of a chat thread), `hx-page-title` (20/28, 500) and `hx-page-desc`, `hx-panel` with `hx-panel-header` and `hx-panel-body` (320px detail panel), and `hx-file` with `hx-file-name` (a file row in mono). The screens use the `hx-shell-*` classes above.

**The page provides:** switching `data-nav`, dragging the grip, opening the account menu, focus handling when the drawer and the panel open, Escape closes.

**Do and don't:** do keep lines to the few fixed ones (right of the navigation, below the head, left of the panel). Don't show the side panel open by default; it opens on demand.

**Example:**

```html
<div class="hx-root hx-shell" data-theme="light" data-device="desktop" data-nav="open">
  <aside class="hx-sidebar hx-shell-side" aria-label="Navigation">
    <div class="hx-sidebar-header">
      <span class="hx-sidebar-brand hx-shell-x"><svg class="hx-logo" width="16" height="16" viewBox="0 0 64 64" aria-hidden="true"><!-- logo paths, see Logo --></svg><span class="hx-sidebar-brand-name">pulk</span></span>
      <span class="hx-grow hx-shell-x"></span>
      <button class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Collapse navigation"><!-- sidebar icon --></button>
    </div>
    <nav class="hx-sidebar-group" aria-label="Bots">
      <div class="hx-sidebar-label hx-shell-x">Bots</div>
      <!-- SidebarItem rows -->
    </nav>
    <div class="hx-sidebar-foot">
      <button class="hx-sidebar-item hx-sidebar-account" aria-haspopup="menu" aria-expanded="false"><span class="hx-avatar hx-avatar--sm hx-avatar--human" aria-hidden="true">L</span><span class="hx-sidebar-account-text hx-shell-x"><span class="hx-sidebar-item-name">Lena</span><span class="hx-sidebar-item-sub">lena@pulk.dev</span></span><span class="hx-icon hx-shell-x" aria-hidden="true"><!-- chevron-up icon --></span></button>
    </div>
  </aside>
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading"><h1 class="hx-shell-title">Builder</h1></div>
      <button class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Show side panel" aria-pressed="true"><!-- panel icon --></button>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-stack"><span class="hx-skel" style="width:60%"></span></div>
    </div>
  </div>
  <aside class="hx-shell-panel" aria-label="Side panel" style="width: 360px">
    <span class="hx-grip" role="separator" aria-orientation="vertical" tabindex="0" aria-label="Resize side panel"></span>
    <header class="hx-shell-head"><span class="hx-shell-title">Bot details</span></header>
    <section class="hx-stack">
      <h2 class="hx-section-title">Runs on</h2>
      <dl class="hx-dl hx-dl--end"><dt>Machine</dt><dd>studio-mac · online</dd><dt>Model</dt><dd>Sonnet · effort medium</dd></dl>
    </section>
  </aside>
</div>
```

### ApprovalCard

Holds the bot until you decide: a card with a sentence, a command and actions, in the chat history and built the same way under "Needs you".

**Classes and structure:**

- `div.hx-approval[role=group]` > `div.hx-approval-head` (diamond + "Approval needed") + `p.hx-approval-text` (what the bot wants to do, one sentence) + `div.hx-code` with the command + `div.hx-approval-actions`.
- Actions: "Approve" (primary), "Deny" (`hx-btn--outline`) and on the right "Always allow" plus the command (for example "Always allow git push") (`hx-btn--ghost` + `hx-approval-always`). On the phone the first two share the width, "Always allow" stands below them.
- Afterwards a line replaces the card: in the chat `ul.hx-steps`, under "Needs you" `div.hx-need-done` ("You approved git push for Reviewer. It continues."), with the command as `code.hx-code-inline`.
- If the decision could not be sent: `p.hx-approval-error` with the cause below the actions; the buttons stay.
- Meanwhile the bot is in `waiting` ("needs approval"); the status line above the composer says "Paused at git push · waiting for you", and the navigation counts it in the entry "Needs you".

**The page provides:** sending the decision and replacing the card with the result line.

**Do and don't:** do state in one sentence what the bot wants to do. Don't make "Deny" destructive; it is `hx-btn--outline`.

**Example:**

```html
<div class="hx-approval" role="group" aria-label="Approval request">
  <div class="hx-approval-head"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>Approval needed</div>
  <p class="hx-approval-text">Push the branch with the review fixes to the remote.</p>
  <div class="hx-code"><pre><span class="t-prompt">$</span> git push origin review/rate-limit</pre></div>
  <div class="hx-approval-actions">
    <button class="hx-btn">Approve</button>
    <button class="hx-btn hx-btn--outline">Deny</button>
    <button class="hx-btn hx-btn--ghost hx-approval-always">Always allow git push</button>
  </div>
</div>
```

### AuthCard

Sign in, sign up, enter a code, reset the password: the logo above a card, in front of the app shell.

**Classes and structure:**

- `div.hx-root.hx-auth[data-device]` > `div.hx-auth-tools` (top right: language as a ghost button with globe and `Menu`, theme as an icon button moon/sun) + `div.hx-auth-brand` (centred; `svg.hx-logo` 56px, "pulk") + `main.hx-auth-card` > `h1` + `p.hx-hint` + fields + primary button + links. The sign-in screens use these classes instead of their own styles for the frame.
- Desktop: card 400px on `sidebar` ground. Tablet: 460px, the word mark "pulk" in 30px, fields and buttons of the card 44px high in 15px. Phone: without a card on `background`, fields and buttons of the card and the rows of the language menu 48px high in 16px (X1 in [Touch sizes](#touch-sizes)).
- Language menu: `div.hx-popover.hx-menu[role=menu]` (in `hx-auth-tools` at least 184px wide, 2px gap) > one `button.hx-menu-item[role=menuitemradio]` per language: 32px, padding 0 10px, radius 4px, 13/20, the check mark `span.hx-menu-check` at the end; selected (`aria-checked="true"`) on `accent`. Tablet 44px in 15px, phone 48px in 16px (X1).
- Separator between passkey and password: `div.hx-or` ("or"). Consent: `Checkbox`; on tablet and phone `.hx-auth .hx-check` has a 10px padding at top and bottom and is at least 44px high.
- Links: `a.hx-link`, in the sign-in `inline-block` in 13/20; on tablet and phone with a 12px padding at top and bottom. Several links in one line stand in `div.hx-auth-links` (spread, 12px gap, they wrap).
- Field errors: `span.hx-hint.hx-hint--error[role=alert]` below the field (12/16 in `destructive`); the field carries `aria-invalid`. Sign-in errors as one sentence above the button in `div.hx-auth-error[role=alert]` (padding 10px 12px, line and text in `destructive`, radius 6px, 13/20).
- Code input: `input.hx-input.hx-input--mono.hx-input--code`, 44px high (phone 48px), 20px text on every device, letter spacing 0.3em, centred.
- In the card: `hx-state` with an 8px gap in 13px; the head of a `CodeBlock` has an 8px padding on top and 16px on the right.
- In progress ("Signing in …", "Sending …"): the primary button is `hx-btn--busy`, disabled, with `hx-loader` in front.
- Flows: Sign in → code from the authenticator app → app; passkey; recovery code; forgot password → link by email → new password. Sign-up → email code → choose an avatar; invitation → avatar.

**The page provides:** opening and closing the language menu, `aria-checked` of the selected language, the theme switch, `aria-invalid` and the error texts, form submission and the flows above.

**Do and don't:** do put errors below the field and name the next step. Don't show the app shell behind the card.

**Example:**

```html
<div class="hx-root hx-auth" data-device="desktop">
  <div class="hx-auth-tools">
    <button class="hx-btn hx-btn--ghost hx-btn--sm" aria-haspopup="menu" aria-expanded="true" aria-label="Language: English"><!-- globe icon -->English</button>
    <div class="hx-popover hx-menu" role="menu" aria-label="Language">
      <button class="hx-menu-item" role="menuitemradio" aria-checked="true">English<span class="hx-menu-check" aria-hidden="true">✓</span></button>
      <button class="hx-menu-item" role="menuitemradio" aria-checked="false">Deutsch</button>
    </div>
    <button class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Switch to dark theme"><!-- moon icon --></button>
  </div>
  <div class="hx-auth-brand"><svg class="hx-logo" width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><!-- logo paths, see Logo --></svg><span>pulk</span></div>
  <main class="hx-auth-card">
    <div><h1>Sign in</h1><p class="hx-hint">With a passkey or with email and password.</p></div>
    <button class="hx-btn hx-btn--outline"><!-- key icon -->Sign in with a passkey</button>
    <div class="hx-or">or</div>
    <div class="hx-auth-error" role="alert">Email or password is wrong. Try again or reset your password.</div>
    <label class="hx-field"><span class="hx-label">Email</span><input class="hx-input" type="email" aria-invalid="true"><span class="hx-hint hx-hint--error" role="alert">Enter an email address.</span></label>
    <label class="hx-field"><span class="hx-label">Password</span><input class="hx-input" type="password"></label>
    <button class="hx-btn hx-btn--busy" disabled><span class="hx-loader" aria-hidden="true"></span>Signing in …</button>
    <div class="hx-auth-links"><a class="hx-link" href="#">Forgot password?</a><a class="hx-link" href="#">Create account</a></div>
  </main>
</div>
<label class="hx-field"><span class="hx-label">Code from the authenticator app</span><input class="hx-input hx-input--mono hx-input--code" inputmode="numeric" autocomplete="one-time-code"></label>
```

### Badge

Status in one or two words. The normal case is not a badge but `span.hx-state`: mark + word in `muted-foreground`, without a surface.

**Classes and structure:**

- State: `<span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>needs approval</span>`. `data-state` is `idle | thinking | working | waiting | blocked | done | offline | loading`. In the navigation the word stands before the mark.
- Fixed words (English · German): "ready" · "bereit", "thinking" · "denkt nach", "working" · "arbeitet", "needs approval" · "wartet auf Freigabe", "has a question" · "hat eine Frage", "blocked" · "blockiert", "done" · "fertig", "offline" · "offline". The color is only in the small mark.
- `hx-state--soft` puts a tinted ground below it. Only in overviews (state legend).
- `span.hx-badge` (neutral on `secondary`) for counters and labels; `hx-badge--outline` for harness names and model names (with `hx-badge--mono`).
- Harness state in lists: `hx-badge--warn-soft` ("Codex · not signed in"), `hx-badge--info-soft` ("Update"), `hx-badge--ok-soft`. The word carries the meaning.
- The filled variants `hx-badge--primary | hx-badge--success | hx-badge--warning | hx-badge--destructive | hx-badge--info` are exceptions: at most one per view.
- `span.hx-count` is the counter of open things in the navigation (neutral, with `aria-label`).

**The page provides:** the state word in the user's language and the `aria-label` of a counter.

**Do and don't:** do use `hx-state` for bot states. Don't use more than one filled badge per view, and never color alone.

**Example:**

```html
<span class="hx-state" data-state="working"><span class="hx-mark" data-state="working" aria-hidden="true"></span>working</span>
<span class="hx-badge">3 bots</span>
<span class="hx-badge hx-badge--outline">Claude Code</span>
<span class="hx-badge hx-badge--outline hx-badge--mono">claude-sonnet-4-5</span>
<span class="hx-badge hx-badge--warn-soft">Codex · not signed in</span>
<span class="hx-badge hx-badge--info-soft">Update</span>
<span class="hx-badge hx-badge--ok-soft">Signed in</span>
<span class="hx-count" aria-label="4 waiting">4</span>
```

### BotAvatar

Shows a bot as a tile with a penguin figure (accessory plus color) or an own photo; the state mark sits at the bottom right.

**Classes and structure:**

- Sizes: `hx-avatar--sm` (20px: sidebar, lists, cards), default (28px: chat head, history), `hx-avatar--lg` (40px), `hx-avatar--xl` (56px: side panel, bot form, avatar editor).
- Figure: `hx-avatar--pg` with `svg.pg` (see [Avatars](#avatars) for the figure, the accessories, the 8 colors and the 16 presets). The accessory takes its color from `--pg`.
- Photo: `hx-avatar--photo` with `<img alt="">` instead of the figure.
- Humans: `hx-avatar--human` (round) with an initial or a photo, without a mark.
- Offline: figure grey and half transparent, eyes closed, dashed border (`data-state="offline"` on the tile).
- The mark (`hx-mark`) shows the state; `data-state="static"` on the tile means the tile itself does not move. Next to chat messages and in cards the avatar stands without a mark. `hx-avatar--bare` hides the mark.
- On a ground other than `background`, set `--ground` (in the sidebar and the shell this happens by itself).
- Several avatars in a row: `span.hx-avatar-stack` with `role="img"` and an `aria-label` naming the bots.
- Teams get `span.hx-team-tile` with two letters ("Re") on their color (`--pg`).

| State      | English                         | German                               | Mark                                    |
| ---------- | ------------------------------- | ------------------------------------ | --------------------------------------- |
| `idle`     | ready                           | bereit                               | large grey dot, stands still            |
| `thinking` | thinking                        | denkt nach                           | small dot, sways                        |
| `working`  | working                         | arbeitet                             | dot, shrinks and grows                  |
| `waiting`  | needs approval · has a question | wartet auf Freigabe · hat eine Frage | diamond                                 |
| `blocked`  | blocked                         | blockiert                            | square, turned by 90°                   |
| `done`     | done                            | fertig                               | green dot                               |
| `offline`  | offline                         | offline                              | hollow ring                             |
| `loading`  | loading                         | lädt                                 | walks through all the shapes (`Loader`) |

The mark changes smoothly into the new shape in 0.3 s; the movement fades in and out meanwhile. For that the element stays, only `data-state` changes. With `prefers-reduced-motion: reduce` everything stands still.

**The page provides:** the figure (or the photo), `--pg`, the preset derived from the name, and the state change on the same element.

**Do and don't:** do keep the avatar `aria-hidden`; the name and the state word stand next to it as text or in the `aria-label` of the row. Don't replace the mark on a state change; change `data-state`.

**Example:**

```html
<span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true" style="--pg: #8B6FD6">
  <svg class="pg" viewBox="8 0 48 48" aria-hidden="true"><g class="pg-fig"><!-- base figure + brille accessory, see Avatars --></g></svg>
  <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
</span>
<span class="hx-avatar hx-avatar--human" aria-hidden="true">L</span>
<span class="hx-team-tile" style="--pg:#3E8FC2" aria-hidden="true">Re</span>
```

### Button

Triggers an action; at most one primary button (`.hx-btn`) per view. Besides focus and the active state, it is the only place with the accent color.

**Classes and structure:**

- `hx-btn` plus one variant `hx-btn--secondary | hx-btn--outline | hx-btn--ghost | hx-btn--destructive`, size `hx-btn--sm` (28px) / default (32px) / `hx-btn--lg` (36px), `hx-btn--icon` for square icon buttons (then set `aria-label`).
- `hx-btn--ghost` is the default choice for everything secondary (head actions, cancel in the footer of a page): text in `muted-foreground`, a ground only on hover. A ghost button that keeps something open (details panel) carries `aria-pressed="true"`. "Cancel" in a dialog is `hx-btn--outline`.
- `hx-btn--outline` has a quiet border in `border`; the label carries the button, not the border.
- As a link: `a.hx-btn` has no underline; its content is centred as in a `<button>`.
- In progress: `hx-btn--busy` with `hx-loader` before the text, 8px gap ("Signing in …", "Creating …"); the button is disabled meanwhile.
- Tablet and phone: every button is at least 44px high, icon buttons 44 × 44px, `hx-btn--sm` too (G1, see [Touch sizes](#touch-sizes)). The sizes above apply on the desktop. Larger buttons stay large (sign-in on the phone 48px).

**The page provides:** a `<button>` with the verb first ("Create bot" / "Bot erstellen", "Approve" / "Erlauben").

**Do and don't:** do use `hx-btn--destructive` only for what cannot be undone. Don't make "Deny" ("Ablehnen") in the approval destructive; it is `hx-btn--outline`.

**Example:**

```html
<button class="hx-btn">Create bot</button>
<button class="hx-btn hx-btn--secondary">Approve</button>
<button class="hx-btn hx-btn--outline">Deny</button>
<button class="hx-btn hx-btn--ghost">Cancel</button>
<button class="hx-btn hx-btn--destructive">Revoke access</button>
<button class="hx-btn hx-btn--sm">Send</button>
<button class="hx-btn hx-btn--lg">Connect a machine</button>
<button class="hx-btn" disabled>Create bot</button>
<button class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Details">i</button>
<a class="hx-btn hx-btn--secondary" href="#">Open docs</a>
<button class="hx-btn hx-btn--busy" disabled><span class="hx-loader" aria-hidden="true"></span>Creating …</button>
```

### Callout

A note in a form or on a page that explains a consequence or an error: no toast, no banner above the app.

**Classes and structure:**

- `div.hx-callout` with a variant:
  - `hx-callout--warn` (soft ground in `state-waiting-soft`): a consequence of the choice. "**laptop is offline since 09:40.** You can create the bot now. It starts as soon as the machine is back."
  - `hx-callout--info` (`muted`): a neutral explanation.
  - `hx-callout--ok` (`state-done-soft`): something worked ("Machine answered").
  - The first sentence in `<b>` (500), then the next step. A command stands in it as `hx-code`.
- `div.hx-alert`: loading or saving failed. Border in `destructive`, the cause in `<b>`, on the right "Try again".
- `div.hx-danger`: danger zone at the end of a settings page (delete bot, remove machine). Title in `<b>`, one sentence on the consequence in `<span>`, on the right the `hx-btn--destructive` button. The confirmation follows as a `Dialog`.

**The page provides:** "Try again" and the confirmation dialog of the danger zone.

**Do and don't:** do name the cause first and then the next step. Don't use a callout for success messages that need no action, and don't put it above the app.

**Example:**

```html
<div class="hx-callout hx-callout--warn" role="status">
  <div><b>Codex is not signed in on build-box.</b> Sign in there once. The bot uses your own subscription and starts after that.</div>
  <div class="hx-code"><div class="hx-code-head"><span>On build-box</span><button class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button></div><pre><span class="t-prompt">$</span> codex login</pre></div>
</div>
<div class="hx-callout hx-callout--ok" role="status"><div><b>studio-mac answered.</b> Check the name and connect it.</div></div>
<div class="hx-alert" role="alert"><div><b>Could not load the machines.</b> The hub did not answer.</div><button class="hx-btn hx-btn--outline hx-btn--sm">Try again</button></div>
<div class="hx-danger"><div><b>Delete bot</b><span>Its chats and workspace are removed. This cannot be undone.</span></div><button class="hx-btn hx-btn--destructive">Delete bot</button></div>
```

### Card

A bordered surface for exactly one separate thing. The exception, not the grid: pages consist of sections (`hx-section`) that space separates.

**Classes and structure:**

- `section.hx-card` > optional `header.hx-card-header` (`h3.hx-card-title`, `p.hx-card-desc`), `div.hx-card-body`, optional `footer.hx-card-footer`.
- In the detail panel and in forms: `div.hx-section` with `h3.hx-section-title`.
- Key-value pairs as `div.hx-kv` with `div.hx-kv-row` (label on the left in `muted-foreground`, value on the right).

**The page provides:** nothing beyond the markup.

**Do and don't:** don't put a card inside a card, don't build card grids, don't wrap every form group in a card. No shadow, no inner dividing line.

**Example:**

```html
<section class="hx-card">
  <header class="hx-card-header">
    <div><h3 class="hx-card-title">falke-vm</h3><p class="hx-card-desc">Daemon 0.4.2 · connected since 09:14</p></div>
    <span class="hx-state" data-state="done"><span class="hx-mark" data-state="done" aria-hidden="true"></span>online</span>
  </header>
  <div class="hx-card-body">
    <div class="hx-kv">
      <div class="hx-kv-row"><span>Address</span><span class="hx-mono">10.0.4.17:7420</span></div>
      <div class="hx-kv-row"><span>System</span><span>Ubuntu 24.04 · 8 cores</span></div>
    </div>
  </div>
</section>
```

### ChatMessage

The chat history: messages of a bot stand on the left without a bubble, your own on the right as a bubble.

**Classes and structure:**

- History: `div.hx-chat-list` (scrolls, newest at the bottom, padding 24px 24px 20px, on the phone 16px 16px 20px) > `div.hx-chat-col` (at most 800px, 22px gap). A change of day as `div.hx-day[role=separator]` ("Today").
- Bot: `article.hx-msg` > avatar (28px, without a mark) + `div.hx-msg-body` > `div.hx-msg-meta` (name, `<time>`) + paragraphs `<p>` in 14/22. After them, in the same body:
  - `ul.hx-steps`: what the bot did, one line per step in mono 12/18 with a check icon (12px).
  - `ApprovalCard` for an approval, `div.hx-code` for commands and output.
  - `button.hx-attachment` (file with size; 36px high on the desktop, 44px on tablet and phone) and `button.hx-thumb` (image 132×96).
- You: `article.hx-msg--me` > `div.hx-bubble` + `<time>`. If a second own message follows directly, it gets `hx-msg--me-cont`. A reply to an earlier message quotes it with `button.hx-quote` (name in `<b>`, one line of text) above the bubble; on tablet and phone the quote is at least 44px high.
- In a team chat: mentions as `span.hx-mention` ("@Builder") in primary blue; a bot answers only when it is mentioned.
- Paths and commands in the text as `code.hx-code-inline`, in `hx-msg-body` too. Emphasis with `<b>` or `<strong>` is set in 500. Long lines in the `pre` of an `hx-code` scroll horizontally.
- `hx-note`: a small note line (12/16 in `muted-foreground`).
- Empty chat: `div.hx-chat-list.hx-chat-list--empty` (centred, 24px padding, phone 16px) > `EmptyState` with the avatar (`hx-avatar--xl`) as media, the name as title, one sentence about the role and two or three suggestions as outline buttons in `div.hx-empty-actions.hx-empty-actions--stack`.

**The page provides:** scrolling to the newest message, opening attachments and quotes.

**Do and don't:** do keep bot messages without a bubble. Don't put tinted surfaces behind bot messages.

**Example:**

```html
<div class="hx-chat-list">
  <div class="hx-chat-col">
    <div class="hx-day" role="separator">Today</div>
    <article class="hx-msg--me" aria-label="You, 10:02"><div class="hx-bubble">Review the rate limiting change and fix what you find.</div><time>10:02</time></article>
    <article class="hx-msg">
      <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true" style="--pg: #8B6FD6"><!-- figure --></span>
      <div class="hx-msg-body">
        <div class="hx-msg-meta"><span>Reviewer</span><time>10:03</time></div>
        <p>Two findings: the limiter counted internal services, and the test for the header was missing. I fixed both in <code class="hx-code-inline">src/limits.ts</code>.</p>
        <ul class="hx-steps" aria-label="Steps"><li><!-- check-small icon --><span>Read the diff of 4 files</span></li><li><!-- check-small icon --><span>Ran npm test · 44 passed</span></li></ul>
        <div class="hx-row"><button class="hx-attachment"><!-- file icon -->limits-report.md <small>4 KB</small></button></div>
      </div>
    </article>
    <article class="hx-msg--me" aria-label="You, 10:05">
      <button class="hx-quote"><b>Reviewer</b><span>Two findings: the limiter counted internal services …</span></button>
      <div class="hx-bubble">Good. Ask <span class="hx-mention">@Builder</span> to deploy it after lunch.</div>
      <time>10:05</time>
    </article>
  </div>
</div>
```

### Checkbox

A consent or a multiple choice: a button with `role="checkbox"`; the box is `span.hx-checkbox`.

**Classes and structure:**

- Single: `button.hx-check[role=checkbox][aria-checked]` > `span.hx-checkbox` + text ("I agree to the Terms of Service and the Privacy Policy.").
- In a bordered list: `div.hx-items` > `button.hx-check-row.hx-item[role=checkbox]` > `span.hx-checkbox` + name and side info (for example skills and MCP servers of a bot).
- Checked: the box in `primary` with a check mark in `primary-foreground`.

**The page provides:** toggling `aria-checked` on click.

**Do and don't:** do use a checkbox for choices that apply with "Save". Don't use it for rights that apply at once; use `Switch`.

**Example:**

```html
<button class="hx-check" role="checkbox" aria-checked="false"><span class="hx-checkbox" aria-hidden="true"></span><span>I agree to the Terms of Service and the Privacy Policy.</span></button>
<div class="hx-items">
  <button class="hx-item hx-check-row" role="checkbox" aria-checked="true"><span class="hx-checkbox" aria-hidden="true"></span><span class="hx-grow">reviewing-changes</span><span class="hx-hint">Skill · reviews a diff and reports findings</span></button>
  <button class="hx-item hx-check-row" role="checkbox" aria-checked="false"><span class="hx-checkbox" aria-hidden="true"></span><span class="hx-grow">linear</span><span class="hx-hint">MCP server · not connected</span></button>
</div>
```

### CodeBlock

Shows file content or a command to copy, in Geist Mono 12/20 on `code`, without a border.

**Classes and structure:**

- `div.hx-code` > `div.hx-code-head` (file name or "Terminal" + "Copy") + `pre`. Follows the theme.
- Commands get the prompt `<span class="t-prompt">$</span>`.
- `hx-code--terminal` (dark in both themes, tokens `terminal-*`) is an option for pages on which a command is the actual content (installation guide). In the app interface use the quiet default form.
- Inline code outside a chat message: `code.hx-code-inline`.

**The page provides:** the text and the copy action (`navigator.clipboard.writeText` in the click handler, then "Copied" for a moment).

**Do and don't:** don't use colorful syntax highlighting. Don't use `hx-code--terminal` inside the app interface.

**Example:**

```html
<div class="hx-code">
  <div class="hx-code-head"><span>Terminal</span><button class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button></div>
  <pre><span class="t-prompt">$</span> pulk pair 7KQ2-M9XD</pre>
</div>
```

### CommandMenu

The search over everything (⌘K): bots, teams, settings, MCP servers, skills, plugins, pages and actions, in groups.

**Classes and structure:**

- `div.hx-cmd` (layer above `overlay`) > `div.hx-cmd-box[role=dialog]` > `div.hx-cmd-head` + `div.hx-cmd-list[role=listbox]` + `div.hx-cmd-foot`.
- Head row `div.hx-cmd-head`: 52px, 0 14px padding, 10px gap, a line below > `span.hx-icon` (search) + `input.hx-cmd-input[role=combobox]` + `span.hx-keys` with `kbd.hx-kbd` "Esc".
- Groups: `div.hx-menu-group[role=group]` > `div.hx-cmd-group` (name of the group) + hits. A hit is `button.hx-sidebar-item[role=option]`: 36px on the desktop, 44px on tablet and phone. The selected one carries `aria-selected="true"` and lies on `accent`.
- A hit carries its kind on the right: the state for bots, "on/off" for extensions (as `span.hx-sidebar-item-sub`), the shortcut for actions.
- On the phone the menu fills the screen.
- Empty: `div.hx-cmd-empty[role=status]` centred in `muted-foreground` (28px 12px padding, 13/20): "No results for …". When you type a command like "add", the create actions appear at the top.
- Footer, on the desktop only: `div.hx-cmd-foot` (8px 14px padding, 16px gap, a line on top, 12/16 in `muted-foreground`) > one `span.hx-cmd-hint` per hint > `span.hx-keys` + text ("↑↓ to move", "↵ to open"). Tablet and phone show no footer.

**The page provides:** filtering, arrow keys with `aria-selected` (only the attribute, no styles), Enter runs, Escape closes, focus back to the trigger.

**Do and don't:** do reuse the sidebar row (`hx-sidebar-item`) for hits and show the kind of each hit on the right.

**Example:**

```html
<div class="hx-cmd">
  <div class="hx-cmd-box" role="dialog" aria-modal="true" aria-label="Command menu">
    <div class="hx-cmd-head"><span class="hx-icon" aria-hidden="true"><!-- search icon --></span><input class="hx-cmd-input" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-label="Search bots, teams, settings and actions" placeholder="Search or run a command …"><span class="hx-keys"><kbd class="hx-kbd">Esc</kbd></span></div>
    <div class="hx-cmd-list" id="cmd-list" role="listbox" aria-label="Results">
      <div class="hx-menu-group" role="group" aria-labelledby="cmd-g1"><div class="hx-cmd-group" id="cmd-g1">Bots</div>
        <button class="hx-sidebar-item" role="option" aria-selected="true"><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"></span><span class="hx-sidebar-item-name">Reviewer</span><span class="hx-state" data-state="waiting">needs approval<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span></button>
      </div>
      <div class="hx-menu-group" role="group" aria-labelledby="cmd-g2"><div class="hx-cmd-group" id="cmd-g2">MCP servers</div>
        <button class="hx-sidebar-item" role="option" aria-selected="false"><span class="hx-sidebar-glyph" aria-hidden="true"><!-- mcp icon --></span><span class="hx-sidebar-item-name">github</span><span class="hx-sidebar-item-sub">on for 3 bots</span></button>
      </div>
    </div>
    <div class="hx-cmd-foot"><span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">↑</kbd><kbd class="hx-kbd">↓</kbd></span>to move</span><span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">↵</kbd></span>to open</span></div>
  </div>
</div>
<!-- without hits, in place of the groups in hx-cmd-list: -->
<div class="hx-cmd-empty" role="status">No results for "deploy"</div>
```

### Composer

The chat input at the foot of the history: optionally a status line, below it the field, the bar and the context meter.

**Classes and structure:**

- `div.hx-chat-foot` (padding 0 24px 12px, phone 0 16px 16px) > `div.hx-chat-foot-col` (at most 800px, centred) > optional `div.hx-chat-status[role=status]` + `div.hx-composer` + `div.hx-composer-ctx[role=meter]`.
- In a team chat: `div.hx-chat-foot.hx-chat-foot--team`, 24px padding at the bottom on desktop and tablet; team chats have no context meter.
- Status line: mark + `span.hx-chat-status-text` (fills the line, shortens with "…") + "Stop" on the right. Content: the current step ("Editing src/routes/public.ts"), queued messages ("1 queued"). For an approval: "Paused at git push · waiting for you". The state word itself stands only in the chat head.
- `div.hx-composer` (phone 4px gap) > `div.hx-composer-row` (6px gap, aligned at the top; phone 4px, aligned at the bottom) > attach button (`+`, menu: File, Photo, Take a picture) + `textarea.hx-composer-input` (at least 32px, tablet 44px, phone 44px with an 11px padding at top and bottom), on the phone "Send" too.
- Below it, on desktop and tablet, `div.hx-composer-tools` (8px gap) > `div.hx-composer-bar` (moved 4px to the left) with three picker buttons `hx-btn--ghost hx-btn--sm hx-composer-pick` (model, effort, rights, each with `span.hx-composer-caret` "▾" in 10px) + on the right "Send" as `hx-btn.hx-composer-send` (primary, with an icon, 8px gap).
- Context: `span.hx-meter` (120×4px) > `span.hx-meter-fill` (width = share) + `span.hx-meter-limit` at 60 %, next to it "Context 31 % · 124k / 400k". At 60 % the session restarts and hands over to itself.
- On the phone the context meter stands as the last child in the bar: `div.hx-composer-ctx.hx-composer-ctx--inline[role=meter]` (on the right, 6px gap) > `span.hx-meter.hx-meter--sm` (28px, without `hx-meter-limit`) + value.
- The menus of the picker buttons are `div.hx-popover.hx-menu.hx-menu--compact` (rows 30px on the desktop). `/` opens `hx-menu hx-menu--list` above the field with commands and skills in groups; typing filters ("/re"). `@` opens `hx-menu hx-menu--mention`. See `Menu`.
- The placeholder names the recipient: "Message Reviewer … type / for commands and skills"; in a team "Message release … mention a bot with @".
- A reply to a message shows a line with the quote and "×" (Cancel reply) above the field; attachments stand in the field as `hx-attachment` with a remove button.
- Tablet and phone: picker buttons, Send, Stop, "×" and the buttons of an approval are 44px high, attachments 44px, quotes at least 44px (G1, see [Touch sizes](#touch-sizes)).

**The page provides:** Enter sends, Shift+Enter breaks the line; the menus of the pickers and of the attach button; the `/` popover; the meter values.

**Do and don't:** do keep the state word in the chat head, not in the status line. On the phone the picker buttons get narrower (at most 150px).

**Example:**

```html
<div class="hx-chat-foot">
  <div class="hx-chat-foot-col">
    <div class="hx-chat-status" role="status"><span class="hx-mark" data-state="working" aria-hidden="true"></span><span class="hx-chat-status-text">Editing src/routes/public.ts · 1 queued</span><button class="hx-btn hx-btn--outline hx-btn--sm"><!-- stop icon -->Stop</button></div>
    <div class="hx-composer">
      <div class="hx-composer-row">
        <button class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture"><!-- plus icon --></button>
        <textarea class="hx-composer-input" rows="2" aria-label="Message Builder" placeholder="Message Builder … type / for commands and skills"></textarea>
      </div>
      <div class="hx-composer-tools">
        <div class="hx-composer-bar">
          <button class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu"><span>Sonnet</span><span class="hx-composer-caret" aria-hidden="true">▾</span></button>
          <button class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu"><span>Effort medium</span><span class="hx-composer-caret" aria-hidden="true">▾</span></button>
          <button class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu"><span>Auto-accept edits</span><span class="hx-composer-caret" aria-hidden="true">▾</span></button>
        </div>
        <span class="hx-grow"></span>
        <button class="hx-btn hx-btn--sm hx-composer-send">Send<!-- send icon --></button>
      </div>
    </div>
    <div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="31" aria-label="Context used: 31 %">
      <span class="hx-meter" aria-hidden="true"><span class="hx-meter-fill" style="width:31%"></span><span class="hx-meter-limit" style="left:60%"></span></span>
      <span>Context 31 % · 124k / 400k</span>
    </div>
  </div>
</div>
<!-- phone: the meter as the last child of the bar -->
<div class="hx-composer-bar">
  <button class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu"><span>Sonnet</span><span class="hx-composer-caret" aria-hidden="true">▾</span></button>
  <div class="hx-composer-ctx hx-composer-ctx--inline" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="31" aria-label="Context used: 31 %"><span class="hx-meter hx-meter--sm" aria-hidden="true"><span class="hx-meter-fill" style="width:31%"></span></span><span>31 %</span></div>
</div>
```

### DataTable

A table only for real multi-column data that you compare column by column (runs, costs, logs). For machines, bots and files use `ItemList`.

**Classes and structure:**

- `table.hx-table` without a card around it: head in `muted-foreground`, fine horizontal lines, no vertical ones.
- Clickable rows get `tabindex="0"`, and `aria-selected="true"` for the open row.
- Numbers right-aligned in mono (`td.num`); status as `hx-state`.

**The page provides:** opening a row and setting `aria-selected`.

**Do and don't:** don't use a table where `ItemList` or `GridList` fits.

**Example:**

```html
<table class="hx-table">
  <thead><tr><th>Machine</th><th>Status</th><th>Harnesses</th><th class="num">Bots</th><th>Last seen</th></tr></thead>
  <tbody>
    <tr tabindex="0" aria-selected="true"><td>falke-vm</td><td><span class="hx-state" data-state="done"><span class="hx-mark" data-state="done" aria-hidden="true"></span>online</span></td><td>Claude Code, Codex</td><td class="num">3</td><td class="hx-mono">just now</td></tr>
    <tr tabindex="0"><td>uhu-nas</td><td><span class="hx-state" data-state="offline"><span class="hx-mark" data-state="offline" aria-hidden="true"></span>offline</span></td><td>Claude Code</td><td class="num">0</td><td class="hx-mono">2 h ago</td></tr>
  </tbody>
</table>
```

### Dialog

Interrupts for a self-contained task (connect a machine, revoke access); lies on `popover` above `overlay` and carries the shadow `shadow-dialog`.

**Classes and structure:**

- Layer: inside the app shell the dialog sits in `div.hx-shell-layer`, outside it (sign-in, pages of their own) in `div.hx-overlay`.
- `div.hx-dialog[role=dialog][aria-modal=true]` > `div.hx-dialog-header` (`h2.hx-dialog-title`, `p.hx-dialog-desc`), `div.hx-dialog-body`, `div.hx-dialog-footer` (cancel as `hx-btn--outline` left of the primary button). No lines between the parts.
- Header with a close button: `div.hx-dialog-header.hx-dialog-header--close` (flex, aligned at the top, 12px gap) > `div.hx-grow` (title, description) + `button.hx-btn.hx-btn--ghost.hx-btn--icon.hx-btn--sm` ("Close"). The keyboard shortcuts overview (`KeyboardShortcuts`) uses it.
- Body with a list (for example `hx-items` with checkbox rows): `div.hx-dialog-body.hx-dialog-body--list`, 8px padding at top and bottom; the footer after it has 12px on top.
- `hx-overlay` and `hx-shell-layer` are `position:absolute`; the parent frame needs `position:relative` (or set `position:fixed`).
- Pairing dialog: the command as a `CodeBlock` with "Copy".
- Other floating surfaces (menus, the account menu) use `hx-popover`.

**The page provides:** opening and closing, setting the focus into the dialog, Escape closes.

**Do and don't:** do keep one task per dialog. Don't draw lines between header, body and footer.

**Example:**

```html
<div class="hx-shell-layer">
  <div class="hx-dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-t">
    <div class="hx-dialog-header"><h2 class="hx-dialog-title" id="dlg-t">Connect a machine</h2><p class="hx-dialog-desc">Run the command on the computer where the daemon should run. The code is valid for 10 minutes.</p></div>
    <div class="hx-dialog-body">
      <div class="hx-code"><div class="hx-code-head"><span>Terminal</span><button class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button></div><pre><span class="t-prompt">$</span> pulk pair 7KQ2-M9XD</pre></div>
    </div>
    <div class="hx-dialog-footer"><button class="hx-btn hx-btn--outline">Cancel</button><button class="hx-btn">Done</button></div>
  </div>
</div>
<div class="hx-shell-layer">
  <div class="hx-dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-r">
    <div class="hx-dialog-header"><h2 class="hx-dialog-title" id="dlg-r">Remove studio-mac?</h2><p class="hx-dialog-desc">These bots stop and move nowhere.</p></div>
    <div class="hx-dialog-body hx-dialog-body--list">
      <div class="hx-items"><button class="hx-item hx-item--compact hx-check-row" role="checkbox" aria-checked="true"><span class="hx-checkbox" aria-hidden="true"></span>Also delete the workspaces</button></div>
    </div>
    <div class="hx-dialog-footer"><button class="hx-btn hx-btn--outline">Cancel</button><button class="hx-btn hx-btn--destructive">Remove</button></div>
  </div>
</div>
```

### EmptyState

What a page shows as long as it contains nothing: a fixed structure of optional media, title, one sentence and optional actions. Content and actions change per place (no machines, nothing waits for you, empty chat).

**Classes and structure:**

- `div.hx-empty` (a column, start-aligned, 12px gap, at most 520px, 40px padding at top and bottom) > optional `div.hx-empty-media` + `div.hx-empty-body` + optional `div.hx-empty-actions`.
- `div.hx-empty-media`: centred, at least 24 × 24px. Inside it a state mark (`hx-mark`, at double size) or a `BotAvatar` in `hx-avatar--xl`.
- `div.hx-empty-body` (a column, 4px gap) > `h2.hx-empty-title` (500 18/26) + `p.hx-empty-text` (400 14/22, `muted-foreground`).
- `div.hx-empty-actions`: buttons side by side with an 8px gap; they wrap. `hx-empty-actions--stack` puts them below each other over the full width: start-aligned text that wraps, at least 36px high (tablet and phone at least 44px), 8px padding at top and bottom.
- `hx-empty--center` only for "Needs you": centred, without a width limit, 72px padding at top and bottom. All other empty states are start-aligned.
- In the chat: `div.hx-chat-list.hx-chat-list--empty` (centred, 24px padding, phone 16px) > `div.hx-empty`; there the empty state fills the width (at most 520px, centred) without its own padding.
- Places: machines (title, sentence, primary action "Connect a machine"), "Needs you" (`hx-empty--center`, mark `done`, title "Nothing needs you", sentence), chat (avatar, name as the title, a sentence about the role, two or three suggestions as `hx-btn--outline` in `hx-empty-actions--stack`).

**The page provides:** the text per place and what the actions do.

**Do and don't:** do use a title that names the state and a sentence that says the next step, with at most one primary action. Don't put a card or a line around the empty state, don't use an illustration of its own instead of a mark or an avatar, and don't use `hx-empty--center` outside "Needs you".

**Example:**

```html
<div class="hx-empty">
  <div class="hx-empty-body"><h2 class="hx-empty-title">No machines yet</h2><p class="hx-empty-text">Connect a machine to run bots on it.</p></div>
  <div class="hx-empty-actions"><button class="hx-btn">Connect a machine</button></div>
</div>

<div class="hx-chat-list hx-chat-list--empty">
  <div class="hx-empty">
    <div class="hx-empty-media"><span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true"></span></div>
    <div class="hx-empty-body"><h2 class="hx-empty-title">Reviewer</h2><p class="hx-empty-text">Reviews pull requests and reports findings with proof.</p></div>
    <div class="hx-empty-actions hx-empty-actions--stack">
      <button class="hx-btn hx-btn--outline">Review the open pull request</button>
      <button class="hx-btn hx-btn--outline">Check the last release for regressions</button>
    </div>
  </div>
</div>
```

### GridList

A bordered list with columns for things you compare (machines): every row is a button and opens the detail.

**Classes and structure:**

- `div.hx-grid-list[role=list]` > `div.hx-grid-row.hx-grid-row--head` (column heads) + one `button.hx-grid-row` per entry. Columns on the desktop: name (with `hx-dot` and a sub line), harnesses (`div.hx-tags` with badges), bots (`span.hx-avatar-stack`), version, chevron.
- Rows are at least 64px high on the desktop, at least 68px on tablet and phone (X6); the head stays 36px.
- Tablet: name, one extra column, chevron. Phone: name and chevron; the rest stands in the sub line.
- Loading: `div.hx-grid-row.hx-grid-row--loading` (flex instead of columns, 14px gap, not clickable) with `hx-skel` bars.
- Harness state as a badge: `hx-badge--outline` (signed in), `hx-badge--warn-soft` ("Codex · not signed in"), `hx-badge--info-soft` ("Update"), `hx-badge--ok-soft`.
- When the list stands on a page, the column is `hx-page-col hx-page-col--wide hx-page-col--list` (24px padding on top, see `Page`).

**The page provides:** opening the detail of a row.

**Do and don't:** for lists without comparison use `ItemList`, for data with many columns `DataTable`.

**Example:**

```html
<div class="hx-grid-list" role="list">
  <div class="hx-grid-row hx-grid-row--head" role="row"><span>Machine</span><span>Harnesses</span><span>Bots</span><span>pulkd</span><span></span></div>
  <button class="hx-grid-row">
    <span class="hx-row"><span class="hx-dot" data-on="true" aria-hidden="true"></span>build-box</span>
    <span class="hx-tags"><span class="hx-badge hx-badge--outline">Claude Code</span><span class="hx-badge hx-badge--warn-soft">Codex · not signed in</span></span>
    <span class="hx-avatar-stack" role="img" aria-label="Researcher, Deploy"><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"></span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"></span></span>
    <span class="hx-mono">0.4.1 <span class="hx-badge hx-badge--info-soft">Update</span></span>
    <span class="hx-icon" aria-hidden="true"><!-- chevron-right icon --></span>
  </button>
  <div class="hx-grid-row hx-grid-row--loading" aria-hidden="true"><span class="hx-skel" style="width: 40%"></span><span class="hx-skel" style="width: 20%"></span></div>
</div>
```

### Icons

The icon set of pulk: own stroke icons as inline SVG. The rules, the frame and the table of the 28 icons with their path data are in [Icons](#icons) under Signs.

**Classes and structure:** an inline `<svg>` with the frame of the rules; in sidebar rows inside `span.hx-sidebar-glyph`.

**The page provides:** the inline SVG markup.

**Do and don't:** do keep icons `aria-hidden` and give icon buttons an `aria-label`. Don't use `<img>` for icons, and don't mix in a third-party icon set.

**Example:**

```html
<button class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Search">
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>
</button>
```

### Input

A single-line text field, 32px high (on tablet and phone 44px with 16px text), without an own surface; border in `input` (3:1), focus as a 2px ring in `ring` (primary blue).

**Classes and structure:**

- `hx-input`; for paths, handles, IDs, codes and commands also `hx-input--mono`.
- Always in `label.hx-field` with `span.hx-label`; help text as `span.hx-hint` below it.
- Error: `aria-invalid="true"` on the field and below it one sentence with the cause and the next step in `destructive` (`span.hx-hint.hx-hint--error` with `role="alert"`): "5 more characters. The password needs at least 12."
- One-time codes: one field, mono, 20px, letter-spaced, centered (`inputmode="numeric"`, `autocomplete="one-time-code"`).
- Forms stand in one column (`Page`), fields with an 18px gap, without cards.

**The page provides:** validation and the error sentence.

**Do and don't:** don't show an error only as a red border; always add the sentence.

**Example:**

```html
<label class="hx-field"><span class="hx-label">Name</span><input class="hx-input" value="Triage"><span class="hx-hint">How the bot appears in chats.</span></label>
<label class="hx-field"><span class="hx-label">Workspace</span><input class="hx-input hx-input--mono" placeholder="~/bots/triage"></label>
<label class="hx-field"><span class="hx-label">Password</span><input class="hx-input" type="password" aria-invalid="true"><span class="hx-hint hx-hint--error" role="alert">5 more characters. The password needs at least 12.</span></label>
```

### ItemList

A plain list for machines, files and other things with a name and one or two side details: the default form instead of a table.

**Classes and structure:**

- `div.hx-list` > `button.hx-list-item` > `hx-mark` (optional) + `span.hx-list-item-text` (`span.hx-list-item-title`, `span.hx-list-item-sub`) + `span.hx-list-item-meta` (on the right, mono).
- The sub line starts with the state word ("online · Claude Code, Codex · 3 bots"); the mark before it carries the color.
- Hover and the opened row (`aria-pressed="true"`) lie on `accent`.
- Bordered entries: `div.hx-items` > `div.hx-item` (at least 52px, a line between the entries) with name, side detail and an action on the right. Variants:
  - `hx-item--wrap`: the content wraps (for example a command below the name).
  - `hx-item--compact`: at least 44px with a 6px padding at top and bottom, for checkbox rows in a dialog.
  - `a.hx-item.hx-item--link`: the whole row is a link, without an underline, in the text color; on tablet and phone at least 56px high (X6).
- Row actions (`hx-btn--sm` in `hx-item`) are 28px on the desktop, 44px on tablet and phone (G1).
- A state aligned to the end of a row: `span.hx-state.hx-state--end`.

**The page provides:** a click opens the detail in the side panel.

**Do and don't:** don't draw lines between the rows.

**Example:**

```html
<div class="hx-list">
  <button class="hx-list-item" aria-pressed="true"><span class="hx-mark" data-state="done" aria-hidden="true"></span><span class="hx-list-item-text"><span class="hx-list-item-title">falke-vm</span><span class="hx-list-item-sub">online · Claude Code, Codex · 3 bots</span></span><span class="hx-list-item-meta">just now</span></button>
  <button class="hx-list-item"><span class="hx-mark" data-state="offline" aria-hidden="true"></span><span class="hx-list-item-text"><span class="hx-list-item-title">uhu-nas</span><span class="hx-list-item-sub">offline · Claude Code · 0 bots</span></span><span class="hx-list-item-meta">2 h ago</span></button>
</div>
<div class="hx-items">
  <div class="hx-item hx-item--wrap"><span class="hx-grow">GitHub token</span><span class="hx-state hx-state--end" data-state="done"><span class="hx-mark" data-state="done" aria-hidden="true"></span>valid</span><button class="hx-btn hx-btn--outline hx-btn--sm">Rotate</button></div>
  <a class="hx-item hx-item--link" href="#"><span class="hx-grow">Profile</span><span class="hx-icon" aria-hidden="true"><!-- chevron-right icon --></span></a>
</div>
```

### KeyboardShortcuts

The overview of the keyboard shortcuts (opens with `?` or from the account menu): a dialog with groups, one action and its keys per row.

**Classes and structure:**

- `div.hx-shell-layer` > `div.hx-dialog[role=dialog][aria-modal=true]` > `div.hx-dialog-header.hx-dialog-header--close` (`div.hx-grow` with `h2.hx-dialog-title`, on the right the close button `hx-btn--ghost hx-btn--icon hx-btn--sm`, see `Dialog`) + `div.hx-dialog-body.hx-shortcuts`.
- `div.hx-dialog-body.hx-shortcuts`: 20px gap between the groups, 24px padding at the bottom; the dialog has no footer.
- `div.hx-shortcut-group` (a column, 2px gap) > `h3.hx-shortcut-title` (400 12/16, `muted-foreground`, 4px margin at the bottom) + one `div.hx-shortcut` per row.
- `div.hx-shortcut`: at least 32px, 13/20, the action as a `span` on the left, on the right `span.hx-keys` with one `kbd.hx-kbd` per key.
- Content: the keyboard shortcuts of the app shell in groups (⌘K search, ⌘B navigation, ⌘. side panel, ? this overview; see `AppShell`).

**The page provides:** opening with `?` and from the account menu, focus into the dialog, Escape and "Close" close it, focus back to the trigger.

**Do and don't:** do show keys as `kbd.hx-kbd`, one key per element, and name the action verb first. Don't write keys as running text ("Cmd+K"), don't draw lines between the rows, and don't add a footer with "OK".

**Example:**

```html
<div class="hx-shell-layer">
  <div class="hx-dialog" role="dialog" aria-modal="true" aria-labelledby="ks-t">
    <div class="hx-dialog-header hx-dialog-header--close">
      <div class="hx-grow"><h2 class="hx-dialog-title" id="ks-t">Keyboard shortcuts</h2></div>
      <button class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Close"><!-- close icon --></button>
    </div>
    <div class="hx-dialog-body hx-shortcuts">
      <div class="hx-shortcut-group"><h3 class="hx-shortcut-title">General</h3>
        <div class="hx-shortcut"><span>Search</span><span class="hx-keys"><kbd class="hx-kbd">⌘</kbd><kbd class="hx-kbd">K</kbd></span></div>
        <div class="hx-shortcut"><span>Show shortcuts</span><span class="hx-keys"><kbd class="hx-kbd">?</kbd></span></div>
      </div>
      <div class="hx-shortcut-group"><h3 class="hx-shortcut-title">Navigation</h3>
        <div class="hx-shortcut"><span>Toggle navigation</span><span class="hx-keys"><kbd class="hx-kbd">⌘</kbd><kbd class="hx-kbd">B</kbd></span></div>
        <div class="hx-shortcut"><span>Toggle side panel</span><span class="hx-keys"><kbd class="hx-kbd">⌘</kbd><kbd class="hx-kbd">.</kbd></span></div>
      </div>
    </div>
  </div>
</div>
```

### Loader

The loading indicator: a mark that walks through the bot states in 6 s (ready, thinking, working, waiting, blocked, done).

**Classes and structure:**

- `span.hx-loader` (12px), `hx-loader--md` (24px), `hx-loader--lg` (48px). Always with text next to it, or a `role="status"` with a word ("Loading history …", "Connecting …").
- On the avatar or in a row, while the state is still unknown: `span.hx-mark[data-state="loading"]`.
- In buttons: a disabled button with `hx-loader` before the word.
- For whole pages use `hx-skel` bars in place of the content (and `div.hx-skel-section` for sections), not a large loader.
- With `prefers-reduced-motion: reduce` an open arc in `state-working` stands still.

**The page provides:** the word next to the loader.

**Do and don't:** don't show a loader without a word.

**Example:**

```html
<span class="hx-state" role="status"><span class="hx-loader" aria-hidden="true"></span>Loading history …</span>
<button class="hx-btn" disabled><span class="hx-loader" aria-hidden="true"></span>Signing in …</button>
<span class="hx-loader hx-loader--md" aria-hidden="true"></span>
<span class="hx-loader hx-loader--lg" aria-hidden="true"></span>
<span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true"><span class="hx-mark" data-state="loading" aria-hidden="true"></span></span>
```

### Logo

The sign of pulk: the emperor penguin with the name "pulk". Colors, sizes and the full SVG are in [Logo](#logo) under Signs.

**Classes and structure:** the SVG is `svg.hx-logo` (does not shrink, the outline may extend past its edge; the size through `width` and `height`, no inline styles). Above the sign-in card in `div.hx-auth-brand` (figure 56px and `<span>pulk</span>`); in the sidebar head `span.hx-sidebar-brand` with the figure at 16px next to `span.hx-sidebar-brand-name` ("pulk" in 15px, weight 600, letter spacing −0.02em).

**The page provides:** the inline SVG.

**Do and don't:** do keep the figure colors fixed in both themes and the outline in `foreground`. The avatars use the same figure without the outline and with an accessory.

**Example:**

```html
<div class="hx-auth-brand">
  <svg class="hx-logo" width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><!-- logo paths, see Logo under Signs --></svg>
  <span>pulk</span>
</div>
```

### MemoryEntry

An entry in the shared memory: key in mono, approval status, text and, when expanded, the history.

**Classes and structure:**

- `article.hx-memory` > `div.hx-memory-head` (`span.hx-memory-key`, `hx-state`, actions on the right) + `p.hx-memory-text` + optional `ul.hx-memory-log`.
- Entries stand below each other without cards; a fine line separates them.
- A new entry of a bot is in "needs approval" ("wartet auf Freigabe") and shows "Approve" / "Discard" ("Freigeben" / "Verwerfen"); only after that do all bots read it.
- History lines: date · who · what (created, changed, approved).

**The page provides:** approving and discarding, expanding the history.

**Do and don't:** don't put entries into cards.

**Example:**

```html
<article class="hx-memory">
  <div class="hx-memory-head"><span class="hx-memory-key">repo/test-command</span><span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>needs approval</span><span class="hx-grow"></span><button class="hx-btn hx-btn--sm">Approve</button><button class="hx-btn hx-btn--ghost hx-btn--sm">Discard</button></div>
  <p class="hx-memory-text">Tests run with <code class="hx-code-inline">pnpm test --filter daemon</code>.</p>
  <ul class="hx-memory-log"><li>10.11. 15:58 · Rabe · created</li></ul>
</article>
```

### Menu

A floating menu or a choice list: the account menu, the pickers in the composer (model, effort, rights), commands after `/`, mentions after `@` and the language menu of the sign-in.

**Classes and structure:**

- `div.hx-popover.hx-menu` with `role="menu"` or `role="listbox"`: a column with a 1px gap, at least 200px wide. The rows are `hx-sidebar-item` (`SidebarItem`, 32px; tablet and phone 44px) with `role="menuitem"`, `role="menuitemradio"` or `role="option"`.
- Variants:
  - `hx-menu--account`: 248px, the account menu at the bottom of the navigation (in `div.hx-sidebar-foot`, see `AppShell`).
  - `hx-menu--compact`: rows 30px on the desktop, the picker menus in the composer.
  - `hx-menu--list`: at most 360px high (phone 300px), scrolls, 6px padding; rows grow with their text (at least 36px on the desktop, at least 44px on tablet and phone, 6px padding at top and bottom, aligned at the top), labels with a 2px padding at the bottom. Commands and skills after `/`.
  - `hx-menu--mention`: at most 320px wide, rows 36px on the desktop. Bots after `@` in a team chat.
- Group label in a menu: `div.hx-sidebar-label` (padding 6px 8px 4px).
- Parts:
  - `div.hx-menu-header` (a column, padding 6px 8px 8px) > `span.hx-menu-name` (500 13/20) + `span.hx-menu-meta` (12/16, `muted-foreground`).
  - `div.hx-menu-sep[role=separator]`: a 1px line in `border`, 4px margin at top and bottom.
  - `div.hx-menu-group[role=group]`: a column with a 1px gap, for example a group of `menuitemradio` rows.
  - `div.hx-menu-field` (a column, 6px gap, padding 6px 8px) > `span.hx-menu-label` (like `hx-menu-meta`) + a control, for example the theme as `SegmentedControl` with `hx-seg--fill`.
  - `span.hx-menu-check`: the check mark of a selected `menuitemradio` row, 14px wide, in `primary`.
  - `div.hx-menu-foot` (padding 6px 4px 2px) with a button over the full width ("Done" on the phone).
- Selected option in a listbox: `hx-sidebar-item[aria-selected="true"]` on `accent`.
- Language menu of the sign-in: `button.hx-menu-item[role=menuitemradio]` instead of `hx-sidebar-item` (32px, padding 0 10px, radius 4px, 13/20, check mark at the end; selected on `accent`). In `hx-auth-tools` the menu is at least 184px wide with a 2px gap. Tablet 44px in 15px, phone 48px in 16px (see `AuthCard`).

**The page provides:** position, `inset` and `z-index` of the menu (it usually lies above or below its trigger), opening and closing, arrow keys, `aria-checked` or `aria-selected` (only the attributes, no styles), Escape closes, focus back to the trigger.

**Do and don't:** do use `hx-sidebar-item` for rows, `hx-menu-sep` for separators and `hx-menu-check` for the check mark; use `hx-menu-item` only in the language menu of the sign-in, everywhere else `hx-sidebar-item`. Don't set the height, color or ground of rows with `style` (not from a script either), don't put a menu into a card, and don't invent row classes instead of `hx-sidebar-item`.

**Example:**

```html
<div class="hx-popover hx-menu hx-menu--account" role="menu" aria-label="Account">
  <div class="hx-menu-header"><span class="hx-menu-name">Lena</span><span class="hx-menu-meta">lena@pulk.dev</span></div>
  <div class="hx-menu-sep" role="separator"></div>
  <div class="hx-menu-field"><span class="hx-menu-label" id="mn-theme">Theme</span>
    <div class="hx-seg hx-seg--fill" role="group" aria-labelledby="mn-theme"><button class="hx-btn hx-btn--sm hx-btn--secondary" aria-pressed="true">Light</button><button class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">Dark</button><button class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">System</button></div>
  </div>
  <div class="hx-menu-group" role="group" aria-label="Language">
    <button class="hx-sidebar-item" role="menuitemradio" aria-checked="true"><span class="hx-sidebar-item-name">English</span><span class="hx-menu-check" aria-hidden="true">✓</span></button>
    <button class="hx-sidebar-item" role="menuitemradio" aria-checked="false"><span class="hx-sidebar-item-name">Deutsch</span></button>
  </div>
  <div class="hx-menu-sep" role="separator"></div>
  <button class="hx-sidebar-item" role="menuitem"><span class="hx-sidebar-item-name">Keyboard shortcuts</span><span class="hx-keys"><kbd class="hx-kbd">?</kbd></span></button>
  <button class="hx-sidebar-item" role="menuitem"><span class="hx-sidebar-item-name">Sign out</span></button>
</div>
<div class="hx-popover hx-menu hx-menu--list" role="listbox" aria-label="Commands and skills">
  <div class="hx-sidebar-label">Skills</div>
  <button class="hx-sidebar-item" role="option" aria-selected="true"><span class="hx-sidebar-item-name">/review</span><span class="hx-sidebar-item-sub">Reviews a diff and reports findings</span></button>
</div>
<div class="hx-popover hx-menu hx-menu--compact" role="menu" aria-label="Model">
  <button class="hx-sidebar-item" role="menuitemradio" aria-checked="true"><span class="hx-sidebar-item-name">Sonnet</span><span class="hx-menu-check" aria-hidden="true">✓</span></button>
  <button class="hx-sidebar-item" role="menuitemradio" aria-checked="false"><span class="hx-sidebar-item-name">Opus</span></button>
  <!-- phone only: -->
  <div class="hx-menu-foot"><button class="hx-btn hx-btn--outline">Done</button></div>
</div>
<div class="hx-popover hx-menu hx-menu--mention" role="listbox" aria-label="Mention a bot"><button class="hx-sidebar-item" role="option" aria-selected="true"><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"></span><span class="hx-sidebar-item-name">Builder</span></button></div>
```

### NeedCard

An entry under "Needs you": everything that waits for you, from all bots and teams, oldest first.

**Classes and structure:**

- Page: `div.hx-page-col.hx-page-col--needs` (at most 760px, 16px padding on top) > `div.hx-tabs.hx-tabs--line.hx-need-tabs[role=tablist]` as a filter (All, Approvals, Questions, Blocked, Teams; count in `<small>`) + `div.hx-need-list`.
- Card: `article.hx-need` > `div.hx-need-top` (avatar 20px, `span.hx-need-who`, `hx-state`, `time.hx-need-time`, on the right a ghost icon button "Open chat with …" as `hx-btn--ghost hx-btn--icon hx-btn--sm`, 28 × 28px on the desktop; the page sets its negative margin) + content per kind:
  - Approval: `p.hx-approval-text`, `div.hx-code`, `div.hx-approval-actions` as in `ApprovalCard`.
  - Question: `p.hx-need-text`, answer suggestions as `div.hx-chips` (outline buttons, small) and `div.hx-need-reply` (input + "Send").
  - Blocked: `p.hx-need-text` with the cause and the next step.
  - Team mention: `p.hx-need-sub` with the team and the quote, `div.hx-need-actions` with "Reply" and on the right `hx-need-open`.
- Code in the text: `code.hx-code-inline`.
- Tablet and phone: the filter tabs, row actions (`hx-btn--sm`) and the button "Open chat with …" are 44px high, icon buttons 44 × 44px (G1, see [Touch sizes](#touch-sizes)).
- Done: the card becomes `div.hx-need-done` (dashed, one line with a mark).
- Empty: `EmptyState` centred as `div.hx-empty.hx-empty--center` (72px padding) with the mark `done` in `div.hx-empty-media` (at double size), the title "Nothing needs you" and one sentence. Loading: `hx-skel`. Error: `Callout` (`hx-alert`) with "Try again".

**The page provides:** filtering by tab, sending answers and decisions, replacing a card with its done line.

**Do and don't:** do sort oldest first. Don't hide the cause of a block.

**Example:**

```html
<div class="hx-tabs hx-tabs--line hx-need-tabs" role="tablist" aria-label="Filter"><button class="hx-tab" role="tab" aria-selected="true">All<small>2</small></button><button class="hx-tab" role="tab" aria-selected="false">Questions<small>1</small></button></div>
<div class="hx-need-list">
  <article class="hx-need" aria-label="Researcher asks a question">
    <div class="hx-need-top"><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"></span><span class="hx-need-who">Researcher</span><span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>has a question</span><time class="hx-need-time">10:31</time><button class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Researcher"><!-- chat icon --></button></div>
    <p class="hx-need-text">Should the comparison cover only open-source harnesses, or the paid ones too?</p>
    <div class="hx-chips"><button class="hx-btn hx-btn--outline hx-btn--sm">Only open-source</button><button class="hx-btn hx-btn--outline hx-btn--sm">Include the paid ones</button></div>
    <div class="hx-need-reply"><input class="hx-input" aria-label="Answer Researcher" placeholder="Answer Researcher …"><button class="hx-btn">Send</button></div>
  </article>
  <div class="hx-need-done" role="status"><span class="hx-mark" data-state="done" aria-hidden="true"></span><span>You approved <code class="hx-code-inline">git push</code> for Reviewer. It continues.</span></div>
</div>
<div class="hx-empty hx-empty--center">
  <div class="hx-empty-media"><span class="hx-mark" data-state="done" aria-hidden="true"></span></div>
  <div class="hx-empty-body"><h2 class="hx-empty-title">Nothing needs you</h2><p class="hx-empty-text">Approvals, questions and blocks from your bots show up here.</p></div>
</div>
```

### OptionCard

A choice among a few things with a description (machine, harness): cards with a radio circle, one is selected.

**Classes and structure:**

- `div.hx-options[role=radiogroup]` with `aria-labelledby` > `button.hx-option[role=radio][aria-checked]` > optional `span.hx-dot` (online `data-on="true"`, offline `false`) + `span.hx-option-text` (`<b>` name, `<span>` one line of side info) + `span.hx-radio`.
- Selected: border and inner ring in `primary`, radio filled. Not selectable: `aria-disabled="true"` (faded); the side info names the reason ("not installed").
- Three equally wide columns: `hx-options hx-grid-3` (harness); on the phone below each other.
- Height: on the desktop without a minimum height, on tablet and phone at least 56px (X6, see [Touch sizes](#touch-sizes)).
- Consequences of the choice stand directly below as a `Callout` (`hx-callout--warn`): machine offline, harness not signed in (with the command), bot moves.

**The page provides:** toggling `aria-checked`, arrow keys within the group.

**Do and don't:** don't hide a not selectable option; show it faded with its reason.

**Example:**

```html
<div class="hx-field">
  <span class="hx-label" id="h">Harness</span>
  <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="h">
    <button class="hx-option" role="radio" aria-checked="true"><span class="hx-option-text"><b>Claude Code</b><span>Signed in</span></span><span class="hx-radio" aria-hidden="true"></span></button>
    <button class="hx-option" role="radio" aria-checked="false"><span class="hx-option-text"><b>Codex</b><span>Not signed in</span></span><span class="hx-radio" aria-hidden="true"></span></button>
    <button class="hx-option" role="radio" aria-checked="false" aria-disabled="true"><span class="hx-option-text"><b>Cursor</b><span>Not installed</span></span><span class="hx-radio" aria-hidden="true"></span></button>
  </div>
</div>
```

### Page

The layout of a management page (create bot, bot settings, machines, settings): a scrolling column with sections and a fixed footer.

**Classes and structure:**

- `div.hx-page-scroll` > `div.hx-page-col` (704px; `hx-page-col--wide` 944px for lists) > one `section.hx-page-section` per section.
- Column variants, on every device: `hx-page-col--list` (24px padding on top, machines), `hx-page-col--needs` (at most 760px, 16px padding on top, "Needs you"), `hx-page-col--index` (16px padding on top, the settings overview on the phone). They always stand together with `hx-page-col`.
- Section: on the left or on top a `div` with `h2` (14/20, 500) and one sentence `p` (13/20, `muted-foreground`), below it `div.hx-fields` (18px gap; `hx-fields--tight` 6px for fields that belong closely together). A fine line (`border`) separates sections; the first has none.
- Footer: `div.hx-page-foot` > `div.hx-page-col` > `span.hx-page-foot-note` on the left (for example "The bot starts right after creating.") and on the right "Cancel" (ghost) and the primary action. On the phone the buttons share the width and the note is dropped.
- Head in the shell: a title (`h1.hx-shell-title`, see `AppShell`) or `div.hx-crumb` ("Machines › studio-mac": the parts before it as links in `muted-foreground`, separators as `span.hx-icon`, at the end an `h1` that shortens with "…"), on the right at most one action.
- Help for fields: `span.hx-hint`; the handle preview below the name as `div.hx-handle` ("`@triage` is free") or `hx-handle--error`. Links in text: `a.hx-link`. A label that only screen readers need: `span.hx-label.hx-sr-only`. Bold in text (`<b>`, `<strong>`) is 500.
- A state aligned to the end of a row: `span.hx-state.hx-state--end`.
- Loading: `div.hx-skel-section` with `hx-skel` bars instead of the sections.
- Tablet and phone: less margin; fields become 44px high in 16px. Buttons (in the footer and the danger zone too) are at least 44px high, and so are row actions (G1). Links in the breadcrumb and `a.hx-link` keep their size and get an invisible hit area of 44 × 44px.

**The page provides:** the handle check, saving, and the primary action.

**Do and don't:** do keep at most one action in the head. Don't wrap sections in cards.

**Example:**

```html
<header class="hx-shell-head">
  <div class="hx-crumb"><a href="#">Bots</a><span class="hx-icon" aria-hidden="true"><!-- chevron-right icon --></span><h1>Triage</h1></div>
</header>
<div class="hx-page-scroll">
  <div class="hx-page-col">
    <section class="hx-page-section">
      <div><h2>Identity</h2><p>How the bot appears in chats and mentions.</p></div>
      <div class="hx-fields">
        <label class="hx-field"><span class="hx-label">Name</span><input class="hx-input" value="Triage"></label>
        <div class="hx-handle"><!-- check-small icon --><code>@triage</code> is free</div>
      </div>
    </section>
    <section class="hx-page-section">
      <div><h2>Workspace</h2><p>Where the bot works on its machine.</p></div>
      <div class="hx-fields hx-fields--tight">
        <label class="hx-field"><span class="hx-label hx-sr-only">Workspace path</span><input class="hx-input hx-input--mono" value="~/bots/triage"></label>
        <span class="hx-hint">Created on the machine if it does not exist. See <a class="hx-link" href="#">workspaces</a>.</span>
      </div>
    </section>
  </div>
</div>
<div class="hx-page-foot">
  <div class="hx-page-col"><span class="hx-page-foot-note">The bot starts right after creating.</span><button class="hx-btn hx-btn--ghost">Cancel</button><button class="hx-btn">Create bot</button></div>
</div>
```

### SegmentedControl

Two to three fixed values side by side; one click selects (theme: Light, Dark, System).

**Classes and structure:**

- `div.hx-seg[role=group]` with `aria-labelledby` > `button.hx-btn.hx-btn--sm`. The selected one is `hx-btn--secondary` with `aria-pressed="true"`, the others `hx-btn--ghost` with `aria-pressed="false"`.
- `hx-seg--fill` spreads the buttons over the full width (account menu, there in `div.hx-menu-field`).
- Tablet and phone: the segments are 44px high like every button (G1, see [Touch sizes](#touch-sizes)); on the desktop 28px.

**The page provides:** switching `aria-pressed` and the variant classes on click.

**Do and don't:** for views of the same thing use `Tabs`; for a choice with a description `OptionCard`.

**Example:**

```html
<span class="hx-label" id="th">Theme</span>
<div class="hx-seg" role="group" aria-labelledby="th">
  <button class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">Light</button>
  <button class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">Dark</button>
  <button class="hx-btn hx-btn--sm hx-btn--secondary" aria-pressed="true">System</button>
</div>
```

### Select

A choice from a longer fixed list; a native `<select class="hx-select">` in a `label.hx-field`.

**Classes and structure:** `label.hx-field` > `span.hx-label` + `select.hx-select` + optional `span.hx-hint`.

**The page provides:** the `<option>` list. Dependent lists (the model depends on the harness) are refilled on change, with the first valid value set.

**Do and don't:** for machine and harness use `OptionCard` (cards with a description); model, effort and permissions are choice buttons in the chat `Composer`. For two or three fixed values without a description (theme) use `SegmentedControl`.

**Example:**

```html
<label class="hx-field"><span class="hx-label">Model</span><select class="hx-select"><option>claude-sonnet-4-5</option><option>claude-opus-4-5</option><option>claude-haiku-4-5</option></select><span class="hx-hint">Depends on the harness.</span></label>
```

### Settings

The personal settings: sections Profile, Appearance, Security, Notifications, Connections.

**Classes and structure:**

- Desktop: `div.hx-settings` > `nav.hx-settings-nav` (200px, `a.hx-sidebar-item` with `aria-current="page"`) + `div.hx-settings-body` (at most 640px) with `Page` sections. Tablet: the navigation becomes a tab bar on top, entries 44px high (X7). Phone: an overview page (`hx-page-col hx-page-col--index`), each section a page of its own with a back button.
- `p.hx-settings-now` above the first section says when changes apply: "Changes on this page apply right away." (mark `done`), or there is a footer `hx-page-foot hx-page-foot--settings` with "Save".
- Connections (MCP): per service `div.hx-need.hx-conn` (no gap between the parts; `hx-conn` sets it) > `div.hx-conn-head` (`span.hx-conn-logo` with two letters, name and status, on the right "Disconnect" or "Connect") + "Bots that may use it" as `Switch` rows. Expired: status in `destructive` and "Reconnect". On the phone `hx-conn-head--wrap` lets the head wrap, with the button on its own full-width line. Labels in the card are `span.hx-label.hx-label--muted` (400, `muted-foreground`).
- Appearance: theme as `SegmentedControl` (Light, Dark, System), language as `Select` (English, Deutsch), narrow as `hx-select--narrow` (at most 280px).
- Notifications: the switches stand in `div.hx-grid-2`, two equally wide columns with a 12px gap on every device, the phone included.
- Tablet and phone: "Disconnect", "Connect" and other row actions are 44px high (G1).

**The page provides:** navigation between sections, connecting and disconnecting services, saving.

**Do and don't:** do say on every page when changes apply. Don't mix switches that apply at once with a "Save" footer on the same page.

**Example:**

```html
<div class="hx-settings">
  <nav class="hx-settings-nav" aria-label="Settings"><a href="#" class="hx-sidebar-item"><span class="hx-sidebar-item-name">Appearance</span></a><a href="#" class="hx-sidebar-item" aria-current="page"><span class="hx-sidebar-item-name">Connections</span></a></nav>
  <div class="hx-settings-body">
    <p class="hx-settings-now"><span class="hx-mark" data-state="done" aria-hidden="true"></span>Changes on this page apply right away.</p>
    <section class="hx-page-section">
      <div><h2>MCP connections</h2><p>Your own accounts. Bots act with your rights when they use them, and only the bots you allow.</p></div>
      <div class="hx-fields">
        <div class="hx-need hx-conn">
          <div class="hx-conn-head hx-conn-head--wrap"><span class="hx-conn-logo" aria-hidden="true">GH</span><div><b>GitHub</b><div class="hx-hint">Connected as @lorenz</div></div><button class="hx-btn hx-btn--ghost hx-btn--sm">Disconnect</button></div>
          <div class="hx-stack"><span class="hx-label hx-label--muted">Bots that may use it</span><div class="hx-switch-row"><span class="hx-row">Builder</span><button class="hx-switch" role="switch" aria-checked="true" aria-label="Builder may use GitHub"></button></div></div>
        </div>
      </div>
    </section>
    <section class="hx-page-section">
      <div><h2>Language</h2><p>The language of the interface.</p></div>
      <div class="hx-fields"><label class="hx-field"><span class="hx-label">Language</span><select class="hx-select hx-select--narrow"><option>English</option><option>Deutsch</option></select></label></div>
    </section>
    <section class="hx-page-section">
      <div><h2>Notifications</h2><p>Where pulk tells you that a bot needs you.</p></div>
      <div class="hx-grid-2">
        <div class="hx-switch-row"><span>Browser</span><button class="hx-switch" role="switch" aria-checked="true" aria-label="Browser notifications"></button></div>
        <div class="hx-switch-row"><span>Email</span><button class="hx-switch" role="switch" aria-checked="false" aria-label="Email notifications"></button></div>
      </div>
    </section>
  </div>
</div>
```

### SidebarItem

A row of the navigation (32px on the desktop, 44px on tablet and phone): avatar or glyph, name, on the right the state word with the mark, or a counter.

**Classes and structure:**

- `button.hx-sidebar-item` > `BotAvatar` (`hx-avatar--sm`, `data-state="static"`) + `span.hx-sidebar-item-name` + `span.hx-state` (first the word, then the mark).
- The mark on the avatar is hidden in the open navigation and shown only in the narrow rail (`data-nav="rail"`); there the name and the word drop out (`hx-shell-x`).
- Entries without an avatar get `span.hx-sidebar-glyph` with a 14px icon or `+` (New bot, New team). Teams show `span.hx-team-tile` with their color in `--pg`.
- Quiet entries (Search, New bot, New team): `hx-sidebar-item--muted`, text in `muted-foreground`.
- Groups: `div.hx-sidebar-group` with `div.hx-sidebar-label`. The group directly below the search is `hx-sidebar-group--flush` (without a padding on top). Loading: `hx-sidebar-group--loading` (14px gap, 20px padding on top) with `hx-skel` bars. Empty navigation: a hint as `span.hx-sidebar-empty` (12/16, `muted-foreground`).
- "Needs you" stands at the top as its own entry with a diamond and `span.hx-count` (with `aria-label`, for example "Needs you, 4 waiting").
- Active: `aria-current="page"` (ground `sidebar-accent`, weight 500).
- Order of the navigation: head (`AppShell`), search (⌘K), Needs you, group "Bots", group "Teams", at the bottom the account row `hx-sidebar-account` (44px on every device). Groups are `hx-sidebar-group` with a `hx-sidebar-label`, below `hx-sidebar-header`.
- The same row serves as an entry in menus and in the command menu (`role="menuitem"`, `role="option"`, see `Menu`); a side detail stands in `span.hx-sidebar-item-sub`. A selected option (`aria-selected="true"`) lies on `accent`.

**The page provides:** `aria-current` for the open page, the counter and its `aria-label`.

**Do and don't:** do put the word before the mark in the navigation. Don't show the avatar mark in the open navigation.

**Example:**

```html
<aside class="hx-sidebar hx-shell-side" aria-label="Navigation">
  <div class="hx-sidebar-header"><span class="hx-sidebar-brand hx-shell-x"><svg class="hx-logo" width="16" height="16" viewBox="0 0 64 64" aria-hidden="true"><!-- logo paths, see Logo --></svg><span class="hx-sidebar-brand-name">pulk</span></span></div>
  <div class="hx-sidebar-group">
    <button class="hx-sidebar-item hx-sidebar-item--muted"><span class="hx-sidebar-glyph" aria-hidden="true"><!-- search icon --></span><span class="hx-sidebar-item-name hx-shell-x">Search</span><span class="hx-keys hx-shell-x"><kbd class="hx-kbd">⌘</kbd><kbd class="hx-kbd">K</kbd></span></button>
  </div>
  <div class="hx-sidebar-group hx-sidebar-group--flush">
    <button class="hx-sidebar-item" aria-label="Needs you, 4 waiting"><span class="hx-sidebar-glyph" aria-hidden="true"><span class="hx-mark" data-state="waiting"></span></span><span class="hx-sidebar-item-name hx-shell-x">Needs you</span><span class="hx-count" aria-hidden="true">4</span></button>
  </div>
  <nav aria-label="Bots" class="hx-sidebar-group">
    <div class="hx-sidebar-label hx-shell-x">Bots</div>
    <button class="hx-sidebar-item" aria-current="page"><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span><span class="hx-sidebar-item-name hx-shell-x">Reviewer</span><span class="hx-state hx-shell-x" data-state="waiting">needs approval<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span></button>
    <button class="hx-sidebar-item hx-sidebar-item--muted"><span class="hx-sidebar-glyph" aria-hidden="true">+</span><span class="hx-sidebar-item-name hx-shell-x">New bot</span></button>
  </nav>
  <nav aria-label="Teams" class="hx-sidebar-group">
    <div class="hx-sidebar-label hx-shell-x">Teams</div>
    <button class="hx-sidebar-item"><span class="hx-team-tile" style="--pg: #3E8FC2" aria-hidden="true">RL</span><span class="hx-sidebar-item-name hx-shell-x">release</span></button>
    <button class="hx-sidebar-item hx-sidebar-item--muted"><span class="hx-sidebar-glyph" aria-hidden="true">+</span><span class="hx-sidebar-item-name hx-shell-x">New team</span></button>
  </nav>
  <div class="hx-sidebar-group hx-sidebar-group--loading" aria-hidden="true"><span class="hx-skel" style="width:60%"></span><span class="hx-skel" style="width:40%"></span></div>
</aside>
<!-- empty navigation, in place of the rows of a group: -->
<span class="hx-sidebar-empty hx-shell-x">No teams yet.</span>
```

### Switch

Turns a right or a setting on or off at once; `<button class="hx-switch" role="switch" aria-checked="true|false">`.

**Classes and structure:**

- In `div.hx-switch-row`: the label on the left (for bot rights with a small avatar), the switch on the right. The switch carries an `aria-label` that names the whole sentence ("Builder may use GitHub").
- On: track in `primary`, knob in `primary-foreground`. Off: track in `input`. The position of the knob carries the state, not the color alone. Where the state does not follow from the context, `span.hx-switch-state` ("on"/"off") stands before it.
- Rows stand below each other without dividing lines.
- A switch applies at once; the page says so with `hx-settings-now`.
- Tablet and phone: the row is at least 44px high; the switch is enlarged 1.3 times (`scale(1.3)`, a 4px margin on the right) and gets an invisible hit area of 34 × 34px, which is 44 × 44px after the enlargement (G1, see [Touch sizes](#touch-sizes)).

**The page provides:** toggling `aria-checked` in the click handler.

**Do and don't:** for a choice that applies only with "Save", use `Checkbox`.

**Example:**

```html
<div class="hx-switch-row"><span>Edit files in the workspace</span><button class="hx-switch" role="switch" aria-checked="true" aria-label="Edit files in the workspace"></button></div>
<div class="hx-switch-row"><span>Run shell commands without asking</span><span class="hx-switch-state">off</span><button class="hx-switch" role="switch" aria-checked="false" aria-label="Run shell commands without asking"></button></div>
```

### Tabs

Switches between views of the same thing; two forms from the same `button.hx-tab`.

**Classes and structure:**

- `div.hx-tabs.hx-tabs--line`: text tabs for panel views (Overview / Workspace). The active tab is `foreground` with a fine stroke, the others `muted-foreground`; no continuous line below.
- `div.hx-tabs`: a segment switch on `muted` for two to four views. For fixed values like the theme use `SegmentedControl`, for choices with a description `OptionCard`.
- `hx-tabs--line` with `hx-need-tabs` filters under "Needs you" (count in `<small>`).

**The page provides:** `role="tablist"`, per tab `role="tab"` and `aria-selected`, and switching in the click handler.

**Do and don't:** do use the segment form for two to four views of the same thing. Don't draw a continuous line below line tabs.

**Example:**

```html
<div class="hx-tabs hx-tabs--line" role="tablist"><button class="hx-tab" role="tab" aria-selected="true">Overview</button><button class="hx-tab" role="tab" aria-selected="false">Workspace</button><button class="hx-tab" role="tab" aria-selected="false">Memory</button></div>
<div class="hx-tabs" role="tablist" aria-label="View"><button class="hx-tab" role="tab" aria-selected="true">Overview</button><button class="hx-tab" role="tab" aria-selected="false">Workspace</button></div>
```

### Textarea

Multi-line text (the role of a bot, a memory entry); `<textarea class="hx-textarea">` in a `label.hx-field`.

**Classes and structure:** `label.hx-field` > `span.hx-label` + `textarea.hx-textarea` + optional `span.hx-hint`. For file content like AGENTS.md add `hx-textarea--mono`.

**The page provides:** the value and saving.

**Do and don't:** the chat input is not a textarea but the `Composer`.

**Example:**

```html
<label class="hx-field"><span class="hx-label">Role</span><textarea class="hx-textarea" rows="3">You look after the repository pulk. Keep changes small and ask for approval before every push.</textarea><span class="hx-hint">Written into AGENTS.md as the section "Role".</span></label>
```

### ToolCall

A tool call of the agent as one line in the flow: mark, tool name, argument, on the right state and duration. The output expands below it.

**Classes and structure:**

- `div.hx-tool[data-open]` > `button.hx-tool-head[aria-expanded]` (`hx-mark`, `span.hx-tool-name`, `span.hx-tool-arg`, `span.hx-tool-meta`, `span.hx-tool-chevron`) + `pre.hx-terminal`.
- The line has no frame and no surface; `accent` appears only on hover. Several calls stand close below each other.
- Start collapsed (`data-open="false"`). Only a failed call may start open.
- The output lies on `code` and follows the theme. Line classes: `t-prompt`, `t-muted`, `t-ok`, `t-err`; success and error carry ✓ / ✗ in addition.
- A completed approval uses the same line as `div.hx-step` (not clickable).

**The page provides:** the tool name, the argument (it is shortened), the state (`working` running, `done` done, `blocked` failed, each with the word in `hx-tool-meta`) and the output; toggling `data-open` and `aria-expanded`.

**Do and don't:** don't start a successful call open, and don't give the line a frame.

**Example:**

```html
<div class="hx-tool" data-open="true">
  <button class="hx-tool-head" aria-expanded="true"><span class="hx-mark" data-state="blocked" aria-hidden="true"></span><span class="hx-tool-name">Terminal</span><span class="hx-tool-arg">pnpm test --filter daemon</span><span class="hx-tool-meta">failed · 8.4 s</span><span class="hx-tool-chevron" aria-hidden="true">›</span></button>
  <pre class="hx-terminal"><span class="t-prompt">$</span> pnpm test --filter daemon
<span class="t-muted">RUN  v2.1.4 ~/work/pulk/packages/daemon</span>
<span class="t-ok">✓ pairing.test.ts (12 tests)</span>
<span class="t-err">✗ acp/session.test.ts &gt; resumes the session after a restart</span></pre>
</div>
<div class="hx-tool" data-open="false">
  <button class="hx-tool-head" aria-expanded="false"><span class="hx-mark" data-state="done" aria-hidden="true"></span><span class="hx-tool-name">Read</span><span class="hx-tool-arg">packages/daemon/src/acp/session.test.ts</span><span class="hx-tool-meta">done</span><span class="hx-tool-chevron" aria-hidden="true">›</span></button>
  <pre class="hx-terminal"><span class="t-muted">214 lines</span></pre>
</div>
```

## Changing the design

The design is changed in the Design System artifact ("pulk Design System") first, and then copied into the repository again:

1. Change the artifact and note its new version.
2. Copy `tokens.json` and `components/bundle.css` of the artifact byte for byte to `docs/design/`, and generate `docs/design/tokens.css` again from `tokens.json`. `docs/design/tokens.css` is generated with `bun packages/design-export/src/cli.ts tokens-css docs/design/tokens.json --out docs/design/tokens.css`. The format of `tokens.css` is described in the [README of `@pulk/design-export`](../packages/design-export/README.md).
3. Update this document from the artifact's guides.
4. Copy the same files into the Screens artifact ("pulk Web UI – Screens"). Its artboards link the design system's own files under `ds/pulk/` (`ds/pulk/tokens.css` and `ds/pulk/components/bundle.css`, next to `ds/pulk/tokens.json`), so a sync replaces those files in the Screens artifact too: `tokens.json` and `components/bundle.css` byte for byte, and `tokens.css` generated from `tokens.json`.
5. Name the Design System version and the new Screens version in the commit message.

This document follows artifact version `1795973506-2e88` (version 31). Biome does not check `docs/design/`, so that the copies stay comparable with the artifact.
