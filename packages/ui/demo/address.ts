/**
 * The address bar of the shell: the current hash, a replacement without a history entry, a new
 * history entry, and the changes the browser makes (Back, Forward, an edited address).
 */
export type Address = {
	hash: () => string;
	replace: (hash: string) => void;
	push: (hash: string) => void;
	/** Calls `listener` after the browser changed the hash; returns the function that stops it. */
	listen: (listener: () => void) => () => void;
};

/**
 * The browser's address. `replace` and `push` use the History API, which neither reloads the
 * page nor fires `hashchange`, so only Back, Forward and a hash edited by hand reach the
 * listeners.
 */
export const browserAddress: Address = {
	hash: () => window.location.hash,
	replace: (hash) => {
		if (window.location.hash !== hash) {
			window.history.replaceState(window.history.state, "", hash);
		}
	},
	push: (hash) => {
		if (window.location.hash !== hash) window.history.pushState(null, "", hash);
	},
	listen: (listener) => {
		window.addEventListener("popstate", listener);
		window.addEventListener("hashchange", listener);
		return () => {
			window.removeEventListener("popstate", listener);
			window.removeEventListener("hashchange", listener);
		};
	},
};
