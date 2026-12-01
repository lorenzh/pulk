import {
	Button,
	Menu,
	type MenuEntry,
	MenuListbox,
	type MenuListboxOption,
	type MenuProps,
	type MenuSide,
	type MenuVariant,
	SegmentedControl,
} from "../../src/index.ts";
import { toJsx } from "../source.ts";
import { type StoryContext, story } from "../story.ts";

type MenuArgs = { variant: MenuVariant; side: MenuSide };

const checked = "[role=menuitemradio][aria-checked=true]";

// The trigger is marked through its props; the menu and its rows render in the portal.
const parts = {
	"[role=menu]": "menu",
	"[role=separator]": "sep",
	"[role=group]": "group",
	[checked]: "radio-checked",
	[`${checked} > span:first-child`]: "radio-name",
	[`${checked} > span:last-child`]: "check",
	"[role=menuitemradio][aria-checked=false]": "radio",
	"[role=menuitem]": "item",
	"[role=menuitem] > span": "item-name",
};

const account: MenuEntry[] = [
	{ type: "header", name: "Lena", meta: "lena@pulk.dev" },
	{ type: "separator" },
	{
		type: "radio",
		label: "Language",
		value: "en",
		options: [
			{ value: "en", label: "English" },
			{ value: "de", label: "Deutsch" },
		],
	},
	{ type: "separator" },
	{ type: "item", label: "Keyboard shortcuts" },
	{ type: "item", label: "Sign out" },
];

const language: MenuEntry[] = [
	{
		type: "radio",
		label: "Language",
		value: "en",
		options: [
			{ value: "en", label: "English" },
			{ value: "de", label: "Deutsch" },
		],
	},
];

// The parts of the new entries (field, side text, keys, submenu, foot) in the account menu of
// docs/screens/shell.md ("Account menu", "Account menu – language").
// Radix renders the open submenu into the case wrapper before the menu, so the menu is named as
// the `[role=menu]` that is not the submenu.
const root = "[role=menu]:not([data-slot=submenu])";

const accountParts = {
	[root]: "menu",
	"[role=separator]": "sep",
	"[role=group]": "group",
	[checked]: "radio-checked",
	[`${checked} > span:first-child`]: "radio-name",
	[`${checked} > span:last-child`]: "check",
	"[role=menuitemradio][aria-checked=false]": "radio",
	"[role=menuitem]": "item",
	"[role=menuitem] > span": "item-name",
	[`${root} > :first-child`]: "header",
	[`${root} > :first-child > span:first-child`]: "name",
	[`${root} > :first-child > span:last-child`]: "meta",
	"[data-slot=field]": "field",
	"[data-slot=field-label]": "field-label",
	"[data-slot=field] [role=radiogroup]": "seg",
	"[data-slot=field] [role=radio][aria-checked=true]": "segment-selected",
	"[data-slot=field] [role=radio][aria-checked=false]": "segment",
	"[role=menuitem][aria-haspopup=menu]": "subtrigger",
	"[role=menuitem][aria-haspopup=menu] > [data-slot=name]": "subtrigger-name",
	"[role=menuitem][aria-haspopup=menu] > [data-slot=sub]": "subtrigger-sub",
	"[role=menuitem][aria-haspopup=menu] > svg": "chevron",
	"[data-slot=keys]": "keys",
	"[data-slot=keys] > kbd": "kbd",
};

const languages = [
	{ value: "en", label: "English" },
	{ value: "de", label: "Deutsch" },
];

// The theme control of the account menu, named by the label of its field.
const themeControl = (labelId: string) => (
	<SegmentedControl
		aria-labelledby={labelId}
		width="fill"
		options={[
			{ value: "light", label: "Light" },
			{ value: "dark", label: "Dark" },
			{ value: "system", label: "System" },
		]}
		defaultValue="light"
	/>
);

// The copied definition of the theme control, printed from the same element.
const themeControlSource = [
	"const themeControl = (labelId: string) => (",
	...toJsx(
		themeControl("labelId"),
		new Map([[SegmentedControl, "SegmentedControl"]]),
		[{ component: SegmentedControl, prop: "aria-labelledby", code: "labelId" }],
	)
		.split("\n")
		.map((line) => `\t${line}`),
	");",
].join("\n");

const accountFull = (open: boolean): MenuEntry[] => [
	{ type: "header", name: "Sam Example", meta: "sam@example.com" },
	{ type: "separator" },
	{ type: "item", label: "Settings" },
	{ type: "item", label: "Machines" },
	{ type: "separator" },
	{ type: "field", label: "Theme", control: themeControl },
	{
		type: "submenu",
		label: "Language",
		value: "en",
		options: languages,
		...(open && { open: true }),
	},
	{ type: "item", label: "Keyboard shortcuts", keys: ["?"] },
	{ type: "separator" },
	{ type: "item", label: "Sign out" },
];

const model: MenuEntry = {
	type: "radio",
	label: "Model",
	value: "sonnet",
	options: [
		{ value: "sonnet", label: "Sonnet" },
		{ value: "opus", label: "Opus" },
	],
};

const commands: MenuListboxOption[][] = [
	[
		{
			id: "list-handoff",
			label: "/handoff",
			sub: "Write a handover and restart the session",
		},
		{
			id: "list-memory",
			label: "/memory",
			sub: "Show what this bot remembers",
		},
	],
	[
		{
			id: "list-compact",
			label: "/compact",
			sub: "Summarize the conversation to free context",
		},
		{ id: "list-review", label: "/review", sub: "Review the current changes" },
	],
];

