import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";
import {
	type AvatarColor,
	BotAvatar,
	type BotAvatarFigureProps,
	type BotAvatarPhotoProps,
} from "./bot-avatar.tsx";
import { Icon, type IconName } from "./icon.tsx";
import { Keys } from "./keys.tsx";
import { type BotState, markClassName, markMotion } from "./state-mark.tsx";

/**
 * Where the row stands: `nav` a row of the navigation (a button, `aria-current="page"` when it is
 * the open page, rail behaviour), `menu` a row of a menu (`role="menuitem"`), `option` a row of a
 * listbox or the command menu (`role="option"` with `aria-selected`).
 */
export type SidebarItemPlace = "nav" | "menu" | "option";

/**
 * The height of the row from its context in `docs/design/bundle.css`, 44px on tablet and mobile
 * in each: `nav` 32px (navigation and menus), `compact` 30px (`hx-menu--compact`), `list` at
 * least 36px, growing with its text and aligned at the top (`hx-menu--list`), `mention` 36px
 * (`hx-menu--mention`), `cmd` 36px (`hx-cmd-list`).
 */
export type SidebarItemSize = "nav" | "compact" | "list" | "mention" | "cmd";

type AvatarOmit = "size" | "static" | "className";

/**
 * What leads the row: a small bot avatar (`BotAvatar` `sm`, `static`), a 14px icon, the `+` of
 * "New bot", a state mark (the "Needs you" row) or a team tile. The avatar, glyph and tile are
 * hidden from assistive technology; the name says what the row is.
 */
export type SidebarItemMedia =
	| ({ type: "avatar" } & Omit<BotAvatarFigureProps, AvatarOmit>)
	| ({ type: "avatar" } & Omit<BotAvatarPhotoProps, AvatarOmit>)
	| { type: "icon"; icon: IconName }
	| { type: "plus" }
	| { type: "mark"; state: BotState }
	| { type: "team"; letters: string; color?: AvatarColor };

/** The state of a bot on the right of the row: its fixed word, then its mark. */
export type SidebarItemState = { state: BotState; word: string };

/**
 * A counter on the right of the row (`hx-count`). The bare number is hidden from assistive
 * technology; `label` names the whole row, for example "Needs you, 4 waiting".
 */
export type SidebarItemCount = { value: ReactNode; label: string };

type SidebarItemPlaceProps =
	| { place?: "nav"; current?: boolean; selected?: never }
	| { place: "menu"; current?: never; selected?: never }
	| { place: "option"; selected: boolean; current?: never };

export type SidebarItemProps = Omit<
	ComponentProps<"button">,
	"children" | "className" | "role" | "type" | "aria-current" | "aria-selected"
> &
	SidebarItemPlaceProps & {
		/** The height from the row's context; `nav` (32px) by default. */
		size?: SidebarItemSize;
		media?: SidebarItemMedia;
		/** A quiet row (Search, New bot, New team), text in `muted-foreground`. */
		muted?: boolean;
		/** The name of the row. */
		children: ReactNode;
		/** A side detail after the name, for example the description of a command. */
		sub?: ReactNode;
		state?: SidebarItemState;
		count?: SidebarItemCount;
		/** The keys of a shortcut, for example `["⌘", "K"]`. */
		keys?: readonly string[];
		/** Layout only (margins); the look comes from the other props. */
		className?: string;
	};

/**
 * The classes of `.hx-sidebar-item` without its states: a 32px flex row, 44px on tablet and
 * mobile (G1), with the focus ring of `sidebar-ring` inside. `Menu` builds its rows from it.
 */
export const sidebarItemRow =
	"flex w-full h-8 items-center gap-2.5 px-2 rounded-md border-none bg-transparent font-[family-name:var(--font-sans)] font-normal text-[13px] leading-4 text-sidebar-foreground text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-sidebar-ring focus-visible:-outline-offset-2 tablet:h-11 mobile:h-11";

/**
 * The looks of `.hx-sidebar-item` under the pointer, as the open page (`aria-current="page"`, 500)
 * and as the selected option (`aria-selected="true"` on `accent`). `--ground` is the ground behind
 * the mark of an avatar in the row.
 */
