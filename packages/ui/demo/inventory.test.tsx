import { afterEach, expect, test } from "bun:test";
import { cleanup, render, waitFor } from "@testing-library/react";
import * as ui from "../src/index.ts";
import { AllCases, entries } from "./all.tsx";
import { caseId, type Device, devices, themes } from "./matrix.ts";
import { renderReference } from "./reference.ts";

// Public values and story/preset addresses at product base 062ac9e.
const baselineExports =
	`ApprovalCard Badge BotAvatar Button Callout Card ChatAttachment ChatAttachments ChatDay
ChatEmpty ChatList ChatMention ChatMessage ChatNote ChatOwnMessage ChatQuote ChatStep ChatSteps
ChatThumb Checkbox CodeBlock CommandMenu Composer ComposerAttach ComposerBar ComposerChip
ComposerField ComposerFoot ComposerHint ComposerMeter ComposerPicker ComposerReply ComposerRow
ComposerSend ComposerStatus ComposerTools Dialog EmptyState Field Icon InlineCode Input
KeyboardShortcuts Keys Loader MemoryEntry Menu MenuListbox NeedActions NeedApproval NeedCard
NeedDone NeedList NeedQuestion NeedSub NeedText OptionCard SegmentedControl Select SidebarItem
StateMark Switch Tabs Textarea ToolCall cn`.split(/\s+/);
const baselinePresets = `button default secondary outline ghost destructive sm lg disabled outline-disabled ghost-disabled ghost-pressed icon icon-sm
field input input-mono input-invalid input-disabled textarea textarea-mono textarea-invalid textarea-disabled
select default placeholder narrow disabled open
checkbox unchecked checked rows
switch on off off-state on-state disabled disabled-on
tabs segment line
segmented-control default fill
menu account-theme account-language compact-foot list mention account compact default language
dialog default list
state-mark idle thinking working waiting blocked done offline loading
bot-avatar ohne-bernstein schal-gletscher muetze-koralle brille-violett kopfhoerer-gruen fliege-rosa schopf-gelb helm-orange sm lg xl offline static bare loading photo photo-offline human human-photo
badge default primary outline outline-mono destructive success warning info warn-soft info-soft ok-soft
card default body
callout info ok warn
loader default md lg
empty-state default stack center
icon 10 12 14 16
keys single combo word
sidebar-item nav-open-bot-current nav-open-bot nav-open-search nav-open-needs nav-open-new nav-open-team nav-open-team-color nav-rail-bot-current nav-rail-bot nav-rail-search nav-rail-needs nav-rail-new nav-rail-team nav-rail-team-color menu compact list-selected list mention cmd-bot cmd-extension
code-block default head command terminal callout inline
tool-call collapsed open-failed running
approval-card default error mobile
need-card blocked approval approval-error question question-answering team-paused team-mention done list
memory-entry pending approved history-open list
option-card machine machine-offline harness harness-disabled
chat-message day list bot bot-attachment mine-quote mine-attachments team-mine team-bot approval tool-calls step note empty
composer bot status waiting reply team mobile commands commands-typed mention permission-menu model-effort-menu attach-menu
command-menu default typed empty
keyboard-shortcuts default`;

afterEach(cleanup);

let referenceDocument: Document | undefined;

// This reference document is immutable. Keep all matches so duplicate case IDs still fail.
const referenceCases = new Map<string, Element[]>();
function referenceInventory() {
	if (referenceDocument) return referenceDocument;
	referenceDocument = new DOMParser().parseFromString(
		renderReference(),
		"text/html",
	);
	for (const wrapper of referenceDocument.querySelectorAll<HTMLElement>(
		"[data-case]",
	)) {
		const id = wrapper.dataset.case ?? "";
		const matches = referenceCases.get(id);
		if (matches) matches.push(wrapper);
		else referenceCases.set(id, [wrapper]);
	}
	return referenceDocument;
}

function matrix(component: string, preset: string) {
	return themes.flatMap((theme) =>
		devices.map((device) => caseId(component, preset, theme, device)),
	);
}

test("the public barrel retains its existing values", () => {
	expect(Object.keys(ui)).toEqual(expect.arrayContaining(baselineExports));
});

test("both inventories keep all 1,110 baseline case ids", () => {
	const expected = baselinePresets.split("\n").flatMap((line) => {
		const [component = "", ...presets] = line.split(" ");
		return presets.flatMap((preset) => matrix(component, preset));
	});
	expect(expected).toHaveLength(1110);
	const reference = referenceInventory();
	const referenceIds = [...reference.querySelectorAll("[data-case]")].map(
		(element) => element.getAttribute("data-case"),
	);
	expect(referenceIds).toEqual(expect.arrayContaining(expected));
	expect(entries.map((entry) => entry.id)).toEqual(
		expect.arrayContaining(expected),
	);
});

// Spec §3.9. Add each packet's presets here, independently of both registries.
const requiredParts = {
	logo: {
		sidebar: ["logo", "outline"],
		auth: ["logo", "outline"],
	},
};

