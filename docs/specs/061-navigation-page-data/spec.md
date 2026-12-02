# Navigation, page and data components

## In one minute

- Compose a signed-in shell, sign-in card, settings pages and three kinds of list from `@pulk/ui`.
- The caller supplies data, copy and destinations. The caller owns navigation, domain state and submissions.
- Each export has an interactive catalog story and independent references for light and dark on desktop, tablet and phone.

## 2. Current behavior and scope

Issue #61 extends change 034 and the catalog delivered in PR #72. The public barrel at `062ac9e` lacks the eight exports in §3. The existing catalog, its routes and the public package API are the compatibility baseline.

This is a full-lane change to public shared contracts. Application routes, fetching, authentication, account operations and other domain behavior are outside scope. Compose existing controls through their public APIs, including `SidebarItem`, `Icon`, `Menu`, `Input` and `Button`. Keep their exports and existing behavior. Add no dependencies.

## 3. Acceptance criteria

### 3.1 AppShell

Map to [AppShell](../../design-system.md#appshell) and the [Shell screens](../../screens/shell.md). Render caller content in the navigation brand, navigation body, account foot, page head, status line, body and optional labelled panel. Provide the phone head's menu or Back position, the head actions, and a labelled panel head with a caller-provided close action. Keep one page heading. Use the 56px head, 10px gap and horizontal padding of 24px in the main head and 20px in the panel. Use 16px in either head on phone. Keep heading ellipsis and preserve the full accessible title. Tablet and phone head buttons and navigation rows are at least 44px high. Icon buttons measure 44 × 44px, and the account row is 44px high on all devices.

The caller supplies one current device for the shell root and its layout. Settings and GridList in the same composition use that value. The catalog passes its selected device to the render path for previews and drift. Device changes take effect at a fixed browser width. When the caller omits `nav`, derive it on each render. A supported explicit value survives device changes. An unsupported pair displays the row's default and emits no change request. Expose the effective value as `data-nav` beside `data-device`. If a later device supports the caller's unchanged value, use that value again.

| Device  | Default  | Supported navigation and geometry                                                                           | Unsupported explicit mode | Panel when supplied                               |
| ------- | -------- | ----------------------------------------------------------------------------------------------------------- | ------------------------- | ------------------------------------------------- |
| Desktop | `open`   | `open` uses 280px in flow. `rail` uses 56px in flow. Both have no scrim.                                    | `closed` → `open`         | In flow on the right                              |
| Tablet  | `rail`   | `rail` uses 56px in flow. `open` overlays at 320px with a 56px main-region inset. Both have no scrim.       | `closed` → `rail`         | Overlays the page on the right                    |
| Mobile  | `closed` | `open` overlays at 86% of shell width, capped at 320px, above a scrim. `closed` hides the drawer and scrim. | `rail` → `closed`         | Fills the shell with no visible or focusable grip |

Hide rail labels, group labels and the whole brand as in the component design and CSS. Callers must explicitly name every interactive rail row, including icon-only rows and the account trigger. Compose existing `SidebarItem` children and check buttons named “Search” and “Needs you, 4 waiting” after switching to the tablet rail. Keep the 56px sidebar head, 16px horizontal padding in open mode and 8px account foot padding.

The shell exposes public slots, refs or equivalent element bindings for the opener, drawer, panel, covered regions, scrim and resize grip. Callers can bind focus, inertness and events through these seams without DOM queries. The controlled story opens the phone drawer from the menu button, provides a named modal region and moves focus inside it. Tab and Shift+Tab stay inside, and background controls are inert. Scrim click and Escape each request dismissal. After an accepted dismissal, focus returns to the opener. The tablet navigation overlay and desktop/tablet panel are non-modal. The full-screen phone panel is caller-managed modal with a labelled region, an operable Close action, Escape dismissal and focus restoration. If both phone surfaces are present, the drawer and scrim are above the panel. The caller keeps only the top surface active and restores focus to a visible target on dismissal. If a device update removes the active surface or opener, the caller moves focus to a visible equivalent control or the page heading. The shell's slots support the existing account menu and caller shortcut controls. Account and shortcut behavior lives in the caller.

The caller controls panel presence and width. A panel starts absent. For a supplied desktop or tablet panel, clamp finite widths to 320–560px and use 360px for a missing or non-finite width. The story starts at 360px. It wires pointer drag and a focusable, named vertical separator to request widths in the same range. Left increases width by 16px and Right decreases it by 16px. The separator reports min 320, max 560 and current rendered width via ARIA. Display and ARIA follow the supplied width when the caller ignores a request. Phone fills the shell and preserves the caller's width for a return to desktop or tablet.

Use caller composition to show skeletons in place of loading body content. For connection loss, show a status line below the head with an `offline` mark. Use readable caller copy and a caller Retry action. Keep body content readable. Remove the line when the caller shows recovery.

### 3.2 Logo

Map to [Signs → Logo](../../design-system.md#logo). Use the canonical six SVG shapes in the 64 × 64 viewBox with fixed fills in both themes. Use the 2.2px foreground outline and stroke paint order. Keep the SVG outline visible beyond its edge. Size the SVG with attributes at 16px for the sidebar, 56px for auth and 64px for auth on tablet. Hide it from assistive technology beside the word mark. Require a caller-supplied accessible name when the SVG stands alone.

### 3.3 AuthCard

Map to [AuthCard](../../design-system.md#authcard) and the [Auth screens](../../screens/auth.md). Show the tools, brand, heading, hint and caller form content. Use a frame capped at 400px on desktop and 460px on tablet. Use the unboxed phone layout on the background token. The word mark is 26px, rising to 30px on tablet.

Compose exported Input, Button and Menu in the story. Card fields, card buttons and language rows measure 44px on tablet and 48px on phone. The language options keep those dimensions when the menu renders through a portal. Their normal text is 15px on tablet and 16px on phone. The desktop language rows are 32px. The caller supplies menu state, selected language, theme control, validation and submission. The error preset exposes an invalid field with a linked alert below it. A supplied form-level error sits above the submit button in an alert. The busy preset shows a disabled submit button with the existing busy appearance. Use synthetic values in the stories and references. All demo submissions and account actions affect story state only.

### 3.4 Page

Map to [Page](../../design-system.md#page), the [Machines screens](../../screens/machines.md) and the [Bots device examples](../../screens/bots.md#devices). Use a scrolling body and a footer outside that body. Use a centered 704px maximum column by default. The wide maximum is 944px and the needs maximum is 760px, including when a wide width is requested with needs spacing. Choose one spacing mode per column. List uses 24px top padding, and needs and index each use 16px. The exported wide-list composition uses the 944px maximum plus list spacing. Use titled sections with the design's dividers and field gaps of 18px or 6px for tight groups. Loading replaces sections with skeletons and leaves the supplied footer in place. The caller supplies head content, including breadcrumbs when used, through AppShell.

The footer sits at the bottom of the layout while its body scrolls. A supplied note is visible on desktop and tablet. On phone hide the note and give the actions equal shares of the available width. Use at least 44px for touch fields and actions and the design's 44 × 44px touch area for page and breadcrumb links. Check German copy with a long shell title and long footer action labels.

### 3.5 Settings

Map to [Settings](../../design-system.md#settings) and the [Settings screens](../../screens/settings.md). Desktop uses a labelled 200px navigation and detail body of at most 640px. Tablet uses 44px horizontal section links. Tab reaches each link and Enter follows its caller-provided destination. Exactly one link has `aria-current="page"` for a valid current detail when section links are present. Phone uses an ordered overview of native destination links with caller summaries or a caller-selected detail. Overview has no current detail or current marker. A phone detail has one shell head with Back and composes Page sections. Back requests the overview. The caller can keep the detail open. The Profile footer remains visible while the body scrolls.

The caller provides stable section keys, order, destinations and the current view. An overview is explicit and requires no selected key. If a current key is removed or unknown, keep the section links and omit the current marker, detail and its apply controls. On phone show the overview in that case. Render only content bound to the current key. Keep field values, unsaved edits and route handling with the caller.

Use mutually exclusive typed modes for detail content. Profile uses an explicit Save footer. Appearance uses a notice with the `done` mark. Security uses actions at the point of change, with neither page-level control. A typecheck rejects conflicting notice and footer inputs. If untyped content supplies both, keep the current section and its body and omit both conflicting controls. Compose existing controls for section content. Settings adds no service, session, recovery-code or persistence behavior.

### 3.6 ItemList

Map to [ItemList](../../design-system.md#itemlist) and the compact rows in [Settings](../../screens/settings.md). Keep caller order and stable row keys. Require a visible title per row and use it to name an interactive row. Support the optional mark, subline and right-aligned mono metadata where supplied in plain rows. A plain row is a native button. A single caller key identifies the open row and controls its `aria-pressed` state. If the key is absent or stale, show every row unpressed. Reordering leaves the open state on the same key. Compact checkbox rows use independent caller-supplied checked values.

Bordered rows support regular and wrapping content at a 52px minimum. Compact rows have a 44px minimum and 6px vertical padding. Whole-row links preserve the trusted caller `href` and native Enter navigation. Touch link rows are at least 56px high. The caller validates external data before supplying destinations. Embed actions only in static containers. Keep row actions at 28px on desktop and at least 44px on touch devices. Pass visible localized bot-state words with their marks. Check a bot row with a `blocked` mark and “blocked”. Machine examples use their own readable “online” or “offline” status.

### 3.7 GridList

Map to [GridList](../../design-system.md#gridlist) and the [Machines screens](../../screens/machines.md). The caller supplies ordered labelled comparison columns, stable row keys, one retained tablet column and a localized phone summary per row. Keep caller row order. The tablet column key must refer to a declared comparison column. If it is stale or absent, show the name, status subline and chevron with no extra comparison value. Use the same device as AppShell in composed views.

| Device  | Visible header                                                         | Data row content                                                                                          | Row minimum |
| ------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------- |
| Desktop | 36px. Machines shows Machine, Harnesses, Bots and pulkd in that order. | Name, status subline, all comparison values and chevron.                                                  | 64px        |
| Tablet  | Hidden                                                                 | Name, status subline, caller-selected comparison value and chevron. Machines shows the Bots avatar stack. | 68px        |
| Mobile  | Hidden                                                                 | Name, caller summary and chevron. Machines gives status and bot count in the subline.                     | 68px        |

The bordered layout keeps the visual header outside the semantic list. Use one list item with one native button per data row. Name the button for the entry and associate a description with the labelled comparison values available on that device. Keep hidden values out of the accessibility tree and keep the chevron decorative. Data rows can grow to fit content. A loading presentation exposes a named status region with inert skeletons and no row activation. The Machines loading preset shows three skeleton rows in place of data under “Loading machines”.

### 3.8 DataTable

Map to [DataTable](../../design-system.md#datatable). Keep native table semantics and caller column and row order. Render column headers, ordinary cells, right-aligned mono numeric cells and status cells. Keep the 32px header and 40px data cell rules. Preserve headers when rows are empty. Only interactive rows receive `tabindex="0"`. They call the caller once per click, Enter or Space activation, including repeat activations of the same key. Space consumes the default scroll for that activation. One caller key identifies the selected interactive row and only that row gets `aria-selected="true"`. If the key is absent, stale or points to a static row, omit selection. Static rows have no row focus stop or open callback. Interactive rows contain display-only cells. Place any independent controls in static rows.

### 3.9 Catalog, source parity and verification

Export all eight through `@pulk/ui`. Use existing styling conventions. Update the package README with each export, its design-system section, its `hx-` counterpart and links to the executable composition stories. The caller supplies visible and accessible text. Keep unique, stable keys as an input requirement for keyed rows, sections and columns. Duplicate keys are invalid caller data and get no selection or reconciliation guarantee. Component-owned action buttons use `type="button"` so row or navigation actions inside a form leave its submit count at zero. ItemList and GridList empty messages and list error content live in the caller's page. ItemList and DataTable loading also live there. GridList has its own skeleton presentation.

| Export    | Reference classes for the README and story metadata                                                                                                        |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AppShell  | `hx-shell`, `hx-shell-side`, `hx-shell-main`, `hx-shell-head`, `hx-shell-panel`, `hx-sidebar-header`, `hx-sidebar-foot`, `hx-scrim`, `hx-grip`             |
| Logo      | `hx-logo`                                                                                                                                                  |
| AuthCard  | `hx-auth`, `hx-auth-tools`, `hx-auth-brand`, `hx-auth-card`, `hx-auth-error`                                                                               |
| Page      | `hx-page-scroll`, `hx-page-col` and its width and spacing modifiers, `hx-page-section`, `hx-fields`, `hx-fields--tight`, `hx-page-foot`, `hx-skel-section` |
| Settings  | `hx-settings`, `hx-settings-nav`, `hx-settings-body`, `hx-settings-now`, `hx-page-col--index`, `hx-page-foot--settings`                                    |
| ItemList  | `hx-list`, `hx-list-item`, `hx-items`, `hx-item`, `hx-item--wrap`, `hx-item--compact`, `hx-item--link`                                                     |
| GridList  | `hx-grid-list`, `hx-grid-row`, `hx-grid-row--head`, `hx-grid-row--loading`                                                                                 |
| DataTable | `hx-table`, `hx-state`. Numeric cells use the reference class `num`.                                                                                       |

Keep all baseline exports, story slugs, presets, case IDs and historic addresses. Retain the tests for share-link round trips, reload after controls change, bulk `#/all` and both isolated forms. Check representative baseline addresses including `#/button?preset=icon&size=sm&aria-label=Info&device=tablet`, `?case=dialog/default/light/desktop#/all` and legacy `?case=menu/account/light/mobile`. Keep route encoding and preset fallback behavior. Verify baseline address and barrel compatibility alongside the new cases. Register presets that trap focus or make surrounding content inert through the existing isolation mechanism. Isolated routes show exactly one case and all other cases remain operable in bulk.

The following 31 presets are the required inventory. Run each in both themes on all three devices through the existing matrix, for 186 new reference cases. Device-specific outcomes belong inside those presets. Component tests cover transitions and invalid values separately. Shareable controls are scalar, using the existing string, number and boolean rules. Keep structured data in presets and keep theme and device in the existing route. Expose the controls only where they apply.

| Story     | Required presets                                                                                                             | Editable controls                                            | Required drift parts where shown                                                                            |
| --------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| AppShell  | `default` (omitted nav, long German title), `open`, `rail` (closed on phone via the fallback), `panel`, `loading`, `offline` | Title, nav mode including default, panel width               | Head/title, navigation and brand, named row and account foot, scrim, panel/head/grip, status line, skeleton |
| Logo      | `sidebar`, `auth` (standalone with accessible name)                                                                          | Accessible name on standalone example                        | SVG and foreground outline                                                                                  |
| AuthCard  | `default`, `error`, `busy`, `language-menu`                                                                                  | Heading, hint, selected language on menu                     | Frame, brand, tools, field, submit, error, portalled menu and language row                                  |
| Page      | `default` (regular and tight sections, German footer), `wide-list`, `needs`, `index`, `loading`                              | Section title, footer note when present                      | Scroll/body, column, section, field groups, footer/note/actions, skeleton                                   |
| Settings  | `profile`, `appearance`, `security`, `overview` (Profile detail on desktop and tablet)                                       | Navigation label, current section or overview on phone       | Navigation/link or overview row, detail body, Back, notice, Save footer or individual action                |
| ItemList  | `plain`, `bordered`, `wrap`, `compact`, `link`                                                                               | Row title, selected or checked value on the matching variant | List, row/title, supplied subline/mark/meta, selected or checked row, action or link                        |
| GridList  | `machines`, `loading`                                                                                                        | Entry name and phone summary, loading label                  | Bordered frame, visible header, row/name/subline, comparison cells, chevron, skeleton                       |
| DataTable | `static`, `interactive`, `empty`                                                                                             | Header label, selected row on interactive example            | Table, column header, data row, ordinary/numeric/status cells, selected row                                 |

Preview and copied JSX must show the same current device, preset and editable values. Copied interactive examples contain the public imports, caller state and event wiring needed to run them. In particular, copy the shell drawer and resize, Settings Back and Save, and AuthCard tools and form compositions. Write reference HTML independently from the named design and screen examples. Style it with [bundle.css](../../design/bundle.css). Check the required inventory and parts against the table on both sides. A case or applicable marked part missing on both sides must still fail. The cold verifier checks the named sources, recorded reference choices and measured parts.

| Test area              | Required behavior                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Device and geometry    | Rerender tablet → mobile at 1280px with omitted nav. Rerender desktop → mobile with AppShell, Settings and GridList on the same device. Cover all nine explicit pairs, supported `open` surviving a change and fallback recovery without change requests. Measure §3.1–8 geometry. Include AuthCard portal rows on touch devices, German title ellipsis, footer action widths and a GridList row taller than its minimum.                                                |
| Composed interactions  | Exercise rail names with existing SidebarItem, phone menu, account action, drawer focus cycle, inert background, both dismissals and focus return. Exercise panel close, Escape, width requests by drag and arrows, clamping, rejected resize and device updates. Exercise AuthCard validation, disabled submit and caller language state. Exercise Settings section links, caller-accepted and declined Back, applicability types, and scrolling Profile with one head. |
| Rows and input updates | Check native link destinations and activation, current and pressed state after reorder, independent checkbox values, stale selection and stale Settings detail. Check GridList column fallback, available descriptions, list semantics and inert loading. Check DataTable click/Enter/Space counts, static behavior and empty headers. Verify zero form submissions for non-submit component buttons.                                                                    |
| Catalog and delivery   | Check historic addresses, copied source against live preview, isolated and bulk case operation, Light/Dark drift inventory and public barrel imports. Run the required head gates below.                                                                                                                                                                                                                                                                                 |

Run `bun run check`, `bun run typecheck`, `bun test`, `bun run boundaries` and `bun run drift` at the branch head as applicable under the [Constitution](../../CONSTITUTION.md). Keep 80% line and function coverage per measured file and the other applicable project gates. Record drift's reviewed SHA, command and result. A pass has zero differences and errors, and the injected deviation is detected. If needed, use `PLAYWRIGHT_CHROMIUM_EXECUTABLE` with an installed Chromium binary.

Use the repository copies at the branch base. Resolve conflicts in this order: the explicit requirements here, the component section in `docs/design-system.md` together with `docs/design/bundle.css`, then the cited screen exports. The product at `062ac9e` governs compatibility with existing exports and catalog behavior. Record further conflicts and their resolution in the task log before writing reference markup.

All catalog navigation and submissions affect local example state. Keep the current catalog route intact. An optional additive prop on an existing control may be used for portal sizing if baseline cases stay unchanged. The caller supplies GridList's name-column label. Bordered and wrapping ItemList rows are static containers. A desktop or tablet Settings overview follows the unknown-key rule.

## 4. Execution agreement

Use the full lane at **high** overall. The requester grants a session-only exception to the project instructions and Constitution rule 16. **Plan** has exactly two competing cold proposals on different models from the same packet and base. A cold judge scores them blind. Adopt the winner and record the result in `competition-plan.md`. Review the adopted plan in the regular joint review. Regular joint review is collaborative and outside the competition. Implement tasks sequentially with one implementer per task. Use independent cold verification and branch review before verified ready-PR handoff.

All Taube targets are authorized under the current Constitution. The four selected routes and bindings below apply to this session.

| Model family or route         | Binding                                  | Role and effort                                                                           |
| ----------------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------- |
| OpenAI / Taube Codex Sol      | `gpt-6.2-sol`                            | Primary work, medium–high                                                                 |
| OpenAI / Taube Codex Astra    | `gpt-6.2-astra`                          | Primary work and deep independent checks, medium–high                                     |
| Anthropic / Taube Claude Code | Sonnet 5.5 (`sonnet`), Opus 5.5 (`opus`) | Sonnet for quick checks only. Opus for regular or complex work. Low–high where supported. |
| xAI / Taube Grok              | `grok-4.7`                               | Routine review, low–high where supported                                                  |

Record route, role, requested and effective model, and supported effort. For cold reviews and verification use a different model family from the work under review. Follow the Constitution's recovery limits and record any fallback. Allow three task attempts, three branch cycles and three publication attempts per checkpoint. If required gates remain unmet when the limits are reached, keep the draft marked incomplete and report the unmet checks, counters and last evidence. If publication fails, preserve the local branch and failure report. Approval leaves all required checks in force. Hand off a verified ready PR without merging.

## 5. Review and approval

**Approved under delegated authority on 2026-12-01.** The coordinator approved the [published specification](https://github.com/lorenzh/pulk/blob/fae911f40715b77691eec4261ec6938bd340e2e5/docs/specs/061-navigation-page-data/spec.md) after Opus independently verified the integrated revision and returned READY. The final screen exports and copy were confirmed at `062ac9e`. See the [review](spec-review.md) and [approval log](log.md) for the exact revision and draft publication.

## 6. Execution decisions

D01–D11 belong to the approved behavior contract. The original published revision preserves their wording.

| ID  | Decision and reason                                                                                                                                                                                                               | Applied in             |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| D01 | Use the caller's device everywhere. Recompute omitted nav and keep supported explicit values through updates. This matches the device marker used by the catalog.                                                                 | §3.1, §3.5, §3.7, §3.9 |
| D02 | Render the device default for an unsupported mode without changing the caller input. This avoids applying an undefined layout.                                                                                                    | §3.1, §3.9             |
| D03 | Keep focus and transitions with the caller. Supply direct bindings for modality, dismissal and resize. Use a modal phone drawer and full-screen panel, non-modal tablet overlays, and a 16px resize step.                         | §3.1, §3.9             |
| D04 | Follow the component reference for hidden rail branding and the connection-loss `offline` mark. Keep explicit rail row names and compose loading, Retry and recovery with caller content.                                         | §3.1, §3.9             |
| D05 | Use the canonical Logo and compose existing AuthCard controls, including portalled sizing and synthetic form examples.                                                                                                            | §3.2–3.3, §3.9         |
| D06 | Apply the Page footer rule to phone only and preserve the reference column limits. Keep the footer outside the scroll body.                                                                                                       | §3.4–3.5, §3.9         |
| D07 | Represent overview and detail explicitly, keep route links and use the three Settings apply modes. Preserve the active section when raw apply controls conflict.                                                                  | §3.5, §3.9             |
| D08 | Give each row variant its own native interaction and key contract. Keep selections controlled and caller destinations intact. Keep empty/error ownership at page level except for the specified table and skeleton presentations. | §3.6–3.9               |
| D09 | Use the Machines responsive layout and repair GridList list semantics while preserving its reference geometry.                                                                                                                    | §3.7, §3.9             |
| D10 | Preserve baseline addresses and exports. Check a fixed story inventory, executable source, source parity and branch-head evidence.                                                                                                | §3.9, §4               |
| D11 | Apply the requester's planning-only competition exception and model bindings for this session. Keep coordinator approval pending until cross-family verification.                                                                 | §4–5                   |

### Agent decisions after approval

- **Catalog tests.** As groups accumulated, a single test covering every catalog page exceeded Bun's five-second deadline under concurrent browser load. Task 06 runs those assertions once per story with the same deadline. It also indexes reference cases by ID while retaining checks for duplicate IDs and required parts. The affected checks are the catalog metadata and reference inventory tests. [Task 06](tasks/06.md)
- **Settings composition.** Page and Settings share an internal layout component. Keeping the wrapper and column customization internal preserves the public Page props. A negative type test covers that boundary. [Task 05](tasks/05.md)
- **Auth examples.** The catalog composes the package's auth-specific alert and divider parts so copied forms reproduce the same error and spacing behavior. Tests cover local validation and copied examples. [Task 03](tasks/03.md)
