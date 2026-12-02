import type {
	HubEvent,
	HubListener,
	HubModule,
	ModuleContext,
} from "./hub-module.ts";
import { requireDomain } from "./require-domain.ts";

export function createLocalEvents(
	modules: readonly HubModule[],
	contextFor: (moduleName: string, ownerId: string | null) => ModuleContext,
) {
	const listeners = new Map<
		string,
		{
			moduleName: string;
			handle: HubListener["handle"];
		}[]
	>();
	for (const { name, listeners: declarations } of modules) {
		for (const { type, handle } of declarations ?? []) {
			const group = listeners.get(type) ?? [];
			group.push({ moduleName: name, handle });
			listeners.set(type, group);
		}
	}
	return async (
		publisher: string,
		ownerId: string | null,
		{ type, payload }: HubEvent,
	) => {
		requireDomain(publisher, type);
		return Promise.allSettled(
			(listeners.get(type) ?? []).map(async ({ moduleName, handle }) => {
				await handle(payload, contextFor(moduleName, ownerId));
			}),
		);
	};
}
