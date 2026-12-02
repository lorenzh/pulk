## In one minute

- Der Hub startet nur, wenn Browser und Daemons jeweils genau eine Authentifizierung haben.
- Eine Route ist nur öffentlich, wenn das Modul sie so deklariert und die Anwendung Methode und Pfad freigibt.
- Live-Updates erreichen alle angemeldeten Browser-Verbindungen des betroffenen Eigentümers.
- Ein Modul registriert und sendet nur Nachrichtentypen seiner eigenen Domäne.
- Daemon-Nachrichten erhalten ihren Kontext aus der authentifizierten Verbindung. Ein genannter Bot oder eine Konversation muss zu dieser Maschine und ihrem Eigentümer gehören. Listener übernehmen den Eigentümer aus dem Ereigniskontext. Ohne Eigentümer dürfen sie weder Live-Updates noch Daemon-Nachrichten auslösen.
- Der erste Stand enthält die Sicherheitsregeln und die dafür nötige Infrastruktur. Migrationslauf, Bindung von Modulverträgen und Remote-Bindings folgen in eigenen Änderungen.

## Status

Implementation in progress. Approved Spec blob `07563c2afdbe1263a2cac47e783f395b593c82ad`. See the [behaviour contract and execution agreement](https://github.com/lorenzh/pulk/blob/056-hub-kit-security/docs/specs/056-hub-kit-security/spec.md).

Closes #56

## Tasks

The specification and technical plan passed review. Module composition, authenticator cardinality, public routes, CSRF, and rate limiting passed task verification. Daemon messaging, browser live updates, documentation, and final security review are pending.

## Execution decisions

The remaining implementation tasks each have one implementer and an independent verifier. Competitions are restricted to planning for the resumed work.

## Review

GPT-6.2 Astra at high effort independently challenged the draft. The focused recheck confirmed all four resolutions. The implementation security review follows the build.

## Run it

Runnable code and tests follow the Plan.
