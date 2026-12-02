---

title: Hub Kit
description: An in-process hub composition example with browser and daemon authentication, exact routes and owner-scoped delivery.
tags: [hub, security, architecture]
keywords: [hub-kit, composeHub, module interface, composition root, authentication, public routes, owner isolation, live updates, remote bindings]
---

# Hub Kit

`@pulk/hub-kit` is a private Bun workspace for composing in-process hub modules. Import from the package root.

| Public exports                                                                                       | Purpose                                                                         |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `composeHub`, `Hub`, `HubModule`, `HubConfiguration`                                                 | Compose modules and configure the hub's entry points.                           |
| `Authenticators`, `BrowserIdentity`, `DaemonIdentity`                                                | Describe the credential checks and the identities they return.                  |
| `HubRoute`, `RouteAddress`, `RouteContext`, `HubContext`, `ModuleContext`                            | Declare routes and describe the context available during an invocation.         |
| `HubEvent`, `HubListener`, `BrowserConnection`                                                       | Describe local events, live updates and browser connection handles.             |
| `daemonMessage`, `DaemonHandler`, `DaemonMessage`, `DaemonContext`, `DaemonSend`, `DaemonConnection` | Pair a payload parser with a handler and describe daemon dispatch and delivery. |

## Startup and routes

Supply exactly one browser authenticator and one daemon authenticator across the modules. An authenticator returns an identity or `null`. Call `composeHub(modules, configuration)` before opening the server. Invalid registration or missing policy stops composition synchronously. Then connect the server adapters to `hub.fetch`, `hub.connectBrowser` and `hub.connectDaemon`. For a daemon connection, pass parsed message envelopes to `receive`.

The host tracks each admitted handle and closes it when the transport disconnects. Authentication binds the identity at admission. When a session expires, credentials are revoked or a machine changes owner, the host must close the affected handles and transports. Require fresh authentication before admitting another connection.

A module route uses an uppercase method and a relative pathname that starts with `/`. Use a method that Fetch preserves. Fetch forbids `CONNECT`, `TRACE` and `TRACK`. A public route needs both `public: true` and a matching `publicRoutes` entry. The entry uses the exact method and canonical full pathname under `/api/<module>`. A public declaration without that entry stops startup. A route without that declaration needs browser authentication, even with an allow-list entry. Policies that select routes must match the same exact pair as the router, `request.method` and `new URL(request.url).pathname`. This pathname includes the full mount prefix and excludes the query string. Preserve its case, trailing slash and percent escapes. The route adapter receives the module-relative pathname.

