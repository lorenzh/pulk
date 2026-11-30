import { expect, mock, test } from "bun:test";
import { composeHub, type HubModule } from "@pulk/hub-kit";

function providers() {
	const browser = mock(() => ({ ownerId: "owner-a" }));
	const daemon = mock(() => ({ machineId: "machine-a", ownerId: "owner-a" }));
	const fetch = mock(() => new Response("private"));
	const check = mock(() => true);
	const web: HubModule = {
		name: "auth",
		authenticators: { browser },
		routes: [{ method: "GET", path: "/session", fetch }],
	};
	const machines: HubModule = { name: "machines", authenticators: { daemon } };
	const configuration = {
		publicRoutes: [],
		checkCsrf: check,
		checkRateLimit: check,
	};
	return { browser, daemon, fetch, check, web, machines, configuration };
}

test.each([
	["missing browser", 0, 1, /browser/i],
	["duplicate browser", 2, 1, /browser/i],
	["missing daemon", 1, 0, /daemon/i],
	["duplicate daemon", 1, 2, /daemon/i],
	["duplicate module name", 1, 1, /module name/i],
] as const)(
	"%s prevents startup before any callback",
	(name, browserCount, daemonCount, error) => {
		const { web, machines, browser, daemon, fetch, check, configuration } =
			providers();
		const modules: HubModule[] = [];
		if (browserCount) modules.push(web);
		if (daemonCount) modules.push(machines);
		if (browserCount === 2) modules.push({ ...web, name: "late" });
		if (daemonCount === 2) modules.push({ ...machines, name: "late" });
		if (name === "duplicate module name") modules.push({ name: "auth" });
		expect(() => composeHub(modules, configuration)).toThrow(error);
		for (const callback of [browser, daemon, fetch, check])
			expect(callback).toHaveBeenCalledTimes(0);
	},
);

test("one authenticator of each kind admits an authenticated request", async () => {
	const { web, machines, browser, daemon, fetch, configuration } = providers();
	const hub = composeHub([web, machines], configuration);
	const request = new Request("https://hub.test/api/auth/session");
	expect(await (await hub.fetch(request)).text()).toBe("private");
	expect(browser).toHaveBeenCalledWith(request);
	expect(daemon).toHaveBeenCalledTimes(0);
	expect(fetch).toHaveBeenCalledTimes(1);
});

test.each([
	["GET", "/api/machines/welcome"],
	["POST", "/api/auth/welcome"],
])(
	"rejects a public declaration absent from the allow-list (%s %s)",
	(method, path) => {
		const { web, machines, browser, daemon, fetch, check, configuration } =
			providers();
		const routes = [{ method: "GET", path: "/welcome", public: true, fetch }];
		expect(() =>
			composeHub([machines, { ...web, routes }], {
				...configuration,
				publicRoutes: [{ method, path }],
			}),
		).toThrow(/public/i);
		for (const callback of [browser, daemon, fetch, check])
			expect(callback).toHaveBeenCalledTimes(0);
	},
);

test("duplicate routes cannot replace an earlier adapter", () => {
	const { web, machines, fetch, configuration } = providers();
	const route = { method: "GET", path: "/session", fetch };
	expect(() =>
		composeHub([machines, { ...web, routes: [route, route] }], configuration),
	).toThrow(/duplicate route/i);
	expect(fetch).toHaveBeenCalledTimes(0);
});

test.each([
	["get", "module"],
	["pOsT", "allow-list"],
	["TRACK", "module"],
])("rejects an unusable method %s in the %s at startup", (method, source) => {
	const { web, machines, browser, daemon, fetch, check, configuration } =
		providers();
	const routes = [
		{ method: source === "module" ? method : "POST", path: "/session", fetch },
	];
	const publicRoutes =
		source === "allow-list" ? [{ method, path: "/api/auth/session" }] : [];
	expect(() =>
		composeHub([machines, { ...web, routes }], {
			...configuration,
			publicRoutes,
		}),
	).toThrow(/method/i);
	for (const callback of [browser, daemon, fetch, check])
		expect(callback).toHaveBeenCalledTimes(0);
});

test("an authenticated identity with an empty owner cannot reach a private route", async () => {
	const { web, machines, browser, fetch, configuration } = providers();
	browser.mockReturnValue({ ownerId: "" });
	const hub = composeHub([web, machines], configuration);
	const response = await hub.fetch(
		new Request("https://hub.test/api/auth/session"),
	);
	expect(response.status).toBe(401);
	expect(browser).toHaveBeenCalledTimes(1);
	expect(fetch).toHaveBeenCalledTimes(0);
});
