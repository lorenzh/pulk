---

title: Design system
description: The pulk design system, a shadcn/ui theme with hx- components in plain CSS, with all color tokens per theme, the bot states, typography, sizes, copy rules, logo, avatars, icons, motion and the 33 components.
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
- `hx-row`: a wrapping flex row with an 8px gap. `hx-stack`: a flex column with an 8px gap. `hx-grow`: takes the remaining width. `hx-pad`: 20px padding. `hx-sep`: a 1px line in `border`.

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
- Scale: `caption` and `label` 12 · `body-sm` 13 · `body` 14 (chat 14/22) · 15 (command menu, breadcrumb) · `title` 16 · 18 (sign-in title; tablet 20, phone 22) · `heading` 20.
- Weights: 400 for text, 500 for names, titles, labels and buttons. 600 only for the word mark "pulk" and the letters in team and service tiles. No italics, no all caps.
- Families: `--font-sans` is `Geist, ui-sans-serif, system-ui, sans-serif`, `--font-mono` is `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace`.

The text styles of `tokens.json`:

| Style     | Family | Size | Line height | Weight | Letter spacing | Usage                                                                              |
| --------- | ------ | ---- | ----------- | ------ | -------------- | ---------------------------------------------------------------------------------- |
| `heading` | sans   | 20px | 28px        | 500    | -0.01em        | Page title (Machines, New bot).                                                    |
| `title`   | sans   | 16px | 24px        | 500    | –              | Dialog title.                                                                      |
| `body`    | sans   | 14px | 22px        | 400    | –              | Chat text (14/22), approval and card text; names and titles in 500.                |
| `body-sm` | sans   | 13px | 20px        | 400    | –              | Default size for controls, lists, tables.                                          |
| `caption` | sans   | 12px | 16px        | 400    | –              | Hints, state word, badges (500).                                                   |
| `label`   | sans   | 12px | 16px        | 500    | –              | Section label in `muted-foreground` (sidebar groups, panel sections). No all caps. |
| `mono`    | mono   | 13px | 20px        | 400    | –              | Pairing code, highlighted commands.                                                |
| `mono-sm` | mono   | 12px | 18px        | 400    | –              | Terminal output, paths, IDs, timestamps, model names.                              |

## Spacing, radius and sizes

- 4px grid: `space-1` (4) to `space-12` (48). Besides that, fixed values from the screens: 14px in field groups, 18px between form fields, 22px between chat messages, 28px section margin.
- `--radius` is 0.5rem. Steps: `radius-sm` 4 (badges, tabs, checkbox), `radius-md` 6 (buttons, inputs, avatar, attachment), `radius-lg` 8 (cards, approval, composer, lists, code block), `radius-xl` 12 (dialog, command menu, sign-in card). Your own chat bubble has 16px with 4px at the bottom right.
- Controls 32px (small 28, large 36; tablet and phone 44). Head 56px. Navigation 280px, as a rail 56px, open on the tablet 320px, on the phone 86 % (at most 320px). Page column 704px (lists 944px), chat column 800px, side panel from 320px, settings 960px with a 200px navigation, sign-in card 400px (tablet 460px).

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
- Sizes: 16px in the sidebar head next to "pulk" in 15px; 56px above the sign-in cards (tablet 64px) with "pulk" in 26px (tablet 30px) below it.
- The figure is the base of the bot avatars (`BotAvatar`); there without the outline and with an accessory.
- The logo is decorative (`aria-hidden`); the name stands next to it as text.

