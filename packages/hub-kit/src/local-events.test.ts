import { expect, mock, test } from "bun:test";
import {
	composeHub,
	type DaemonMessage,
	daemonMessage,
	type HubEvent,
	type ModuleContext,
} from "@pulk/hub-kit";

const origin = "https://app.test";
const payload = { ownerId: "B" };
const event = { type: "jobs.updated", payload };
const update = { type: "bots.changed", payload };
const command = { type: "bots.run", payload };
const publicRoute = { method: "GET", path: "/api/jobs/event" };

function request(token: string) {
	const req = new Request("https://hub.test/api/jobs/event", {
		headers: { authorization: token },
	});
	req.headers.set("origin", origin);
	return req;
}

test("03c local listeners inherit the event owner and send with their own declarations", async () => {
	const identities = new Map([
		["machine-a", "A"],
		["machine-b", "B"],
		["unknown", "A"],
	]);
	const owners: (string | null)[] = [];
	const writes: number[] = [];
	const sends: boolean[][] = [];
	const listener = mock(async (data: unknown, context: ModuleContext) => {
		expect(data).toEqual(payload);
		owners.push(context.ownerId);
		writes.push(await context.publish(update));
		const result: boolean[] = [];
		for (const machine of identities.keys()) {
			result.push(await context.send(machine, command));
		}
		result.push(
			await context.send("machine-a", { ...command, type: "jobs.run" }),
		);
		sends.push(result);
	});
	const unrelated = mock(() => {});
	const hub = composeHub(
		[
			{
				name: "jobs",
				outgoingMessages: ["jobs.run"],
				routes: [
					{
						method: "GET",
						path: "/event",
						public: true,
						async fetch(_request, context) {
							await context.emit(event);
							return new Response();
						},
					},
				],
				messages: [
					daemonMessage(
						"jobs.changed",
						() => ({ success: true, data: payload }),
						async (value, context) => {
							await context.emit({ type: event.type, payload: value });
						},
					),
				],
			},
			{
				name: "bots",
				outgoingMessages: [command.type],
				listeners: [
					{ type: event.type, handle: listener },
					{ type: "jobs.closed", handle: unrelated },
				],
			},
			{
				name: "auth",
				authenticators: {
					browser(req) {
						const ownerId = req.headers.get("authorization");
						return ownerId === "A" || ownerId === "B" ? { ownerId } : null;
					},
					daemon(req) {
						const machineId = req.headers.get("authorization") ?? "";
						const ownerId = identities.get(machineId);
						return ownerId ? { ownerId, machineId } : null;
					},
				},
			},
		],
		{
			checkRateLimit: () => true,
			checkCsrf: () => true,
			allowedBrowserOrigins: [origin],
			publicRoutes: [publicRoute],
			lookupMachineOwner: (id) =>
				id === "unknown" ? null : (identities.get(id) ?? null),
		},
	);
	const browserA = mock((_value: HubEvent) => {});
	const browserB = mock((_value: HubEvent) => {});
	await hub.connectBrowser(request("A"), browserA);
	await hub.connectBrowser(request("B"), browserB);
	const machineA = mock((_value: DaemonMessage) => {});
	const machineB = mock((_value: DaemonMessage) => {});
	const unknown = mock((_value: DaemonMessage) => {});
	const source = await hub.connectDaemon(request("machine-a"), machineA);
	await hub.connectDaemon(request("machine-b"), machineB);
	await hub.connectDaemon(request("unknown"), unknown);

	expect(await source?.receive({ type: "jobs.changed", payload })).toBe(true);
	expect(listener).toHaveBeenCalledTimes(1);
	expect(browserA.mock.calls).toEqual([[update]]);
	expect(machineA.mock.calls).toEqual([[command]]);
	expect(browserB).toHaveBeenCalledTimes(0);
	expect(machineB).toHaveBeenCalledTimes(0);
	expect(unknown).toHaveBeenCalledTimes(0);

	await hub.fetch(request("anonymous"));
	expect(listener).toHaveBeenCalledTimes(2);
	expect(browserA).toHaveBeenCalledTimes(1);
	expect(machineA).toHaveBeenCalledTimes(1);
	expect(browserB).toHaveBeenCalledTimes(0);
	expect(machineB).toHaveBeenCalledTimes(0);
	expect(unknown).toHaveBeenCalledTimes(0);

	await hub.fetch(request("B"));
	expect(owners).toEqual(["A", null, "B"]);
	expect(writes).toEqual([1, 0, 1]);
	expect(sends).toEqual([
		[true, false, false, false],
		[false, false, false, false],
		[false, true, false, false],
	]);
	expect(browserA).toHaveBeenCalledTimes(1);
	expect(machineA).toHaveBeenCalledTimes(1);
	expect(browserB.mock.calls).toEqual([[update]]);
	expect(machineB.mock.calls).toEqual([[command]]);
	expect(unknown).toHaveBeenCalledTimes(0);
	expect(unrelated).toHaveBeenCalledTimes(0);
});

test("03c emission requires the publisher's domain prefix before invoking a listener", async () => {
	const listener = mock(() => {});
	const hub = composeHub(
		[
			{
				name: "job",
				authenticators: {
					browser: () => ({ ownerId: "A" }),
					daemon: () => null,
				},
				routes: [
					{
						method: "GET",
						path: "/emit",
						async fetch(_request, context) {
							await context.emit(event);
							return new Response();
						},
					},
				],
			},
			{ name: "bots", listeners: [{ type: event.type, handle: listener }] },
		],
		{ publicRoutes: [], checkCsrf: () => true, checkRateLimit: () => true },
	);
	await expect(
		hub.fetch(new Request("https://hub.test/api/job/emit")),
	).rejects.toThrow(/domain/i);
	expect(listener).toHaveBeenCalledTimes(0);
});

test("a failed local listener leaves the publisher's response and other listeners intact", async () => {
	const error = new Error("Listener unavailable");
	const observe = mock((_payload: unknown) => {});
	const hub = composeHub(
		[
			{
				name: "jobs",
				authenticators: {
					browser: () => ({ ownerId: "A" }),
					daemon: () => null,
				},
				routes: [
					{
						method: "GET",
						path: "/event",
						async fetch(_request, context) {
							const results = await context.emit(event);
							expect(results).toEqual([
								{ status: "rejected", reason: error },
								{ status: "fulfilled", value: undefined },
							]);
							return new Response("published");
						},
					},
				],
			},
			{
				name: "one",
				listeners: [
					{
						type: event.type,
						handle() {
							throw error;
						},
					},
				],
			},
			{ name: "two", listeners: [{ type: event.type, handle: observe }] },
		],
		{ publicRoutes: [], checkCsrf: () => true, checkRateLimit: () => true },
	);
	expect(await (await hub.fetch(request("A"))).text()).toBe("published");
	expect(observe).toHaveBeenCalledTimes(1);
});
