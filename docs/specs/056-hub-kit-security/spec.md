# Spec: Enforce ADR 0005 security rules in hub-kit

**Change request:** [Issue #56](https://github.com/lorenzh/pulk/issues/56)
**Lane:** Full. The first hub kit establishes a shared contract for authentication and owner isolation.
**Status:** Independently reviewed draft pending publication.

## In one minute

- Der Hub startet nur, wenn Browser und Daemons jeweils genau eine Authentifizierung haben.
- Eine Route ist nur öffentlich, wenn das Modul sie so deklariert und die Anwendung Methode und Pfad freigibt.
- Live-Updates erreichen alle angemeldeten Browser-Verbindungen des betroffenen Eigentümers.
- Ein Modul registriert und sendet nur Nachrichtentypen seiner eigenen Domäne.
- Daemon-Nachrichten erhalten ihren Kontext aus der authentifizierten Verbindung. Ein genannter Bot oder eine Konversation muss zu dieser Maschine und ihrem Eigentümer gehören. Listener übernehmen den Eigentümer aus dem Ereigniskontext. Ohne Eigentümer dürfen sie weder Live-Updates noch Daemon-Nachrichten auslösen.
- Der erste Stand enthält die Sicherheitsregeln und die dafür nötige Infrastruktur. Migrationslauf, Bindung von Modulverträgen und Remote-Bindings folgen in eigenen Änderungen.

## Problem

ADR 0005 sets rules for module composition that the first implementation of the hub kit must enforce. Module authors and reviewers need a shared contract and tests that show how the kit handles mistakes.

## Current behaviour

**Read at:** `1c6ac1acb6ace0b952d099b7b864ccfb732e4326` on `origin/main`.

- `git ls-tree -r --name-only origin/main` showed no `packages/hub-kit` or change 056 artifacts. The affected package has no current code, callers, or tests at this commit.
- [ADR 0005, decision 4](../../adr/0005-cut-workspaces-by-domain.md#4--the-module-interfaces) defines the module interface, separate browser and daemon authenticators, and local contract binding.
- [The change 048 security review](../048-domain-packages/security-review.md#suspicions-checked-and-discarded) records six checks for the first implementation. [Security rules 2, 8, 9 and 10](../../security.md) govern owner authorization, CSRF checks, browser WebSocket origin checks, and rate limits.

## Proposed behaviour

| Rule | Observable behaviour and acceptance evidence |
|---|---|
| Owner-scoped updates | With two authenticated connections for owner A and one for owner B, a publication scoped to A reaches both A connections. B and unauthenticated connections receive zero deliveries. Every delivery is scoped to the owner in trusted context. If a module needs a resource lookup, the result must establish that the resource belongs to this context owner before any delivery. A lookup cannot substitute a different recipient owner. An unknown or different owner produces no delivery. When a listener publishes, its audience is limited to the event context owner. |
| Public routes | The composition root supplies the public route allow-list. A route is public only when the module declares it public and the allow-list contains its HTTP method and full mounted path. A module's attempt to declare a route public outside that list causes composition to fail. An allow-listed route without a public declaration still requires authentication. The rule 20 security review lists the public method and path combinations exercised by the test modules. CSRF, origin and rate-limit rules apply where required by the security policy. |
| Authenticator cardinality | Startup requires exactly one browser authenticator and exactly one daemon authenticator. Either kind missing or duplicated stops startup before routes and daemon connections are served. |
| Message ownership | Registration rejects a handler whose message type belongs to another domain. Startup also rejects any declared outgoing type outside the module's domain. The send capability rejects undeclared or wrong-domain types before transport. A valid own-domain type reaches the dispatcher or transport after the applicable checks. |
| Context and authorization | An inbound daemon handler gets the authenticated machine and owner from the connection. Payload fields cannot replace either identity. Before accepting a message that refers to a bot or conversation, the responsible module verifies that the resource belongs to the authenticated machine and owner. If ownership is unknown or either identity differs, the module rejects the message before applying its domain effect. A test module must demonstrate both acceptance and rejection. The event bus passes the owner from trusted event context to the listener. The event payload cannot set or replace that owner. With owner A in context and owner B in the payload, the listener can deliver only to A's browser sessions and to machines verified to belong to A. A send to B's machine or a machine whose ownership cannot be established is denied. An ownerless event produces no browser or daemon delivery. |
| Remote bindings | The first kit accepts in-process modules. Contract binding is deferred. The first remote binding must define the process trust boundary, how identity is authenticated across it, and its failure behaviour, with the ADR and rule 20 security review before delivery of that change. |

The trust boundaries are browser-to-hub, daemon-to-hub, and tenant separation inside hub composition. The review covers accidental public route exposure, missing or ambiguous authentication, cross-owner delivery, and a forged or ambiguous actor. Each implemented rule gets test-first evidence through the kit's public interface. Production domain checks remain in the responsible modules.

## Out of scope

Domain packages, production sign-in and pairing implementations, migration execution, local contract binding, and remote transport for contract bindings. The package supplies the infrastructure needed to exercise and enforce this spec through its public interface. Acceptance uses in-process test modules in place of production domain packages.

## Resolved decisions

| Question | Answer | Source | Acceptance impact |
|---|---|---|---|
| Which follow-up does this address? | Attach the six carry points to the first hub-kit change. The first implementation covers the security rules and the infrastructure needed to exercise them. | Issue #56 and scope proposal in the session | Include testable behaviours for local enforcement and record the remote-binding decision. |
| Which models and effort may this run consider? | Claude Sonnet and GPT Sol for routine work, Claude Opus and GPT Astra for demanding work. Effort range low through high. Use GPT-6.2 variants for the named GPT families. | Maintainer, 2026-11-30. GPT version from the proposed pair in the session. | Defines the model set and effort ceiling for issue #56. |
| How long should the model selection apply? | Apply the exception only to issue #56. | Maintainer, 2026-11-30, approved the recommended run-only option. | Use the selected worker models for this change while retaining the Constitution for other changes. |
| Which owner and authority does a listener get? | Use the owner in the trusted event context. Apply the normal ownership check for daemon sends. Ownerless events grant neither live update nor daemon send authority. | Maintainer, 2026-11-30, confirmed the proposed listener rule. | Test a conflicting payload, another owner's machine, missing ownership evidence, and an ownerless event. |
| Which composition features are in the first release? | Scope the first package to the six security points and their supporting infrastructure. Defer the migration runner and module contract binding. | Maintainer, 2026-11-30, confirmed the narrower scope. | Establish the public security contract using in-process modules, with no production domain packages. |
| Which launchers may start workers? | Codex native workers and Codex CLI for Sol and Astra, and Claude Code CLI for Sonnet and Opus. | Maintainer, 2026-11-30, approved the proposed issue-only routes. | Each worker records its launcher, model and effort. |

**Open interview items:** None.

## Execution agreement

**Inherited:** [Constitution §§6–7](../../CONSTITUTION.md) at the base commit governs test-first evidence, independent review, security review, decision escalation, retry limits, and delivery. Human approval is required for Specify. The Plan receives independent technical review.

**Run-only exception:** The maintainer approved Sonnet and GPT-6.2 Sol for routine work and Opus and GPT-6.2 Astra for demanding work, with effort from low through high. This substitutes the selected models for the Constitution’s default model routing for issue #56. The maintainer explicitly approved the launchers listed below as part of this run-only exception. The Constitution’s independent review and competition requirements still apply.

| Surface / provider | Selected model and effort range | Discovery evidence |
|---|---|---|
| Codex native workers or Codex CLI / OpenAI | GPT-6.2 Sol, GPT-6.2 Astra, low through high | Native worker schema and local model listing support these choices. The CLI cold challenge confirmed Astra at high. Use a fresh context and a separate scratch worktree for each worker. |
| Claude Code CLI / Anthropic | Sonnet, Opus, low through high | CLI help supports both aliases and the selected effort range. Local authentication status confirms a session. Effective model resolution is checked at dispatch. |

| Rule | Value | Source |
|---|---|---|
| Complexity and roles | High. Use GPT-6.2 Astra at high for the cold Spec challenge and technical Plan review. Use Opus at high for the separate security review. For constitution-required competitions, pair Opus and GPT-6.2 Astra at high. For the blind judge and implementation verification use fresh contexts and follow the Constitution's review isolation rules. Use Sonnet or GPT-6.2 Sol at low or medium for bounded tasks and comprehension. | Constitution rules 16 and 20, §7, and the run-only model exception |
| Fallbacks | Once after the inherited dispatch recovery limit, use the other selected model in the same tier at the same supported effort. For a competition, use two cold contexts if only one selected model is available and record the limitation. Preserve independence and report exhaustion if the replacement is unavailable. | Constitution §7, with this run's model pairs substituted |
| Identity evidence | Use the runtime model header or tool metadata when present. Record self-report as such only where the surface exposes no effective identity. Give each worker a fresh context and separate worktree. | Constitution §7 and orchestrating-agents |
| Decisions | Decide and document technical issues inside the approved scope. Escalate unresolved product behaviour to the Spec approver and pause affected work. | Constitution §7 |
| Retry bounds | Three task attempts, three branch review cycles, and three attempts per publication checkpoint. One packet repair and one unusable-output retry before dispatch fallback. Preserve counters. | Constitution §7 |
| Required gates and reviewer | Publish draft for exact Spec approval by Lorenz Hilpert. The Plan has an independent technical review. After implementation, complete the independent security review before branch review. | Constitution §§6–7 and rule 20 |
| Publication | Target `lorenzh/pulk:main`. Explicit maintainer authority is required for the branch push and draft creation, and later for external updates. Use the same PR at delivery. The authenticated repository metadata reports push access and confirms main as the default branch. The actual push and draft creation will verify publication. | Constitution §6, orchestrating-agents, observed fetch |
| Failure disposition | Incomplete draft for unmet gates. If PR creation fails after push, preserve the branch. If push fails, preserve local artifacts and record the blocker. | Constitution §§6–7 |

The engineering reviewer receives a snapshot of the draft and repository references, with no interview transcript.

## Cold spec challenge

**Reviewer:** GPT-6.2 Astra at high effort, confirmed by the Codex CLI runtime header. Reviewed draft snapshot SHA-256 prefix `58fea1b39c88` against base `1c6ac1a`.

**Initial verdict:** Not ready. The review covered the contract and execution agreement. It did not run implementation tests or check publication.

| Finding | Evidence | Disposition |
|---|---|---|
| Owner authorization needed explicit denial and lookup rules. | Behaviour, owner-scoped updates and context. ADR 0005, decision 5, rule 7. | Made the context owner the audience. Added denial of inbound messages naming a resource with mismatched or unknown ownership. |
| Public-route review evidence and authenticated default were missing. | Behaviour, public routes. Change 048 security review, carry point 2. | Added review inventory of the exercised public method/path pairs and a test case for an allow-listed but undeclared route. |
| Summary omitted observable rules. | In one minute and behaviour table. | Aligned startup, route, resource ownership and deferral wording with the contract. |
| Worker launchers require explicit authority. | Execution agreement and Constitution §7, allowed surfaces. | The maintainer explicitly approved the three named launchers within the issue-only exception. |

**Focused recheck:** Ready for human Spec approval. The same reviewer confirmed all four resolutions against snapshot SHA-256 prefix `96f594d2a4ef`. The only record correction was to update the approval status.

## Approval

Independent review complete. The draft publication checkpoint is pending. No version has been presented for human Spec approval.

## Execution decisions

None.
