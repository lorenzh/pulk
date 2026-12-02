import { join } from "node:path";
import { caseId, type Device, devices, type Theme, themes } from "./matrix.ts";
import { appShellReference } from "./reference/app-shell.ts";
import { approvalCardReference } from "./reference/approval-card.ts";
import { authCardReference } from "./reference/auth-card.ts";
import { badgeReference } from "./reference/badge.ts";
import { botAvatarReference } from "./reference/bot-avatar.ts";
import { buttonReference } from "./reference/button.ts";
import { calloutReference } from "./reference/callout.ts";
import { cardReference } from "./reference/card.ts";
import { chatMessageReference } from "./reference/chat-message.ts";
import { checkboxReference } from "./reference/checkbox.ts";
import { codeBlockReference } from "./reference/code-block.ts";
import { commandMenuReference } from "./reference/command-menu.ts";
import { composerReference } from "./reference/composer.ts";
import { dataTableReference } from "./reference/data-table.ts";
import { dialogReference } from "./reference/dialog.ts";
import { emptyStateReference } from "./reference/empty-state.ts";
import { fieldReference } from "./reference/field.ts";
import { gridListReference } from "./reference/grid-list.ts";
import { iconReference } from "./reference/icon.ts";
import { itemListReference } from "./reference/item-list.ts";
import { keyboardShortcutsReference } from "./reference/keyboard-shortcuts.ts";
import { keysReference } from "./reference/keys.ts";
import { loaderReference } from "./reference/loader.ts";
import { logoReference } from "./reference/logo.ts";
import { memoryEntryReference } from "./reference/memory-entry.ts";
import { menuReference } from "./reference/menu.ts";
import { needCardReference } from "./reference/need-card.ts";
import { optionCardReference } from "./reference/option-card.ts";
import { pageReference } from "./reference/page.ts";
import { segmentedControlReference } from "./reference/segmented-control.ts";
import { selectReference } from "./reference/select.ts";
import { settingsReference } from "./reference/settings.ts";
import { sidebarItemReference } from "./reference/sidebar-item.ts";
import { stateMarkReference } from "./reference/state-mark.ts";
import { switchReference } from "./reference/switch.ts";
import { tabsReference } from "./reference/tabs.ts";
import { toolCallReference } from "./reference/tool-call.ts";

/**
 * The markup of one case: the same on every device, or per device where the markup itself depends
 * on it (the command menu, whose phone rules bundle.css scopes to `.hx-shell[data-device]`).
 */
export type ReferenceMarkup =
	| string
	| ((device: Device, theme: Theme) => string);

/** The reference page: component name to its reference markup, each case by variant name. */
export const reference: Record<string, Record<string, ReferenceMarkup>> = {
	button: buttonReference,
	field: fieldReference,
	select: selectReference,
	checkbox: checkboxReference,
	switch: switchReference,
	tabs: tabsReference,
	"segmented-control": segmentedControlReference,
	menu: menuReference,
	dialog: dialogReference,
	"state-mark": stateMarkReference,
	"bot-avatar": botAvatarReference,
	badge: badgeReference,
	card: cardReference,
	callout: calloutReference,
	loader: loaderReference,
	"empty-state": emptyStateReference,
	icon: iconReference,
	keys: keysReference,
	"sidebar-item": sidebarItemReference,
	"code-block": codeBlockReference,
	"tool-call": toolCallReference,
	"approval-card": approvalCardReference,
	"need-card": needCardReference,
	"memory-entry": memoryEntryReference,
	"option-card": optionCardReference,
	"chat-message": chatMessageReference,
	composer: composerReference,
	"command-menu": commandMenuReference,
	"keyboard-shortcuts": keyboardShortcutsReference,
	logo: logoReference,
	"app-shell": appShellReference,
	"auth-card": authCardReference,
	page: pageReference,
	"item-list": itemListReference,
	settings: settingsReference,
	"grid-list": gridListReference,
	"data-table": dataTableReference,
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
						`<div data-case="${caseId(component, variant, theme, device)}" data-theme="${theme}" data-device="${device}">${typeof html === "function" ? html(device, theme) : html}</div>`,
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
