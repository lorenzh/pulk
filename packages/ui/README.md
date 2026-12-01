---

title: "@pulk/ui"
description: "The presentational React components of the pulk web UI with their catalog and drift check, the Tailwind v4 token stylesheet of the design system, and the cn class helper."
tags: ["ui", "design-system", "react", "tailwind", "web"]
keywords: ["@pulk/ui", "styles.css", "tokens", "cn", "shadcn/ui", "data-theme", "data-device", "catalog", "drift check"]
---

# @pulk/ui

## Purpose

`@pulk/ui` is the presentational layer of the pulk web UI: the shadcn/ui components adapted to
the design system ([`docs/design-system.md`](../../docs/design-system.md)) and own components in
the same style. It holds no data access and no app state. Only this package sets the look with
Tailwind classes. It imports no workspace.

The components listed below are the first slice (change 034) plus the composed and chat components
(change 060). The other components of the design system, such as the app shell, are future work.

## Public entries

| Entry                 | File             | Content                                                                    |
| --------------------- | ---------------- | -------------------------------------------------------------------------- |
| `@pulk/ui`            | `src/index.ts`   | The components below, their prop types, `cn` and its type `ClassValue`     |
| `@pulk/ui/styles.css` | `src/styles.css` | Tailwind v4, the design tokens, the theme mapping, base layer and variants |

## Components

Each component names its `hx-` counterpart in [`docs/design/bundle.css`](../../docs/design/bundle.css)
and its section in [`docs/design-system.md`](../../docs/design-system.md) in its doc comment. The
doc comment also lists the classes of that section that this slice leaves out.