export const sidebarItemStates =
	"[--ground:var(--sidebar)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:[--ground:var(--sidebar-accent)] aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground aria-[current=page]:font-medium aria-[current=page]:[--ground:var(--sidebar-accent)] aria-selected:bg-accent aria-selected:text-accent-foreground";

/** The height of a row per context (`docs/design/bundle.css` lines 224–229, 494, 711, 722). */
export const sidebarItemSizes: Record<SidebarItemSize, string> = {
	nav: "",
	compact: "h-[30px]",
	list: "h-auto min-h-9 items-start py-1.5 tablet:h-auto tablet:min-h-11 mobile:h-auto mobile:min-h-11",
	mention: "h-9",
	cmd: "h-9",
};

/** `.hx-sidebar-item--muted`. */
export const sidebarItemMuted = "text-muted-foreground";

/** `.hx-sidebar-item-name`: takes the free space and ends with "…". */
export const sidebarItemName = "min-w-0 flex-1 truncate border-none";

/** `.hx-sidebar-item-sub`: 12/16 in `muted-foreground`, on one line. */
export const sidebarItemSub =
	"whitespace-nowrap border-none font-normal text-[12px] leading-4 text-muted-foreground";

/** `.hx-sidebar-glyph`: a 20px slot for a 14px icon, `+` or a mark, in `muted-foreground`. */
export const sidebarGlyph =
	"inline-grid size-5 flex-none place-items-center border-none font-[family-name:var(--font-mono)] font-normal text-[13px] leading-none text-muted-foreground";

/** `.hx-team-tile`: a 20px tile, the team colour `--pg` mixed into the ground, two letters. */
export const teamTileClassName =
	"inline-grid size-5 flex-none place-items-center rounded-sm border-none bg-[color:color-mix(in_oklch,var(--pg,#3E8FC2)_26%,var(--background))] font-[family-name:var(--font-sans)] font-semibold text-[10px] leading-none tracking-[-0.02em] text-foreground";

// The avatar palette of docs/design-system.md, section Avatars, as `--pg` of a team tile (the
// same values as the figure colours of BotAvatar). Without a colour the tile uses the default of
// bundle.css (#3E8FC2).
const teamColors: Record<AvatarColor, string> = {
	bernstein: "[--pg:#F2A91E]",
	gletscher: "[--pg:#3E8FC2]",
	koralle: "[--pg:#E5604D]",
	violett: "[--pg:#8B6FD6]",
	gruen: "[--pg:#3FA66B]",
	rosa: "[--pg:#D9609F]",
	gelb: "[--pg:#E0B100]",
	orange: "[--pg:#F2801E]",
};

export type TeamTileProps = Omit<
	ComponentProps<"span">,
	"children" | "className" | "color"
> & {
	/** Two letters of the team's name, for example "Re". */
	letters: string;
	color?: AvatarColor;
	/** Layout only (margins, alignment). */
	className?: string;
};

/**
 * The tile of a team: two letters on the team colour. Implements `hx-team-tile` of
 * `docs/design/bundle.css`; section SidebarItem of `docs/design-system.md` (also used by
 * `NeedCard`). It is `aria-hidden`: the name of the team stands next to it.
 */
export function TeamTile({
	letters,
	color,
	className,
	...props
}: TeamTileProps) {
	return (
		<span
			aria-hidden="true"
			className={cn(teamTileClassName, color && teamColors[color], className)}
			{...props}
		>
			{letters}
		</span>
	);
}

// .hx-count: a pill with the number, `background` on `foreground`.
const countClassName =
	"inline-grid h-4 min-w-4 place-items-center rounded-[8px] border-none bg-foreground px-1 font-[family-name:var(--font-mono)] font-medium text-[11px] leading-none text-background";

// .hx-state in a row: the word, then the mark.
const stateClassName =
	"inline-flex items-center gap-1.5 whitespace-nowrap border-none font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground";

