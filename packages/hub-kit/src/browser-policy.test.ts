import { expect, mock, test } from "bun:test";
import { composeHub } from "@pulk/hub-kit";

const publicRoutes = [
	{ method: "POST", path: "/api/auth/sign-in" },
	{ method: "POST", path: "/api/machines/pair" },
];

function fixture(csrf: boolean | null, rate: boolean) {
	const handler = mock(
		async (request: Request) => new Response(await request.text()),
	);
	const checkCsrf = mock(async (_request: Request) => csrf);
	const checkRateLimit = mock((_request: Request) => rate);
	const hub = composeHub(
		[
			{
				name: "auth",
				authenticators: {
					browser: (request) =>
						request.headers.has("authorization") ? { ownerId: "a" } : null,
				},
				routes: [
					{ method: "POST", path: "/sign-in", public: true, fetch: handler },
					{ method: "PATCH", path: "/profile", fetch: handler },
				],
			},
			{
				name: "machines",
				authenticators: { daemon: () => null },
				routes: [
					{ method: "POST", path: "/pair", public: true, fetch: handler },
				],
			},
		],
		{ publicRoutes, checkCsrf, checkRateLimit },
	);
	return { hub, handler, checkCsrf, checkRateLimit };
}

test.each([true, false])(
	"private state change requires CSRF permission (%s)",
	async (permitted) => {
		const { hub, handler, checkCsrf } = fixture(permitted, true);
		const request = new Request("https://hub.test/api/auth/profile", {
			method: "PATCH",
			headers: { authorization: "session=a" },
			body: "profile",
		});
		const response = await hub.fetch(request);
		expect(checkCsrf.mock.calls[0]?.[0]).toBe(request);
		expect(response.status).toBe(permitted ? 200 : 403);
		expect(handler).toHaveBeenCalledTimes(permitted ? 1 : 0);
		if (permitted) expect(await response.text()).toBe("profile");
	},
);

test("an anonymous state change without established CSRF permission reaches no adapter", async () => {
	const { hub, handler, checkCsrf } = fixture(null, true);
	const request = new Request("https://hub.test/api/auth/sign-in", {
		method: "POST",
	});
	expect((await hub.fetch(request)).status).toBe(403);
	expect(checkCsrf.mock.calls[0]?.[0]).toBe(request);
	expect(handler).toHaveBeenCalledTimes(0);
});

for (const { method, path } of publicRoutes) {
	test.each([true, false])(
		`${method} ${path} uses the root rate-limit decision (%s)`,
		async (permitted) => {
			const { hub, handler, checkRateLimit } = fixture(true, permitted);
			const request = new Request(`https://hub.test${path}`, {
				method,
				body: "form",
			});
			const response = await hub.fetch(request);
			expect(checkRateLimit.mock.calls[0]?.[0]).toBe(request);
			expect(response.status).toBe(permitted ? 200 : 429);
			expect(handler).toHaveBeenCalledTimes(permitted ? 1 : 0);
			if (permitted) expect(await response.text()).toBe("form");
		},
	);
}

test("a failed CSRF check stops dispatch", async () => {
	const { hub, checkCsrf, handler } = fixture(true, true);
	checkCsrf.mockImplementation(() => {
		throw new Error("CSRF policy unavailable");
	});
	await expect(
		hub.fetch(
			new Request("https://hub.test/api/auth/sign-in", { method: "POST" }),
		),
	).rejects.toThrow("CSRF policy unavailable");
	expect(handler).toHaveBeenCalledTimes(0);
});

test("a CSRF policy can inspect the form and preserve it for the route", async () => {
	const { hub, checkCsrf } = fixture(true, true);
	checkCsrf.mockImplementation(async (request) => {
		const form = await request.clone().formData();
		return form.get("csrf") === "fixture";
	});
	const fields = new URLSearchParams({ csrf: "fixture", name: "example" });
	const response = await hub.fetch(
		new Request("https://hub.test/api/auth/sign-in", {
			method: "POST",
			body: fields,
		}),
	);
	expect(response.status).toBe(200);
	expect(await response.text()).toBe(fields.toString());
});