function checkParts(root: ParentNode, id: string, parts: readonly string[]) {
	const wrappers =
		root === referenceDocument
			? (referenceCases.get(id) ?? [])
			: root.querySelectorAll(`[data-case="${id}"]`);
	expect({ id, count: wrappers.length }).toEqual({ id, count: 1 });
	for (const part of parts) {
		const count = wrappers[0]?.querySelectorAll(`[data-part="${part}"]`).length;
		expect({ id, part, count }).toEqual({ id, part, count: 1 });
	}
}

function checkInventory(root: ParentNode) {
	for (const [component, presets] of Object.entries(requiredParts)) {
		for (const [preset, parts] of Object.entries(presets)) {
			for (const id of matrix(component, preset)) {
				checkParts(root, id, parts);
			}
		}
	}
}

test("the rendered catalog includes each required part in all 12 Logo cases", () => {
	const cases = Object.keys(requiredParts.logo).flatMap((preset) =>
		matrix("logo", preset),
	);
	expect(
		entries
			.filter((entry) => entry.key.startsWith("logo/"))
			.map(({ id }) => id),
	).toEqual(cases);
	const { container } = render(
		cases.map((id) => <AllCases key={id} route={{ kind: "case", id }} />),
	);
	checkInventory(container);
});

test("the reference includes each required part in all 12 Logo cases", () => {
	const reference = referenceInventory();
	expect(reference.querySelectorAll('[data-case^="logo/"]')).toHaveLength(12);
	checkInventory(reference);
});

// §3.1 and §3.9 define these expected parts independently of either renderer.
const shellPresets = ["default", "open", "rail", "panel", "loading", "offline"];
const shellCases = shellPresets.flatMap((preset) =>
	matrix("app-shell", preset),
);

function shellParts(preset: string, device: Device) {
	const parts = ["shell", "main", "head", "title"];
	if (device !== "mobile" || preset === "open")
		parts.push(
			"navigation",
			"navigation-head",
			"brand",
			"search",
			"account-foot",
			"account",
		);
	if (device === "mobile" && preset === "open") parts.push("scrim");
	if (preset === "panel") {
		parts.push("panel", "panel-head");
		if (device !== "mobile") parts.push("grip");
	}
	if (preset === "offline") parts.push("status");
	if (preset === "loading") parts.push("skeleton");
	return parts;
}

function checkShell(root: ParentNode) {
	for (const preset of shellPresets) {
		for (const device of devices) {
			const parts = shellParts(preset, device);
			for (const theme of themes)
				checkParts(root, caseId("app-shell", preset, theme, device), parts);
		}
	}
}

test("all 36 AppShell cases contain the required parts on each side", () => {
	expect(
		entries.filter((e) => e.key.startsWith("app-shell/")).map((e) => e.id),
	).toEqual(shellCases);
	const reference = referenceInventory();
	expect(reference.querySelectorAll('[data-case^="app-shell/"]')).toHaveLength(
		36,
	);
	checkShell(reference);
	const live = render(
		shellCases.map((id) => <AllCases key={id} route={{ kind: "case", id }} />),
	);
	checkShell(live.container);
});

// §3.3 and §3.9 define the expected AuthCard parts before either side renders.
const authParts = [
	"auth",
	"frame",
	"brand",
	"wordmark",
	"tools",
	"field",
	"submit",
];
const authPresets = {
	default: authParts,
	error: [...authParts, "error"],
	busy: authParts,
	"language-menu": [...authParts, "menu", "language-row"],
};

test("all 24 AuthCard cases have the required parts on each side, including the portal", async () => {
	const cases = Object.entries(authPresets).flatMap(([preset, parts]) =>
		matrix("auth-card", preset).map((id) => ({ id, parts })),
	);
	expect(cases).toHaveLength(24);
	expect(
		entries
			.filter(({ key }) => key.startsWith("auth-card/"))
			.map(({ id }) => id),
	).toEqual(cases.map(({ id }) => id));

	const reference = referenceInventory();
	expect(reference.querySelectorAll('[data-case^="auth-card/"]')).toHaveLength(
		24,
	);
	const live = render(
		cases.map(({ id }) => <AllCases key={id} route={{ kind: "case", id }} />),
	);
	for (const { id, parts } of cases) checkParts(reference, id, parts);
	await waitFor(() => {
		for (const { id, parts } of cases) checkParts(live.container, id, parts);
	});
});

// §3.4, §3.6 and §3.9 define these parts independently of the two renderers.
const pagePresets = {
	default: [
		"section",
		"fields",
		"tight-fields",
		"footer",
		"note",
		"cancel",
		"submit",
		"breadcrumb",
		"page-link",
		"input",
	],
	"wide-list": ["section", "fields"],
	needs: ["section", "fields"],
	index: ["section", "fields", "index-row"],
	loading: [
		"skeleton",
		"skeleton-bar",
		"footer",
		"note",
		"cancel",
		"submit",
		"breadcrumb",
	],
};
const itemListPresets = {
	plain: ["selected-row", "mark", "subline", "builder-subline", "meta"],
	bordered: ["mark", "subline", "action", "offline"],
	wrap: ["mark", "action", "detail"],
	compact: ["checked-row", "checkbox"],
	link: ["link", "subline", "mark"],
};

