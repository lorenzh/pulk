Closes #48

## In one minute

- **Entscheidung (ADR 0005, Status `proposed`):** Hub- und Web-Bibliotheken werden nach Domäne geschnitten, je Seite ein Paket: `<domain>-core` (Typen, Zod-Schemas, Events, Verträge, reine Logik), `<domain>-api` (Hub-Seite: Routen, Message-Handler, Listener, Tabellen, Migrationen), `<domain>-ui` (Seiten und Hooks). Namen `@pulk/auth-api` usw., flach unter `packages/`.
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

Draft: the spec and ADR 0005 wait for Spec approval by Lorenz Hilpert. Nothing outside the change folder and the proposed ADR has changed yet.

- Spec: [docs/specs/048-domain-packages/spec.md](https://github.com/lorenzh/pulk/blob/048-domain-packages/docs/specs/048-domain-packages/spec.md)
- ADR: [docs/adr/0005-cut-workspaces-by-domain.md](https://github.com/lorenzh/pulk/blob/048-domain-packages/docs/adr/0005-cut-workspaces-by-domain.md)
- Log: [docs/specs/048-domain-packages/log.md](https://github.com/lorenzh/pulk/blob/048-domain-packages/docs/specs/048-domain-packages/log.md)

## Checks so far

- Cold spec challenge (requested Fable 5.2, unavailable until 2026-12-01; effective Opus 5.5): not-ready at `006fdf3`. Blocking: the daemon side had no contracts or events and split the approval gate over two packages; the spec claimed the boundary script already checks C1 and C5. Resolved by the owner's decisions (one daemon app, Zod contracts in `-core`) and corrected wording.
- Focused recheck 1 at `aabe215`: not-ready (verdict wording; the approval gate's home only in the spec; no hub-to-daemon send path). Resolved.
- Focused recheck 2 at `9ef2c2c`: not-ready (adapters still listed inside the daemon in two places). Fixed by the main session at `04bf428`, together with an owner check before `send`. The boundary script was run on scratch workspaces that follow the new matrix.
- Baseline at `a25b236`: check, typecheck and tests pass.
- Cross-family rule not met: every worker is an Anthropic model, in separate contexts.

## Execution decisions

None yet. Branch `048-domain-packages` by the owner's decision of 2026-11-29 (one branch per change).

Note for the merge: changes 049 and 050 edit some of the same documents (`docs/architecture.md`, `docs/tech-stack.md`, `CLAUDE.md`); 050 proposes ADR 0006. Whichever merges later merges `main` and keeps both edits.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
