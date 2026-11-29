---

title: Security
description: Threat model of pulk with assets, trust boundaries and attackers, the fixed security rules, and the known limits and open points.
tags: [security, threat-model, architecture, hub, daemon]
keywords: [assets, trust boundaries, attackers, machine token, pairing code, tls, session cookie, rate limit, prompt injection, approval gate]
---

# Security

Status: target state

## Assets

- The machines, and what an agent can do on them.
- Machine tokens.
- User credentials and sessions.
- Chat content and command output.
- The agents' own credentials. They stay on the machine: the daemon never sends them itself.
  Agent output can contain secrets, so it is stored as sensitive data.

## Trust boundaries and attackers

Trust boundaries:

- Browser–hub.
- Hub–daemon.
- Daemon–agent process.
- Agent–machine.

Attackers:

- An unauthenticated attacker on the network.
- A signed-in user who targets another user's machine.
- A stolen machine token or a compromised daemon.
- An agent whose output is malicious or prompt-injected.
- Malicious content rendered in the chat.

## Fixed rules

1. The daemon does not answer a permission request with "allow" before the hub recorded the
   approval of a signed-in user who owns the machine.
2. The hub authorizes every request against the owner of the machine, bot or conversation it
   names.
3. The hub stores machine tokens and pairing codes only as hashes. A pairing code works once and
   expires after ten minutes.
4. A machine token can be revoked in the UI. The daemon stores it in a file that only its
   operating-system user can read.
5. Connections use TLS (`wss://`, `https://`), except to `localhost` in development.
6. All data from outside a process is parsed with Zod, and messages have a size limit.
7. Agent output is untrusted: the UI never renders it as raw HTML (Markdown only through a
   renderer with raw HTML off), and the hub never interprets it as a command.
8. Session cookies are `HttpOnly`, `SameSite=Lax` and, except on `http://localhost` in
   development, `Secure`. State-changing requests are protected against cross-site request
   forgery.
9. The hub checks the `Origin` header on every WebSocket upgrade from a browser.
10. Sign-in and pairing are rate-limited.
11. Secrets never appear in the repository, in logs or in error messages.

The rules for code that follow from these are in the Security section of
[code-conventions.md](code-conventions.md); how to report a vulnerability is in
[SECURITY.md](../SECURITY.md).

## Known limits and open points

Each point is decided in a future ADR.

- The hub is trusted, so a compromised hub can approve commands (future ADR).
- The approval gate covers only what an agent asks permission for. An agent configured to run
  commands without asking never reaches it (future ADR).
- Sandboxing of agents on the machine (future ADR).
- An audit log of approvals (future ADR).
- Multi-user roles (future ADR).
- Signing of release artifacts and the security of the update path of the daemon (future ADR).
