import type { ReactNode } from "react";
import { approvalCardCases } from "./cases/approval-card.tsx";
import { badgeCases } from "./cases/badge.tsx";
import { botAvatarCases } from "./cases/bot-avatar.tsx";
import { buttonCases, buttonStory } from "./cases/button.tsx";
import { calloutCases } from "./cases/callout.tsx";
import { cardCases } from "./cases/card.tsx";
import { chatMessageCases } from "./cases/chat-message.tsx";
import { checkboxCases } from "./cases/checkbox.tsx";
import { codeBlockCases } from "./cases/code-block.tsx";
import { commandMenuCases } from "./cases/command-menu.tsx";
import { composerCases } from "./cases/composer.tsx";
import { dialogCases, dialogStory } from "./cases/dialog.tsx";
import { emptyStateCases } from "./cases/empty-state.tsx";
import { fieldCases, fieldStory } from "./cases/field.tsx";
import { iconCases } from "./cases/icon.tsx";
import { keyboardShortcutsCases } from "./cases/keyboard-shortcuts.tsx";
import { keysCases } from "./cases/keys.tsx";
import { loaderCases } from "./cases/loader.tsx";
import { memoryEntryCases } from "./cases/memory-entry.tsx";
import { menuCases } from "./cases/menu.tsx";
import { needCardCases } from "./cases/need-card.tsx";
import { optionCardCases } from "./cases/option-card.tsx";
import { segmentedControlCases } from "./cases/segmented-control.tsx";
import { selectCases } from "./cases/select.tsx";
import { sidebarItemCases } from "./cases/sidebar-item.tsx";
import { stateMarkCases } from "./cases/state-mark.tsx";
import { switchCases } from "./cases/switch.tsx";
import { tabsCases } from "./cases/tabs.tsx";
import { toolCallCases } from "./cases/tool-call.tsx";
import { registerStories, type Story } from "./story.ts";

/** What a case gets from its wrapper: the element that holds it, for the portal of an overlay. */
export type CaseContext = { container: HTMLElement };

export type CaseRender = (context: CaseContext) => ReactNode;

/**
 * A case: a render function, or a render function with `parts`, a map from a CSS selector
 * (inside the case wrapper) to the `data-part` name the catalog sets on the first match. Parts
 * mark elements a component renders itself (a label, a hint, the options of a select), which
 * the case cannot mark through props.
 */
export type Case =
	| CaseRender
	| { render: CaseRender; parts: Record<string, string> };

/**
 * The stories: the groups that are defined once, as a story (demo/story.ts). Their cases below
 * are derived from the same definition (`storyCases`). The other groups still are plain cases;
 * this bridge goes when every group is a story.
 */
export const stories: readonly Story[] = registerStories([
	buttonStory,
	fieldStory,
	dialogStory,
]);

/** The catalog: component name to its cases, each case by variant name. */
export const catalog: Record<string, Record<string, Case>> = {
	button: buttonCases,
	field: fieldCases,
	select: selectCases,
	checkbox: checkboxCases,
	switch: switchCases,
	tabs: tabsCases,
	"segmented-control": segmentedControlCases,
	menu: menuCases,
	dialog: dialogCases,
	"state-mark": stateMarkCases,
	"bot-avatar": botAvatarCases,
	badge: badgeCases,
	card: cardCases,
	callout: calloutCases,
	loader: loaderCases,
	"empty-state": emptyStateCases,
	icon: iconCases,
	keys: keysCases,
	"sidebar-item": sidebarItemCases,
	"code-block": codeBlockCases,
	"tool-call": toolCallCases,
	"approval-card": approvalCardCases,
	"need-card": needCardCases,
	"memory-entry": memoryEntryCases,
	"option-card": optionCardCases,
	"chat-message": chatMessageCases,
	composer: composerCases,
	"command-menu": commandMenuCases,
	"keyboard-shortcuts": keyboardShortcutsCases,
};
