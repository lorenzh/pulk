import { expect, mock, test } from "bun:test";
import type {
	DaemonContext,
	DaemonIdentity,
	DaemonMessage,
	Hub,
	HubConfiguration,
	HubModule,
} from "@pulk/hub-kit";
import * as kit from "@pulk/hub-kit";

const { composeHub, daemonMessage } = kit;

const identities = new Map<string, DaemonIdentity>([
	["source", { machineId: "source", ownerId: "A" }],
	["target", { machineId: "target", ownerId: "A" }],
	["other", { machineId: "other", ownerId: "B" }],
]);

function fixture(
	modules: HubModule[],
	overrides: Partial<HubConfiguration> = {},
) {
	const daemon = mock(
		(request: Request) =>
			identities.get(request.headers.get("authorization") ?? "") ?? null,
	);
	const browser = mock((request: Request) =>
		request.headers.has("authorization") ? { ownerId: "A" } : null,
	);
	const hub = composeHub(
		[{ name: "auth", authenticators: { browser, daemon } }, ...modules],
		{
			publicRoutes: [],
			checkCsrf: () => true,
			checkRateLimit: () => true,
			...overrides,
		},
	);
	return { hub, daemon, browser };
}

function request(token: string) {
	return new Request("https://hub.test", { headers: { authorization: token } });
}

async function connect(
	hub: Hub,
	token: string,
	write = mock((_message: DaemonMessage) => {}),
) {
	const connection = await hub.connectDaemon(request(token), write);
	if (!connection) throw new Error("Expected an authenticated connection");
	return connection;
}

function parseText(input: unknown) {
	return typeof input === "string"
		? { success: true as const, data: input.trim() }
		: { success: false as const };
}

test.each([
	["bots-extra.state", "bots.stop", false, /domain/i],
	["bots.state", "bots-extra.stop", false, /domain/i],
	["bots.state", "bots.stop", true, /duplicate/i],
] as const)(
	"02a validates %s and %s at startup (duplicate=%s)",
	(type, outgoing, duplicate, error) => {
		const handle = mock(() => {});
		const message = daemonMessage(type, parseText, handle);
		expect(() =>
			fixture([
				{
					name: "bots",
					messages: duplicate ? [message, message] : [message],
					outgoingMessages: [outgoing],
				},
			]),
		).toThrow(error);
		expect(handle).toHaveBeenCalledTimes(0);
	},
);

test("02a dispatches parsed payload only to the registered handler", async () => {
	const effect = mock((_value: string) => {});
	const handle = mock((value: string) => effect(value));
	const unused = mock(() => {});
	const { hub } = fixture([
		{
			name: "bots",
			messages: [
				daemonMessage("bots.state", parseText, handle),
				daemonMessage("bots.start", parseText, unused),
			],
		},
	]);
	const connection = await connect(hub, "source");
	for (const message of [
		{ type: "bots.unknown", payload: "value" },
		{ type: "bots.state", payload: 0 },
	]) {
		expect(await connection.receive(message)).toBe(false);
		expect(handle).toHaveBeenCalledTimes(0);
		expect(effect).toHaveBeenCalledTimes(0);
	}
	expect(
		await connection.receive({ type: "bots.state", payload: " value " }),
	).toBe(true);
	expect(handle).toHaveBeenCalledTimes(1);
	expect(effect.mock.calls).toEqual([["value"]]);
	expect(unused).toHaveBeenCalledTimes(0);
});

test("02b admits only an authenticated daemon", async () => {
	const { hub, daemon, browser } = fixture([]);
	const invalid = request("invalid");
	const write = mock(() => {});
	expect(await hub.connectDaemon(invalid, write)).toBeNull();
	expect(daemon).toHaveBeenCalledWith(invalid);
	await connect(hub, "source");
	expect(daemon).toHaveBeenCalledTimes(2);
	expect(browser).toHaveBeenCalledTimes(0);
	expect(write).toHaveBeenCalledTimes(0);
});

function parseReference(value: unknown) {
	if (
		typeof value !== "object" ||
		!value ||
		!("ref" in value) ||
		typeof value.ref !== "string"
	) {
		return { success: false as const };
	}
	return {
		success: true as const,
		data: {
			ref: value.ref,
			...("ownerId" in value && { ownerId: value.ownerId }),
			...("machineId" in value && { machineId: value.machineId }),
		},
	};
}

for (const domain of ["bots", "conversations"]) {
	test(`02b ${domain} effects require matching owner and machine`, async () => {
		const rows = new Map([
			["match", { machineId: "source", ownerId: "A" }],
			["wrong-machine", { machineId: "target", ownerId: "A" }],
			["wrong-owner", { machineId: "source", ownerId: "B" }],
		]);
		const lookup = mock(async (id: string) => {
			if (id === "failed") throw new Error("Resource lookup unavailable");
			return rows.get(id);
		});
		const effect = mock((_id: string) => {});
		const type = `${domain}.changed`;
		const message = daemonMessage(
			type,
			parseReference,
			async (payload, context) => {
				expect(context.machineId).toBe("source");
				expect(context.ownerId).toBe("A");
				expect(payload.machineId).toBe("target");
				expect(payload.ownerId).toBe("B");
				const resource = await lookup(payload.ref);
				if (
					resource?.machineId === context.machineId &&
					resource.ownerId === context.ownerId
				)
					effect(payload.ref);
			},
		);
		const { hub } = fixture([{ name: domain, messages: [message] }]);
		const source = await connect(hub, "source");
		const receive = (ref: string) =>
			source.receive({
				type,
				payload: { ref, machineId: "target", ownerId: "B" },
			});
		for (const ref of ["wrong-machine", "wrong-owner", "missing"])
			await receive(ref);
		await expect(receive("failed")).rejects.toThrow(
			"Resource lookup unavailable",
		);
		expect(effect).toHaveBeenCalledTimes(0);
		await receive("match");
		expect(effect.mock.calls).toEqual([["match"]]);
		expect(lookup).toHaveBeenCalledTimes(5);
	});
}

