import { Icon, type IconName, type IconSize } from "../../src/index.ts";
import type { Case } from "../cases.ts";

const names: IconName[] = [
	"chevron-right",
	"chevron-left",
	"chevron-up",
	"chevron-down",
	"check",
	"check-small",
	"check-circle",
	"close",
	"plus",
	"menu",
	"sidebar",
	"panel",
	"search",
	"gear",
	"mcp",
	"skill",
	"plugin",
	"moon",
	"sun",
	"globe",
	"file",
	"image",
	"camera",
	"send",
	"reply",
	"key",
	"shuffle",
	"stop",
];

// The 28 icons in a wrapping row, each marked with its name.
const all = (size: IconSize) => () => (
	<div className="flex flex-wrap gap-2">
		{names.map((name) => (
			<Icon key={name} name={name} size={size} data-part={name} />
		))}
	</div>
);

/** Icon cases: the 28 icons of docs/design-system.md, section Icons, at each size. */
export const iconCases: Record<string, Case> = {
	"16": all(16),
	"14": all(14),
	"12": all(12),
	"10": all(10),
};