```html
<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true" style="overflow:visible;flex:none"><path d="M32 5C40.5 5 46 11 46 19.5C46 22.5 45.6 24.8 47.2 27.3C51 33 53.5 38.5 53.5 45.5C53.5 54.5 45 59 32 59C19 59 10.5 54.5 10.5 45.5C10.5 38.5 13 33 16.8 27.3C18.4 24.8 18 22.5 18 19.5C18 11 23.5 5 32 5Z" fill="#0E1A2B" stroke="var(--foreground)" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke"/><path d="M32 29C37.5 29 41.5 30.8 44 34.5C46 37.6 47 41.5 47 45.5C47 51.5 41 54.5 32 54.5C23 54.5 17 51.5 17 45.5C17 41.5 18 37.6 20 34.5C22.5 30.8 26.5 29 32 29Z" fill="#F4F7FA"/><path d="M20 34.5C22.5 30.8 26.5 29 32 29C37.5 29 41.5 30.8 44 34.5C44.8 35.8 45.5 37.2 46 38.7C42.3 35.5 37.6 34 32 34C26.4 34 21.7 35.5 18 38.7C18.5 37.2 19.2 35.8 20 34.5Z" fill="#F2A91E"/><circle cx="26" cy="17" r="2.2" fill="#F4F7FA"/><circle cx="38" cy="17" r="2.2" fill="#F4F7FA"/><path d="M32 25.8C30.2 25.8 28.5 23.6 28.5 22C28.5 20.5 30 19.6 32 19.6C34 19.6 35.5 20.5 35.5 22C35.5 23.6 33.8 25.8 32 25.8Z" fill="#F2A91E"/></svg>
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
- Elements with `hx-shell-x` disappear in the rail (name, state word, group label, logo text).
- Navigation head: `div.hx-sidebar-header` with the logo and "pulk"; groups as `div.hx-sidebar-group` (or `nav.hx-sidebar-group`) with `div.hx-sidebar-label`.
- Head: 56px, a fine line (`border`) below it. On the left the title, or the avatar with name and state; on the right actions as ghost icon buttons. On the phone the menu or back button on the left, actions only as icons.
- Side panel: on the right, width from 320px, can be dragged with `hx-grip` (keyboard: arrow keys). Tablet: lies over the page. Phone: full screen. Key-value data in the panel as `dl.hx-dl` (`hx-dl--end` puts the values right-aligned on one line).
- At the bottom of the navigation the account menu (name, theme as `SegmentedControl`, language, machines, settings, keyboard shortcuts, sign out) as `hx-popover`.
- Keyboard shortcuts (⌘K search, ⌘B navigation, ⌘. side panel, ? overview) are shown with `kbd.hx-kbd` in `span.hx-keys`; their dialog sits in `div.hx-shell-layer`.
- Loading: `span.hx-skel` bars in place of the content. No connection to the hub: a line below the head with the mark `offline`.

**Older frame classes in `bundle.css`.** The section "App frame" of `bundle.css` keeps a simpler frame from before the screens: `hx-app` (flex frame), `hx-main` (main column), `hx-topbar` with `hx-topbar-title` and `hx-topbar-meta` (56px head), `hx-scroll` (scrolling area), `hx-column` (centered column, at most 720px) with `hx-thread` (gaps of a chat thread), `hx-page-title` (20/28, 500) and `hx-page-desc`, `hx-panel` with `hx-panel-header` and `hx-panel-body` (320px detail panel), and `hx-file` with `hx-file-name` (a file row in mono). The screens use the `hx-shell-*` classes above.

**The page provides:** switching `data-nav`, dragging the grip, focus handling when the drawer and the panel open, Escape closes.

**Do and don't:** do keep lines to the few fixed ones (right of the navigation, below the head, left of the panel). Don't show the side panel open by default; it opens on demand.

**Example:**

```html
<div class="hx-root hx-shell" data-theme="light" data-device="desktop" data-nav="open">
  <aside class="hx-sidebar hx-shell-side" aria-label="Navigation">
    <div class="hx-sidebar-header"><span class="hx-shell-x">pulk</span></div>
    <nav class="hx-sidebar-group" aria-label="Bots">
      <div class="hx-sidebar-label hx-shell-x">Bots</div>
      <!-- SidebarItem rows -->
    </nav>
  </aside>
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-grow">Builder</div>
      <button class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Show side panel" aria-pressed="true"><!-- panel icon --></button>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-stack"><span class="hx-skel" style="width:60%"></span></div>
    </div>
  </div>
  <aside class="hx-shell-panel" aria-label="Side panel" style="width: 360px">
    <span class="hx-grip" role="separator" aria-orientation="vertical" tabindex="0" aria-label="Resize side panel"></span>
    <header class="hx-shell-head"><span class="hx-grow">Bot details</span></header>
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

