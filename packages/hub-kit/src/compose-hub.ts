import { createBrowserLive } from "./browser-live.ts";
import { createDaemons } from "./daemon.ts";
import { createHttpHandler, type RegisteredRoute, routeKey } from "./http.ts";
import type {
	Authenticators,
	Hub,
	HubConfiguration,
	HubEvent,
	HubModule,
	HubRoute,
	ModuleContext,
	RouteAddress,
} from "./hub-module.ts";

import { createLocalEvents } from "./local-events.ts";

function authenticator<K extends keyof Authenticators>(
	modules: readonly HubModule[],
	kind: K,
) {
	const providers = modules
		.map((module) => module.authenticators?.[kind])
		.filter((provider) => provider !== undefined);
	const [provider] = providers;
	if (providers.length !== 1 || typeof provider !== "function") {
		throw new TypeError(`Expected exactly one ${kind} authenticator`);
	}
	return provider;
}

const forbiddenMethods = new Set(["CONNECT", "TRACE", "TRACK"]);

function registrationKey({ method, path }: RouteAddress): string {
	if (
		!/^[!#$%&'*+.^_`|~0-9A-Z-]+$/.test(method) ||
		forbiddenMethods.has(method) ||
		new Request("https://hub.invalid", { method }).method !== method
	) {
		throw new TypeError("Invalid route method");
	}
	if (
		!path.startsWith("/") ||
		new URL(`https://hub.invalid${path}`).pathname !== path
	) {
		throw new TypeError("Expected a canonical route pathname");
	}
	return routeKey(method, path);
}

function registerRoute(
	routes: Map<string, RegisteredRoute>,
	allowed: ReadonlySet<string>,
	moduleName: string,
	{ method, path, public: declaration, fetch }: HubRoute,
) {
	if (!path.startsWith("/")) {
		throw new TypeError("Expected a module-relative route starting with /");
	}
	const key = registrationKey({ method, path: `/api/${moduleName}${path}` });
	if (routes.has(key)) throw new TypeError(`Duplicate route: ${key}`);
	const isPublic = declaration === true;
	if (isPublic && !allowed.has(key)) {
		throw new TypeError(`Public route missing from allow-list: ${key}`);
	}
	if (typeof fetch !== "function")
		throw new TypeError(`Missing route adapter: ${key}`);
	routes.set(key, { moduleName, relativePath: path, isPublic, fetch });
}

function registerRoutes(
	modules: readonly HubModule[],
	publicRoutes: readonly RouteAddress[],
) {
	const allowed = new Set(publicRoutes.map(registrationKey));
	const routes = new Map<string, RegisteredRoute>();
	const moduleNames = new Set<string>();
	for (const { name, routes: declarations } of modules) {
		if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || moduleNames.has(name)) {
			throw new TypeError(`Invalid or duplicate module name: ${name}`);
		}
		moduleNames.add(name);
		for (const route of declarations ?? [])
			registerRoute(routes, allowed, name, route);
	}
	return { routes, moduleNames };
}

export function composeHub(
	modules: readonly HubModule[],
	configuration: HubConfiguration,
): Hub {
	const browser = authenticator(modules, "browser");
	const daemon = authenticator(modules, "daemon");
	const { routes, moduleNames } = registerRoutes(
		modules,
		configuration.publicRoutes,
	);
	const { checkCsrf, checkRateLimit } = configuration;
	if (typeof checkCsrf !== "function" || typeof checkRateLimit !== "function") {
		throw new TypeError("Missing browser security policy");
	}
	const { connectDaemon, sendFor } = createDaemons(
		modules,
		daemon,
		configuration.lookupMachineOwner,
		contextFor,
	);
	const { connectBrowser, publishFor } = createBrowserLive(
		browser,
		configuration.allowedBrowserOrigins,
	);
	const emit = createLocalEvents(modules, contextFor);

	function contextFor(
		moduleName: string,
		ownerId: string | null,
	): ModuleContext {
		return Object.freeze({
			ownerId,
			send: sendFor(moduleName, ownerId),
			publish: publishFor(ownerId),
			emit: (event: HubEvent) => emit(moduleName, ownerId, event),
		});
	}

	return {
		async emitInternal(publisher, event) {
			if (!moduleNames.has(publisher))
				throw new TypeError("Unknown event publisher");
			return emit(publisher, null, event);
		},
		connectBrowser,
		connectDaemon,
		fetch: createHttpHandler(
			routes,
			browser,
			checkCsrf,
			checkRateLimit,
			contextFor,
		),
	};
}
