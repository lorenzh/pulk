---

title: Screens
description: The format of the screen files under docs/screens, one file per area with one section per state, and when the screens of a feature are added.
tags: [design-system, ui, process]
keywords: [screens, feature, area, state, transitions, copy, markup, export]
---

# Screens

Status: current

This folder holds the screens of pulk features, exported from the Screens artifact ("pulk Web UI – Screens"). Screens are added per feature, as [`CLAUDE.md`](../../CLAUDE.md) describes in its section Design: whoever creates the issue for a feature exports its screens here, at the latest in the Specify step of the feature's change. An implementer builds against the screen files and [`design-system.md`](../design-system.md), and does not read the artifact.

Exporting screens and syncing the design system follow the skill `exporting-design` (`.claude/skills/exporting-design/SKILL.md`).

Screen files:

- [`auth.md`](auth.md): sign-in, reset, sign-up, invitation and avatar (#61).
- [`bots.md`](bots.md): creating a bot and its settings (#61).
- [`chat.md`](chat.md): the bot chat and the team chat (#60).
- [`machines.md`](machines.md): the machines list, connecting a machine and a machine (#61).
- [`needs.md`](needs.md): the page "Needs you" (#60).
- [`settings.md`](settings.md): the personal settings (#61).
- [`shell.md`](shell.md): the app shell (#61) with the command menu and the keyboard shortcuts (#60).

## Files and areas

A screen file is `docs/screens/<area>.md`. An area is one of:

- `auth`: sign-up, sign-in and the related flows;
- `shell`: the app shell with navigation, head and side panel;
- `chat`: the chat with a bot or a team;
- `bots`: creating and editing bots;
- `machines`: pairing and managing machines;
- `needs`: the "Needs you" page;
- `settings`: the personal settings;
- or a new area named in the issue that adds it.

Several features can add states to the same area file. A feature adds its own state sections and leaves the others as they are.

## Format of a screen file

A screen file has, in this order:

1. A frontmatter block with `title`, `description`, `tags` (3 to 6) and `keywords` (5 to 10), like every document under `docs/`.
2. The purpose of the area and its entry points: where a user comes from to reach it.
3. One section per state. A state is one screen of the area, for example "Sign in", "Sign in – wrong password" or "Machines – empty".
4. A section "Devices": where the layout differs between desktop, tablet and phone (`data-device="desktop|tablet|mobile"`).

Each state section has:

- **Artifact version:** the version of the Screens artifact the state was exported from, in the form the artifact shows it (for example `<id>-<hash>`).
- **Issue:** the issue that added or last changed the state, for example `#26`.
- **What shows:** the regions of the screen and what each one holds.
- **Transitions:** what each click or key leads to, as a list "control → state or action".
- **Copy:** every visible text in English and in German, as a table with the columns English and German.
- **Markup:** the markup of the state's main region in a fenced `html` block, using the `hx-` classes of [`design-system.md`](../design-system.md), with template values filled in (names, times, counts).

Dark theme copies are not exported, because the theme switch (`data-theme`) covers them.

## Example of a state section

````markdown
## Sign in

- **Artifact version:** `<version>`
- **Issue:** #NN
- **What shows:** the logo above the sign-in card; language and theme buttons top right.
- **Transitions:**
  - "Sign in with a passkey" → the passkey prompt of the browser
  - "Continue" → "Sign in – code"
  - "Forgot password?" → "Reset password"

- **Copy:**

  | English | German   |
  | ------- | -------- |
  | Sign in | Anmelden |
  | …       | …        |

- **Markup:**

  ```html
  <main class="hx-auth-card">…</main>
  ```
````

## When a screen changes

The artifact is changed first. Then the state section is exported again, with the new artifact version and the issue of the change. A screen file is never edited without a matching artifact version.