Supply `checkRateLimit` and `checkCsrf` at composition. A policy or browser authenticator that reads a request body must read it from `request.clone()` so the route handler can still consume the original body. For a matched route, the rate-limit callback sees the original request before authentication. The CSRF callback sees the original request and the owner context for methods other than `GET`, `HEAD` and `OPTIONS`. This includes anonymous public requests. Keep `GET`, `HEAD` and `OPTIONS` read-only. Use a state-changing method such as `POST` to issue commands, publish updates or trigger events. Each check must return `true` for the request to proceed. Set `allowedBrowserOrigins` to admit browser live connections from exact origins. Omitting it denies all browser live connections. The kit also authenticates each browser live connection. See the [security rules](../../docs/security.md#fixed-rules).

## Example

Save this program as `packages/hub-kit/example.ts` in a checkout with workspace dependencies installed. Run `bun packages/hub-kit/example.ts` from the repository root. The program uses fixed fixture credentials and in-memory records.

```ts
import assert from "node:assert/strict";
import {
	composeHub,
	daemonMessage,
	type HubEvent,
	type HubModule,
} from "@pulk/hub-kit";

const origin = "https://hub.example";
const bots = new Map([
	["bot-a", { ownerId: "owner-a", machineId: "machine-a" }],
]);
const updates: HubEvent[] = [];

const botsModule: HubModule = {
	name: "bots",
	routes: [
		{
			method: "GET",
			path: "/status",
			public: true,
			fetch: (request) => new Response(new URL(request.url).pathname),
		},
		{
			method: "GET",
			path: "/account",
			fetch: (_request, context) => new Response(context.ownerId),
		},
	],
	messages: [
		daemonMessage(
			"bots.changed",
			(input) =>
				typeof input === "string"
					? { success: true, data: input }
					: { success: false },
			async (botId, context) => {
				const bot = bots.get(botId);
				if (
					bot?.ownerId !== context.ownerId ||
					bot.machineId !== context.machineId
				) {
					return;
				}
				await context.emit({ type: "bots.changed", payload: botId });
			},
		),
	],
	listeners: [
		{
			type: "bots.changed",
			async handle(payload, context) {
				if (typeof payload !== "string") return;
				await context.publish(
					{ type: "bots.changed", payload },
					() => bots.get(payload)?.ownerId ?? null,
				);
			},
		},
	],
};

const hub = composeHub(
	[
		{
			name: "auth",
			authenticators: {
				browser: (request) =>
					request.headers.get("authorization") === "Bearer browser-a"
						? { ownerId: "owner-a" }
						: null,
				daemon: (request) =>
					request.headers.get("authorization") === "Bearer daemon-a"
						? { ownerId: "owner-a", machineId: "machine-a" }
						: null,
			},
		},
		botsModule,
	],
	{
		publicRoutes: [
			{ method: "GET", path: "/api/bots/status" },
			{ method: "GET", path: "/api/bots/account" },
		],
		allowedBrowserOrigins: [origin],
		checkRateLimit: () => true,
		checkCsrf: () => false,
	},
);

const status = await hub.fetch(new Request(`${origin}/api/bots/status`));
assert.equal(status.status, 200);
assert.equal(await status.text(), "/status");
const wrongMethod = await hub.fetch(
	new Request(`${origin}/api/bots/status`, { method: "POST" }),
);
assert.equal(wrongMethod.status, 404);
const account = await hub.fetch(new Request(`${origin}/api/bots/account`));
assert.equal(account.status, 401);

const browser = await hub.connectBrowser(
	new Request(origin, {
		headers: { origin, authorization: "Bearer browser-a" },
	}),
	(update) => {
		updates.push(update);
	},
);
const daemon = await hub.connectDaemon(
	new Request(origin, { headers: { authorization: "Bearer daemon-a" } }),
	() => {},
);
assert.ok(browser);
assert.ok(daemon);

await daemon.receive({ type: "bots.changed", payload: "unknown-bot" });
assert.deepEqual(updates, []);
assert.equal(
	await daemon.receive({ type: "bots.changed", payload: "bot-a" }),
	true,
);
assert.deepEqual(updates, [{ type: "bots.changed", payload: "bot-a" }]);
const internal = await hub.emitInternal("bots", {
	type: "bots.changed",
	payload: "bot-a",
});
assert.deepEqual(internal, [{ status: "fulfilled", value: undefined }]);
assert.equal(updates.length, 1);
browser.close();
daemon.close();
```

## Context and ownership

The kit creates read-only context for each invocation. Route context takes its owner from browser authentication. Anonymous public routes have a null owner. Daemon context takes its owner and machine from the authenticated connection. Listener context takes its owner from the invocation that emitted the event. Payload values cannot replace these identities. Use the context within the current invocation.

The composition root can call `hub.emitInternal(publisher, event)` to originate an internal event. Name a registered module and use an event type in its namespace. Listeners run with a null owner even if the payload identifies an owner. The call returns each listener's settled result.

The owning module keeps its schemas, storage and authorization rules. Parse daemon payloads with the owning domain schema. Before a domain effect on a bot or conversation, check both its owner and machine against daemon context. If either lookup is unknown or differs, deny the effect. A `receive` result of `true` means the kit dispatched the parsed message. The module decides whether to apply the domain effect.

- `emit(event)` requires a type that starts with the emitting module's name and a dot. It passes the invocation owner to each listener. It returns each listener's settled result.
- `publish(update, lookupOwner?)` delivers to all admitted browser connections for the context owner. When a resource needs an owner check, supply the lookup. A missing or different owner from that check denies delivery. The kit returns the number of deliveries. If the lookup or a browser sink throws, the promise rejects.
- `send(machineId, message)` requires a type declared in the module's `outgoingMessages`. Both registered daemon handlers and outgoing types must use the module's name and a dot as prefix. Check that the target machine belongs to the context owner. The kit checks the authenticated connection owner. If the root supplies `lookupMachineOwner`, the result must match that owner. A missing or mismatched destination returns `false`. If a lookup or a transport throws, the promise rejects.
- Without an owner in context, `publish` and `send` deny delivery.

## Scope

The kit supports in-process modules. Migration execution, module contract binding and production domain packages are deferred. The first remote binding must define the trust boundary between processes. It must specify how identity crosses that boundary and how each receiver authenticates it. It must also define the behavior on failure. Record these choices in an ADR and complete the rule 20 security review before shipping the binding. See [ADR 0005](../../docs/adr/0005-cut-workspaces-by-domain.md#4--the-module-interfaces) and the [constitution](../../docs/CONSTITUTION.md#3--rules).