// In the navigation only: the rail (an ancestor with data-nav="rail") centres the row without
// padding or gap, hides name, word, side text and keys (`hx-shell-x`) and puts the counter at the
// top right; the open navigation hides the mark on the avatar (bundle.css lines 446–451).
const rail = {
	row: "rail:relative rail:justify-center rail:gap-0 rail:p-0",
	hidden: "rail:hidden",
	count: "rail:absolute rail:top-0 rail:right-0.5",
	avatar: "not-rail:[&>span]:hidden",
};

function Media({ media, nav }: { media: SidebarItemMedia; nav: boolean }) {
	switch (media.type) {
		case "avatar": {
			const { type: _type, ...avatar } = media;
			return (
				<BotAvatar
					{...avatar}
					size="sm"
					static
					data-slot="avatar"
					className={nav ? rail.avatar : ""}
				/>
			);
		}
		case "team":
			return (
				<TeamTile
					letters={media.letters}
					{...(media.color && { color: media.color })}
					data-slot="team"
				/>
			);
		default:
			return (
				<span aria-hidden="true" data-slot="glyph" className={sidebarGlyph}>
					{media.type === "icon" && <Icon name={media.icon} size={14} />}
					{media.type === "plus" && "+"}
					{media.type === "mark" && (
						<>
							{markMotion}
							<span
								aria-hidden="true"
								data-state={media.state}
								className={markClassName(media.state)}
							/>
						</>
					)}
				</span>
			);
	}
}

/**
 * A row of the navigation, of a menu or of the command menu: leading avatar, glyph or team tile,
 * the name, a side text, the state as word and mark, a counter or keys. Implements
 * `hx-sidebar-item` with `-name`, `-sub`, `--muted`, `hx-sidebar-glyph`, `hx-team-tile`, `hx-count`,
 * `hx-state` and `hx-keys` of `docs/design/bundle.css`, its sizes in `hx-menu--compact`,
 * `hx-menu--list`, `hx-menu--mention` and `hx-cmd-list`, and the rail rules of `hx-shell`;
 * section SidebarItem of `docs/design-system.md`. In the navigation it reads an ancestor with
 * `data-nav="rail"` (set by AppShell): the row is centred, name, word, side text and keys drop
 * out and the counter sits at the top right; without it the mark on the avatar is hidden. In a
 * menu or listbox it ignores `data-nav`. Every text is a prop; a counter's `label` names the row.
 * Not included: the account row (`hx-sidebar-account`), groups and labels (`hx-sidebar-group`,
 * `hx-sidebar-label`, `hx-sidebar-empty`), which belong to AppShell and Menu.
 */
export function SidebarItem({
	place = "nav",
	current,
	selected,
	size = "nav",
	media,
	muted = false,
	children,
	sub,
	state,
	count,
	keys,
	className,
	...props
}: SidebarItemProps) {
	const nav = place === "nav";
	const hide = nav ? rail.hidden : "";
	let roles: ComponentProps<"button">;
	if (place === "menu") roles = { role: "menuitem" };
	else if (place === "option")
		roles = { role: "option", "aria-selected": selected === true };
	else roles = { "aria-current": current ? "page" : undefined };
	return (
		<button
			type="button"
			{...props}
			{...roles}
			aria-label={count ? count.label : props["aria-label"]}
			className={cn(
				sidebarItemRow,
				sidebarItemStates,
				sidebarItemSizes[size],
				muted && sidebarItemMuted,
				nav && rail.row,
				className,
			)}
		>
			{media && <Media media={media} nav={nav} />}
			<span data-slot="name" className={cn(sidebarItemName, hide)}>
				{children}
			</span>
			{sub !== undefined && (
				<span data-slot="sub" className={cn(sidebarItemSub, hide)}>
					{sub}
				</span>
			)}
			{state && (
				<span
					data-slot="state"
					data-state={state.state}
					className={cn(stateClassName, hide)}
				>
					{state.word}
					<span
						aria-hidden="true"
						data-state={state.state}
						className={markClassName(state.state)}
					/>
					{markMotion}
				</span>
			)}
			{keys && <Keys data-slot="keys" keys={keys} className={hide} />}
			{count && (
				<span
					aria-hidden="true"
					data-slot="count"
					className={cn(countClassName, nav && rail.count)}
				>
					{count.value}
				</span>
			)}
		</button>
	);
}
