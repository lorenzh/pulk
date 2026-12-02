---

title: "@pulk/ui"
description: "The presentational React components of the pulk web UI with their catalog and drift check, the Tailwind v4 token stylesheet of the design system, and the cn class helper."
tags: ["ui", "design-system", "react", "tailwind", "web"]
keywords: ["@pulk/ui", "styles.css", "tokens", "cn", "shadcn/ui", "data-theme", "data-device", "catalog", "drift check", "story"]
---

# @pulk/ui

## Purpose

`@pulk/ui` is the presentational layer of the pulk web UI: the shadcn/ui components adapted to
the design system ([`docs/design-system.md`](../../docs/design-system.md)) and own components in
the same style. It holds no data access and no app state. Only this package sets the look with
Tailwind classes. It imports no workspace.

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
| `AppShell` ([AppShell](../../docs/design-system.md#appshell))                                                                                                 | `hx-shell`, `hx-shell-side`, `hx-shell-main`, `hx-shell-head`, `hx-shell-panel`, `hx-sidebar-header`, `hx-sidebar-foot`, `hx-scrim`, `hx-grip`                                                                                                                                                                       |                     |
| `Logo` ([Signs → Logo](../../docs/design-system.md#logo))                                                                                                     | `hx-logo`                                                                                                                                                                                                                                                                                                            |                     |
| `AuthCard`, `AuthCardAlert`, `AuthCardDivider` ([AuthCard](../../docs/design-system.md#authcard))                                                             | `hx-auth`, `hx-auth-tools`, `hx-auth-brand`, `hx-auth-card`, `hx-auth-error`, `hx-or`                                                                                                                                                                                                                                |                     |
| `Page` ([Page](../../docs/design-system.md#page))                                                                                                             | `hx-page-scroll`, `hx-page-col` with `--wide`, `--list`, `--needs` and `--index`, `hx-page-section`, `hx-fields`, `hx-fields--tight`, `hx-page-foot`, `hx-skel-section`                                                                                                                                              |                     |
| `Settings` ([Settings](../../docs/design-system.md#settings))                                                                                                 | `hx-settings`, `hx-settings-nav`, `hx-settings-body`, `hx-settings-now`, `hx-page-col--index`, `hx-page-foot--settings`                                                                                                                                                                                              |                     |
| `ItemList` ([ItemList](../../docs/design-system.md#itemlist))                                                                                                 | `hx-list`, `hx-list-item`, `hx-items`, `hx-item`, `hx-item--wrap`, `hx-item--compact`, `hx-item--link`                                                                                                                                                                                                               |                     |
| `GridList` ([GridList](../../docs/design-system.md#gridlist))                                                                                                 | `hx-grid-list`, `hx-grid-row`, `hx-grid-row--head`, `hx-grid-row--loading`                                                                                                                                                                                                                                           |                     |
| `DataTable` ([DataTable](../../docs/design-system.md#datatable))                                                                                              | `hx-table`, `hx-state`, `num` on numeric columns                                                                                                                                                                                                                                                                     |                     |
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

### AppShell

Pass the current `device`, a page `title`, and a `navigationLabel`. Supply the brand, navigation,
account, head controls, status and page body as React nodes. Give every navigation button an
accessible name that still identifies it when the rail hides its text. Omit `nav` for the
device default, or pass `open`, `rail` or `closed` to control it.

Supply `panel` to display a titled side panel with a Close action and a named resize grip.
`onPanelWidthChange` requests a new width. Pass it back as `panelWidth` to accept the request.
The phone panel fills the frame. Use `drawerBindings`, `mainBindings`, `headingBindings`,
`scrimBindings`, and the panel’s `bindings` and `gripRef` for events, focus and inert regions.
Pass refs directly to caller-owned buttons. The example contains the phone focus cycle and
restoration, account menu and keyboard shortcuts.

Open the [default](http://localhost:3000/#/app-shell?preset=default),
[open drawer](http://localhost:3000/#/app-shell?preset=open&device=phone),
[rail](http://localhost:3000/#/app-shell?preset=rail),
[resizable panel](http://localhost:3000/#/app-shell?preset=panel),
[loading](http://localhost:3000/#/app-shell?preset=loading) and
[offline](http://localhost:3000/#/app-shell?preset=offline) examples in the local catalog.

With the catalog running, exercise the shell layout, focus, pointer resizing and copied examples
in Chromium:

```sh
bun packages/ui/drift/app-shell.ts http://localhost:3000/
```

### Logo

Set `size="sidebar"` for a 16px figure. Set `size="auth"` for a 56px figure or 64px on tablet.
Pass `desktop`, `tablet` or `mobile` as `device`. Use `decorative` beside a visible word mark.
When the figure stands alone, give it a `name`.

Open the [sidebar](http://localhost:3000/#/logo?preset=sidebar) and
[auth](http://localhost:3000/#/logo?preset=auth&device=tablet) presets in the local catalog.

### AuthCard

Pass `device`, `brand` and `heading` to `AuthCard`. Use `tools` for language and theme controls.
For the brand, pass a decorative `Logo` beside a direct `span` containing the word mark.
Pass a native form as children. Use `AuthCardDivider` between sign-in methods.
Use a `Field` error below an invalid input. Place an `AuthCardAlert` above submit for a form error.
The caller owns menu state, theme, validation and submission.

For an AuthCard language menu, pass `variant="language"` and the same device as `authDevice`.
Pass a portal target in the active theme to keep the menu styled.

Open [default](http://localhost:3000/#/auth-card?preset=default),
[error](http://localhost:3000/#/auth-card?preset=error),
[busy](http://localhost:3000/#/auth-card?preset=busy) or
[language menu](http://localhost:3000/#/auth-card?preset=language-menu&device=phone)
in the local catalog. Copy any preset to get a runnable form with the same controls.

```sh
bun packages/ui/drift/auth-card.ts http://localhost:3000/
```

### Page

Place `Page` inside a bounded `AppShell`. The shell owns the head and breadcrumbs.
Pass a unique, stable key and a title for each section. Set `tight` on closely related fields.
Use `width="wide"` for a 944px column. Set one `spacing` value for lists, needs or an index.
The needs mode caps the column at 760px.

Pass free-form content as children. Use those children for filters or empty and error states.
Pass a named `loading` state to replace the sections with skeletons.
Use `footer.actions` for direct buttons and `footer.note` for an optional note.
The footer stays visible while the body scrolls. Phone actions share the space equally.
The note appears on desktop and tablet.

Open [default](http://localhost:3000/#/page?preset=default),
[wide list](http://localhost:3000/#/page?preset=wide-list),
[needs](http://localhost:3000/#/page?preset=needs),
[index](http://localhost:3000/#/page?preset=index&device=phone) or
[loading](http://localhost:3000/#/page?preset=loading) in the catalog.
Copy a preset for a runnable shell and page.

### Settings

Pass the current `device`, the section navigation label, and the AppShell props in `shell`.
Give each section a unique, stable key, title, trusted destination, and optional phone summary.
Set `view` to an overview or a detail keyed to a section. Use section links with your router.
Handle `onBack` by updating the view when the user can leave the phone detail.
Keep edits in the caller so they survive a return to the overview.

If Settings removes a focused element, focus can fall back to the document body.
If the document still has focus and the body is active, Settings focuses the shell heading
without scrolling. The heading has `tabIndex={-1}` by default.

Bind the Page sections in `content` to the same section keys. Use `mode="footer"` for Save,
`mode="notice"` for a message about immediate changes, or `mode="point-action"` for in-section actions.
Put Settings inside your form when you need a native submit button in the footer.

Open [Profile](http://localhost:3000/#/settings?preset=profile),
[Appearance](http://localhost:3000/#/settings?preset=appearance),
[Security](http://localhost:3000/#/settings?preset=security), or
[phone overview](http://localhost:3000/#/settings?preset=overview&device=phone) in the catalog.
Copy a preset for a runnable example with local Back and Save behavior.

```sh
bun packages/ui/drift/settings.ts http://localhost:3000/
```

### ItemList

Give each row a title and a unique, stable key. The list keeps the supplied order.
For `plain` rows, pass `openKey` and update it in response to `onActivate`.
For `compact` rows, set each row's `checked` value and handle `onCheckedChange`.
Use `actions` for buttons in `bordered` or `wrap` rows.
Use trusted `href` values for native `link` rows.
Put empty, loading and error content in the caller's page.

Open [plain](http://localhost:3000/#/item-list?preset=plain),
[bordered](http://localhost:3000/#/item-list?preset=bordered),
[wrap](http://localhost:3000/#/item-list?preset=wrap),
[compact](http://localhost:3000/#/item-list?preset=compact) or
[link](http://localhost:3000/#/item-list?preset=link&device=phone) in the catalog.
Copy a preset for a runnable example with the same rows and interactions.

```sh
bun packages/ui/drift/page-item-list.ts http://localhost:3000/
```

### GridList

Pass the same `device` to the shell and the list. Supply `nameLabel`, ordered columns and rows,
and the key of the comparison column to retain on tablet in `tabletColumn`.
Give each row a name, status subline and localized `phoneSummary`. Key its `cells` by column.
Each cell has a text value and can also have display content, such as a labelled avatar stack.
Handle `onActivate` to open the entry. Pass `loading={{ label }}` to replace the entries with
three skeleton rows. Put empty and error content in the caller's Page.
Use unique, stable keys for both rows and columns.

Open [machines](http://localhost:3000/#/grid-list?preset=machines) or
[loading](http://localhost:3000/#/grid-list?preset=loading) in the catalog.

### DataTable

Pass ordered `columns` and `rows` with unique, stable keys. Set `numeric` on a column to
right-align its values in mono. Key each row's cells by column. Pass a status as
`{ state, label }` to display the state mark and its localized text.
For a row with `interactive: true`, use text, numbers or statuses as cell values.
Set `selectedKey` in response to `onActivate`. The table calls it once per click or Enter or Space press.
Holding Enter or Space generates no extra calls.
Put independent links and buttons in static rows. Use an empty array to keep only the column headers.
Place the table in a Page section to replace it with Page loading content.

Open [static](http://localhost:3000/#/data-table?preset=static),
[interactive](http://localhost:3000/#/data-table?preset=interactive) or
[empty](http://localhost:3000/#/data-table?preset=empty) in the catalog.

With the catalog running, exercise the responsive list, native table interactions and all five copied examples in Chromium.

```sh
bun packages/ui/drift/grid-list-data-table.ts http://localhost:3000/
```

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
[`demo/index.html`](demo/index.html) with Bun's dev server; open the URL Bun prints. The one HTML
entry has three pages:

- the **shell** at `#/<component>`: a sidebar, the controls and JSX of one component and an
  isolated preview. It is the page to develop and review a component on;
- the **preview** in the shell's iframe (`?frame=1#/…`), which the shell loads itself;
- the **drift page** at `#/all`, which shows the bulk set of cases in both themes and on the three
  devices for the drift check. Overlays open on isolated URLs, see
  [Overlays and `#/all`](#overlays-and-all). Each case sits in an element with a stable `data-case` id of the form
  `<component>/<variant>/<theme>/<device>`.

Each component is one typed **story** in `demo/cases/<name>.tsx` (`demo/story.ts`). The shell, the
preview, the copied JSX and the cases of the drift check are all derived from it, so a component
is defined once.

After the first build, `bun run demo` runs the script `demo:watch`, which starts the Tailwind
watcher in the background (`&`) with `--watch=always` and then the dev server. A background job of
the script's shell gets no input, and plain `--watch` would stop when its input closes, so the
script passes `--watch=always`. The CSS is rebuilt when you change a class. The watcher does not
stop with the dev server: after Ctrl+C, `pgrep -af "tailwindcss -i src/styles.css"` finds it and
`pkill -f "tailwindcss -i src/styles.css"` stops it.

### The shell

- **Sidebar.** The components in alphabetical order. The field "Filter components" keeps those
  whose title or slug contains the text; with no match the list says "No matching component".
  Opening a component adds a history entry, so Back and Forward step through the components.
- **Presets.** Each component has named presets, the tabs under the preview, in the order of the
  keys of `presets` in the story. JavaScript puts integer keys first, in ascending order, so the
  `Icon` sizes `"10"` to `"16"` come before any named preset; declare such keys in that order. A
  preset is a ready example, mostly one of the examples of
  [`docs/design-system.md`](../../docs/design-system.md). Choosing a preset replaces every edit.
- **Controls.** Under a preset's tab the typed controls of its props: a `select` for a fixed set
  of values, a switch for a `boolean`, a text field for a `text` and a `number`. A `select` lists
  only the values the constraints accept with the other args as they are, so the `OptionCard`
  machine presets offer the machines and the harness presets the harnesses. A `text` marked
  `required` and a `number` outside its `min` and `max` are rejected: the field shows the error,
  and preview, JSX and address keep the last valid example until the input is valid again. A
  preset with fixed content (`props` and `render` in the story) lists only the controls it
  declares, or says that it has no editable props.
- **Theme and device.** "Light" and "Dark" set `data-theme` and "Desktop", "Tablet" and "Phone"
  set `data-device` on the preview. Tablet is 820 and phone 390 CSS pixels wide; desktop fills
  the width. The shell itself follows the system theme, so a dark canvas can sit in a light shell.
- **JSX.** The block "JSX" shows the code of the example as it stands, edits included. "Copy"
  puts exactly that text on the clipboard and the label turns to "Copied". A stateful example is
  a module with its imports and `function Example`.
- **Link.** The address is the share link. It holds the component, the preset, every control
  that differs from the preset, and theme and device unless they are the defaults:

  ```text
  http://localhost:3000/#/badge?preset=outline-mono&children=sonnet&theme=dark&device=phone
  ```

  An edit replaces the history entry and writes the address at once, so reload and a pasted link
  restore the same state. Phone hides the panel width, footer note and Settings navigation label
  editors. The link keeps their values through a reload or a switch back to desktop or tablet.
  An unknown preset gives the story's named default preset, or else the
  first declared one. Independent valid settings survive: a bad value reverts only its own
  control, and theme and device are read separately. Arguments that fail a joint constraint
  revert together to the preset's values. For example, a `Button` with `icon` and no accessible
  name gets both fields back. An unknown component keeps the sidebar and shows "Component not
  found". An empty address opens the first component.

### Keyboard

F6 moves the focus between the preview and the controls, in both directions. From the preview it
goes to the control the story names in `focus` (the title of a `Dialog`), else to the control you
used last, else to the first one. From the shell it returns to the element you left in the
preview, else to the first enabled control, and inside an open dialog to its first control. A
`Dialog` stays open while you edit its title or text, and its focus trap keeps Tab and Shift+Tab
inside it. Escape closes it and returns the focus to its trigger, and Enter on the trigger opens
it again.

### Overlays and `#/all`

`#/all` shows every case except the overlays, because an open `Select`, `Menu` or `Dialog` renders
into a portal, traps focus or hides the rest of the page. They are the keys `<component>/<preset>`
in `overlays` of [`demo/matrix.ts`](demo/matrix.ts). Open one at a time with `?case=<id>#/all`,
for example `?case=dialog/default/light/desktop#/all`; the legacy `?case=<id>` without a hash
does the same. In the shell an overlay opens in the preview's own document, so its focus trap
holds nothing but the preview. The reference page shows the overlays with the rest.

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

With the catalog running, check Logo sizing, share links and copied JSX in Chromium:

```sh
bun packages/ui/drift/logo.ts http://localhost:3000/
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
4. Write the story in `demo/cases/<name>.tsx` and register it in `stories` of `demo/cases.ts`
   (see [Writing a story](#writing-a-story)). List a preset that opens a portal in `overlays` of
   `demo/matrix.ts`.
5. Add the reference markup for the same preset names in `demo/reference/<name>.ts` and register
   it in `demo/reference.ts` under the slug of the story. Take it from the examples of
   `docs/design-system.md`; where it gives none, follow the rules of `docs/design/bundle.css`.
6. Run `bun test packages/ui`, `bun run check` and `bun run drift`, and open the component in
   `bun run demo`: every preset, its controls, the copied JSX and the keyboard path.

### Writing a story

`story(Component)<Args>({ … })` takes the component and the type of its editable values, the
args, and returns a `Story`. `demo/cases/badge.tsx` is a complete one; this version keeps five of
its eleven presets:

`packages/ui/demo/cases/badge.tsx`

```tsx
import { Badge, type BadgeProps, type BadgeVariant } from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type BadgeArgs = { variant: BadgeVariant; mono: boolean; children: string };

// Builds the complete props from the args. `mark` adds the `data-part` the drift check reads.
const badge = (args: BadgeArgs, { mark }: StoryContext): BadgeProps => ({
	...mark("badge"),
	...(args.variant !== "default" && { variant: args.variant }),
	...(args.mono && { mono: true }),
	children: args.children,
});

const preset = (variant: BadgeVariant, children: string, mono = false) => ({
	args: { variant, mono, children },
});

export const badgeStory = story(Badge)<BadgeArgs>({
	slug: "badge",
	title: "Badge",
	hx: ["hx-badge"],
	anchor: "badge",
	components: { Badge },
	controls: {
		variant: {
			type: "select",
			options: [
				"default",
				"primary",
				"outline",
				"destructive",
				"success",
				"warning",
				"info",
				"warn-soft",
				"info-soft",
				"ok-soft",
			],
		},
		mono: { type: "boolean" },
		children: { type: "text", required: true },
	},
	props: badge,
	render: (props) => <Badge {...props} />,
	presets: {
		default: preset("default", "3 bots"),
		primary: preset("primary", "New"),
		"outline-mono": preset("outline", "claude-sonnet-4-5", true),
		destructive: preset("destructive", "Failed"),
		"ok-soft": preset("ok-soft", "Signed in"),
	},
});
```

- `slug` is the address (`#/badge`), `title` the sidebar entry. A blank or reserved slug fails
  when the catalog loads; a slug is not `all`, `preset`, `theme` or `device`, which belong to the
  address. Give every story a title that is not blank: the catalog does not check it.
- `hx` names the classes of `docs/design/bundle.css` that the component implements, and `anchor`
  the heading of its section in `docs/design-system.md`. Both are shown above the canvas, the
  anchor as the link "Design system". `hx` entries are `hx-` classes; every registered story needs
  both.
- `components` lists the public components of the example by export name. The copied JSX uses
  these names, and the story's own component must be one of them. Name every other component the
  example uses, as `dialog.tsx` does with `Button`.
- `controls` has one entry per arg, of the type that fits its value: `select` with its `options`,
  `boolean`, `text` (`required` rejects blank text) or `number` (`min` and `max`). TypeScript
  checks the args against the props of the component. A key that is no prop, or a value the
  prop does not take, is a type error.
- Use `compositionStory(Component)<Args>` for scalar controls such as a nested row title.
  Its props builder still returns the component's public props.
  Every preset gives a valid value for each control, including hidden controls.
  Keep structured content in the preset's props builder.
- `props` builds the complete props from the args and `render` renders them. A preset may bring
  its own `props` and `render`, and its `controls` lists the args that stay editable; the rest is
  fixed (the footer of the `Dialog` presets). `parts` of a preset maps a CSS selector to a
  `data-part` name for elements the component renders itself (a title, a close button), which a
  prop cannot mark.
- A preset's args must fit the controls and satisfy the optional `constraints` (a rule over
  several args, such as an icon button that needs a label). A story that does not fails when the
  catalog loads, with the slug and the reason. A link or edit that breaks a constraint gets the
  fields of that constraint back from the preset. `seed` completes the args after an edit.
- The selected `device` is part of the context in preview, drift and copied code.
  Code mode passes a null portal target and empty markers.
- The copied JSX is printed from the same element tree as the preview, so it cannot drift. Where
  that is not enough, a story declares an adapter: `example` for a stateful example (the copy
  becomes a module with `function Example`, its `useState` and the handlers the page passes) or
  `source`, the JSX written by hand. Use them for a composed case whose tree holds state, a
  handler or a value the printer cannot write out; the printer throws and asks for one. Type a
  handler for an optional prop as `NonNullable<ComposerSendProps["onSend"]>`, so that the copy
  passes `exactOptionalPropertyTypes`; the module imports the prop type, not the wrapper.

#### Reference markup

The reference page is written independently of the components, so that the drift check compares
two things. A preset has the same name in both and the same text. For Badge:

`packages/ui/demo/reference/badge.ts`

```ts
const badge = (modifiers: string, text: string) =>
	`<span class="hx-badge${modifiers}" data-part="badge">${text}</span>`;

export const badgeReference: Record<string, string> = {
	default: badge("", "3 bots"),
	primary: badge(" hx-badge--primary", "New"),
	"outline-mono": badge(
		" hx-badge--outline hx-badge--mono",
		"claude-sonnet-4-5",
	),
	destructive: badge(" hx-badge--destructive", "Failed"),
	"ok-soft": badge(" hx-badge--ok-soft", "Signed in"),
};
```

The real file has all eleven presets, and the drift check needs a reference for every preset of
the story. Register it in `demo/reference.ts` as `badge: badgeReference`, with the key of the
story's slug.

#### Registering

1. `demo/cases.ts`: import `badgeStory` and add it to the array passed to `registerStories`. The
   order is the order of the drift check; the sidebar sorts by title. A slug registered twice
   fails.
2. `demo/reference.ts`: import the reference and add it under the slug.
3. An overlay (`Select` open, `Menu`, `Dialog`, a list under the `Composer`): add
   `"<slug>/<preset>"` to `overlays` of `demo/matrix.ts`. In the story, take the portal target
   from the context and open the overlay by default, as `demo/cases/dialog.tsx` does:

   ```tsx
   defaultOpen: true,
   ...(context.container && { container: context.container }),
   ```

   `context.mode` is `drift`, `preview` or `code`. In `drift` the case is the whole example; in
   `preview` and `code` a trigger is added, so that Escape and Enter can close and reopen the
   overlay (the `Dialog` story does this with `context.mode !== "drift"`). Name the control F6
   goes to in `focus` of the story (`focus: "title"`).

## Tests

Tests use `bun:test`, `@testing-library/react` and `@testing-library/user-event` with plain
`expect`. The root `bunfig.toml` preloads [`test-setup.ts`](test-setup.ts), which registers
happy-dom as the global DOM for every test of the repository. The comparison function of the
drift check has its own unit test in `drift/compare.test.ts`.