const stop = { type: "bots.stop", payload: "stop" };

function sender(send: (context: DaemonContext) => Promise<void>): HubModule {
	return {
		name: "bots",
		outgoingMessages: ["bots.stop"],
		messages: [
			daemonMessage("bots.command", parseText, (_value, context) =>
				send(context),
			),
		],
	};
}

const command = { type: "bots.command", payload: "send" };

test("02a only a declared own-domain type reaches the transport", async () => {
	const results: boolean[] = [];
	const { hub } = fixture([
		sender(async ({ send }) => {
			for (const type of [
				"machines.stop",
				"bots-extra.stop",
				"bots.undeclared",
				"bots.stop",
			]) {
				results.push(await send("target", { ...stop, type }));
			}
		}),
	]);
	const write = mock((_message: DaemonMessage) => {});
	await connect(hub, "target", write);
	await (await connect(hub, "source")).receive(command);
	expect(results).toEqual([false, false, false, true]);
	expect(write.mock.calls).toEqual([[stop]]);
});

test("02c checks ownership evidence, authenticated destination and connection lifetime", async () => {
	let target = "target";
	let evidence: string | null = "A";
	const lookupMachineOwner = mock(async () => {
		if (evidence === "failure") throw new Error("Machine lookup unavailable");
		return evidence;
	});
	const results: boolean[] = [];
	const { hub } = fixture(
		[
			sender(async ({ send }) => {
				results.push(await send(target, stop));
			}),
		],
		{ lookupMachineOwner },
	);
	const source = await connect(hub, "source");
	const write = mock((_message: DaemonMessage) => {});
	const otherWrite = mock((_message: DaemonMessage) => {});
	const destination = await connect(hub, "target", write);
	await connect(hub, "other", otherWrite);
	target = "other";
	await source.receive(command);
	target = "target";
	for (const owner of ["B", null]) {
		evidence = owner;
		await source.receive(command);
	}
	evidence = "failure";
	await expect(source.receive(command)).rejects.toThrow(
		"Machine lookup unavailable",
	);
	expect(write).toHaveBeenCalledTimes(0);
	expect(otherWrite).toHaveBeenCalledTimes(0);
	evidence = "A";
	await source.receive(command);
	expect(write.mock.calls).toEqual([[stop]]);
	destination.close();
	await source.receive(command);
	expect(results).toEqual([false, false, false, true, false]);
	expect(write).toHaveBeenCalledTimes(1);
});

test("02c a replacement connection cannot inherit pending writes and a stale close cannot remove it", async () => {
	const gate = Promise.withResolvers<string>();
	const results: boolean[] = [];
	const { hub } = fixture(
		[
			sender(async ({ send }) => {
				results.push(await send("target", stop));
			}),
		],
		{ lookupMachineOwner: () => gate.promise },
	);
	const source = await connect(hub, "source");
	const oldWrite = mock((_message: DaemonMessage) => {});
	const destination = await connect(hub, "target", oldWrite);
	const pending = source.receive(command);
	const newWrite = mock((_message: DaemonMessage) => {});
	await connect(hub, "target", newWrite);
	destination.close();
	gate.resolve("A");
	await pending;
	expect(results).toEqual([false]);
	expect(await destination.receive(command)).toBe(false);
	await source.receive(command);
	expect(oldWrite).toHaveBeenCalledTimes(0);
	expect(newWrite.mock.calls).toEqual([[stop]]);
});

test("02c a route sends only in its module and authenticated owner context", async () => {
	const results: boolean[] = [];
	const { hub } = fixture(
		[
			{
				name: "bots",
				outgoingMessages: ["bots.stop"],
				routes: [
					{
						method: "POST",
						path: "/command",
						public: true,
						async fetch(_request, context) {
							results.push(await context.send("target", stop));
							return new Response();
						},
					},
				],
			},
		],
		{ publicRoutes: [{ method: "POST", path: "/api/bots/command" }] },
	);
	const write = mock((_message: DaemonMessage) => {});
	await connect(hub, "target", write);
	const url = "https://hub.test/api/bots/command";
	await hub.fetch(new Request(url, { method: "POST" }));
	expect(write).toHaveBeenCalledTimes(0);
	await hub.fetch(
		new Request(url, { method: "POST", headers: { authorization: "session" } }),
	);
	expect(results).toEqual([false, true]);
	expect(write.mock.calls).toEqual([[stop]]);
});
