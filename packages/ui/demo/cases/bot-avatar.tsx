import {
	type AvatarAccessory,
	type AvatarColor,
	BotAvatar,
	type BotAvatarFigureProps,
	type BotAvatarHumanProps,
	type BotAvatarPhotoProps,
	type BotAvatarSize,
	type BotState,
} from "../../src/index.ts";
import { photo } from "../reference/bot-avatar.ts";
import { type StoryContext, story } from "../story.ts";

type BotAvatarArgs = {
	size: BotAvatarSize;
	accessory: AvatarAccessory;
	color: AvatarColor;
	state: BotState;
	static: boolean;
	bare: boolean;
	loading: boolean;
	children: string;
};

// The tile is marked through its props; the figure, its eyes, the mark and the photo are
// rendered by the component.
const parts = {
	"[data-part='avatar'] > svg": "figure",
	"[data-part='avatar'] > svg g g": "eyes",
	"[data-part='avatar'] > span": "mark",
	"[data-part='avatar'] > img": "photo",
};

// The size and the tile flags of a figure or a photo; the defaults are left out.
const tile = (args: BotAvatarArgs) => ({
	state: args.state,
	...(args.static && { static: true }),
	...(args.bare && { bare: true }),
	...(args.loading && { loading: true }),
});

const sized = (args: BotAvatarArgs, { mark }: StoryContext) => ({
	...mark("avatar"),
	...(args.size !== "default" && { size: args.size }),
});

const figure = (
	args: BotAvatarArgs,
	context: StoryContext,
): BotAvatarFigureProps => ({
	...sized(args, context),
	accessory: args.accessory,
	color: args.color,
	...tile(args),
});

const photoTile = (
	args: BotAvatarArgs,
	context: StoryContext,
): BotAvatarPhotoProps => ({
	...sized(args, context),
	variant: "photo",
	src: photo,
	...tile(args),
});

const human =
	(withPhoto: boolean) =>
	(args: BotAvatarArgs, context: StoryContext): BotAvatarHumanProps =>
		withPhoto
			? { ...sized(args, context), variant: "human", src: photo }
			: { ...sized(args, context), variant: "human", children: args.children };

const defaults: BotAvatarArgs = {
	size: "default",
	accessory: "ohne",
	color: "bernstein",
	state: "idle",
	static: false,
	bare: false,
	loading: false,
	children: "L",
};

const preset = (args: Partial<BotAvatarArgs>) => ({
	parts,
	args: { ...defaults, ...args },
	controls: [
		"size",
		"accessory",
		"color",
		"state",
		"static",
		"bare",
		"loading",
	] as const,
});

const photoPreset = (state: BotState) => ({
	parts,
	args: { ...defaults, state },
	props: photoTile,
	controls: ["size", "state", "static", "bare", "loading"] as const,
});

const figures: [AvatarAccessory, AvatarColor, BotState][] = [
	["ohne", "bernstein", "idle"],
	["schal", "gletscher", "thinking"],
	["muetze", "koralle", "working"],
	["brille", "violett", "waiting"],
	["kopfhoerer", "gruen", "blocked"],
	["fliege", "rosa", "done"],
	["schopf", "gelb", "idle"],
	["helm", "orange", "working"],
];

const waiting = {
	accessory: "brille",
	color: "violett",
	state: "waiting",
} as const;

/**
 * The BotAvatar story: the example of docs/design-system.md, section BotAvatar, with every
 * accessory and colour of section Avatars, the sizes, the photo, the offline look, `static`,
 * `bare`, `loading` and the human variant, as its presets.
 */
export const botAvatarStory = story(BotAvatar)<BotAvatarArgs>({
	slug: "bot-avatar",
	title: "BotAvatar",
	hx: ["hx-avatar"],
	anchor: "botavatar",
	components: { BotAvatar },
	controls: {
		size: { type: "select", options: ["sm", "default", "lg", "xl"] },
		accessory: {
			type: "select",
			options: [
				"ohne",
				"schal",
				"muetze",
				"brille",
				"kopfhoerer",
				"fliege",
				"schopf",
				"helm",
			],
		},
		color: {
			type: "select",
			options: [
				"bernstein",
				"gletscher",
				"koralle",
				"violett",
				"gruen",
				"rosa",
				"gelb",
				"orange",
			],
		},
		state: {
			type: "select",
			options: [
				"idle",
				"thinking",
				"working",
				"waiting",
				"blocked",
				"done",
				"offline",
			],
		},
		static: { type: "boolean" },
		bare: { type: "boolean" },
		loading: { type: "boolean" },
		children: { type: "text", required: true },
	},
	props: figure,
	render: (props) => <BotAvatar {...props} />,
	presets: {
		...Object.fromEntries(
			figures.map(([accessory, color, state]) => [
				`${accessory}-${color}`,
				preset({ accessory, color, state }),
			]),
		),
		sm: preset({ ...waiting, size: "sm" }),
		lg: preset({ ...waiting, size: "lg" }),
		xl: preset({ ...waiting, size: "xl" }),
		offline: preset({
			accessory: "kopfhoerer",
			color: "gruen",
			state: "offline",
		}),
		static: preset({
			size: "sm",
			accessory: "schal",
			color: "gletscher",
			state: "waiting",
			static: true,
		}),
		bare: preset({ accessory: "fliege", color: "rosa", bare: true }),
		loading: preset({ static: true, loading: true }),
		photo: photoPreset("done"),
		"photo-offline": photoPreset("offline"),
		human: {
			parts,
			args: defaults,
			props: human(false),
			controls: ["size", "children"],
		},
		"human-photo": {
			parts,
			args: defaults,
			props: human(true),
			controls: ["size"],
		},
	},
});
