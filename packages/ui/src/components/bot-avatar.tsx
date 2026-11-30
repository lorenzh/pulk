import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import {
	type BotState,
	type MarkState,
	markClassName,
	markMotion,
} from "./state-mark.tsx";

/** The 8 accessories of the penguin figure (docs/design-system.md, section Avatars). */
export type AvatarAccessory =
	| "ohne"
	| "schal"
	| "muetze"
	| "brille"
	| "kopfhoerer"
	| "fliege"
	| "schopf"
	| "helm";

/** The 8 colours of the figure's accessory and ground (docs/design-system.md, section Avatars). */
export type AvatarColor =
	| "bernstein"
	| "gletscher"
	| "koralle"
	| "violett"
	| "gruen"
	| "rosa"
	| "gelb"
	| "orange";

/** `sm` 20px, `default` 28px, `lg` 40px, `xl` 56px. */
export type BotAvatarSize = "sm" | "default" | "lg" | "xl";

type BotAvatarBaseProps = Omit<
	ComponentProps<"span">,
	"children" | "className" | "color"
> & {
	size?: BotAvatarSize;
	/** Layout only (margins, alignment); the look comes from the other props. */
	className?: string;
};

/** A bot's tile: it shows the bot state with a mark at the bottom right. */
type BotTileProps = BotAvatarBaseProps & {
	state: BotState;
	/** The state is not known yet: the mark shows the display state `loading`. */
	loading?: boolean;
	/** The tile itself does not move (`data-state="static"`); the mark stays. */
	static?: boolean;
	/** Hides the mark, next to chat messages and in cards (`hx-avatar--bare`). */
	bare?: boolean;
};

/** The penguin figure with one accessory in one colour (`hx-avatar--pg`). */
export type BotAvatarFigureProps = BotTileProps & {
	variant?: "figure";
	accessory: AvatarAccessory;
	color: AvatarColor;
};

/** The bot's own photo instead of the figure (`hx-avatar--photo`). */
export type BotAvatarPhotoProps = BotTileProps & {
	variant: "photo";
	src: string;
};

/** A human: round, with an initial or a photo, without a mark (`hx-avatar--human`). */
export type BotAvatarHumanProps = BotAvatarBaseProps & { variant: "human" } & (
		| { children: ReactNode; src?: undefined }
		| { src: string; children?: undefined }
	);

export type BotAvatarProps =
	| BotAvatarFigureProps
	| BotAvatarPhotoProps
	| BotAvatarHumanProps;

// The keys of this map and of `accessories` are German on purpose: they are the names of
// docs/design-system.md, section Avatars (`bernstein` amber, `schal` scarf, `muetze` beanie …), so
// that a preset reads the same in code and design. The hex values are the fixed avatar palette of
// that section, not theme tokens. `--pg` colours the accessory and is mixed into the ground.
const colors: Record<AvatarColor, string> = {
	bernstein: "[--pg:#F2A91E]",
	gletscher: "[--pg:#3E8FC2]",
	koralle: "[--pg:#E5604D]",
	violett: "[--pg:#8B6FD6]",
	gruen: "[--pg:#3FA66B]",
	rosa: "[--pg:#D9609F]",
	gelb: "[--pg:#E0B100]",
	orange: "[--pg:#F2801E]",
};

