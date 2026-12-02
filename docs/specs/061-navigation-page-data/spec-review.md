# Review: Navigation, page and data components

Spec [docs/specs/061-navigation-page-data/spec.md](spec.md) · Relation extends the current UI package and catalog · Date 2026-12-01

## Overall verdict

The independent cross-check returned **revise before approval** on the supplied draft, using checkout `062ac9e` as the implementation baseline. The nine reports raised 19 high findings and no critical findings. The cross-check confirmed 10 high findings, lowered eight and recorded the planning policy issue as resolved. The integrated draft specifies the required behavior and tests. Cross-family verification of this revision and delegated coordinator sign-off are pending.

## Top 5 problems

1. AppShell device updates and illegal modes affect layout and focus. §3.1 now defines the device source and all nine explicit pairs. D01–D02.
2. AppShell needed public interaction seams. §3.1 and §3.9 add caller-wired drawer and panel stories, including rail names, modality, focus and resizing. D03–D04.
3. Settings needed an explicit view and apply contract. §3.4–3.5 define overview, Back, three apply modes and the fixed footer composition. D06–D07.
4. GridList had ambiguous responsive columns and invalid reference markup. §3.7 defines the Machines device layouts and list semantics. D09.
5. The catalog could omit the same case on both sides. §3.9 fixes the required inventory and parts, and ties source and drift evidence to that inventory. D10.

## Findings

Each row names the integration decision or records the disposition. The rejected items appear below.

| ID      | Severity        | Location         | Problem                                                                          | Proposal and disposition                                                                                                   | Found by                                               |
| ------- | --------------- | ---------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| ARCH-1  | High            | §3.1, §3.5, §3.7 | The layout could use a different device from nav and composition.                | Applied caller device and derived defaults through D01.                                                                    | ARCH-1, DEVIL-3, DATA-1                                |
| TEST-1  | High            | §3.1             | Three controlled device/mode pairs had no layout.                                | Applied deterministic fallback and recovery through D02.                                                                   | TEST-1, CURR-1                                         |
| CURR-2  | High            | §3.1, §3.9       | Rail hides the text that names the Search row.                                   | Applied explicit names and existing SidebarItem role/name checks through D04.                                              | CURR-2                                                 |
| DEVIL-2 | High            | §3.1             | Callers lacked testable drawer and grip seams and a modality contract.           | Applied caller-bound focus, inertness, dismissal, close and resize through D03.                                            | DEVIL-2, PROD-4, COMP-3, SEC-3                         |
| OPS-1   | Medium          | §3.1             | Shell loading, connection loss and recovery lacked acceptance evidence.          | Applied caller skeleton and status stories with an offline mark, Retry and recovery through D04.                           | OPS-1, PROD-1                                          |
| ARCH-3  | Medium          | §3.2–3.3         | Auth control sizing and caller ownership needed a composed example.              | Applied canonical Logo sizing and exported controls, including portalled language sizing and synthetic state, through D05. | ARCH-3, DATA-7, PROD-7, SEC-2                          |
| ARCH-2  | Medium          | §3.4–3.5         | A composed view could have duplicate heads or a scrolling footer.                | Applied single head, persistent footer and phone-only note hiding. Use German labels in the geometry checks. D06.          | ARCH-2, CURR-4, TEST-2, PROD-8                         |
| DATA-6  | Medium          | §3.4             | Wide and needs widths could conflict.                                            | Applied explicit spacing and the 760px needs cap. Wide-list retains the 944px cap and 24px top padding. D06.               | DATA-6                                                 |
| DATA-2  | High            | §3.5             | A single current section and two optional controls could not express every view. | Applied native links, explicit overview/detail and three typed apply modes through D07.                                    | DATA-2, CURR-5, COMP-2, TEST-3, DEVIL-6, PROD-6, OPS-6 |
| DATA-3  | Medium          | §3.6             | Selection could follow row position and whole-row actions could nest.            | Applied keyed plain selection, independent checkboxes and link/static variants through D08.                                | DATA-3, TEST-4, DEVIL-5                                |
| PROD-2  | Medium          | §3.6–3.8         | Examples could omit readable bot-state or machine-status text.                   | Kept the existing bot vocabulary rule and added distinct bot and machine checks through D08–D09.                           | PROD-2                                                 |
| SEC-1   | Medium          | §3.6–3.9         | A navigation button inside a form could submit it.                               | Applied explicit button type and zero-submit tests. Use each component's own target sizes. D08–D10.                        | SEC-1, PROD-5, DEVIL-5                                 |
| OPS-5   | Medium          | §3.6–3.9         | Ownership of empty, loading and error content was implicit.                      | Applied caller page states, GridList skeletons and DataTable empty headers through D08–D09.                                | OPS-5, PROD-3                                          |
| TEST-5  | High            | §3.7             | Tablet had no chosen column or defined header visibility.                        | Applied caller-selected tablet column and phone summary, Machines geometry and inert loading through D09.                  | TEST-5, CURR-3, ARCH-4, DATA-4                         |
| COMP-1  | High            | §3.7             | The example had an invalid list and row structure.                               | Applied native list items and named buttons with labelled available values. Preserve visual geometry. D09.                 | COMP-1                                                 |
| DATA-5  | Medium          | §3.8             | Selection, focus and the meaning of once needed precision.                       | Applied one callback per gesture, Space handling and interactive-only row focus through D08.                               | DATA-5, TEST-6, DEVIL-5, OPS-6                         |
| TEST-7  | Medium          | §3.9             | Paired inventories could both omit a required case or part.                      | Applied a fixed 31-preset inventory and named parts. The project already sets measured-file coverage. D10.                 | TEST-7, DEVIL-7                                        |
| CURR-8  | Medium, partial | §3.9             | New modal presets might affect other bulk cases.                                 | Reuse existing isolation for presets that trap focus or make surrounding content inert. D10.                               | CURR-8, SEC-3                                          |
| OPS-7   | Low             | §3.9             | Preservation and adoption needed explicit evidence.                              | Retain historic test cases and barrel imports. Check against baseline and document the new exports. D10.                   | OPS-7                                                  |
| DEVIL-4 | Medium          | §3.9, §4         | Drift could confirm a shared deviation from the design.                          | Require independent reference HTML and cold source comparison. Record exact-head results. D10.                             | DEVIL-4, OPS-2 (low), OPS-4                            |
| DEVIL-1 | Resolved        | §4–5             | Reports flagged stale single-planner and competition wording.                    | The supplied draft already permits competing plans only. D11 records the full session exception and approval status.       | DEVIL-1, OPS-3, PROD-9                                 |

