import {
	type AvatarAccessory,
	type AvatarColor,
	BotAvatar,
	type BotState,
} from "../../src/index.ts";
import type { Case } from "../cases.ts";
import { photo } from "../reference/bot-avatar.ts";

// The tile is marked through its props; the figure, its eyes, the mark and the photo are
// rendered by the component.
const parts = {
	"[data-part='avatar'] > svg": "figure",
	"[data-part='avatar'] > svg g g": "eyes",
	"[data-part='avatar'] > span": "mark",
	"[data-part='avatar'] > img": "photo",
};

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

/**
 * BotAvatar cases: the example of docs/design-system.md, section BotAvatar, with every accessory
 * and colour of section Avatars, the sizes, the photo, the offline look, `static`, `bare`,
 * `loading` and the human variant.
 */
export const botAvatarCases: Record<string, Case> = {
	...Object.fromEntries(
		figures.map(([accessory, color, state]) => [
			`${accessory}-${color}`,
			{
				parts,
				render: () => (
					<BotAvatar
						data-part="avatar"
						accessory={accessory}
						color={color}
						state={state}
					/>
				),
			},
		]),
	),
	sm: {
		parts,
		render: () => (
			<BotAvatar
				data-part="avatar"
				size="sm"
				accessory="brille"
				color="violett"
				state="waiting"
			/>
		),
	},
	lg: {
		parts,
		render: () => (
			<BotAvatar
				data-part="avatar"
				size="lg"
				accessory="brille"
				color="violett"
				state="waiting"
			/>
		),
	},
	xl: {
		parts,
		render: () => (
			<BotAvatar
				data-part="avatar"
				size="xl"
				accessory="brille"
				color="violett"
				state="waiting"
			/>
		),
	},
	offline: {
		parts,
		render: () => (
			<BotAvatar
				data-part="avatar"
				accessory="kopfhoerer"
				color="gruen"
				state="offline"
			/>
		),
	},
	static: {
		parts,
		render: () => (
			<BotAvatar
				data-part="avatar"
				size="sm"
				accessory="schal"
				color="gletscher"
				state="waiting"
				static
			/>
		),
	},
	bare: {
		parts,
		render: () => (
			<BotAvatar
				data-part="avatar"
				accessory="fliege"
				color="rosa"
				state="idle"
				bare
			/>
		),
	},
	loading: {
		parts,
		render: () => (
			<BotAvatar
				data-part="avatar"
				accessory="ohne"
				color="bernstein"
				state="idle"
				static
				loading
			/>
		),
	},
	photo: {
		parts,
		render: () => (
			<BotAvatar data-part="avatar" variant="photo" src={photo} state="done" />
		),
	},
	"photo-offline": {
		parts,
		render: () => (
			<BotAvatar
				data-part="avatar"
				variant="photo"
				src={photo}
				state="offline"
			/>
		),
	},
	human: {
		parts,
		render: () => (
			<BotAvatar data-part="avatar" variant="human">
				L
			</BotAvatar>
		),
	},
	"human-photo": {
		parts,
		render: () => <BotAvatar data-part="avatar" variant="human" src={photo} />,
	},
};
