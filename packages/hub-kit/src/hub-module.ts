import type {
	DaemonConnection,
	DaemonHandler,
	DaemonMessage,
	DaemonSend,
} from "./daemon-message.ts";

type Result<T> = T | Promise<T>;

export interface BrowserIdentity {
	readonly ownerId: string;
}

export interface DaemonIdentity extends BrowserIdentity {
	readonly machineId: string;
}

export interface HubContext {
	/** A public route can receive an anonymous request. */
	readonly ownerId: string | null;
}

export interface RouteContext extends HubContext {
	readonly send: DaemonSend;
}

export interface Authenticators {
	readonly browser?: (request: Request) => Result<BrowserIdentity | null>;
	readonly daemon?: (request: Request) => Result<DaemonIdentity | null>;
}

export interface RouteAddress {
	/**
	 * Use an uppercase HTTP token that the runtime's Request preserves exactly.
	 * Fetch forbids CONNECT, TRACE and TRACK.
	 */
	readonly method: string;
	readonly path: string;
}

/** The route path is relative to /api/<module> and starts with a slash. */
export interface HubRoute extends RouteAddress {
	readonly public?: boolean;
	readonly fetch: (request: Request, context: RouteContext) => Result<Response>;
}

export interface HubModule {
	readonly name: string;
	readonly authenticators?: Authenticators;
	readonly routes?: readonly HubRoute[];
	readonly messages?: readonly DaemonHandler[];
	readonly outgoingMessages?: readonly string[];
}

export interface HubConfiguration {
	/** When supplied, this evidence must agree with the authenticated destination. */
	readonly lookupMachineOwner?: (machineId: string) => Result<string | null>;
	/** Exact method and full mounted pathname for each allowed public route. */
	readonly publicRoutes: readonly RouteAddress[];
	/** Called with the original request before authentication on each matched route. */
	readonly checkRateLimit: (request: Request) => Result<boolean | null>;
	/** Called on state-changing requests, including anonymous public requests. */
	readonly checkCsrf: (
		request: Request,
		context: HubContext,
	) => Result<boolean | null>;
}

export interface Hub {
	readonly connectDaemon: (
		request: Request,
		write: (message: DaemonMessage) => Result<void>,
	) => Promise<DaemonConnection | null>;
	readonly fetch: (request: Request) => Promise<Response>;
}
