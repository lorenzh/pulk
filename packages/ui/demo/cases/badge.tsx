import { Badge, type BadgeProps, type BadgeVariant } from "../../src/index.ts";
import { type StoryContext, story } from "../story.ts";

type BadgeArgs = { variant: BadgeVariant; mono: boolean; children: string };

const badge = (args: BadgeArgs, { mark }: StoryContext): BadgeProps => ({
	...mark("badge"),
	...(args.variant !== "default" && { variant: args.variant }),
	...(args.mono && { mono: true }),
	children: args.children,
});

const preset = (variant: BadgeVariant, children: string, mono = false) => ({
	args: { variant, mono, children },
});

/** The Badge story: the examples of docs/design-system.md, section Badge, as its presets. */
export const badgeStory = story(Badge)<BadgeArgs>({
	slug: "badge",
	title: "Badge",
	hx: ["hx-badge"],
	anchor: "badge",
	components: { Badge },
	controls: {
		variant: {
			type: "select",
			options: [
				"default",
				"primary",
				"outline",
				"destructive",
				"success",
				"warning",
				"info",
				"warn-soft",
				"info-soft",
				"ok-soft",
			],
		},
		mono: { type: "boolean" },
		children: { type: "text", required: true },
	},
	props: badge,
	render: (props) => <Badge {...props} />,
	presets: {
		default: preset("default", "3 bots"),
		primary: preset("primary", "New"),
		outline: preset("outline", "Claude Code"),
		"outline-mono": preset("outline", "claude-sonnet-4-5", true),
		destructive: preset("destructive", "Failed"),
		success: preset("success", "Connected"),
		warning: preset("warning", "Expires soon"),
		info: preset("info", "Beta"),
		"warn-soft": preset("warn-soft", "Codex · not signed in"),
		"info-soft": preset("info-soft", "Update"),
		"ok-soft": preset("ok-soft", "Signed in"),
	},
});
