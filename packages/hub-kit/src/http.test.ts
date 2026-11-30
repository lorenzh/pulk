import { expect, mock, test } from "bun:test";
import { composeHub, type HubContext } from "@pulk/hub-kit";

function routes() {
	const record = (request: Request, context: HubContext) =>
		Response.json({
			path: new URL(request.url).pathname,
			query: new URL(request.url).search,
			owner: context.ownerId,
		});
	const welcome = mock(record);
	const details = mock(record);
	const machines = mock(record);
	const submit = mock(record);
	const policy = mock((_request: Request) => true);
	const browser = (request: Request) =>
		request.headers.get("authorization") === "session=a"
			? { ownerId: "a" }
			: null;
	const welcomeRoute = {
		method: "GET",
		path: "/api/auth/welcome",
		public: true,
		fetch: welcome,
	};
	const hub = composeHub(
		[
			{
				name: "auth",
				authenticators: { browser },
				routes: [
					welcomeRoute,
					{ method: "GET", path: "/details", fetch: details },
					{ method: "POST", path: "/api/auth/welcome", fetch: submit },
				],
			},
			{
				name: "machines",
				authenticators: { daemon: () => null },
				routes: [{ method: "GET", path: "/api/auth/welcome", fetch: machines }],
			},
		],
		{
			publicRoutes: [
				{ method: "GET", path: "/api/auth/api/auth/welcome" },
				{ method: "GET", path: "/api/auth/details" },
			],
			checkCsrf: () => true,
			checkRateLimit: policy,
		},
	);
	return { hub, policy, welcome, welcomeRoute, details, machines, submit };
}

test("the root checks the full request and the public adapter receives its relative path", async () => {
	const { hub, policy, welcome, details, machines, submit } = routes();
	const request = new Request(
		"https://hub.test/api/auth/api/auth/welcome?lang=en",
	);
	const response = await hub.fetch(request);
	expect(await response.json()).toEqual({
		path: "/api/auth/welcome",
		query: "?lang=en",
		owner: null,
	});
	expect(policy.mock.calls[0]?.[0]).toBe(request);
	expect(welcome).toHaveBeenCalledTimes(1);
	for (const handler of [details, machines, submit])
		expect(handler).toHaveBeenCalledTimes(0);
});

test.each([
	["GET", "/api/auth/details"],
	["GET", "/api/machines/api/auth/welcome"],
	["POST", "/api/auth/api/auth/welcome"],
])("anonymous %s %s does not dispatch to any adapter", async (method, path) => {
	const { hub, welcome, details, machines, submit } = routes();
	expect(
		(await hub.fetch(new Request(`https://hub.test${path}`, { method })))
			.status,
	).toBe(401);
	for (const handler of [welcome, details, machines, submit])
		expect(handler).toHaveBeenCalledTimes(0);
});

test("the selected private adapter receives the authenticated owner", async () => {
	const { hub, welcome, details, machines, submit } = routes();
	const response = await hub.fetch(
		new Request("https://hub.test/api/auth/details?owner=b", {
			headers: { authorization: "session=a" },
		}),
	);
	expect(await response.json()).toEqual({
		path: "/details",
		query: "?owner=b",
		owner: "a",
	});
	expect(details).toHaveBeenCalledTimes(1);
	for (const handler of [welcome, machines, submit])
		expect(handler).toHaveBeenCalledTimes(0);
});

test("composition captures the association between a route declaration and its adapter", async () => {
	const { hub, welcome, welcomeRoute, details } = routes();
	welcomeRoute.fetch = details;
	welcomeRoute.path = "/details";
	await hub.fetch(new Request("https://hub.test/api/auth/api/auth/welcome"));
	expect(welcome).toHaveBeenCalledTimes(1);
	expect(details).toHaveBeenCalledTimes(0);
});

test("an unknown route reaches no adapter", async () => {
	const { hub, welcome, details, machines, submit } = routes();
	const response = await hub.fetch(
		new Request("https://hub.test/api/auth/missing"),
	);
	expect(response.status).toBe(404);
	for (const handler of [welcome, details, machines, submit])
		expect(handler).toHaveBeenCalledTimes(0);
});
