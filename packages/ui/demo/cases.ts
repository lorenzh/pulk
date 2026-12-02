import type { ReactNode } from "react";
import { appShellStory } from "./cases/app-shell.tsx";
import { approvalCardStory } from "./cases/approval-card.tsx";
import { authCardStory } from "./cases/auth-card.tsx";
import { badgeStory } from "./cases/badge.tsx";
import { botAvatarStory } from "./cases/bot-avatar.tsx";
import { buttonStory } from "./cases/button.tsx";
import { calloutStory } from "./cases/callout.tsx";
import { cardStory } from "./cases/card.tsx";
import { chatMessageStory } from "./cases/chat-message.tsx";
import { checkboxStory } from "./cases/checkbox.tsx";
import { codeBlockStory } from "./cases/code-block.tsx";
import { commandMenuStory } from "./cases/command-menu.tsx";
import { composerStory } from "./cases/composer.tsx";
import { dataTableStory } from "./cases/data-table.tsx";
import { dialogStory } from "./cases/dialog.tsx";
import { emptyStateStory } from "./cases/empty-state.tsx";
import { fieldStory } from "./cases/field.tsx";
import { gridListStory } from "./cases/grid-list.tsx";
import { iconStory } from "./cases/icon.tsx";
import { itemListStory } from "./cases/item-list.tsx";
import { keyboardShortcutsStory } from "./cases/keyboard-shortcuts.tsx";
import { keysStory } from "./cases/keys.tsx";
import { loaderStory } from "./cases/loader.tsx";
import { logoStory } from "./cases/logo.tsx";
import { memoryEntryStory } from "./cases/memory-entry.tsx";
import { menuStory } from "./cases/menu.tsx";
import { needCardStory } from "./cases/need-card.tsx";
import { optionCardStory } from "./cases/option-card.tsx";
import { pageStory } from "./cases/page.tsx";
import { segmentedControlStory } from "./cases/segmented-control.tsx";
import { selectStory } from "./cases/select.tsx";
import { settingsStory } from "./cases/settings.tsx";
import { sidebarItemStory } from "./cases/sidebar-item.tsx";
import { stateMarkStory } from "./cases/state-mark.tsx";
import { switchStory } from "./cases/switch.tsx";
import { tabsStory } from "./cases/tabs.tsx";
import { toolCallStory } from "./cases/tool-call.tsx";
import type { Device } from "./matrix.ts";
import { registerStories, type Story, storyCases } from "./story.ts";

/** What a case gets from its wrapper: the element that holds it, for the portal of an overlay. */
export type CaseContext = { container: HTMLElement; device: Device };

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
 * The stories, one per group of the catalog, in the order of the drift check. Each group is
 * defined once, as a story (demo/story.ts); its drift cases are derived from it.
 */
export const stories: readonly Story[] = registerStories([
	buttonStory,
	fieldStory,
	selectStory,
	checkboxStory,
	switchStory,
	tabsStory,
	segmentedControlStory,
	menuStory,
	dialogStory,
	stateMarkStory,
	botAvatarStory,
	badgeStory,
	cardStory,
	calloutStory,
	loaderStory,
	emptyStateStory,
	iconStory,
	keysStory,
	sidebarItemStory,
	codeBlockStory,
	toolCallStory,
	approvalCardStory,
	needCardStory,
	memoryEntryStory,
	optionCardStory,
	chatMessageStory,
	composerStory,
	commandMenuStory,
	keyboardShortcutsStory,
	logoStory,
	appShellStory,
	authCardStory,
	pageStory,
	itemListStory,
	settingsStory,
	gridListStory,
	dataTableStory,
]);

/** The catalog of the drift check: component name to its cases, each case by preset name. */
export const catalog: Record<string, Record<string, Case>> = Object.fromEntries(
	stories.map((entry) => [entry.slug, storyCases(entry)]),
);
