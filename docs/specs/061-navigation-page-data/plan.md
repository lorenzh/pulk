# Navigation, page and data implementation plan

## In one minute

- First pass the selected device through the catalog and build the logo.
- Build the shell and sign-in frame, then page sections, settings and the three lists.
- Ship each piece with its own examples, reference HTML, public exports and verification.
- Run a composed responsive check and compare the entire catalog in Chromium before handoff.

Approved spec at `fae911f`; screen exports on `062ac9e`. Independent plan selection is recorded in [competition-plan.md](competition-plan.md).

### Delivery contract for all six packets

- Put components and prop types in `packages/ui/src/components/` and export them through `packages/ui/src/index.ts`. Follow the `card.tsx` convention using Tailwind utilities, existing tokens and `cn`. Rule 6 excludes `hx-*` classes from implementation markup. Use the existing `docs/design/bundle.css` on the reference page only. Add no dependencies or duplicate stylesheet.
- Add stories under `packages/ui/demo/cases/`, register them in `demo/cases.ts`, and register their counterparts from `demo/reference/` in `demo/reference.ts`. Update `packages/ui/README.md` in the same packet with the public export, design anchor, §3.9 reference classes and executable story links. Preserve `num` as DataTable reference metadata in the documentation, outside the story’s validated `hx` array.
- Before writing each reference, record the branch-base design section, screen export, copy, and any conflict or adaptation in the task log. Apply the spec first, then `docs/design-system.md` and `docs/design/bundle.css`, then the cited screen. Hand-author semantic HTML, SVG and `data-part` markers from those sources. Device-dependent structure may use a device-aware reference renderer alongside existing string entries. Keep references independent of component output, story builders and implementation selectors.
- Use an explicit, spec-derived inventory of the 31 new presets and their required parts by preset and device. Check each side separately before measuring drift, including portalled and conditionally visible parts. Extend the inventory packet by packet. Preserve baseline compatibility with a compact list of existing public names and story/preset IDs plus existing route tests. The matrix derives theme/device IDs from those names. No repository snapshot is needed.
- Callers own text, accessible names, navigation, submissions, state and trusted destinations. Require unique stable keys for keyed inputs. Give component-owned action buttons `type="button"`. Use local synthetic examples and keep catalog addresses intact during demo interactions.

Prefer the existing example printer for direct components. Supply executable source for stateful examples. Both use the same preset data, device and editable values.

### 1. Logo and the device path through the catalog — §3.2, §3.9, D01/D05/D10

- Deliver `Logo` with sidebar/auth size, device, and a typed choice between decorative usage beside a word mark and a required standalone name. Ship `sidebar` and `auth`, with name editable only for standalone use. Verify all six canonical shapes, fixed fills, 64×64 viewBox, 2.2px foreground stroke, paint order, visible overflow, accessible naming and SVG size attributes of 16/56/64px.
- In `demo/story.ts`, preserve `story(Component)<Args>` for existing stories. Its `ArgsFor` admits scalar values of actual prop keys and reserves `all`, `preset`, `theme`, `device`. For composition-only controls such as a nested row title or the shell’s “default” nav choice, add a typed composition-definition entry point reusing the existing validation, registration and resolution. Bind its builder to the real public props, declare its scalar inputs explicitly and keep the public component in `components`. Every preset supplies valid values for **all** declared controls, even when `preset.controls` hides some. Keep structured fixtures in preset builders.
- Thread the selected device through the actual render calls. `frame.tsx` supplies the resolved preview device alongside `{mode, container: canvas, mark}`. `all.tsx` passes `entry.device` with the wrapper to `CaseRender` in `cases.ts`, and `storyCases` forwards it with `mode: "drift"` and `driftMark`. Preserve `render(build(args, context), context)` and preset overrides. Pass the same device from the catalog copy caller into `Story.code`, its code context, and its `example`/`source` hooks. Code mode retains a null portal target and empty markers.
- Verify Logo at fixed browser width through preview, drift and copied code. Exercise scalar edit → URL → reload → preview/source, existing encoding and preset fallback. Preserve the existing frame key so a control or device update reaches the mounted example. For each later packet, compile and mount its copied module with public imports, edit applicable controls, and compare the resulting values and interactions with the live story.

Use one size-by-usage prop. The device controls the tablet auth size. Verify 12 new theme/device cases.

### 2. AppShell — §3.1, §3.9, D01–D04

