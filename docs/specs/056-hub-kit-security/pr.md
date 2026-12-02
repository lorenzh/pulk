## In one minute

- Der Hub startet nur, wenn Browser und Daemons jeweils genau eine Authentifizierung haben.
- Eine Route ist nur öffentlich, wenn das Modul sie so deklariert und die Anwendung Methode und Pfad freigibt.
- Live-Updates erreichen alle angemeldeten Browser-Verbindungen des betroffenen Eigentümers.
- Ein Modul registriert und sendet nur Nachrichtentypen seiner eigenen Domäne.
- Daemon-Nachrichten erhalten ihren Kontext aus der authentifizierten Verbindung. Ein genannter Bot oder eine Konversation muss zu dieser Maschine und ihrem Eigentümer gehören. Listener übernehmen den Eigentümer aus dem Ereigniskontext. Ohne Eigentümer dürfen sie weder Live-Updates noch Daemon-Nachrichten auslösen.
- Der erste Stand enthält die Sicherheitsregeln und die dafür nötige Infrastruktur. Migrationslauf, Bindung von Modulverträgen und Remote-Bindings folgen in eigenen Änderungen.

## Handoff

Implements the first in-process `@pulk/hub-kit` library. The host supplies credential and HTTP policy callbacks and connects its transports to the library. State-changing modules use POST and verify resource ownership before applying effects. Browser updates and daemon sends use the owner from the trusted invocation.

Closes #56

## Verification

- 673 repository tests passed, including 49 hub-kit tests. Strict typecheck, lint and workspace boundaries passed.
- Dependency audit found no vulnerabilities across 220 packages. Chromium catalog drift checked 1,296 cases with zero differences or errors.
- Independent security, comprehension and correctness reviews passed. The review added a direct ownerless event API, POST fixtures and a regression covering body-reading middleware.

See the [security review](https://github.com/lorenzh/pulk/blob/056-hub-kit-security/docs/specs/056-hub-kit-security/security-review.md) and [branch review](https://github.com/lorenzh/pulk/blob/056-hub-kit-security/docs/specs/056-hub-kit-security/review.md).

## Run it

With Bun 1.4.5, run `bun install --frozen-lockfile` and `bun test packages/hub-kit`. The [package README](https://github.com/lorenzh/pulk/blob/056-hub-kit-security/packages/hub-kit/README.md) includes an executable composition example and the host's authentication, revocation and transport responsibilities.

## Execution decisions

The resumed implementation used one implementer per task and independent verifiers. Migration execution, local contract binding, remote transport and production domain modules remain follow-ups.
