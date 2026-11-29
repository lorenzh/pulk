Closes #48

## In one minute

- **Entscheidung (ADR 0005, Status `accepted`):** Hub- und Web-Bibliotheken werden nach Domäne geschnitten, je Seite ein Paket: `<domain>-core` (Typen, Zod-Schemas, Events, Verträge, reine Logik), `<domain>-api` (Hub-Seite: Routen, Message-Handler, Listener, Tabellen, Migrationen), `<domain>-ui` (Seiten und Hooks). Namen `@pulk/auth-api` usw., flach unter `packages/`.
- **Domänen (von dir bestätigt):** `auth`, `machines` (inkl. Pairing und Token), `bots`, `chat`, `approvals`.
- **Daemon (deine Entscheidung):** bleibt eine App `apps/daemon`, innen nach Verantwortung geschnitten (Prozessstart, Freigaben, Hub-Verbindung, wie in #49); die Adapter je Harness liegen in `packages/acp`. Kein `<domain>-daemon`, kein `daemon-kit`. C1–C5 verlieren nichts: Der Daemon ist ein Binary (ADR 0002), ein SaaS-Schnitt betrifft Hub und Web. Grenzen im Daemon prüft das Review.
- **HTTP-Vertrag (deine Entscheidung):** Zod-Schemas im `-core`, ein kleiner typisierter Client in `web-kit`; `-ui` hängt nie von `-api` ab. Damit fällt `hono/client` aus #50.
- **Kernel bleibt geschichtet:** `protocol` (Envelope, Version, Größenlimit), `db` (Verbindung, Migrations-Runner), `acp`, `ui` (Design-System), `shared` (+ `Context`). Neu: `hub-kit`, `web-kit`. Apps verdrahten nur.
- **Hub-Modul:** Name, Migrationen, Routen unter `/api/<name>` (standardmäßig hinter Auth), Daemon-Message-Handler, Listener, Verträge. Browser: alles per HTTP, WebSocket nur für Live-Updates.
- **Grenz-Skript – ehrlich:** Heute prüft es weder C1 noch C5 für Domänenpakete; es kennt sie gar nicht. Erst ein Folge-Issue lässt es die Rollentabelle lesen. Bis dahin kann kein Domänenpaket angelegt werden, und die Regeln prüft das Review.
- **Sicherheit:** Besitzer-Prüfungen über Domänen hinweg schlagen geschlossen fehl; Security-Review nach Regel 20 ist Pflicht.
- **Module Federation:** vorerst abgelehnt; wieder offen bei Drittanbieter-Plugins zur Laufzeit oder unabhängig deployenden Teams.
- **Offene Fragen:** keine.

- Bitte prüfen: der Schnitt `-core`/`-api`/`-ui` pro Domäne (P1), das Hub-Modul und `send` (Entscheidung 4), die Leitplanken C1–C5 und die neue Import-Matrix.

## Status

Delivered and marked ready after the local gates, the security review and the branch review (constitution K7). The spec was approved by Lorenz Hilpert on 2026-11-29 at `67ee9fe`; ADR 0005 is accepted. CI runs now; the job `ci` must be green before the merge.

- Spec: [docs/specs/048-domain-packages/spec.md](https://github.com/lorenzh/pulk/blob/048-domain-packages/docs/specs/048-domain-packages/spec.md)
- ADR: [docs/adr/0005-cut-workspaces-by-domain.md](https://github.com/lorenzh/pulk/blob/048-domain-packages/docs/adr/0005-cut-workspaces-by-domain.md)
- Plan: [docs/specs/048-domain-packages/plan.md](https://github.com/lorenzh/pulk/blob/048-domain-packages/docs/specs/048-domain-packages/plan.md)
- Security review: [docs/specs/048-domain-packages/security-review.md](https://github.com/lorenzh/pulk/blob/048-domain-packages/docs/specs/048-domain-packages/security-review.md)
- Review: [docs/specs/048-domain-packages/review.md](https://github.com/lorenzh/pulk/blob/048-domain-packages/docs/specs/048-domain-packages/review.md)
- Log: [docs/specs/048-domain-packages/log.md](https://github.com/lorenzh/pulk/blob/048-domain-packages/docs/specs/048-domain-packages/log.md)

## What changes

- `docs/adr/0005-cut-workspaces-by-domain.md` (accepted): domain packages `-core`/`-api`/`-ui`, one `apps/daemon`, the shared kernel with `hub-kit` and `web-kit`, guardrails C1–C5, nine rules between domains, module federation rejected for now.
- `docs/architecture.md`: components (hub and web as composition roots, the daemon's approval module, `send` with the owner check), the new import matrix, the role table, the domain rules, data per domain, open points (outbox, RPC). No router is named.
- `CLAUDE.md`, `docs/tech-stack.md`, `docs/code-conventions.md`, `docs/README.md`: layout bullet, tech-stack row, naming bullet, index and glossary.

## Tasks

Task 01 (Documentation): done in attempt 1 of 3 (commit `b60b17e`), verified by a separate verifier (17 criteria; the boundary script accepts the new matrix). Branch cycle 2 fix at `753b846`.

## Review

- Plan review: not-ready at `260d54d` (criteria against a fixed commit; the router route), resolved; ready at `2e966e5`.
- Security review (rule 20, `68b47e7`): no proven finding; six hardening points for the first `hub-kit` change filed as #56.
- Branch review cycle 1 (`0f544f2`): fix first (E1 missing in the spec, which the main session owned; three small document fixes). Cycle 2 (`056da60`): **approve with suggestions**, 0 findings; the "with suggestions" only marks that CI could not run on the draft.
- Head gates: `bun run check` (boundaries ok), `bun run typecheck`, `bun test` (125 pass), `bunx lefthook run pre-push --force`, `bun audit`, all exit 0.
- B5 done: follow-up #54 "Check domain packages against the role table" (until it lands no domain package can be added); comments on #34, #49, #50 (spec criterion 10 passes).
- Cross-family rule not met: every worker is Opus 5.5 (Fable 5.2 unavailable until 2026-12-01), in separate contexts.

## Execution decisions

1. Branch `048-domain-packages` by the owner's decision of 2026-11-29 (one branch per change).
2. E1: the main session performs every GitHub write of the change and the final PR text, instead of the one-task verifier (departure from constitution §7; source: spec B5, approved).

Note for the merge: changes 049 and 050 edit some of the same documents; `git merge-tree` showed no conflict. Whichever merges later merges `main` and keeps both edits. The head CI tests is the delivery commit; no further commit follows.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
