import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { AllCases, driftRoute } from "./all.tsx";
import { stories } from "./cases.ts";

// Staged until the catalog shell exists: an index of the stories and the bulk drift page. A
// change of the hash loads the page again, so that a drift page always starts from a full load.
function Index() {
	return (
		<main className="flex flex-col gap-2 p-4 text-foreground">
			<a className="text-primary underline" href="#/all">
				All cases
			</a>
			<ul className="flex flex-col gap-1">
				{stories.map((entry) => (
					<li key={entry.slug}>{entry.title}</li>
				))}
			</ul>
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
	const drift = driftRoute(window.location.search, window.location.hash);
	if (drift) {
		flushSync(() => app.render(<AllCases route={drift} />));
	} else {
		window.addEventListener("hashchange", () => window.location.reload());
		flushSync(() => app.render(<Index />));
	}
}
