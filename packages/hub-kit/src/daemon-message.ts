import type { ModuleContext } from "./hub-module.ts";

export interface DaemonMessage {
	readonly type: string;
	readonly payload: unknown;
}

export type DaemonSend = (
	machineId: string,
	message: DaemonMessage,
) => Promise<boolean>;

export interface DaemonContext extends ModuleContext {
	readonly machineId: string;
	readonly ownerId: string;
}

type ParsedHandler = (context: DaemonContext) => void | Promise<void>;

export interface DaemonHandler {
	readonly type: string;
	readonly parse: (payload: unknown) => ParsedHandler | null;
}

/** Pair a domain schema's safeParse with a handler for its inferred output. */
export function daemonMessage<T>(
	type: string,
	safeParse: (
		input: unknown,
	) => { success: true; data: T } | { success: false },
	handle: (payload: T, context: DaemonContext) => void | Promise<void>,
): DaemonHandler {
	return {
		type,
		parse(input) {
			const result = safeParse(input);
			if (!result.success) return null;
			return (context) => handle(result.data, context);
		},
	};
}

export interface DaemonConnection {
	/** True when a registered handler accepted the parsed payload for dispatch. */
	readonly receive: (message: DaemonMessage) => Promise<boolean>;
	readonly close: () => void;
}
