import { Keys } from "../../src/index.ts";
import type { Case } from "../cases.ts";

// The span is marked through its props; the key caps are rendered by the component.
const parts = {
	"[data-part='keys'] > kbd:nth-child(1)": "kbd",
	"[data-part='keys'] > kbd:nth-child(2)": "kbd-2",
};

/** Keys cases: the key caps of docs/design-system.md, section KeyboardShortcuts. */
export const keysCases: Record<string, Case> = {
	single: { parts, render: () => <Keys data-part="keys" keys={["?"]} /> },
	combo: { parts, render: () => <Keys data-part="keys" keys={["⌘", "K"]} /> },
	word: { parts, render: () => <Keys data-part="keys" keys={["Esc"]} /> },
};