- `div.hx-root.hx-auth[data-device]` > `div.hx-auth-tools` (top right: language as a ghost button with globe and menu, theme as an icon button moon/sun) + `div.hx-auth-brand` (logo 56px, "pulk") + `main.hx-auth-card` > `h1` + `p.hx-hint` + fields + primary button + links.
- Desktop: card 400px on `sidebar` ground. Tablet: 460px, 44px high controls. Phone: without a card on `background`, 48px high controls in 16px.
- Separator between passkey and password: `div.hx-or` ("or"). Links: `a.hx-link`. Consent: `Checkbox`.
- Errors stand below the field (`role="alert"`, 12/16 in `destructive`) and the field carries `aria-invalid`; sign-in errors as one sentence above the button.
- In progress ("Signing in …", "Sending …"): the primary button is disabled with `hx-loader` in front.
- Flows: Sign in → code from the authenticator app → app; passkey; recovery code; forgot password → link by email → new password. Sign-up → email code → choose an avatar; invitation → avatar.

**The page provides:** the language menu, the theme switch, form submission and the flows above.

**Do and don't:** do put errors below the field and name the next step. Don't show the app shell behind the card.

**Example:**

```html
<div class="hx-root hx-auth" data-device="desktop">
  <div class="hx-auth-tools">
    <button class="hx-btn hx-btn--ghost hx-btn--sm" aria-haspopup="menu" aria-label="Language: English"><!-- globe icon -->English</button>
    <button class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Switch to dark theme"><!-- moon icon --></button>
  </div>
  <div class="hx-auth-brand"><!-- logo, 56px --><span>pulk</span></div>
  <main class="hx-auth-card">
    <div><h1>Sign in</h1><p class="hx-hint">With a passkey or with email and password.</p></div>
    <button class="hx-btn hx-btn--outline"><!-- key icon -->Sign in with a passkey</button>
    <div class="hx-or">or</div>
    <label class="hx-field"><span class="hx-label">Email</span><input class="hx-input" type="email"></label>
    <label class="hx-field"><span class="hx-label">Password</span><input class="hx-input" type="password"></label>
    <button class="hx-btn">Continue</button>
    <div class="hx-row" style="justify-content:space-between"><a class="hx-link" href="#">Forgot password?</a><a class="hx-link" href="#">Create account</a></div>
  </main>
</div>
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
- `hx-btn--ghost` is the default choice for everything secondary (head actions, cancel): text in `muted-foreground`, a ground only on hover. A ghost button that keeps something open (details panel) carries `aria-pressed="true"`.
- `hx-btn--outline` has a quiet border in `border`; the label carries the button, not the border.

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

- History: `div.hx-chat-list` (scrolls, newest at the bottom) > `div.hx-chat-col` (at most 800px, 22px gap). A change of day as `div.hx-day[role=separator]` ("Today").
- Bot: `article.hx-msg` > avatar (28px, without a mark) + `div.hx-msg-body` > `div.hx-msg-meta` (name, `<time>`) + paragraphs `<p>` in 14/22. After them, in the same body:
  - `ul.hx-steps`: what the bot did, one line per step in mono with a check icon (12px).
  - `ApprovalCard` for an approval, `div.hx-code` for commands and output.
  - `button.hx-attachment` (file with size) and `button.hx-thumb` (image 132×96).
- You: `article.hx-msg--me` > `div.hx-bubble` + `<time>`. If a second own message follows directly, it gets `hx-msg--me-cont`. A reply to an earlier message quotes it with `button.hx-quote` (name in `<b>`, one line of text) above the bubble.
- In a team chat: mentions as `span.hx-mention` ("@Builder") in primary blue; a bot answers only when it is mentioned.
- Paths and commands in the text as `<code>`.
- `hx-note`: a small note line (12/16 in `muted-foreground`).
- Empty chat: avatar, name, one sentence about the role and two or three suggestions as outline buttons.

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
        <p>Two findings: the limiter counted internal services, and the test for the header was missing. I fixed both in <code>src/limits.ts</code>.</p>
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
  <button class="hx-item hx-check-row" role="checkbox" aria-checked="true"><span class="hx-checkbox" aria-hidden="true"></span><span class="hx-stack" style="gap:0"><span>reviewing-changes</span><span class="hx-hint">Skill · reviews a diff and reports findings</span></span></button>
  <button class="hx-item hx-check-row" role="checkbox" aria-checked="false"><span class="hx-checkbox" aria-hidden="true"></span><span class="hx-stack" style="gap:0"><span>linear</span><span class="hx-hint">MCP server · not connected</span></span></button>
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

- `div.hx-cmd` (layer above `overlay`) > `div.hx-cmd-box[role=dialog]` > a head row with the search icon, `input.hx-cmd-input[role=combobox]` and `kbd.hx-kbd` "Esc" + `div.hx-cmd-list[role=listbox]` with one `div.hx-cmd-group` per group and one `button.hx-sidebar-item[role=option]` per hit.
- A hit carries its kind on the right: the state for bots, "on/off" for extensions (as `span.hx-sidebar-item-sub`), the shortcut for actions.
- On the phone the menu fills the screen.
- Empty: "No results for …" in `muted-foreground`. When you type a command like "add", the create actions appear at the top.

**The page provides:** filtering, arrow keys with `aria-selected`, Enter runs, Escape closes, focus back to the trigger.

**Do and don't:** do reuse the sidebar row (`hx-sidebar-item`) for hits and show the kind of each hit on the right.

**Example:**

```html
<div class="hx-cmd">
  <div class="hx-cmd-box" role="dialog" aria-modal="true" aria-label="Command menu">
    <div class="hx-row"><!-- search icon --><input class="hx-cmd-input" role="combobox" aria-expanded="true" aria-label="Search bots, teams, settings and actions" placeholder="Search or run a command …"><span class="hx-keys"><kbd class="hx-kbd">Esc</kbd></span></div>
    <div class="hx-cmd-list" role="listbox" aria-label="Results">
      <div class="hx-cmd-group">Bots</div>
      <button class="hx-sidebar-item" role="option" aria-selected="true"><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"></span><span class="hx-sidebar-item-name">Reviewer</span><span class="hx-state" data-state="waiting">needs approval<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span></button>
      <div class="hx-cmd-group">MCP servers</div>
      <button class="hx-sidebar-item" role="option" aria-selected="false"><span class="hx-sidebar-glyph" aria-hidden="true"><!-- mcp icon --></span><span class="hx-sidebar-item-name">github</span><span class="hx-sidebar-item-sub">on for 3 bots</span></button>
    </div>
  </div>
