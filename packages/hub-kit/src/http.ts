import type { DaemonSend } from "./daemon-message.ts";
import type {
	Authenticators,
	Hub,
	HubConfiguration,
	HubRoute,
} from "./hub-module.ts";

export interface RegisteredRoute {
	readonly moduleName: string;
	readonly relativePath: string;
	readonly isPublic: boolean;
	readonly fetch: HubRoute["fetch"];
}

const safeMethods = new Set(["GET", "HEAD", "OPTIONS"]);

export function routeKey(method: string, path: string): string {
	return `${method} ${path}`;
}

export function createHttpHandler(
	routes: ReadonlyMap<string, RegisteredRoute>,
	authenticate: NonNullable<Authenticators["browser"]>,
	checkCsrf: HubConfiguration["checkCsrf"],
	checkRateLimit: HubConfiguration["checkRateLimit"],
	sendFor: (moduleName: string, ownerId: string | null) => DaemonSend,
): Hub["fetch"] {
	return async (request) => {
		const url = new URL(request.url);
		const route = routes.get(routeKey(request.method, url.pathname));
		if (!route) return new Response(null, { status: 404 });
		if ((await checkRateLimit(request)) !== true)
			return new Response(null, { status: 429 });

		const identity = await authenticate(request);
		const ownerId = identity?.ownerId;
		const context = Object.freeze({
			ownerId:
				typeof ownerId === "string" && ownerId.length > 0 ? ownerId : null,
		});
		if (!route.isPublic && context.ownerId === null)
			return new Response(null, { status: 401 });
		if (
			!safeMethods.has(request.method) &&
			(await checkCsrf(request, context)) !== true
		) {
			return new Response(null, { status: 403 });
		}

		const { relativePath, fetch } = route;
		url.pathname = relativePath;
		const send = sendFor(route.moduleName, context.ownerId);
		return fetch(
			new Request(url, request),
			Object.freeze({ ...context, send }),
		);
	};
}
