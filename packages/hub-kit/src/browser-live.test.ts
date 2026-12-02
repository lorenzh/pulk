import { expect, mock, test } from "bun:test";
import {
	composeHub,
	type Hub,
	type HubConfiguration,
	type HubEvent,
	type RouteContext,
} from "@pulk/hub-kit";

const origin = "https://app.test";
const update = { type: "bots.changed", payload: { ownerId: "B" } };

function upgradeRequest(token: string, browserOrigin: string | null = origin) {
	const req = new Request("https://hub.test/live", {
		headers: { authorization: token },
	});
	// The DOM test preload strips Origin during construction of a client Request.
	if (browserOrigin !== null) req.headers.set("origin", browserOrigin);
	return req;
}

function publishRequest(token: string) {
	return new Request("https://hub.test/api/bots/publish", {
		method: "POST",
		headers: { authorization: token },
	});
}

function fixture(
	publish: (context: RouteContext) => Promise<number>,
	config: Partial<HubConfiguration> = {},
) {
	const browser = mock(async (req: Request) => {
		const token = req.headers.get("authorization");
		if (token === "error") throw new Error("Session store unavailable");
		if (token === "empty") return { ownerId: "" };
		return token === "A" || token === "B" ? { ownerId: token } : null;
	});
	const hub = composeHub(
		[
			{
				name: "bots",
				routes: [
					{
						method: "POST",
						path: "/publish",
						fetch: async (_req, context) =>
							new Response(String(await publish(context))),
					},
				],
			},
			{ name: "auth", authenticators: { browser, daemon: () => null } },
		],
		{
			publicRoutes: [],
			checkCsrf: () => true,
			checkRateLimit: () => true,
			allowedBrowserOrigins: [origin],
			...config,
		},
	);
	return { hub, browser };
}

async function connect(hub: Hub, token: string) {
	const write = mock((_update: HubEvent) => {});
	const connection = await hub.connectBrowser(upgradeRequest(token), write);
	if (!connection) throw new Error("Expected an authenticated connection");
	return { write, connection };
}

test("03a each browser upgrade requires an allowed origin and a verified owner", async () => {
	const { hub, browser } = fixture((context) => context.publish(update));
	const denied = mock((_update: HubEvent) => {});
	for (const browserOrigin of [null, "https://elsewhere.test", "null"]) {
		expect(
			await hub.connectBrowser(upgradeRequest("A", browserOrigin), denied),
		).toBeNull();
	}
	for (const token of ["invalid", "empty"]) {
		const upgrade = upgradeRequest(token);
		expect(await hub.connectBrowser(upgrade, denied)).toBeNull();
		expect(browser).toHaveBeenCalledWith(upgrade);
	}
	await expect(
		hub.connectBrowser(upgradeRequest("error"), denied),
	).rejects.toThrow("Session store unavailable");

	const a1 = await connect(hub, "A");
	const a2 = await connect(hub, "A");
	const b = await connect(hub, "B");
	expect("receive" in a1.connection).toBe(false);
	expect(await (await hub.fetch(publishRequest("A"))).text()).toBe("2");
	expect(a1.write.mock.calls).toEqual([[update]]);
	expect(a2.write.mock.calls).toEqual([[update]]);
	expect(b.write).toHaveBeenCalledTimes(0);
	expect(denied).toHaveBeenCalledTimes(0);

	a1.connection.close();
	a1.connection.close();
	expect(await (await hub.fetch(publishRequest("A"))).text()).toBe("1");
	expect(a1.write).toHaveBeenCalledTimes(1);
	expect(a2.write).toHaveBeenCalledTimes(2);
	expect(b.write).toHaveBeenCalledTimes(0);
	expect(denied).toHaveBeenCalledTimes(0);
});

test("03a browser sessions are distinct even when they share a transport callback", async () => {
	const { hub } = fixture((context) => context.publish(update));
	const write = mock((_update: HubEvent) => {});
	const first = await hub.connectBrowser(upgradeRequest("A"), write);
	const second = await hub.connectBrowser(upgradeRequest("A"), write);
	expect(first).toBeTruthy();
	expect(second).toBeTruthy();
	await hub.fetch(publishRequest("A"));
	expect(write).toHaveBeenCalledTimes(2);
	first?.close();
	await hub.fetch(publishRequest("A"));
	expect(write).toHaveBeenCalledTimes(3);
});

test("03a a failed sink surfaces its error while the owner's other sinks receive the update", async () => {
	const { hub } = fixture((context) => context.publish(update));
	await hub.connectBrowser(upgradeRequest("A"), () => {
		throw new Error("Connection failed");
	});
	const healthy = await connect(hub, "A");
	await expect(hub.fetch(publishRequest("A"))).rejects.toThrow(
		"Connection failed",
	);
	expect(healthy.write.mock.calls).toEqual([[update]]);
});

test("03b the domain's resource owner lookup must agree with the publication context", async () => {
	const resources = new Map([
		["bot-a", "A"],
		["bot-b", "B"],
	]);
	let id = "missing";
	const lookup = mock(async () => {
		if (id === "failed") throw new Error("Resource store unavailable");
		return resources.get(id) ?? null;
	});
	const { hub } = fixture((context) => context.publish(update, lookup));
	const a = await connect(hub, "A");
	const b = await connect(hub, "B");
	for (const resource of ["missing", "bot-b"]) {
		id = resource;
		expect(await (await hub.fetch(publishRequest("A"))).text()).toBe("0");
	}
	id = "failed";
	await expect(hub.fetch(publishRequest("A"))).rejects.toThrow(
		"Resource store unavailable",
	);
	expect(a.write).toHaveBeenCalledTimes(0);
	expect(b.write).toHaveBeenCalledTimes(0);
	id = "bot-a";
	expect(await (await hub.fetch(publishRequest("A"))).text()).toBe("1");
	expect(a.write.mock.calls).toEqual([[update]]);
	expect(b.write).toHaveBeenCalledTimes(0);
	expect(lookup).toHaveBeenCalledTimes(4);
});

test("03b a connection closed during ownership verification receives no pending update", async () => {
	const started = Promise.withResolvers<void>();
	const gate = Promise.withResolvers<string>();
	const { hub } = fixture((context) =>
		context.publish(update, () => {
			started.resolve();
			return gate.promise;
		}),
	);
	const a = await connect(hub, "A");
	const pending = hub.fetch(publishRequest("A"));
	await started.promise;
	a.connection.close();
	gate.resolve("A");
	expect(await (await pending).text()).toBe("0");
	expect(a.write).toHaveBeenCalledTimes(0);
});
