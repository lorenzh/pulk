import type { ComponentProps } from "react";
import { Button } from "../../src/index.ts";
import { type StoryContext, story, storyCases } from "../story.ts";

type ButtonProps = ComponentProps<typeof Button>;

type ButtonArgs = {
	variant: NonNullable<ButtonProps["variant"]>;
	size: NonNullable<ButtonProps["size"]>;
	disabled: boolean;
	"aria-pressed": boolean;
	icon: boolean;
	"aria-label": string;
	children: string;
};

const blank = (text: string) => text.trim() === "";

// The icon discriminator is narrowed before the props are built: an icon button is complete
// only with its label, a text button takes a label when one is set.
function buttonProps(args: ButtonArgs, { mark }: StoryContext): ButtonProps {
	const shared = {
		...mark("button"),
		...(args.variant !== "default" && { variant: args.variant }),
		...(args.size !== "default" && { size: args.size }),
		...(args.disabled && { disabled: true }),
		...(args["aria-pressed"] && { "aria-pressed": true }),
		children: args.children,
	};
	if (args.icon) {
		return { ...shared, icon: true, "aria-label": args["aria-label"] };
	}
	return blank(args["aria-label"])
		? shared
		: { ...shared, "aria-label": args["aria-label"] };
}

const defaults: ButtonArgs = {
	variant: "default",
	size: "default",
	disabled: false,
	"aria-pressed": false,
	icon: false,
	"aria-label": "",
	children: "Create bot",
};

const preset = (args: Partial<ButtonArgs>) => ({
	args: { ...defaults, ...args },
});

const icon = { icon: true, "aria-label": "Details", children: "i" };

/** The Button story: the examples of docs/design-system.md, section Button, as its presets. */
export const buttonStory = story(Button)<ButtonArgs>({
	slug: "button",
	title: "Button",
	components: { Button },
	controls: {
		variant: {
			type: "select",
			options: ["default", "secondary", "outline", "ghost", "destructive"],
		},
		size: { type: "select", options: ["sm", "default", "lg"] },
		disabled: { type: "boolean" },
		"aria-pressed": { type: "boolean" },
		icon: { type: "boolean" },
		"aria-label": { type: "text" },
		children: { type: "text" },
	},
	props: buttonProps,
	render: (props) => <Button {...props} />,
	constraints: [
		{
			fields: ["icon", "aria-label"],
			message: "An icon button needs a label.",
			valid: (args) => !args.icon || !blank(args["aria-label"]),
		},
	],
	// Icon mode without a label takes the visible text as the label, else the icon preset's.
	seed: (args, changed, presets) => {
		if (changed !== "icon" || !args.icon || !blank(args["aria-label"])) {
			return args;
		}
		const label = blank(args.children)
			? presets.icon?.["aria-label"]
			: args.children.trim();
		return { ...args, "aria-label": label ?? "" };
	},
	presets: {
		default: preset({}),
		secondary: preset({ variant: "secondary", children: "Approve" }),
		outline: preset({ variant: "outline", children: "Deny" }),
		ghost: preset({ variant: "ghost", children: "Cancel" }),
		destructive: preset({ variant: "destructive", children: "Revoke access" }),
		sm: preset({ size: "sm", children: "Send" }),
		lg: preset({ size: "lg", children: "Connect a machine" }),
		disabled: preset({ disabled: true }),
		"outline-disabled": preset({
			variant: "outline",
			disabled: true,
			children: "Deny",
		}),
		"ghost-disabled": preset({
			variant: "ghost",
			disabled: true,
			children: "Cancel",
		}),
		"ghost-pressed": preset({
			variant: "ghost",
			"aria-pressed": true,
			children: "Details",
		}),
		icon: preset({ variant: "ghost", ...icon }),
		"icon-sm": preset({ variant: "ghost", size: "sm", ...icon }),
	},
});

/** Button cases: the presets of the story, as the drift check renders them. */
export const buttonCases = storyCases(buttonStory);
