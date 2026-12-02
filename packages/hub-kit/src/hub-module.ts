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
	/** An ownerless invocation carries no delivery authority. */
	readonly ownerId: string | null;
}

export interface HubEvent {
	readonly type: string;
	readonly payload: unknown;
}

export interface ModuleContext extends HubContext {
	/** Deliver only to this owner. An optional domain lookup must confirm that owner. */
	readonly publish: (
		update: HubEvent,
		lookupOwner?: () => Result<string | null>,
	) => Promise<number>;
	/** Dispatch within the module's namespace. Each listener reports its own outcome. */
	readonly emit: (
		event: HubEvent,
	) => Promise<readonly PromiseSettledResult<void>[]>;
	readonly send: DaemonSend;
}

export type RouteContext = ModuleContext;

export interface HubListener {
	readonly type: string;
	readonly handle: (payload: unknown, context: ModuleContext) => Result<void>;
}

export interface BrowserConnection {
	readonly close: () => void;
}

export interface Authenticators {
	/** Read any HTTP body from request.clone() to preserve it for the route. */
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
	readonly listeners?: readonly HubListener[];
	readonly messages?: readonly DaemonHandler[];
	readonly outgoingMessages?: readonly string[];
}

export interface HubConfiguration {
	/** Exact browser origins permitted for live upgrades. Omission denies admission. */
	readonly allowedBrowserOrigins?: readonly string[];
	/** When supplied, this evidence must agree with the authenticated destination. */
	readonly lookupMachineOwner?: (machineId: string) => Result<string | null>;
	/** Exact method and full mounted pathname for each allowed public route. */
	readonly publicRoutes: readonly RouteAddress[];
	/** Called with the original request before authentication on each matched route. Read the body from a clone. */
	readonly checkRateLimit: (request: Request) => Result<boolean | null>;
	/** Called on state-changing requests, including anonymous public requests. Read the body from a clone. */
	readonly checkCsrf: (
		request: Request,
		context: HubContext,
	) => Result<boolean | null>;
}

export interface Hub {
	/** Dispatch an ownerless internal event in a registered publisher's namespace. */
	readonly emitInternal: (
		publisher: string,
		event: HubEvent,
	) => ReturnType<ModuleContext["emit"]>;
	readonly connectBrowser: (
		request: Request,
		write: (update: HubEvent) => Result<void>,
	) => Promise<BrowserConnection | null>;
	readonly connectDaemon: (
		request: Request,
		write: (message: DaemonMessage) => Result<void>,
	) => Promise<DaemonConnection | null>;
	readonly fetch: (request: Request) => Promise<Response>;
}