- Deliver `device`, optional controlled `nav`, title, brand/nav/account, opener or Back, head actions, status and body slots, and optional labelled panel with Close and width. Provide direct element/event bindings for opener, drawer, panel, covered regions, scrim and grip. Ship `default`, `open`, `rail`, `panel`, `loading`, `offline`. Expose title, default-or-explicit nav, and width where applicable. Translate “default” to an omitted prop. Start with no panel except in the panel example, which starts at 360px.
- Test omitted nav on tablet → mobile at 1280px, all nine explicit pairs, supported `open` across devices, and recovery of an unchanged explicit value without callbacks. Measure `data-device`/effective `data-nav`, desktop 280/56px flow, tablet 56px inset and 320px overlay, mobile 86% drawer capped at 320px and mobile-only scrim. Check rail brand/label hiding, sidebar head/foot padding, 56px heads, 10px gap, 24/20/16px padding, touch targets, 44px account row and one ellipsized heading with its full German accessible title.
- In Chromium drive the caller composition and copied example using real `SidebarItem`, `Icon`, `Menu` and shortcut controls. Check “Search” and “Needs you, 4 waiting” in the rail, account action, opener focus transfer, named modal, Tab in both directions, inert background, scrim/Escape and restoration. Exercise phone panel Close/Escape, drawer over panel, top-surface-only focus and visible fallback focus on device change. Verify non-modal tablet navigation and desktop/tablet panels.
- Drag and key the named vertical separator. Check Left/Right ±16px, finite clamping to 320–560px, missing/non-finite fallback, ARIA bounds/value, and unchanged geometry/ARIA on a rejected request. Phone fills the shell, removes the grip from sight and focus, and preserves width on return. Check body replacement during loading and readable offline body, mark, Retry and recovery. Register modal presets through `demo/matrix.ts` isolation.

Use the real Logo at 16px in the sidebar. Verify 36 new theme/device cases.

### 3. AuthCard — §3.3, §3.9, D05

- Deliver device, tools, brand, heading, hint and form-content slots. Ship `default`, `error`, `busy`, `language-menu` with heading, hint and applicable selected-language control. Compose Logo, Input, Button and Menu. Keep theme, language, validation and submission in the example and its copied module. Use the case portal target and, only if needed, an additive Menu sizing prop with unchanged defaults. Isolate the open language menu.
- Measure 400/460px frame caps, unboxed phone background, 26/30px word mark, touch field/button/portalled row heights of 44/48px, language text of 15/16px and desktop 32px menu rows. Exercise language and theme changes, linked invalid-field alert, form alert above submit, disabled busy submit and local submission.

Rerun all existing Menu cases if a sizing prop is added. Verify 24 new theme/device cases.

### 4. Page and ItemList — §3.4, §3.6, §3.9, D06/D08

- Deliver Page width, one spacing mode, titled sections with regular/tight fields, loading and persistent footer note/actions. Ship `default`, `wide-list`, `needs`, `index`, `loading` with section title and applicable note controls. Compose the head and breadcrumbs through AppShell. Measure 704/944/760px caps including needs overriding wide, top padding 24/16/16px for list/needs/index, dividers and 18/6px gaps. Scroll the body under a long German title, verify fixed footer placement, phone-only note hiding, equal phone action widths, long labels, touch fields/actions and 44×44px link targets. Loading replaces sections only.
- Deliver ItemList with ordered keyed variant-specific rows, visible title, optional mark/subline/meta, controlled open key, independent checkbox values, native link destination or static-container actions. Ship `plain`, `bordered`, `wrap`, `compact`, `link` with title and applicable selected/checked controls. Use the Page composition for caller-owned empty, loading and error presentations.
- Verify title-named plain buttons, reorder/stale pressed keys, independent checks, static bordered/wrapping rows, native Enter link navigation and controls inside static containers. Measure 52px bordered minimum, 44px compact minimum and 6px vertical padding, 56px touch links and 28/44px actions. Check visible localized bot `blocked` and machine online/offline copy. Exercise non-submit actions inside a counting form.

Keep source and live props aligned on all five list and five page presets. Verify 60 new theme/device cases.

### 5. Settings — §3.5, §3.9, D01/D06/D07