| Component                                                                                                                                                     | `hx-` counterpart                                                                                                                                                                                                                                                                                                    | Primitive           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `Button`                                                                                                                                                      | `hx-btn` and its variants, sizes and `hx-btn--icon`; not `hx-btn--busy`                                                                                                                                                                                                                                              |                     |
| `Badge`                                                                                                                                                       | `hx-badge` and its variants, `hx-badge--mono`; not `hx-count`                                                                                                                                                                                                                                                        |                     |
| `StateMark`                                                                                                                                                   | `hx-state` with `hx-mark` (seven bot states and `loading`); not `hx-state--soft`, `hx-state--end`                                                                                                                                                                                                                    |                     |
| `Loader`                                                                                                                                                      | `hx-loader` with `hx-loader--md` and `--lg`; not `hx-btn--busy`, `hx-skel`, `hx-skel-section`                                                                                                                                                                                                                        |                     |
| `BotAvatar`                                                                                                                                                   | `hx-avatar` and its variants (figure, photo, human); not `hx-avatar-stack`, `hx-team-tile`                                                                                                                                                                                                                           |                     |
| `Card`                                                                                                                                                        | `hx-card`, `hx-card-header`, `hx-card-body`, `hx-card-footer`; not `hx-section`, `hx-section-title`, `hx-kv`                                                                                                                                                                                                         |                     |
| `Callout`                                                                                                                                                     | `hx-callout` with `--info`, `--ok`, `--warn`; not `hx-alert`, `hx-danger`                                                                                                                                                                                                                                            |                     |
| `EmptyState`                                                                                                                                                  | `hx-empty` and all its parts; not `hx-chat-list--empty`                                                                                                                                                                                                                                                              |                     |
| `Field`                                                                                                                                                       | `hx-field`, `hx-label`, `hx-hint`, `hx-hint--error`                                                                                                                                                                                                                                                                  |                     |
| `Input`                                                                                                                                                       | `hx-input`, `hx-input--mono`                                                                                                                                                                                                                                                                                         |                     |
| `Textarea`                                                                                                                                                    | `hx-textarea`, `hx-textarea--mono`                                                                                                                                                                                                                                                                                   |                     |
| `Select`                                                                                                                                                      | `hx-select`, `hx-select--narrow`, the list as `hx-popover` and `hx-menu`                                                                                                                                                                                                                                             | Select              |
| `Checkbox`                                                                                                                                                    | `hx-check`, `hx-checkbox`, `hx-check-row`; not `hx-items`, `hx-item` (ItemList)                                                                                                                                                                                                                                      | Checkbox            |
| `Switch`                                                                                                                                                      | `hx-switch`, `hx-switch-row`, `hx-switch-state`; not `hx-settings-now`                                                                                                                                                                                                                                               | Switch              |
| `Tabs`                                                                                                                                                        | `hx-tabs`, `hx-tabs--line`, `hx-tab`; not `hx-need-tabs`                                                                                                                                                                                                                                                             | Tabs                |
| `SegmentedControl`                                                                                                                                            | `hx-seg`, `hx-seg--fill`                                                                                                                                                                                                                                                                                             | Toggle Group        |
| `Menu`                                                                                                                                                        | `hx-popover`, `hx-menu` with `--account` and `--compact`, `hx-menu-header`, `hx-menu-sep`, `hx-menu-group`, `hx-menu-check`, `hx-menu-item`, `hx-menu-field` with `hx-menu-label`, `hx-menu-foot`, and in a row the side text `hx-sidebar-item-sub` and the keys `hx-keys`; not the context rules of `hx-auth-tools` | Dropdown Menu       |
| `Dialog`                                                                                                                                                      | `hx-overlay`, `hx-dialog` and its parts with `hx-dialog-header--close`, `hx-dialog-body--list`, `hx-dialog-body.hx-shortcuts`; not `hx-shell-layer`                                                                                                                                                                  | Dialog              |
| `Icon`                                                                                                                                                        | The frame and the 28 icons of section Icons (inline SVG, no `hx-` class); always `aria-hidden`                                                                                                                                                                                                                       |                     |
| `Keys`                                                                                                                                                        | `hx-keys` with `hx-kbd`: a keyboard shortcut as key caps; registers no shortcut                                                                                                                                                                                                                                      |                     |
| `SidebarItem`                                                                                                                                                 | `hx-sidebar-item` with `-name`, `-sub`, `--muted`, `hx-sidebar-glyph`, `hx-team-tile`, `hx-count`, `hx-state`, `hx-keys`; one row for the navigation (`nav`), a menu (`menu`) and a listbox (`option`); not `hx-sidebar-account`, groups and labels                                                                  |                     |
| `MenuListbox`                                                                                                                                                 | `hx-menu--list` and `hx-menu--mention` with `hx-menu-group` and the selected option, in section Menu; the lists of the composer, owned by the page                                                                                                                                                                   |                     |
| `CodeBlock`, `InlineCode`                                                                                                                                     | `hx-code` with `hx-code-head`, `hx-code--terminal`, `t-prompt`, and `code.hx-code-inline`; section CodeBlock                                                                                                                                                                                                         |                     |
| `ToolCall`                                                                                                                                                    | `hx-tool` with `hx-tool-head`, `-name`, `-arg`, `-meta`, `-chevron` and `hx-terminal`; section ToolCall                                                                                                                                                                                                              |                     |
| `ApprovalCard`                                                                                                                                                | `hx-approval` with `-head`, `-text`, `-actions`, `-always`, `-error`; section ApprovalCard                                                                                                                                                                                                                           |                     |
| `NeedCard` with `NeedList`, `NeedApproval`, `NeedQuestion`, `NeedText`, `NeedSub`, `NeedActions`, `NeedDone`                                                  | `hx-need`, `hx-need-top`, `hx-need-list`, `hx-need-done`, `hx-team-tile`; section NeedCard                                                                                                                                                                                                                           |                     |
| `MemoryEntry`                                                                                                                                                 | `hx-memory` with `-head`, `-key`, `-text`, `-log`; section MemoryEntry                                                                                                                                                                                                                                               |                     |
| `OptionCard`                                                                                                                                                  | `hx-options` with `hx-option`, `hx-option-text`, `hx-dot`, `hx-radio`; section OptionCard                                                                                                                                                                                                                            | Radio Group         |
| `ChatList`, `ChatEmpty`, `ChatDay`, `ChatMessage`, `ChatOwnMessage`                                                                                           | `hx-chat-list`, `hx-chat-col`, `hx-chat-list--empty`, `hx-day`, `hx-msg`, `hx-msg--me`, `hx-bubble`; section ChatMessage                                                                                                                                                                                             |                     |
| `ChatSteps`, `ChatStep`, `ChatAttachments`, `ChatAttachment`, `ChatThumb`, `ChatMention`, `ChatNote`, `ChatQuote`                                             | `hx-steps`, `hx-step`, `hx-row`, `hx-attachment`, `hx-thumb`, `hx-mention`, `hx-note`, `hx-quote`; section ChatMessage                                                                                                                                                                                               |                     |
| `ComposerFoot`, `ComposerStatus`, `Composer`, `ComposerRow`, `ComposerField`, `ComposerTools`, `ComposerBar`, `ComposerHint`, `ComposerSend`, `ComposerMeter` | `hx-chat-foot` (`--team`), `hx-chat-status`, `hx-composer`, `hx-composer-row`, `hx-composer-input`, `hx-composer-tools`, `hx-composer-bar`, `hx-hint`, `hx-composer-send`, `hx-composer-ctx` with `hx-meter`; section Composer                                                                                       |                     |
| `ComposerAttach`, `ComposerPicker`, `ComposerChip`, `ComposerReply`                                                                                           | The attach button, `hx-composer-pick` with `hx-composer-caret`, `hx-attachment` in the field, the reply line; sections Composer and Menu                                                                                                                                                                             |                     |
| `CommandMenu`                                                                                                                                                 | `hx-cmd`, `hx-cmd-box`, `hx-cmd-head`, `hx-cmd-input`, `hx-cmd-list`, `hx-cmd-group`, `hx-cmd-empty`, `hx-cmd-foot`, `hx-cmd-hint`; section CommandMenu                                                                                                                                                              | Dialog, with `cmdk` |
| `KeyboardShortcuts`                                                                                                                                           | `hx-shortcuts`, `hx-shortcut-group`, `hx-shortcut-title`, `hx-shortcut`; section KeyboardShortcuts                                                                                                                                                                                                                   | Dialog              |