</div>
```

### Composer

The chat input at the foot of the history: optionally a status line, below it the field, the bar and the context meter.

**Classes and structure:**

- `div.hx-chat-foot` > optional `div.hx-chat-status[role=status]` (mark, what is running, "Stop" on the right) + `div.hx-composer` > a row with the attach button (`+`, menu: File, Photo, Take a picture) and `textarea.hx-composer-input` + `div.hx-composer-bar` > three picker buttons `hx-btn--ghost hx-btn--sm hx-composer-pick` (model, effort, rights, each with "▾" and a menu) and on the right "Send" (primary, with an icon). Below it `div.hx-composer-ctx[role=meter]`.
- Status line: the current step ("Editing src/routes/public.ts"), queued messages ("1 queued") and "Stop". For an approval: "Paused at git push · waiting for you". The state word itself stands only in the chat head.
- Context: `span.hx-meter` (120×4px) with `span.hx-meter-fill` (width = share) and `span.hx-meter-limit` at 60 %, next to it "Context 31 % · 124k / 400k". At 60 % the session restarts and hands over to itself.
- `/` opens a popover above the field with commands and skills in groups; typing filters ("/re").
- The placeholder names the recipient: "Message Reviewer … type / for commands and skills"; in a team "Message release … mention a bot with @".
- A reply to a message shows a line with the quote and "×" (Cancel reply) above the field; attachments stand in the field as `hx-attachment` with a remove button.

**The page provides:** Enter sends, Shift+Enter breaks the line; the menus of the pickers and of the attach button; the `/` popover; the meter values.

**Do and don't:** do keep the state word in the chat head, not in the status line. On the phone the picker buttons get narrower (at most 150px).

**Example:**

```html
<div class="hx-chat-foot">
  <div class="hx-chat-status" role="status"><span class="hx-mark" data-state="working" aria-hidden="true"></span><span class="hx-grow">Editing src/routes/public.ts · 1 queued</span><button class="hx-btn hx-btn--outline hx-btn--sm"><!-- stop icon -->Stop</button></div>
  <div class="hx-composer">
    <div class="hx-row" style="flex-wrap:nowrap;align-items:flex-start">
      <button class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture"><!-- plus icon --></button>
      <textarea class="hx-composer-input" rows="2" aria-label="Message Builder" placeholder="Message Builder … type / for commands and skills"></textarea>
    </div>
    <div class="hx-row" style="flex-wrap:nowrap;justify-content:space-between">
      <div class="hx-composer-bar">
        <button class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu"><span>Sonnet</span><span aria-hidden="true">▾</span></button>
        <button class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu"><span>Effort medium</span><span aria-hidden="true">▾</span></button>
        <button class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu"><span>Auto-accept edits</span><span aria-hidden="true">▾</span></button>
      </div>
      <button class="hx-btn hx-btn--sm">Send<!-- send icon --></button>
    </div>
  </div>
  <div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="31" aria-label="Context used: 31 %">
    <span class="hx-meter" aria-hidden="true"><span class="hx-meter-fill" style="width:31%"></span><span class="hx-meter-limit" style="left:60%"></span></span>
    <span>Context 31 % · 124k / 400k</span>
  </div>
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