const listParts = {
	"[role=listbox]": "listbox",
	"[role=group]": "group",
	"[role=group] > :first-child": "label",
	"[role=option][aria-selected=true]": "option-selected",
	"[role=option][aria-selected=true] > [data-slot=name]": "option-name",
	"[role=option][aria-selected=true] > [data-slot=sub]": "option-sub",
	"[role=option][aria-selected=false]": "option",
};

// The page decides what choosing an option does; the catalog keeps the active option.
const choose = () => {};

// An open menu below its trigger; the default variant and side are left out.
const menu =
	(trigger: string, entries: readonly MenuEntry[]) =>
	(args: MenuArgs, { mark, container }: StoryContext): MenuProps => ({
		...(args.variant !== "default" && { variant: args.variant }),
		trigger: (
			<Button {...mark("trigger")} variant="outline">
				{trigger}
			</Button>
		),
		entries,
		...(args.side !== "bottom" && { side: args.side }),
		defaultOpen: true,
		...(container && { container }),
	});

const below = (variant: MenuVariant): MenuArgs => ({ variant, side: "bottom" });

/**
 * The Menu story: the examples of docs/design-system.md, section Menu, and the menus of
 * docs/screens/shell.md ("Account menu", "Account menu – language") and docs/screens/chat.md
 * ("Bot chat – commands and skills", "Team chat – mentioning"), as its presets. Every `Menu`
 * preset is an overlay case (demo/matrix.ts): the menu opens into the case wrapper; the submenu
 * of `account-language` is held open. The listbox presets (`list`, `mention`) show `MenuListbox`
 * inline and are no overlays; their rows are no tab stops.
 */
export const menuStory = story(Menu)<MenuArgs>({
	slug: "menu",
	title: "Menu",
	hx: ["hx-menu", "hx-popover"],
	anchor: "menu",
	components: { Menu, MenuListbox, Button, SegmentedControl },
	controls: {
		variant: {
			type: "select",
			options: ["default", "compact", "account", "language"],
		},
		side: { type: "select", options: ["bottom", "top"] },
	},
	props: menu("Builder", [
		{ type: "label", label: "Bot" },
		{ type: "item", label: "Rename" },
		{ type: "item", label: "Move to team" },
		{ type: "separator" },
		{ type: "item", label: "Delete bot" },
	]),
	render: (props) => <Menu {...props} />,
	example: (_args, preset) => {
		if (preset === "account-theme" || preset === "account-language") {
			return {
				statements: [themeControlSource],
				bindings: [{ value: themeControl, code: "themeControl" }],
			};
		}
		if (preset === "list" || preset === "mention") {
			return {
				params: [{ name: "onChoose", type: 'MenuListboxProps["onChoose"]' }],
				bindings: [{ value: choose, code: "onChoose" }],
			};
		}
		return undefined;
	},
	presets: {
		"account-theme": {
			parts: accountParts,
			args: below("account"),
			props: menu("Account", accountFull(false)),
		},
		"account-language": {
			parts: { ...accountParts, "[data-slot=submenu]": "submenu" },
			args: below("account"),
			props: menu("Account", accountFull(true)),
		},
		"compact-foot": {
			parts: {
				...parts,
				"[data-slot=foot]": "foot",
				"[data-slot=foot] > *": "foot-button",
			},
			args: below("compact"),
			props: menu("Sonnet", [model, { type: "foot", label: "Done" }]),
		},
		list: {
			parts: listParts,
			args: below("default"),
			controls: [],
			render: () => (
				<MenuListbox
					variant="list"
					aria-label="Commands and skills"
					groups={[
						{ label: "pulk", options: commands[0] ?? [] },
						{ label: "Claude Code commands", options: commands[1] ?? [] },
					]}
					activeId="list-handoff"
					onChoose={choose}
				/>
			),
		},
		mention: {
			parts: {
				...listParts,
				"[role=option][aria-selected=true] > [data-slot=avatar]":
					"option-avatar",
				"[role=option][aria-selected=true] [data-slot=handle]": "option-handle",
				"[role=option][aria-selected=true] [data-slot=badge]": "option-badge",
			},
			args: below("default"),
			controls: [],
			render: () => (
				<MenuListbox
					variant="mention"
					aria-label="Mention"
					options={[
						{
							id: "mention-reviewer",
							label: "Reviewer",
							handle: "@reviewer",
							badge: "Bot",
							media: {
								type: "avatar",
								accessory: "brille",
								color: "violett",
								state: "working",
								bare: true,
							},
						},
						{
							id: "mention-researcher",
							label: "Researcher",
							handle: "@researcher",
							badge: "Bot",
							media: {
								type: "avatar",
								accessory: "schal",
								color: "gletscher",
								state: "idle",
								bare: true,
							},
						},
					]}
					activeId="mention-reviewer"
					onChoose={choose}
				/>
			),
		},
		account: {
			parts: {
				...parts,
				"[role=menu] > :first-child": "header",
				"[role=menu] > :first-child > span:first-child": "name",
				"[role=menu] > :first-child > span:last-child": "meta",
			},
			args: below("account"),
			props: menu("Account", account),
		},
		compact: {
			parts,
			args: below("compact"),
			props: menu("Sonnet", [model]),
		},
		default: {
			parts: { ...parts, "[role=menu] > :first-child": "label" },
			args: below("default"),
		},
		language: {
			parts,
			args: below("language"),
			props: menu("English", language),
		},
	},
});