The package also exports `cn` and the prop types of every component.

### Menu and Dialog options

`Menu` takes more entry types than in the first slice:

- `field`: a label and a control the page passes (the theme as a `SegmentedControl`); Tab and
  Shift+Tab reach it from the rows, and choosing in it keeps the menu open;
- `foot`: one full-width outline button ("Done" on the phone) that runs `onSelect` and closes the
  menu;
- `item` takes `sub` (side text) and `keys` (the shortcut as key caps) after its label; the menu
  registers no shortcut;
- `submenu`: a row with the current value as side text that opens a `compact` radio menu to its
  right (the language menu); `open` and `onOpenChange` control it;
- `side` (`top` or `bottom`) sets the side of the trigger on which the menu opens.

`MenuListbox` is the list after `/` (`variant="list"`, `hx-menu--list`) and after `@`
(`variant="mention"`, `hx-menu--mention`), rendered in place with `role="listbox"`. Its owner
passes the already filtered options and the selected one (`activeId`) and keeps the focus in its
field.

`Dialog` takes an optional `description` and a `body` of `default`, `list` or `shortcuts` (the
body of `KeyboardShortcuts`). `trigger` is optional too, so a page can open it from its own state.

No component of the package registers a keyboard shortcut on `document` or `window`. The page
opens `CommandMenu` (⌘K) and `KeyboardShortcuts` (`?`).

### Dependencies

`radix-ui` supplies the primitives, `tailwind-merge` resolves class conflicts, and `cmdk` 1.1.1
supplies the combobox, the grouped listbox and the keyboard of `CommandMenu`. `cmdk` is the only
component library besides Radix; the `Composer` lists do not use it, because their focus stays in
the text field.

### Rules

- A component has no visible text of its own. Every text is a required prop (`children`, `title`,
  `description`, `closeLabel`, an `aria-label`). The caller passes translated text; in the
  catalog the text is fixed English sample text.
- Variants are typed props (`variant`, `size`), not free class strings. `className` is for layout
  only.
- Every control works with the keyboard and has an accessible name. A state is never shown by
  colour alone.
- The device sizes (touch targets of 44px on tablet and mobile) follow `data-device` on an
  ancestor; the theme follows `data-theme`.

### `styles.css`

- imports Tailwind and scans `src` and `demo` for classes;
- defines every token of [`docs/design/tokens.json`](../../docs/design/tokens.json) as a variable
  for the light theme (`:root`) and the dark theme (`[data-theme="dark"]`), copied from
  [`docs/design/tokens.css`](../../docs/design/tokens.css), which is generated from it; where the
  two differ, `tokens.json` wins (`src/styles.test.ts` checks every token and value);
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

## Example

```tsx
import { Button, Dialog } from "@pulk/ui";
import "@pulk/ui/styles.css";

export function ConnectMachine() {
	return (
		<Dialog
			trigger={<Button>Connect a machine</Button>}
			title="Connect a machine"
			description="Run the command on the computer where the daemon should run."
			closeLabel="Close"
			footer={<Button variant="outline">Cancel</Button>}
		>
			<p>The code is valid for 10 minutes.</p>
		</Dialog>
	);
}
```

In a real view the strings come from the translation files, not from the component code.

## Commands

