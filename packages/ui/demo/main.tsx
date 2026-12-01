import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { browserAddress } from "./address.ts";
import { AllCases } from "./all.tsx";
import { connectFrame, parentPort } from "./bridge.ts";
import { stories } from "./cases.ts";
import { FrameApp } from "./frame.tsx";
import { leavesPage, pageOf } from "./page.ts";
import { Catalog } from "./shell.tsx";

// One HTML entry, three pages: the drift pages (`#/all`, `?case=<id>#/all` and the legacy
// `?case=<id>`), the preview document of the shell's iframe (`?frame=1`) and the shell.
const root = document.getElementById("root");
if (root) {
	const app = createRoot(root);
	const page = pageOf(window.location.search, window.location.hash);
	if (page.kind !== "frame") {
		// A hash change to another page, typed or by Back and Forward between the shell and a
		// drift page, loads that page in full; the address of the frame never changes.
		window.addEventListener("hashchange", () => {
			if (leavesPage(page, window.location.search, window.location.hash)) {
				window.location.reload();
			}
		});
	}
	if (page.kind === "drift") {
		// The first render is synchronous, so the module script returns only when every case is
		// in the page, before the load event: the drift check waits for the load event and then
		// gives the page a fixed 5 s for its first part, which a concurrent render of the full
		// catalog in React's development build no longer meets on a slow machine.
		flushSync(() => app.render(<AllCases route={page.route} />));
	} else if (page.kind === "frame") {
		app.render(
			<FrameApp
				stories={stories}
				hash={window.location.hash}
				port={parentPort()}
			/>,
		);
	} else {
		app.render(
			<Catalog
				stories={stories}
				address={browserAddress}
				connect={connectFrame}
			/>,
		);
	}
}