// The accessories of section Avatars, drawn over the base figure.
const accessories: Record<AvatarAccessory, ReactNode> = {
	ohne: null,
	schal: (
		<>
			<rect
				x="15.5"
				y="25.6"
				width="33"
				height="6.2"
				rx="3.1"
				fill="var(--pg)"
			/>
			<rect
				x="38.5"
				y="28.5"
				width="6.4"
				height="12"
				rx="3.2"
				fill="var(--pg)"
			/>
		</>
	),
	muetze: (
		<>
			<path
				d="M18.6 13.5C18.6 7 24.5 3 32 3C39.5 3 45.4 7 45.4 13.5Z"
				fill="var(--pg)"
			/>
			<rect x="17" y="10.6" width="30" height="4.8" rx="2.4" fill="#F4F7FA" />
			<circle cx="32" cy="3.4" r="3.2" fill="#F4F7FA" />
		</>
	),
	brille: (
		<>
			<circle
				cx="26"
				cy="17"
				r="4.7"
				fill="none"
				stroke="var(--pg)"
				strokeWidth="1.9"
			/>
			<circle
				cx="38"
				cy="17"
				r="4.7"
				fill="none"
				stroke="var(--pg)"
				strokeWidth="1.9"
			/>
			<path
				d="M30.7 16.4H33.3"
				stroke="var(--pg)"
				strokeWidth="1.9"
				strokeLinecap="round"
			/>
		</>
	),
	kopfhoerer: (
		<>
			<path
				d="M17.2 18C17.2 8.5 23.5 3.2 32 3.2C40.5 3.2 46.8 8.5 46.8 18"
				fill="none"
				stroke="var(--pg)"
				strokeWidth="2.8"
				strokeLinecap="round"
			/>
			<rect
				x="13.6"
				y="14.5"
				width="6.6"
				height="11"
				rx="3.3"
				fill="var(--pg)"
			/>
			<rect
				x="43.8"
				y="14.5"
				width="6.6"
				height="11"
				rx="3.3"
				fill="var(--pg)"
			/>
		</>
	),
	fliege: (
		<>
			<path
				d="M32 29.5L24.6 25.4C23.6 24.9 22.6 25.5 22.6 26.6V32.4C22.6 33.5 23.6 34.1 24.6 33.6Z"
				fill="var(--pg)"
			/>
			<path
				d="M32 29.5L39.4 25.4C40.4 24.9 41.4 25.5 41.4 26.6V32.4C41.4 33.5 40.4 34.1 39.4 33.6Z"
				fill="var(--pg)"
			/>
			<circle cx="32" cy="29.5" r="2.3" fill="var(--pg)" />
		</>
	),
	schopf: (
		<path
			d="M27 11.5C24 9 20.5 8.3 16.5 9.6M28 9.6C25.5 6.6 22.5 5 18.6 4.8M37 11.5C40 9 43.5 8.3 47.5 9.6M36 9.6C38.5 6.6 41.5 5 45.4 4.8"
			fill="none"
			stroke="var(--pg)"
			strokeWidth="2.3"
			strokeLinecap="round"
		/>
	),
	helm: (
		<>
			<path
				d="M19.6 12.5C19.6 6.4 25 2.8 32 2.8C39 2.8 44.4 6.4 44.4 12.5Z"
				fill="var(--pg)"
			/>
			<rect
				x="15.8"
				y="11"
				width="32.4"
				height="3.8"
				rx="1.9"
				fill="var(--pg)"
			/>
			<rect
				x="30.4"
				y="2.4"
				width="3.2"
				height="9"
				rx="1.6"
				fill="#0E1A2B"
				opacity=".28"
			/>
		</>
	),
};

// The penguin figure of section Avatars: the logo figure without its outline. The eyes close
// when the bot is offline (`pg-eyes`, scaleY(.15) around the eye line).
function figure(accessory: AvatarAccessory, offline: boolean) {
	return (
		<svg
			viewBox="8 0 48 48"
			aria-hidden="true"
			className={cn(
				"absolute inset-0 block size-full rounded-[inherit] border-none",
				offline && "opacity-50 [filter:grayscale(1)]",
			)}
		>
			<g>
				<path
					d="M32 5C40.5 5 46 11 46 19.5C46 22.5 45.6 24.8 47.2 27.3C51 33 53.5 38.5 53.5 45.5C53.5 54.5 45 59 32 59C19 59 10.5 54.5 10.5 45.5C10.5 38.5 13 33 16.8 27.3C18.4 24.8 18 22.5 18 19.5C18 11 23.5 5 32 5Z"
					fill="#0E1A2B"
				/>
				<path
					d="M32 29C37.5 29 41.5 30.8 44 34.5C46 37.6 47 41.5 47 45.5C47 51.5 41 54.5 32 54.5C23 54.5 17 51.5 17 45.5C17 41.5 18 37.6 20 34.5C22.5 30.8 26.5 29 32 29Z"
					fill="#F4F7FA"
				/>
				<path
					d="M20 34.5C22.5 30.8 26.5 29 32 29C37.5 29 41.5 30.8 44 34.5C44.8 35.8 45.5 37.2 46 38.7C42.3 35.5 37.6 34 32 34C26.4 34 21.7 35.5 18 38.7C18.5 37.2 19.2 35.8 20 34.5Z"
					fill="#F2A91E"
				/>
				<g
					className={cn(
						"origin-[32px_17px] border-none",
						offline && "[transform:scaleY(.15)]",
					)}
				>
					<circle cx="26" cy="17" r="2.2" fill="#F4F7FA" />
					<circle cx="38" cy="17" r="2.2" fill="#F4F7FA" />
				</g>
				<path
					d="M32 25.8C30.2 25.8 28.5 23.6 28.5 22C28.5 20.5 30 19.6 32 19.6C34 19.6 35.5 20.5 35.5 22C35.5 23.6 33.8 25.8 32 25.8Z"
					fill="#F2A91E"
				/>
				{accessories[accessory]}
			</g>
		</svg>
	);
}

