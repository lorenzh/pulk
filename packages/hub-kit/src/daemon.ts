import type {
	DaemonHandler,
	DaemonMessage,
	DaemonSend,
} from "./daemon-message.ts";
import type {
	Authenticators,
	Hub,
	HubConfiguration,
	HubModule,
	ModuleContext,
} from "./hub-module.ts";

import { requireDomain } from "./require-domain.ts";

interface Destination {
	readonly ownerId: string;
	readonly write: (message: DaemonMessage) => void | Promise<void>;
}

function registerMessages(modules: readonly HubModule[]) {
	const handlers = new Map<
		string,
		{ moduleName: string; parse: DaemonHandler["parse"] }
	>();
	const outgoing = new Map<string, ReadonlySet<string>>();
	for (const { name, messages, outgoingMessages } of modules) {
		for (const { type, parse } of messages ?? []) {
			requireDomain(name, type);
			if (handlers.has(type))
				throw new TypeError(`Duplicate daemon handler: ${type}`);
			handlers.set(type, { moduleName: name, parse });
		}
		const types = new Set(outgoingMessages);
		for (const type of types) requireDomain(name, type);
		outgoing.set(name, types);
	}
	return { handlers, outgoing };
}

export function createDaemons(
	modules: readonly HubModule[],
	authenticate: NonNullable<Authenticators["daemon"]>,
	lookupMachineOwner: HubConfiguration["lookupMachineOwner"],
	contextFor: (moduleName: string, ownerId: string | null) => ModuleContext,
) {
	const { handlers, outgoing } = registerMessages(modules);
	const destinations = new Map<string, Destination>();

	function sendFor(moduleName: string, ownerId: string | null): DaemonSend {
		const declared = outgoing.get(moduleName);
		return async (machineId, { type, payload }) => {
			if (!ownerId || !declared?.has(type)) return false;
			const destination = destinations.get(machineId);
			if (destination?.ownerId !== ownerId) return false;
			if (
				lookupMachineOwner &&
				(await lookupMachineOwner(machineId)) !== ownerId
			)
				return false;
			// Closing or replacing a connection invalidates a pending lookup.
			if (destinations.get(machineId) !== destination) return false;
			await destination.write({ type, payload });
			return true;
		};
	}

	const connectDaemon: Hub["connectDaemon"] = async (request, write) => {
		const identity = await authenticate(request);
		const machineId = identity?.machineId;
		const ownerId = identity?.ownerId;
		if (
			typeof machineId !== "string" ||
			!machineId ||
			typeof ownerId !== "string" ||
			!ownerId
		)
			return null;
		const destination = { ownerId, write };
		destinations.set(machineId, destination);
		return {
			async receive({ type, payload }) {
				if (destinations.get(machineId) !== destination) return false;
				const handler = handlers.get(type);
				if (!handler) return false;
				const handle = handler.parse(payload);
				if (!handle) return false;
				const context = contextFor(handler.moduleName, ownerId);
				await handle(Object.freeze({ ...context, machineId, ownerId }));
				return true;
			},
			close() {
				if (destinations.get(machineId) === destination)
					destinations.delete(machineId);
			},
		};
	};

	return { connectDaemon, sendFor };
}