Interrupts for a self-contained task (connect a machine, revoke access); lies on `popover` above `overlay` and carries the shadow `shadow-dialog`. Inside the app shell the layer sits in `div.hx-shell-layer`.

**Classes and structure:**

- `div.hx-overlay` > `div.hx-dialog[role=dialog][aria-modal=true]` > `div.hx-dialog-header` (`h2.hx-dialog-title`, `p.hx-dialog-desc`), `div.hx-dialog-body`, `div.hx-dialog-footer` (cancel as `hx-btn--ghost` left of the primary button). No lines between the parts.
- `hx-overlay` is `position:absolute`; the parent frame needs `position:relative` (or set `position:fixed`).
- Pairing dialog: the command as a `CodeBlock` with "Copy".
- Other floating surfaces (menus, the account menu) use `hx-popover`.

**The page provides:** opening and closing, setting the focus into the dialog, Escape closes.

**Do and don't:** do keep one task per dialog. Don't draw lines between header, body and footer.

**Example:**

```html
<div class="hx-overlay">
  <div class="hx-dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-t">
    <div class="hx-dialog-header"><h2 class="hx-dialog-title" id="dlg-t">Connect a machine</h2><p class="hx-dialog-desc">Run the command on the computer where the daemon should run. The code is valid for 10 minutes.</p></div>
    <div class="hx-dialog-body">
      <div class="hx-code"><div class="hx-code-head"><span>Terminal</span><button class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button></div><pre><span class="t-prompt">$</span> pulk pair 7KQ2-M9XD</pre></div>
    </div>
    <div class="hx-dialog-footer"><button class="hx-btn hx-btn--ghost">Cancel</button><button class="hx-btn">Done</button></div>
  </div>
</div>
```

### GridList

A bordered list with columns for things you compare (machines): every row is a button and opens the detail.

**Classes and structure:**

- `div.hx-grid-list[role=list]` > `div.hx-grid-row.hx-grid-row--head` (column heads) + one `button.hx-grid-row` per entry. Columns on the desktop: name (with `hx-dot` and a sub line), harnesses (`div.hx-tags` with badges), bots (`span.hx-avatar-stack`), version, chevron.
- Tablet: name, one extra column, chevron. Phone: name and chevron; the rest stands in the sub line.
- Harness state as a badge: `hx-badge--outline` (signed in), `hx-badge--warn-soft` ("Codex · not signed in"), `hx-badge--info-soft` ("Update"), `hx-badge--ok-soft`.

**The page provides:** opening the detail of a row.

**Do and don't:** for lists without comparison use `ItemList`, for data with many columns `DataTable`.

**Example:**

