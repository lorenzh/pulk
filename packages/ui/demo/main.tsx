import { createRoot } from "react-dom/client";
import { catalog } from "./cases.ts";
import { caseId, devices, themes } from "./matrix.ts";

// Renders every case of the catalog in both themes on the three devices. Each case sits in a
// wrapper with the same data-case id as on the reference page (demo/reference.ts).
function Catalog() {
	return (
		<main className="flex flex-col gap-2 p-4">
			{Object.entries(catalog).flatMap(([component, cases]) =>
				Object.entries(cases).flatMap(([variant, render]) =>
					themes.flatMap((theme) =>
						devices.map((device) => {
							const id = caseId(component, variant, theme, device);
							return (
								<div
									key={id}
									className="bg-background p-4 text-foreground"
									data-case={id}
									data-theme={theme}
									data-device={device}
								>
									{render()}
								</div>
							);
						}),
					),
				),
			)}
		</main>
	);
}

const root = document.getElementById("root");
if (root) createRoot(root).render(<Catalog />);