// .hx-avatar: a tile in the mono font; the initial of a human is upper case. Font size before
// line height: tailwind-merge drops a leading-* that precedes a text size.
const tile =
	"relative inline-grid flex-none place-items-center border border-solid border-transparent bg-secondary font-[family-name:var(--font-mono)] font-medium text-secondary-foreground uppercase [transition:background-color_.3s_cubic-bezier(0.2,0,0,1),color_.3s_cubic-bezier(0.2,0,0,1),border-color_.3s_cubic-bezier(0.2,0,0,1)] motion-reduce:[transition:none]!";

const sizes: Record<BotAvatarSize, string> = {
	sm: "size-5 rounded-sm text-[10px]",
	default: "size-7 rounded-md text-[12px]",
	lg: "size-10 rounded-lg text-[15px]",
	xl: "size-14 rounded-lg text-[20px]",
};

// .hx-avatar > .hx-mark: on the ground of the page (`--ground`, set by an ancestor on another
// ground than `background`), at the bottom right; smaller on `sm`, larger on `xl`.
const markBase =
	"absolute size-3.5 rounded-[50%] border-none bg-[color:var(--ground,var(--background))]";

const markPlace: Record<BotAvatarSize, string> = {
	sm: "-right-1.5 -bottom-1.5 [transform:scale(.85)]",
	default: "-right-[5px] -bottom-[5px]",
	lg: "-right-[5px] -bottom-[5px]",
	xl: "-right-[5px] -bottom-[5px] [transform:scale(1.4)]",
};

const photoClass =
	"absolute inset-0 block size-full rounded-[inherit] border-none object-cover";

// The human variant: round, the initial or a photo, no mark.
function human({
	size = "default",
	className,
	variant: _variant,
	src,
	children,
	...props
}: BotAvatarHumanProps) {
	return (
		<span
			aria-hidden="true"
			className={cn(tile, sizes[size], "leading-none rounded-[50%]", className)}
			{...props}
		>
			{src === undefined ? (
				children
			) : (
				<img src={src} alt="" className={photoClass} />
			)}
		</span>
	);
}

/**
 * Shows a bot as a tile with the penguin figure (accessory and colour) or its own photo, the
 * state mark at the bottom right; or a human with an initial or a photo. Implements `hx-avatar`
 * with `hx-avatar--sm`, `--lg`, `--xl`, `--pg` (figure `svg.pg` with `pg-eyes`), `--photo`,
 * `--human`, `--bare`, the offline look and `data-state="static"` of `docs/design/bundle.css`;
 * sections BotAvatar and Avatars of `docs/design-system.md`. The avatar is `aria-hidden`: the
 * page puts the name and the state word next to it. The mark changes its state on the same
 * element. `bare` leaves the mark out instead of hiding it. Not included in this slice: the 16
 * presets and the derivation of a preset from the name (avatar editor), `hx-avatar-stack` and
 * `hx-team-tile`.
 */
export function BotAvatar(props: BotAvatarProps) {
	if (props.variant === "human") return human(props);
	const {
		size = "default",
		state,
		loading = false,
		static: still = false,
		bare = false,
		className,
		...rest
	} = props;
	const offline = state === "offline" && !loading;
	const shown: MarkState = loading ? "loading" : state;
	let tileState: string | undefined;
	if (offline) tileState = "offline";
	else if (still) tileState = "static";
	let media: ReactNode;
	let look: string;
	let dom: ComponentProps<"span">;
	if (rest.variant === "photo") {
		const { variant: _variant, src, ...spanProps } = rest;
		dom = spanProps;
		look = "";
		media = (
			<img
				src={src}
				alt=""
				className={cn(
					photoClass,
					offline && "opacity-50 [filter:grayscale(1)]",
				)}
			/>
		);
	} else {
		const { variant: _variant, accessory, color, ...spanProps } = rest;
		dom = spanProps;
		look = cn(
			colors[color],
			"overflow-visible bg-[color:color-mix(in_oklch,var(--pg,#F2A91E)_24%,#F4F7FA)]",
		);
		media = figure(accessory, offline);
	}
	return (
		<span
			aria-hidden="true"
			data-state={tileState}
			className={cn(
				tile,
				sizes[size],
				"leading-none",
				look,
				offline &&
					"border-dashed border-state-offline bg-muted text-muted-foreground",
				className,
			)}
			{...dom}
		>
			{media}
			{bare ? null : (
				<>
					{markMotion}
					<span
						aria-hidden="true"
						data-state={shown}
						className={cn(markClassName(shown), markBase, markPlace[size])}
					/>
				</>
			)}
		</span>
	);
}