```html
<div class="hx-grid-list" role="list">
  <div class="hx-grid-row hx-grid-row--head" role="row"><span>Machine</span><span>Harnesses</span><span>Bots</span><span>pulkd</span><span></span></div>
  <button class="hx-grid-row">
    <span class="hx-row" style="flex-wrap:nowrap"><span class="hx-dot" data-on="true" aria-hidden="true"></span><span class="hx-stack" style="gap:0"><b style="font-weight:500">build-box</b><span class="hx-hint">Online · Linux</span></span></span>
    <span class="hx-tags"><span class="hx-badge hx-badge--outline">Claude Code</span><span class="hx-badge hx-badge--warn-soft">Codex · not signed in</span></span>
    <span class="hx-avatar-stack" role="img" aria-label="Researcher, Deploy"><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"></span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"></span></span>
    <span class="hx-mono">0.4.1 <span class="hx-badge hx-badge--info-soft">Update</span></span>
    <span aria-hidden="true"><!-- chevron-right icon --></span>
  </button>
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

**The page provides:** a click opens the detail in the side panel.

**Do and don't:** don't draw lines between the rows.

**Example:**

```html
<div class="hx-list">
  <button class="hx-list-item" aria-pressed="true"><span class="hx-mark" data-state="done" aria-hidden="true"></span><span class="hx-list-item-text"><span class="hx-list-item-title">falke-vm</span><span class="hx-list-item-sub">online · Claude Code, Codex · 3 bots</span></span><span class="hx-list-item-meta">just now</span></button>
  <button class="hx-list-item"><span class="hx-mark" data-state="offline" aria-hidden="true"></span><span class="hx-list-item-text"><span class="hx-list-item-title">uhu-nas</span><span class="hx-list-item-sub">offline · Claude Code · 0 bots</span></span><span class="hx-list-item-meta">2 h ago</span></button>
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

**Classes and structure:** above the sign-in card in `div.hx-auth-brand` (figure 56px and `<span>pulk</span>`); in the sidebar head the figure at 16px next to "pulk" in 15px, weight 600, letter spacing −0.02em.

**The page provides:** the inline SVG.

**Do and don't:** do keep the figure colors fixed in both themes and the outline in `foreground`. The avatars use the same figure without the outline and with an accessory.

**Example:**

```html
<div class="hx-auth-brand">
  <svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true" style="overflow:visible;flex:none"><!-- logo paths, see Logo under Signs --></svg>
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

### NeedCard

An entry under "Needs you": everything that waits for you, from all bots and teams, oldest first.

**Classes and structure:**

- Page: `div.hx-tabs.hx-tabs--line.hx-need-tabs[role=tablist]` as a filter (All, Approvals, Questions, Blocked, Teams; count in `<small>`) + `div.hx-need-list`.
- Card: `article.hx-need` > `div.hx-need-top` (avatar 20px, `span.hx-need-who`, `hx-state`, `time.hx-need-time`, on the right a ghost icon button "Open chat with …") + content per kind:
  - Approval: `p.hx-approval-text`, `div.hx-code`, `div.hx-approval-actions` as in `ApprovalCard`.
  - Question: `p.hx-need-text`, answer suggestions as `div.hx-chips` (outline buttons, small) and `div.hx-need-reply` (input + "Send").
  - Blocked: `p.hx-need-text` with the cause and the next step.
  - Team mention: `p.hx-need-sub` with the team and the quote, `div.hx-need-actions` with "Reply" and on the right `hx-need-open`.
- Done: the card becomes `div.hx-need-done` (dashed, one line with a mark).
- Empty: "Nothing needs you right now." with the mark `done`. Loading: `hx-skel`. Error: `Callout` (`hx-alert`) with "Try again".

**The page provides:** filtering by tab, sending answers and decisions, replacing a card with its done line.

**Do and don't:** do sort oldest first. Don't hide the cause of a block.

**Example:**

```html
<div class="hx-tabs hx-tabs--line hx-need-tabs" role="tablist" aria-label="Filter"><button class="hx-tab" role="tab" aria-selected="true">All<small>2</small></button><button class="hx-tab" role="tab" aria-selected="false">Questions<small>1</small></button></div>
<div class="hx-need-list">
  <article class="hx-need" aria-label="Researcher asks a question">
    <div class="hx-need-top"><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"></span><span class="hx-need-who">Researcher</span><span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>has a question</span><time class="hx-need-time">10:31</time></div>
    <p class="hx-need-text">Should the comparison cover only open-source harnesses, or the paid ones too?</p>
    <div class="hx-chips"><button class="hx-btn hx-btn--outline hx-btn--sm">Only open-source</button><button class="hx-btn hx-btn--outline hx-btn--sm">Include the paid ones</button></div>
    <div class="hx-need-reply"><input class="hx-input" aria-label="Answer Researcher" placeholder="Answer Researcher …"><button class="hx-btn">Send</button></div>
  </article>
  <div class="hx-need-done" role="status"><span class="hx-mark" data-state="done" aria-hidden="true"></span><span>You approved <code class="hx-code-inline">git push</code> for Reviewer. It continues.</span></div>