## Contradictions between perspectives

- DATA-1 proposed requiring a nav value on every call. The draft already promises omitted defaults. D01 derives the default from the current caller device and preserves explicit values.
- DATA-2 proposed clearing the current marker on invalid apply props. D07 preserves a valid current section and its body, and omits the conflicting controls. Security uses its own action mode.
- DATA-3 proposed dropping a nested action silently. D08 restricts actions to static containers and preserves the caller's action there. DATA-5's idempotency question becomes a per-gesture count.
- DATA-6 proposed allowing wide only with list. D06 specifies the reference's width precedence. DEVIL-7's split has no measured basis, so D10 bounds the inventory in one change.

## Similar systems

| System           | How it solves the problem                                                             | Source                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| GOV.UK Task list | Uses native list items and associates each action with its supporting status.         | [Task list HTML](https://design-system.service.gov.uk/components/task-list/)                |
| PatternFly       | Marks the current navigation destination and provides link-based keyboard navigation. | [Navigation accessibility](https://www.patternfly.org/components/navigation/accessibility/) |
| Material UI      | Keeps modal focus inside the overlay and restores focus on close.                     | [Modal API](https://mui.com/material-ui/api/modal/)                                         |

Lessons

1. Keep list semantics and describe comparison values on the row action. [GOV.UK Task list](https://design-system.service.gov.uk/components/task-list/)
2. Treat Settings destinations as links, including when styled as a horizontal bar. [PatternFly navigation](https://www.patternfly.org/components/navigation/accessibility/)
3. Verify background isolation and focus restoration as observable behavior. Pulk assigns the wiring to the caller. [Material UI Modal](https://mui.com/material-ui/api/modal/), [Pulk AppShell](../../design-system.md#appshell)

## Current and target design

| Area                | Current                                                                                                                                 | Target   | Delta                               |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------- |
| Shell, brand, auth  | [AppShell](../../design-system.md#appshell), [Signs → Logo](../../design-system.md#logo), [AuthCard](../../design-system.md#authcard)   | §3.1–3.3 | New public compositions             |
| Management pages    | [Page](../../design-system.md#page), [Settings](../../design-system.md#settings)                                                        | §3.4–3.5 | New public layouts                  |
| Data                | [ItemList](../../design-system.md#itemlist), [GridList](../../design-system.md#gridlist), [DataTable](../../design-system.md#datatable) | §3.6–3.8 | New public list and table contracts |
| Catalog and package | [Public barrel](../../../packages/ui/src/index.ts), [catalog guide](../../../packages/ui/README.md)                                     | §3.9     | Additive cases and exports          |

- Regressions. None found in the target design. Existing address and export preservation is an implementation check.
- Old problems solved. Page authors gain shared layouts and explicit interaction, data and device contracts.
- New risks. Caller-wired focus, device changes, and shared omissions in drift need the named composition and inventory checks.
- Migration path. Adopt through the existing barrel and keep caller handlers. The baseline has no app to migrate. Existing and new stories run together through the current bulk and isolated routes. No stored-data migration is involved.
- Justification. The existing controls, barrel, story registry and drift runner already support the proposed additions. The contract extends these entry points and leaves application responsibilities with the caller.

## Open questions

- Approval, high. Cross-family verification of the integrated revision and delegated coordinator sign-off are pending. The initial cross-check covers the input draft.
- Delivery, pending implementation. The exact-head gates, executable stories and measured geometry remain to be verified. No new row-count or label-length limit is proposed.

## Rejected findings and corrections

- CURR-6, rejected as a missing test. The tests already cover round trips, reload and both isolated routes. Preserve them as baseline evidence. [Route round trip](../../../packages/ui/demo/route.test.ts#L179), [reload](../../../packages/ui/demo/shell.test.tsx#L406), [isolated forms](../../../packages/ui/demo/all.test.tsx#L42)
- CURR-7, rejected as a migration regression. The baseline app tree contains only a placeholder. Public imports and documented composition cover adoption. [Apps baseline](../../../apps/.gitkeep), [existing barrel test](../../../packages/ui/src/components/button.test.tsx#L4)
- CURR-9, rejected as a rollback requirement. The export and catalog registry additions do not establish a stored-data migration or a separate rollback contract.
- OPS-1 and PROD-1 relied in part on an incomplete excerpt. The design text finishes with a connection-loss line below the head. The real reference conflict is `offline` there versus `thinking` in the reconnecting screen. D04 uses `offline` and keeps the caller Retry action from the screen. [Design](../../design-system.md#appshell), [reconnecting example](../../screens/shell.md#connection-lost)
- Rail branding is a reference conflict. The collapsed screen prose retains the penguin. The component design and CSS hide the whole brand, and D04 uses that rule in drift. [Collapsed navigation](../../screens/shell.md#navigation-collapsed), [AppShell design](../../design-system.md#appshell), [CSS](../../design/bundle.css#L442)
- The Bots phone example records its footer-note discrepancy. D06 follows Page and the CSS. Tablet retains a supplied note. Phone hides it and shares action width. [Bots devices](../../screens/bots.md#devices), [Page design](../../design-system.md#page), [CSS](../../design/bundle.css#L528)
- TEST-5 and DATA-4 cited the generic GridList example alongside Machines. The generic header height applies where visible. The Machines tablet fixture has no header, and the loading screen replaces data with three skeletons. COMP-1 is a markup defect independent of the geometry. [GridList design](../../design-system.md#gridlist), [Machines devices](../../screens/machines.md#devices), [Machines loading](../../screens/machines.md#machines--loading)
- The source for Logo dimensions is the Signs Logo section. The standalone name, unsupported nav fallbacks, panel modality and 16px resize step are new acceptance choices in this spec. The screen supplies the grip range and 360px example. [Signs → Logo](../../design-system.md#logo), [panel example](../../screens/shell.md#page-with-side-panel)
- DEVIL-4 proposed obtaining HTML from CSS. The examples supply HTML and the bundle supplies style. OPS-2 and OPS-4 cited evidence and terminal handling the Constitution already requires. D10 makes those checks traceable to the reviewed SHA. [Reference procedure](../../../packages/ui/README.md#reference-markup), [Constitution](../../CONSTITUTION.md)
- DEVIL-1, OPS-3 and PROD-9 described older execution wording. The current input already limits competition to planning. D11 records two cold Plan proposals, regular joint review, one implementer per task and the session boundary.

## Appendix: added questions

### Does the updated execution agreement permit competition?

The requester permits it in Plan only for this session. Two cold planners compete. Joint review and implementation follow §4.

## Models

The runtime recorded the Codex and Grok selections. The Claude retries completed with the reported models below.

| Role        | Runtime model                                 |
| ----------- | --------------------------------------------- |
| ARCH        | Taube Codex `gpt-6.2-astra`, high             |
| SEC         | Taube Codex `gpt-6.2-sol`, medium             |
| DATA        | Taube Grok `grok-4.7`, medium                 |
| OPS         | Taube Claude Code `claude-sonnet-5-5`, medium |
| PROD        | Taube Claude Code `claude-opus-5-5`, medium   |
| TEST        | Taube Codex `gpt-6.2-sol`, high               |
| COMP        | Taube Codex `gpt-6.2-astra`, high             |
| CURR        | Taube Codex `gpt-6.2-sol`, medium             |
| DEVIL       | Taube Claude Code `claude-opus-5-5`, medium   |
| Cross-check | Taube Codex `gpt-6.2-astra`, high             |

## Verification of the integrated revision

Codex Sol integrated the nine reports and the independent Astra cross-check. Opus found all ten confirmed high findings covered. It requested two further clarifications: the order of the design sources in a conflict, and confirmation of final screen exports at sign-off. Sections 3.9 and 5 now specify both. The change log records the focused verdict for the resulting revision.