- Deliver device, navigation label, ordered keyed sections with destinations/summaries, explicit overview or keyed detail, Back request and keyed content with exclusive footer, notice or point-action modes. Ship `profile`, `appearance`, `security`, `overview`. The overview preset selects Profile on larger devices and explicit overview on phone. An actual desktop/tablet overview follows the unknown-key rule. Expose navigation label and the phone view control where applicable, using the route device to determine control applicability consistently on edit and reload.
- Compose AppShell and Page with one head. Test 200px desktop nav, ≤640px body, 44px tablet links with Tab/Enter, native phone overview order, valid `aria-current`, removed/unknown keys and omitted stale body/apply controls. Exercise accepted and declined Back, caller-retained edits, scrolling Profile with visible Save, Appearance’s `done` notice and Security’s point actions. Typecheck a rejected conflicting footer/notice and exercise raw conflicting input retaining the active body while suppressing both controls. Run Back and Save from copied source.

Use ItemList for compact rows. Verify 24 new theme/device cases.

### 6. GridList and DataTable — §3.7–3.9, D01/D08–D10

- Deliver GridList with device, name-column label, ordered labelled columns, keyed rows, retained tablet column, localized phone summaries, activation and named loading. Ship `machines`, `loading` with applicable entry name, phone summary and loading label. At 1280px rerender one AppShell/Settings/GridList composition desktop → mobile from one caller device. Check 36px desktop header and Machine/Harnesses/Bots/pulkd order, tablet Bots stack and stale/absent fallback, phone summary, 64/68px minima and a taller wrapping row. Verify header outside list, one named button per item, device-specific descriptions, decorative chevron and three inert skeletons under “Loading machines”. Keep empty/error content in Page.
- Deliver DataTable with ordered columns, keyed static or interactive rows, ordinary/numeric/status cells, controlled selection and activation callback. Ship `static`, `interactive`, `empty` with header label and applicable selected-key control. Verify native headers including empty state, 32/40px geometry, right-aligned mono numbers, selection after reorder and stale/static-key omission. Count repeated click/Enter/Space activations exactly once each, including prevented Space scrolling. Check static rows have no row focus/callback, independent controls work there, interactive cells are display-only and form submit count stays zero. Compose loading in Page.

Check the complete README and all eight export mappings. Derive the combined case count from the matrix. Verify 30 new theme/device cases.

### Independent acceptance and handoff — §3.9, §4–5, D10/D11

- Each packet’s cold verifier checks named design sources, reference choices, inventory, measured parts, public imports, edited snippets and composed interactions in Chromium. At branch head verify 186 new cases and 1,296 total against the 1,110-case baseline. Retain share-link, reload and bulk operability tests. Open `#/button?preset=icon&size=sm&aria-label=Info&device=tablet`, `?case=dialog/default/light/desktop#/all` and `?case=menu/account/light/mobile`. Both isolated address forms must show exactly one case.
- Run `bun run check`, `bun run typecheck`, `bun test`, `bun run boundaries` and `bun run drift`; enforce 80% lines and functions **per measured file** and applicable Constitution gates. Use installed Chromium via `PLAYWRIGHT_CHROMIUM_EXECUTABLE` if needed. Record reviewed SHA, command, zero drift differences/errors and detected injected deviation. Require independent cold branch review before ready-PR handoff. Respect three task attempts, three branch cycles and three publication attempts per checkpoint. On exhaustion report counters, unmet gates and last evidence, retaining the incomplete draft and local branch. The coordinator owns cleanup and hands off without merging.

## Independent plan review

Opus approved with corrections. The following decisions bind the corresponding tasks.

1. Use preset-level scalar controls, including one Settings view selector. The overview preset initializes Profile on larger devices; explicit unknown or overview values follow spec section 3.5. Pass device through every preview and copy caller, including the shell copy button. Compile and mount real copied modules from a disposable file under the workspace so public imports resolve, then clean it up.
2. Register app-shell/open and app-shell/panel as isolated for every theme and device; register other presets if their fixture moves focus or covers adjacent cases. Position scrim, drawer and panel relative to a bounded shell frame. Use caller-managed inert regions and local Tab wrapping in the runnable composition. Use the same wiring in copied source.
3. Isolate auth-card/language-menu via the existing overlay mechanism on all devices. Check existing Menu cases after any additive portal sizing support.
4. Start with bun:test for controlled row and link behavior, footer semantics and variants; include Chromium geometry checks.
5. Use preset-level Settings controls and controlled links. Verify phone detail, Back, supplied unknown key and overview initialization independently.
6. Verify the complete README and corresponding existing docs, inventory and real compiled JSX. Include a reproducible browser probe for composed transitions, portal dimensions and focus; run the existing drift command for the computed-style matrix.
