import { type DriftRoute, driftRoute } from "./all.tsx";

/**
 * The page of the catalog's one HTML entry: a drift page, the preview document of the shell's
 * iframe, or the shell.
 */
export type Page =
	| { kind: "drift"; route: DriftRoute }
	| { kind: "frame" }
	| { kind: "shell" };

/**
 * The page of an address. The drift addresses come first and keep their pages (`#/all`,
 * `?case=<id>#/all` and the legacy `?case=<id>`); then `?frame=1` is the preview document; every
 * other address is the shell.
 */
export function pageOf(search: string, hash: string): Page {
	const route = driftRoute(search, hash);
	if (route) return { kind: "drift", route };
	return new URLSearchParams(search).get("frame") === "1"
		? { kind: "frame" }
		: { kind: "shell" };
}

const pageKey = (page: Page) =>
	page.kind !== "drift"
		? page.kind
		: page.route.kind === "case"
			? `case:${page.route.id}`
			: "bulk";

/**
 * Whether a hash change takes the address to another page than `page`: from the shell to a drift
 * page, from a drift page back to the shell (Back included), or between drift pages. The entry
 * then loads the address again; a change within the page keeps it.
 */
export function leavesPage(page: Page, search: string, hash: string): boolean {
	return pageKey(pageOf(search, hash)) !== pageKey(page);
}

/** The address of the preview document for a selection, relative to the shell's page. */
export function frameUrl(hash: string): string {
	return `?frame=1${hash}`;
}
