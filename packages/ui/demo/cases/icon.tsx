import { Icon, type IconName, type IconSize } from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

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
const all = (size: IconSize) => ({
	args: {},
	render: (_props: unknown, { mark }: StoryContext) => (
		<div className="flex flex-wrap gap-2">
			{names.map((name) => (
				<Icon key={name} name={name} size={size} {...mark(name)} />
			))}
		</div>
	),
});

/**
 * The Icon story: the 28 icons of docs/design-system.md, section Icons under Signs, at each
 * size, as its presets. Every preset is fixed. The anchor is the component section Icons, the
 * second heading of that name.
 */
export const iconStory = story(Icon)<Record<string, never>>({
	slug: "icon",
	title: "Icon",
	hx: ["hx-icon"],
	anchor: "icons-1",
	components: { Icon },
	controls: {},
	props: () => ({ name: "search", size: 16 }),
	render: (props) => <Icon {...props} />,
	// Integer keys come first in ascending order, so the sizes are declared in that order.
	presets: { "10": all(10), "12": all(12), "14": all(14), "16": all(16) },
});
