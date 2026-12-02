import { useLayoutEffect, useState } from "react";
import { type Case, catalog } from "./cases.ts";
import {
	caseId,
	type Device,
	devices,
	overlays,
	type Theme,
	themes,
} from "./matrix.ts";

/** A case of the drift check in one theme on one device. */
export type Entry = {
	id: string;
	key: string;
	theme: Theme;
	device: Device;
	spec: Case;
};

/** The drift pages: every case except the overlays (`bulk`), or one case alone (`case`). */
export type DriftRoute = { kind: "bulk" } | { kind: "case"; id: string };

/**
 * The drift page of an address: `#/all` is the bulk page, `?case=<id>#/all` the page of one case.
 * The legacy `?case=<id>` with an empty hash still opens that case. Any other address is no drift
 * page.
 */
export function driftRoute(
	search: string,
	hash: string,
): DriftRoute | undefined {
	const id = new URLSearchParams(search).get("case");
	if (hash === "#/all") return id ? { kind: "case", id } : { kind: "bulk" };
	if (hash === "" && id) return { kind: "case", id };
	return undefined;
}

/** Every case of the catalog in both themes on the three devices. */
export const entries: readonly Entry[] = Object.entries(catalog).flatMap(
	([component, cases]) =>
		Object.entries(cases).flatMap(([variant, spec]) =>
			themes.flatMap((theme) =>
				devices.map((device) => ({
					id: caseId(component, variant, theme, device),
					key: `${component}/${variant}`,
					theme,
					device,
					spec,
				})),
			),
		),
);

/** The cases a drift page shows: one case alone, or every case except the overlays. */
export function shownEntries(route: DriftRoute): readonly Entry[] {
	return route.kind === "case"
		? entries.filter((entry) => entry.id === route.id)
		: entries.filter((entry) => !overlays.has(entry.key));
}

// Sets data-part on the first match of each selector, now and after every change of the case,
// because an overlay renders its content after the first commit.
function useParts(
	wrapper: HTMLElement | null,
	parts: Record<string, string> | undefined,
) {
	useLayoutEffect(() => {
		if (!wrapper || !parts) return;
		const mark = () => {
			for (const [selector, part] of Object.entries(parts)) {
				const el = wrapper.querySelector<HTMLElement>(selector);
				if (el && el.dataset.part !== part) el.dataset.part = part;
			}
		};
		mark();
		const observer = new MutationObserver(mark);
		observer.observe(wrapper, { childList: true, subtree: true });
		return () => observer.disconnect();
	}, [wrapper, parts]);
}

// A case sits in a wrapper with the same data-case id as on the reference page
// (demo/reference.ts). The case renders once the wrapper exists, so that an overlay can take
// the wrapper as the container of its portal and keeps data-theme and data-device.
function CaseView({ entry }: { entry: Entry }) {
	const [wrapper, setWrapper] = useState<HTMLDivElement | null>(null);
	const { spec } = entry;
	const render = typeof spec === "function" ? spec : spec.render;
	useParts(wrapper, typeof spec === "function" ? undefined : spec.parts);
	return (
		<div
			ref={setWrapper}
			className="bg-background p-4 text-foreground"
			data-case={entry.id}
			data-theme={entry.theme}
			data-device={entry.device}
		>
			{wrapper && render({ container: wrapper, device: entry.device })}
		</div>
	);
}

/** A drift page: the cases of the route, each in its case wrapper. */
export function AllCases({ route }: { route: DriftRoute }) {
	return (
		<main className="flex flex-col gap-2 p-4">
			{shownEntries(route).map((entry) => (
				<CaseView key={entry.id} entry={entry} />
			))}
		</main>
	);
}