| Task                  | Command                                  |
| --------------------- | ---------------------------------------- |
| Tests of this package | `bun test packages/ui` (repository root) |
| Typecheck             | `bun run typecheck` (repository root)    |
| Lint and format       | `bun run check` (repository root)        |
| Serve the catalog     | `bun run demo` (in `packages/ui`)        |
| Drift check           | `bun run drift` (repository root)        |

## Catalog

`bun run demo` in `packages/ui` builds `demo/styles.out.css` with the Tailwind CLI and serves
[`demo/index.html`](demo/index.html) with Bun's dev server. The page shows every component in all
its variants and states, in both themes and on the three devices. Each case sits in an element
with a stable `data-case` id of the form `<component>/<variant>/<theme>/<device>`.

After the first build, `bun run demo` runs the script `demo:watch`, which starts the Tailwind
watcher in the background (`&`) with `--watch=always` and then the dev server. A background job of
the script's shell gets no input, and plain `--watch` would stop when its input closes, so the
script passes `--watch=always`. The CSS is rebuilt when you change a class. The watcher does not
stop with the dev server: after Ctrl+C, `pgrep -af "tailwindcss -i src/styles.css"` finds it and
`pkill -f "tailwindcss -i src/styles.css"` stops it.

Overlay cases (`Select` open, every `Menu`, every `Dialog`) trap focus or hide the rest of the
page, so the full page leaves them out. Open one at a time with `?case=<id>`, for example
`?case=dialog/default/light/desktop`.

## Drift check

`bun run drift` (repository root, which runs the script of this package) starts the catalog,
opens it and a reference page in Chromium with `playwright-core`, and compares the computed styles
of every part of every `data-case`: the React component against the reference markup styled with
[`docs/design/bundle.css`](../../docs/design/bundle.css). It prints the case, the element and the
property of every difference and exits non-zero. After a clean pass it applies one known deviation
and requires the check to report exactly that one, so a check that sees nothing fails too.

What it reads, per part:

- the part itself, and its `::before` and `::after` (as `<part>::before`, `<part>::after`); a
  pseudo-element that is not drawn (`content: none`) gives no sample, so one drawn on one side only
  is a missing part. A catalog element whose part name ends in `::before` or `::after` stands in
  for that pseudo-element of the reference: the knob of `Switch` (Radix `Switch.Thumb`) is marked
  `switch::after` and compared with `.hx-switch::after`;
- the declared motion (`animation-duration`, `-timing-function`, `-iteration-count`,
  `-direction`) of the part and its pseudo-elements. Every animation is frozen in one frame before
  the read, which does not change these declared values, so the read does not depend on timing.
  The keyframe names are not compared: they differ between the two pages (`pulk-…`, `hx-…`);
- the whole page once more with `prefers-reduced-motion: reduce`;
- the focus ring (`:focus-visible`) of every part that Tab reaches, and of the first row of every
  open `Menu`, which ArrowDown focuses in the catalog and a script focuses on the reference page
  after the keyboard sweep. A menu row without `:focus-visible` is an error.

It needs Chromium. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to the binary, as described in
[`packages/design-export`](../design-export/README.md#configuration); a failed launch names the
variable. In the cloud sandbox:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE=/usr/bin/chromium bun run drift
```

The drift check is a head gate. It runs neither in CI nor in the git hooks, and `bun test` starts
no browser.

## Adding a component

1. Write `src/components/<name>.tsx`. Take every text as a required prop, make variants typed
   props, and accept `className` for layout only. The doc comment names the `hx-` counterpart,
   its section in `docs/design-system.md` and the classes left out.
2. Write `src/components/<name>.test.tsx` first, with `bun:test` and Testing Library, and query
   by role and name.
3. Export the component and its prop types from `src/index.ts`.
4. Add catalog cases in `demo/cases/<name>.tsx` and register them in `demo/cases.ts`. Mark the
   compared elements with `data-part`, by prop or through `parts`. List a case that opens a
   portal in `overlays` of `demo/matrix.ts`.
5. Add the reference markup for the same case names in `demo/reference/<name>.ts` and register it
   in `demo/reference.ts`. Take it from the examples of `docs/design-system.md`; where it gives
   none, follow the rules of `docs/design/bundle.css`.
6. Run `bun test packages/ui`, `bun run check` and `bun run drift`.

## Tests

Tests use `bun:test`, `@testing-library/react` and `@testing-library/user-event` with plain
`expect`. The root `bunfig.toml` preloads [`test-setup.ts`](test-setup.ts), which registers
happy-dom as the global DOM for every test of the repository. The comparison function of the
drift check has its own unit test in `drift/compare.test.ts`.
