import { useLayoutEffect, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { type Case, catalog } from "./cases.ts";
import {
	caseId,
	type Device,
	devices,
	overlays,
	type Theme,
	themes,
} from "./matrix.ts";

type Entry = {
	id: string;
	key: string;
	theme: Theme;
	device: Device;
	spec: Case;
};

// Every case of the catalog in both themes on the three devices.
const entries: Entry[] = Object.entries(catalog).flatMap(([component, cases]) =>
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
			{wrapper && render({ container: wrapper })}
		</div>
	);
}

// `?case=<id>` shows that one case alone (used for overlay cases); without it, the page shows
// every case except the overlays.
function Catalog() {
	const only = new URLSearchParams(window.location.search).get("case");
	const shown = only
		? entries.filter((entry) => entry.id === only)
		: entries.filter((entry) => !overlays.has(entry.key));
	return (
		<main className="flex flex-col gap-2 p-4">
			{shown.map((entry) => (
				<CaseView key={entry.id} entry={entry} />
			))}
		</main>
	);
}

// The first render is synchronous, so the module script returns only when every case is in the
// page, before the load event: the drift check waits for the load event and then gives the page
// a fixed 5 s for its first part, which a concurrent render of the full catalog in React's
// development build no longer meets on a slow machine.
const root = document.getElementById("root");
if (root) {
	const app = createRoot(root);
	flushSync(() => app.render(<Catalog />));
}