test("all 60 Page and ItemList cases have the required parts on each side", () => {
	const cases = [
		...Object.entries(pagePresets).flatMap(([preset, parts]) =>
			matrix("page", preset).map((id) => ({
				id,
				parts: [
					"head",
					"title",
					"scroll",
					"column",
					...(id.endsWith("/mobile")
						? parts.filter((part) => part !== "note")
						: parts),
				],
			})),
		),
		...Object.entries(itemListPresets).flatMap(([preset, parts]) =>
			matrix("item-list", preset).map((id) => ({
				id,
				parts: ["list", "row", "row-title", ...parts],
			})),
		),
	];
	expect(cases).toHaveLength(60);
	expect(
		entries
			.filter(({ key }) => /^(page|item-list)\//.test(key))
			.map(({ id }) => id),
	).toEqual(cases.map(({ id }) => id));
	const reference = referenceInventory();
	expect(
		reference.querySelectorAll(
			'[data-case^="page/"], [data-case^="item-list/"]',
		),
	).toHaveLength(60);
	const live = render(
		cases.map(({ id }) => <AllCases key={id} route={{ kind: "case", id }} />),
	);
	for (const { id, parts } of cases) {
		checkParts(reference, id, parts);
		checkParts(live.container, id, parts);
	}
	for (const root of [reference, live.container]) {
		expect(
			root.querySelectorAll(
				'[data-case^="page/loading/"] [data-part="section"]',
			),
		).toHaveLength(0);
		expect(
			root.querySelectorAll(
				'[data-case^="page/"][data-device="mobile"] [data-part="note"]',
			),
		).toHaveLength(0);
	}
});

test("all 24 Settings cases have the required parts on each side", () => {
	const required = ["layout", "head", "title", "scroll"];
	const detail = ["body", "section", "fields"];
	const profile = ["footer", "save", "name"];
	const expected = ["profile", "appearance", "security", "overview"].flatMap(
		(preset) =>
			matrix("settings", preset).map((id) => {
				const mobile = id.endsWith("/mobile");
				const parts = mobile
					? ["back"]
					: ["nav", "section-link", "current-link"];
				if (mobile && preset === "overview")
					return {
						id,
						parts: [...required, "overview", "overview-row", "summary"],
					};
				const mode =
					preset === "appearance"
						? ["notice", "notice-mark"]
						: preset === "security"
							? ["point-action", "compact-row"]
							: profile;
				return { id, parts: [...required, ...parts, ...detail, ...mode] };
			}),
	);
	expect(expected).toHaveLength(24);
	expect(
		entries
			.filter(({ key }) => key.startsWith("settings/"))
			.map(({ id }) => id),
	).toEqual(expected.map(({ id }) => id));
	const reference = referenceInventory();
	expect(reference.querySelectorAll('[data-case^="settings/"]')).toHaveLength(
		24,
	);
	const live = render(
		expected.map(({ id }) => (
			<AllCases key={id} route={{ kind: "case", id }} />
		)),
	);
	for (const { id, parts } of expected) {
		checkParts(reference, id, parts);
		checkParts(live.container, id, parts);
	}
});

const dataCases = [
	...matrix("grid-list", "machines").map((id) => ({
		id,
		parts: [
			"frame",
			"row",
			"name",
			"subline",
			"chevron",
			...(!id.endsWith("/mobile") ? ["bots"] : []),
			...(id.endsWith("/desktop") ? ["header", "harnesses", "version"] : []),
		],
	})),
	...matrix("grid-list", "loading").map((id) => ({
		id,
		parts: ["frame", "skeleton", "skeleton-bar"],
	})),
	...["static", "interactive", "empty"].flatMap((preset) =>
		matrix("data-table", preset).map((id) => ({
			id,
			parts: [
				"table",
				"header",
				...(preset === "empty"
					? []
					: ["row", "ordinary", "numeric", "status", "state"]),
				...(preset === "interactive" ? ["selected-row"] : []),
			],
		})),
	),
];
test("the 30 GridList and DataTable cases complete the 1,296-case matrix", () => {
	expect(dataCases).toHaveLength(30);
	expect(
		entries
			.filter((e) => /^(grid-list|data-table)\//.test(e.key))
			.map((e) => e.id),
	).toEqual(dataCases.map((e) => e.id));
	const ref = referenceInventory();
	expect(entries).toHaveLength(1296);
	expect(ref.querySelectorAll("[data-case]")).toHaveLength(entries.length);
});

test.each(dataCases)(
	"both sides contain the required parts of $id",
	({ id, parts }) => {
		const live = render(<AllCases route={{ kind: "case", id }} />);
		checkParts(referenceInventory(), id, parts);
		checkParts(live.container, id, parts);
	},
);
