import { join } from "node:path";
import { caseId, devices, themes } from "./matrix.ts";
import { buttonReference } from "./reference/button.ts";
import { checkboxReference } from "./reference/checkbox.ts";
import { dialogReference } from "./reference/dialog.ts";
import { fieldReference } from "./reference/field.ts";
import { menuReference } from "./reference/menu.ts";
import { segmentedControlReference } from "./reference/segmented-control.ts";
import { selectReference } from "./reference/select.ts";
import { switchReference } from "./reference/switch.ts";
import { tabsReference } from "./reference/tabs.ts";

/** The reference page: component name to its reference markup, each case by variant name. */
export const reference: Record<string, Record<string, string>> = {
	button: buttonReference,
	field: fieldReference,
	select: selectReference,
	checkbox: checkboxReference,
	switch: switchReference,
	tabs: tabsReference,
	"segmented-control": segmentedControlReference,
	menu: menuReference,
	dialog: dialogReference,
};

// The wrapper of a case matches the catalog's wrapper (`bg-background p-4 text-foreground`).
const page = (body: string) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>pulk UI reference</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="../../../docs/design/tokens.css">
<link rel="stylesheet" href="../../../docs/design/bundle.css">
<style>
main { display: flex; flex-direction: column; gap: 8px; padding: 16px; }
[data-case] { background: var(--background); color: var(--foreground); padding: 16px; }
</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`;

/** Renders the reference page with the same data-case ids as the catalog. */
export function renderReference(): string {
	const cases = Object.entries(reference).flatMap(([component, variants]) =>
		Object.entries(variants).flatMap(([variant, html]) =>
			themes.flatMap((theme) =>
				devices.map(
					(device) =>
						`<div data-case="${caseId(component, variant, theme, device)}" data-theme="${theme}" data-device="${device}">${html}</div>`,
				),
			),
		),
	);
	return page(cases.join("\n"));
}

/** Writes demo/reference.html next to this file. */
export async function writeReference(): Promise<string> {
	const path = join(import.meta.dir, "reference.html");
	await Bun.write(path, renderReference());
	return path;
}

if (import.meta.main) {
	console.log(`wrote ${await writeReference()}`);
}
