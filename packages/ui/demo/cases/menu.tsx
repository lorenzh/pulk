import { Button, Menu, type MenuEntry } from "../../src/index.ts";
import type { Case } from "../cases.ts";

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

/**
 * Menu cases: the examples of docs/design-system.md, section Menu, with fixed sample text. Every
 * case is an overlay case (demo/matrix.ts): the menu opens into the case wrapper.
 */
export const menuCases: Record<string, Case> = {
	account: {
		parts: {
			...parts,
			"[role=menu] > :first-child": "header",
			"[role=menu] > :first-child > span:first-child": "name",
			"[role=menu] > :first-child > span:last-child": "meta",
		},
		render: ({ container }) => (
			<Menu
				variant="account"
				trigger={
					<Button data-part="trigger" variant="outline">
						Account
					</Button>
				}
				entries={account}
				defaultOpen
				container={container}
			/>
		),
	},
	compact: {
		parts,
		render: ({ container }) => (
			<Menu
				variant="compact"
				trigger={
					<Button data-part="trigger" variant="outline">
						Sonnet
					</Button>
				}
				entries={[
					{
						type: "radio",
						label: "Model",
						value: "sonnet",
						options: [
							{ value: "sonnet", label: "Sonnet" },
							{ value: "opus", label: "Opus" },
						],
					},
				]}
				defaultOpen
				container={container}
			/>
		),
	},
	default: {
		parts: { ...parts, "[role=menu] > :first-child": "label" },
		render: ({ container }) => (
			<Menu
				trigger={
					<Button data-part="trigger" variant="outline">
						Builder
					</Button>
				}
				entries={[
					{ type: "label", label: "Bot" },
					{ type: "item", label: "Rename" },
					{ type: "item", label: "Move to team" },
					{ type: "separator" },
					{ type: "item", label: "Delete bot" },
				]}
				defaultOpen
				container={container}
			/>
		),
	},
	language: {
		parts,
		render: ({ container }) => (
			<Menu
				variant="language"
				trigger={
					<Button data-part="trigger" variant="outline">
						English
					</Button>
				}
				entries={language}
				defaultOpen
				container={container}
			/>
		),
	},
};
