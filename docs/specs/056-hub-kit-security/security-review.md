# Hub kit security review

**Verdict:** Pass. An independent Opus reviewer at high effort inspected the product source, test fixtures and security rules at `1662244`. A focused second review covered the ownerless-event entry point, POST fixtures and host guidance. Both reviews used static snapshots. The coordinator ran the tests and branch gates separately.

## Boundaries and evidence

- Composition requires exactly one authenticator for each connection kind and validates the registrations before returning a hub. Browser routes match an exact method and mounted pathname. The root must also allow every public declaration.
- The HTTP handler runs the configured rate limit before authentication and checks CSRF on state-changing methods, including public routes. The browser live channel checks an exact allowed Origin and authenticated owner before storing a sink.
- Daemon handlers parse through their registered domain parser and receive separate machine and owner identities from the connection. The fixture modules check bot and conversation ownership against both identifiers. An outgoing message needs a declared type, a connected machine and agreement between the context owner and the authenticated destination. A configured additional ownership lookup must also agree.
- Browser delivery uses the invocation owner. Event listeners receive that owner and their own module permissions. Internal events use a registered publisher's namespace and a null owner. The tests count zero browser and daemon writes from ownerless events, and demonstrate successful delivery for the next authorized owner.

## Public routes exercised

| Method and path                | Evidence                                                                                 |
| ------------------------------ | ---------------------------------------------------------------------------------------- |
| POST /api/auth/sign-in         | Rate limit and CSRF rejection before the handler, in browser-policy.test.ts              |
| POST /api/machines/pair        | Admitted and rate-limited pairing, in browser-policy.test.ts                             |
| GET /api/auth/api/auth/welcome | Exact method and mount with a repeated prefix, in http.test.ts                           |
| POST /api/bots/command         | Anonymous request has no daemon send authority, in daemon.test.ts                        |
| POST /api/jobs/event           | Anonymous event invokes the listener with no delivery authority, in local-events.test.ts |
| GET /api/bots/status           | Executable package README example                                                        |

The tests also cover an allow-listed private route, a wrong mount and a wrong method. No production public endpoints are installed by the library.

## Host responsibilities

The README documents read-only HTTP methods, exact method/path policy matching, and closing admitted connections at session expiry or revocation. Trusted module code must implement read-only routes accordingly. The host owns transport framing, size limits, TLS, generic error responses and real credential checks. The review did not exercise a production transport or remote binding. Domain schema and persistence implementations remain with their modules.
