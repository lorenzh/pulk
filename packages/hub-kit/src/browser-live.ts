import type {
	Authenticators,
	Hub,
	HubConfiguration,
	HubEvent,
	ModuleContext,
} from "./hub-module.ts";

type BrowserSink = Parameters<Hub["connectBrowser"]>[1];

export function createBrowserLive(
	authenticate: NonNullable<Authenticators["browser"]>,
	origins: HubConfiguration["allowedBrowserOrigins"],
) {
	const allowed = new Set(origins);
	const sessions = new Map<string, Set<{ write: BrowserSink }>>();

	const connectBrowser: Hub["connectBrowser"] = async (request, write) => {
		const origin = request.headers.get("origin");
		if (!origin || origin === "null" || !allowed.has(origin)) return null;
		const ownerId = (await authenticate(request))?.ownerId;
		if (typeof ownerId !== "string" || !ownerId) return null;

		const group = sessions.get(ownerId) ?? new Set<{ write: BrowserSink }>();
		const session = { write };
		group.add(session);
		sessions.set(ownerId, group);
		return {
			close() {
				if (group.delete(session) && group.size === 0) sessions.delete(ownerId);
			},
		};
	};

	function publishFor(ownerId: string | null): ModuleContext["publish"] {
		return async (update: HubEvent, lookupOwner) => {
			if (!ownerId || (lookupOwner && (await lookupOwner()) !== ownerId))
				return 0;
			const group = sessions.get(ownerId);
			if (!group) return 0;
			// A sink can close another connection synchronously while handling the update.
			const deliveries = await Promise.all(
				[...group].map(async (session) => {
					if (!group.has(session)) return 0;
					await session.write(update);
					return 1;
				}),
			);
			return deliveries.filter(Boolean).length;
		};
	}

	return { connectBrowser, publishFor };
}
