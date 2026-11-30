import type { ReactNode } from "react";
import { buttonCases } from "./cases/button.tsx";
import { checkboxCases } from "./cases/checkbox.tsx";
import { dialogCases } from "./cases/dialog.tsx";
import { fieldCases } from "./cases/field.tsx";
import { menuCases } from "./cases/menu.tsx";
import { segmentedControlCases } from "./cases/segmented-control.tsx";
import { selectCases } from "./cases/select.tsx";
import { switchCases } from "./cases/switch.tsx";
import { tabsCases } from "./cases/tabs.tsx";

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
};
