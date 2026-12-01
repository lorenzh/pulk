import { frameUrl } from "./page.ts";

/** What the shell tells its frame: the selection to show, or to take the keyboard focus. */
export type ShellMessage = { kind: "select"; hash: string } | { kind: "focus" };

/**
 * What the frame tells its shell: it is `ready` to receive a selection, it has `shown` one, F6
 * was pressed inside it, or the user `entered` it with the pointer.
 */
export type FrameMessage = { kind: "ready" | "shown" | "f6" | "entered" };

/** One side of the connection between shell and frame: it sends `Out` and receives `In`. */
export type Port<In, Out> = {
	send: (message: Out) => void;
	/** Calls `handler` with every accepted message; returns the function that stops it. */
	listen: (handler: (message: In) => void) => () => void;
};

/** Opens the frame of the shell at `hash` and returns the shell's side of its connection. */
export type Connect = (
	iframe: HTMLIFrameElement,
	hash: string,
) => Port<FrameMessage, ShellMessage>;

/** The peer a side accepts messages from: its window and the page's own origin. */
export type Peer = { source: unknown; origin: string };

/** The parts of a `MessageEvent` the bridge reads. */
export type Received = { data: unknown; source: unknown; origin: string };

const channel = "pulk-catalog";

type Keystroke = {
	key: string;
	ctrlKey: boolean;
	altKey: boolean;
	metaKey: boolean;
	shiftKey: boolean;
};

/** F6 without a modifier: the key that moves the focus between preview and controls. */
export function isF6(event: Keystroke): boolean {
	return (
		event.key === "F6" &&
		!event.ctrlKey &&
		!event.altKey &&
		!event.metaKey &&
		!event.shiftKey
	);
}

/** The message as it is posted: tagged with the catalog's channel. */
export function envelope(message: ShellMessage | FrameMessage) {
	return { channel, ...message };
}

// The data of a message from the expected window and origin on the catalog's channel. Without
// a window on either side (a frame not loaded yet, a document without a parent) nothing passes.
function payload(
	event: Received,
	peer: Peer,
): Record<string, unknown> | undefined {
	const { data } = event;
	if (
		peer.source === null ||
		peer.source === undefined ||
		event.source !== peer.source ||
		event.origin !== peer.origin
	) {
		return undefined;
	}
	if (typeof data !== "object" || data === null) return undefined;
	const record: Record<string, unknown> = { ...data };
	return record.channel === channel ? record : undefined;
}

/**
 * A message of the shell as the frame reads it: only from its parent window and the same origin,
 * on the catalog's channel, a `focus` or a `select` whose hash is a catalog route (`#/…`).
 * Anything else is `undefined`.
 */
export function readShellMessage(
	event: Received,
	peer: Peer,
): ShellMessage | undefined {
	const data = payload(event, peer);
	if (data?.kind === "focus") return { kind: "focus" };
	if (
		data?.kind === "select" &&
		typeof data.hash === "string" &&
		data.hash.startsWith("#/")
	) {
		return { kind: "select", hash: data.hash };
	}
	return undefined;
}

const frameKinds = ["ready", "shown", "f6", "entered"] as const;

/**
 * A message of the frame as the shell reads it: only from its iframe's window and the same
 * origin, on the catalog's channel, one of `ready`, `shown`, `f6` and `entered`.
 */
export function readFrameMessage(
	event: Received,
	peer: Peer,
): FrameMessage | undefined {
	const kind = frameKinds.find((name) => name === payload(event, peer)?.kind);
	return kind && { kind };
}

/**
 * The browser connection of the shell: the iframe loads the frame document of the same entry at
 * `hash` once, and the two windows talk only through `postMessage` with the page's own origin.
 */
export const connectFrame: Connect = (iframe, hash) => {
	const { origin } = window.location;
	iframe.src = frameUrl(hash);
	return {
		send: (message) => {
			iframe.contentWindow?.postMessage(envelope(message), origin);
		},
		listen: (handler) => {
			const receive = (event: MessageEvent) => {
				const message = readFrameMessage(event, {
					source: iframe.contentWindow,
					origin,
				});
				if (message) handler(message);
			};
			window.addEventListener("message", receive);
			return () => window.removeEventListener("message", receive);
		},
	};
};

/** The browser connection of the frame to the shell that holds it. */
export function parentPort(): Port<ShellMessage, FrameMessage> {
	const { origin } = window.location;
	return {
		send: (message) => {
			if (window.parent !== window) {
				window.parent.postMessage(envelope(message), origin);
			}
		},
		listen: (handler) => {
			const receive = (event: MessageEvent) => {
				const message = readShellMessage(event, {
					source: window.parent,
					origin,
				});
				if (message) handler(message);
			};
			window.addEventListener("message", receive);
			return () => window.removeEventListener("message", receive);
		},
	};
}