</div>
```

### OptionCard

A choice among a few things with a description (machine, harness): cards with a radio circle, one is selected.

**Classes and structure:**

- `div.hx-options[role=radiogroup]` with `aria-labelledby` > `button.hx-option[role=radio][aria-checked]` > optional `span.hx-dot` (online `data-on="true"`, offline `false`) + `span.hx-option-text` (`<b>` name, `<span>` one line of side info) + `span.hx-radio`.
- Selected: border and inner ring in `primary`, radio filled. Not selectable: `aria-disabled="true"` (faded); the side info names the reason ("not installed").
- Three equally wide columns: `hx-options hx-grid-3` (harness); on the phone below each other.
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
- Section: on the left or on top a `div` with `h2` (14/20, 500) and one sentence `p` (13/20, `muted-foreground`), below it `div.hx-fields` (18px gap). A fine line (`border`) separates sections; the first has none.
- Footer: `div.hx-page-foot` > `div.hx-page-col` > `span.hx-page-foot-note` on the left (for example "The bot starts right after creating.") and on the right "Cancel" (ghost) and the primary action. On the phone the buttons share the width and the note is dropped.
- Head in the shell: a title or `div.hx-crumb` ("Machines › studio-mac", the parts before it as links in `muted-foreground`), on the right at most one action.
- Help for fields: `span.hx-hint`; the handle preview below the name as `div.hx-handle` ("`@triage` is free") or `hx-handle--error`. Links in text: `a.hx-link`.
- Loading: `div.hx-skel-section` with `hx-skel` bars instead of the sections.
- Tablet and phone: less margin; fields become 44px high.

**The page provides:** the handle check, saving, and the primary action.

**Do and don't:** do keep at most one action in the head. Don't wrap sections in cards.

**Example:**

```html
<div class="hx-page-scroll">
  <div class="hx-page-col">
    <section class="hx-page-section">
      <div><h2>Identity</h2><p>How the bot appears in chats and mentions.</p></div>
      <div class="hx-fields">
        <label class="hx-field"><span class="hx-label">Name</span><input class="hx-input" value="Triage"></label>
        <div class="hx-handle"><!-- check-small icon --><code>@triage</code> is free</div>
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
- `hx-seg--fill` spreads the buttons over the full width (account menu).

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

- Desktop: `div.hx-settings` > `nav.hx-settings-nav` (200px, `a.hx-sidebar-item` with `aria-current="page"`) + `div.hx-settings-body` with `Page` sections. Tablet: the navigation becomes a tab bar on top. Phone: an overview page, each section a page of its own with a back button.
- `p.hx-settings-now` above the first section says when changes apply: "Changes on this page apply right away." (mark `done`), or there is a footer `hx-page-foot hx-page-foot--settings` with "Save".
- Connections (MCP): per service `div.hx-need.hx-conn` > `div.hx-conn-head` (`span.hx-conn-logo` with two letters, name and status, on the right "Disconnect" or "Connect") + "Bots that may use it" as `Switch` rows. Expired: status in `destructive` and "Reconnect". On the phone `hx-conn-head--wrap` lets the head wrap, with the button on its own full-width line.
- Appearance: theme as `SegmentedControl` (Light, Dark, System), language as `Select` (English, Deutsch).

**The page provides:** navigation between sections, connecting and disconnecting services, saving.

**Do and don't:** do say on every page when changes apply. Don't mix switches that apply at once with a "Save" footer on the same page.

**Example:**

```html
<div class="hx-settings">
  <nav class="hx-settings-nav" aria-label="Settings"><a href="#" class="hx-sidebar-item"><span class="hx-sidebar-item-name">Profile</span></a><a href="#" class="hx-sidebar-item" aria-current="page"><span class="hx-sidebar-item-name">Connections</span></a></nav>
  <div class="hx-settings-body">
    <p class="hx-settings-now"><span class="hx-mark" data-state="done" aria-hidden="true"></span>Changes on this page apply right away.</p>
    <section class="hx-page-section">
      <div><h2>MCP connections</h2><p>Your own accounts. Bots act with your rights when they use them, and only the bots you allow.</p></div>
      <div class="hx-fields">
        <div class="hx-need hx-conn">
          <div class="hx-conn-head hx-conn-head--wrap"><span class="hx-conn-logo" aria-hidden="true">GH</span><div><div style="font-weight:500">GitHub</div><div class="hx-hint">Connected as @lorenz</div></div><button class="hx-btn hx-btn--ghost hx-btn--sm">Disconnect</button></div>
          <div class="hx-stack" style="margin-top:12px"><span class="hx-label">Bots that may use it</span><div class="hx-switch-row"><span class="hx-row">Builder</span><button class="hx-switch" role="switch" aria-checked="true" aria-label="Builder may use GitHub"></button></div></div>
        </div>
      </div>
    </section>
  </div>
</div>
```

### SidebarItem

A row of the navigation (32px): avatar or glyph, name, on the right the state word with the mark, or a counter.

**Classes and structure:**

- `button.hx-sidebar-item` > `BotAvatar` (`hx-avatar--sm`, `data-state="static"`) + `span.hx-sidebar-item-name` + `span.hx-state` (first the word, then the mark).
- The mark on the avatar is hidden in the open navigation and shown only in the narrow rail (`data-nav="rail"`); there the name and the word drop out (`hx-shell-x`).
- Entries without an avatar get `span.hx-sidebar-glyph` with a 14px icon or `+` (New bot, New team). Teams show `span.hx-team-tile`.
- "Needs you" stands at the top as its own entry with a diamond and `span.hx-count` (with `aria-label`, for example "Needs you, 4 waiting").
- Active: `aria-current="page"` (ground `sidebar-accent`, weight 500).
- Order of the navigation: search (⌘K), Needs you, group "Bots", group "Teams", at the bottom the account menu. Groups are `hx-sidebar-group` with a `hx-sidebar-label`, below `hx-sidebar-header`.
- The same row serves as an entry in popovers, menus and the command menu (`role="menuitem"`, `role="option"`); a side detail stands in `span.hx-sidebar-item-sub`.

**The page provides:** `aria-current` for the open page, the counter and its `aria-label`.

**Do and don't:** do put the word before the mark in the navigation. Don't show the avatar mark in the open navigation.

**Example:**

```html
<nav class="hx-sidebar hx-shell-side" aria-label="Navigation">
  <div class="hx-sidebar-header"><span>pulk</span></div>
  <div class="hx-sidebar-group">
    <button class="hx-sidebar-item" aria-label="Needs you, 4 waiting"><span class="hx-sidebar-glyph" aria-hidden="true"><span class="hx-mark" data-state="waiting"></span></span><span class="hx-sidebar-item-name">Needs you</span><span class="hx-count" aria-hidden="true">4</span></button>
  </div>
  <nav aria-label="Bots" class="hx-sidebar-group">
    <div class="hx-sidebar-label">Bots</div>
    <button class="hx-sidebar-item" aria-current="page"><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span><span class="hx-sidebar-item-name">Reviewer</span><span class="hx-state" data-state="waiting">needs approval<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span></button>
    <button class="hx-sidebar-item"><span class="hx-sidebar-glyph" aria-hidden="true">+</span><span class="hx-sidebar-item-name">New bot</span></button>
  </nav>
  <nav aria-label="Teams" class="hx-sidebar-group">
    <div class="hx-sidebar-label">Teams</div>
    <button class="hx-sidebar-item"><span class="hx-team-tile" style="--pg:#3E8FC2" aria-hidden="true">Re</span><span class="hx-sidebar-item-name">release</span></button>
  </nav>
</nav>
```

### Switch

Turns a right or a setting on or off at once; `<button class="hx-switch" role="switch" aria-checked="true|false">`.

**Classes and structure:**

- In `div.hx-switch-row`: the label on the left (for bot rights with a small avatar), the switch on the right. The switch carries an `aria-label` that names the whole sentence ("Builder may use GitHub").
- On: track in `primary`, knob in `primary-foreground`. Off: track in `input`. The position of the knob carries the state, not the color alone. Where the state does not follow from the context, `span.hx-switch-state` ("on"/"off") stands before it.
- Rows stand below each other without dividing lines.
- A switch applies at once; the page says so with `hx-settings-now`.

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
4. Name the artifact version in the commit message.

This document follows artifact version `1795917045-e190` (version 30). Biome does not check `docs/design/`, so that the copies stay comparable with the artifact.
