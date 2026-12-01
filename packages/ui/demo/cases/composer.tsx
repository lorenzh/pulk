import type { ReactNode } from "react";
import {
	ChatAttachments,
	Composer,
	ComposerAttach,
	ComposerBar,
	ComposerChip,
	ComposerField,
	ComposerFoot,
	ComposerHint,
	type ComposerHit,
	type ComposerHits,
	ComposerMeter,
	ComposerPicker,
	ComposerReply,
	ComposerRow,
	ComposerSend,
	ComposerStatus,
	ComposerTools,
	type MenuEntry,
} from "../../src/index.ts";
import type { Case } from "../cases.ts";

// The parts the composer renders itself, marked here; the parts with props are marked there.
const parts = {
	"[data-slot=foot-col]": "col",
	"[data-slot=status-mark]": "status-mark",
	"[data-slot=status-text]": "status-text",
	"[data-slot=status-badge]": "status-badge",
	"[data-slot=stop]": "stop",
	"[data-slot=stop] > svg": "stop-icon",
	"[data-part=attach] > svg": "attach-icon",
	"[data-part=pick] > [data-slot=pick-label]": "pick-label",
	"[data-part=pick] > [data-slot=pick-caret]": "pick-caret",
	"[data-part=send] > svg": "send-icon",
	"[data-slot=meter]": "meter-bar",
	"[data-slot=meter-fill]": "meter-fill",
	"[data-slot=meter-limit]": "meter-limit",
	"[data-slot=meter-value]": "meter-value",
};

const replyParts = {
	"[data-slot=reply-icon]": "reply-icon",
	"[data-slot=reply-icon] > svg": "reply-svg",
	"[data-slot=reply-text]": "reply-text",
	"[data-slot=reply-text] > b": "reply-name",
	"[data-slot=cancel]": "cancel",
	"[data-slot=cancel] > svg": "cancel-icon",
	"[data-part=chip] > svg": "chip-icon",
	"[data-part=chip] > [data-slot=chip-name]": "chip-name",
	"[data-part=chip] > [data-slot=chip-size]": "chip-size",
	"[data-part=chip] > [data-slot=chip-remove]": "chip-remove",
	"[data-part=chip] > [data-slot=chip-remove] > svg": "chip-remove-icon",
};

const checked = "[role=menuitemradio][aria-checked=true]";

// The trigger is marked through its props; the menu and its rows render in the portal.
const menuParts = {
	"[role=menu]": "menu",
	"[role=menu] > [role=group]": "group",
	[checked]: "radio-checked",
	[`${checked} > span:first-child`]: "radio-name",
	[`${checked} > span:last-child`]: "check",
	"[role=menuitemradio][aria-checked=false]": "radio",
	"[data-part=pick] > [data-slot=pick-label]": "pick-label",
	"[data-part=pick] > [data-slot=pick-caret]": "pick-caret",
};

const report = () => {};

// The open lists of the field: the listbox and its rows render inside the field's slot.
const listParts = {
	...parts,
	"[role=listbox]": "listbox",
	"[role=listbox] [role=group]": "group",
	"[role=listbox] [role=group] > :first-child": "label",
	"[role=option][aria-selected=true]": "option-selected",
	"[role=option][aria-selected=true] > [data-slot=name]": "option-name",
	"[role=option][aria-selected=true] > [data-slot=sub]": "option-sub",
	"[role=option][aria-selected=false]": "option",
};

const mentionParts = {
	...listParts,
	"[role=option][aria-selected=true] > [data-slot=avatar]": "option-avatar",
	"[role=option][aria-selected=true] [data-slot=handle]": "option-handle",
	"[role=option][aria-selected=true] [data-slot=badge]": "option-badge",
};

const hit = (value: string, sub: string): ComposerHit => ({
	value,
	label: value,
	sub,
});

const pulk = [
	hit("/handoff", "Write a handover and restart the session"),
	hit("/memory", "Show what this bot remembers"),
	hit("/stop", "Stop the current task"),
];

const review = hit("/review", "Review the current changes");

const claude = [
	hit("/compact", "Summarize the conversation to free context"),
	hit("/clear", "Start over with an empty context"),
	review,
	hit("/init", "Write a CLAUDE.md for this workspace"),
];

const reviewing = hit(
	"/reviewing-changes",
	"Review a diff and write one report with proof",
);
const releases = hit(
	"/cutting-releases",
	"Release workflow from version bump to install",
);

const skills = [
	reviewing,
	releases,
	hit(
		"/frontend-design:frontend-design",
		"Plugin skill · distinctive UI design",
	),
];

const commandHits = (
	groups: { label: string; options: ComposerHit[] }[],
): ComposerHits => ({ "aria-label": "Commands and skills", groups });

const mentionHits: ComposerHits = {
	"aria-label": "Mention",
	options: [
		{
			value: "@reviewer",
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
			value: "@researcher",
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
	],
};

// The open list stands above the composer; the room above it keeps it inside its case.
const above = (content: ReactNode) => (
	<div style={{ paddingTop: 372 }}>{content}</div>
);

const stop = { label: "Stop", onStop: report };

const attach = (
	<ComposerAttach
		data-part="attach"
		aria-label="Add a file, a photo or a camera picture"
		entries={[
			{ type: "item", label: "File" },
			{ type: "item", label: "Photo" },
			{ type: "item", label: "Take a picture" },
		]}
	/>
);

const radio = (label: string, value: string, options: string[]): MenuEntry => ({
	type: "radio",
	label,
	value,
	options: options.map((option) => ({ value: option, label: option })),
});

const picks = (model: string, effort: string, rights: string) => (
	<ComposerBar data-part="bar">
		<ComposerPicker
			data-part="pick"
			label={model}
			entries={[radio("Model", model, [model])]}
		/>
		<ComposerPicker
			data-part="pick-2"
			label={effort}
			entries={[radio("Effort", effort, [effort])]}
		/>
		<ComposerPicker
			data-part="pick-3"
			label={rights}
			entries={[radio("Permissions", rights, [rights])]}
		/>
	</ComposerBar>
);

const send = (
	<ComposerSend
		data-part="send"
		label="Send"
		title="Enter sends · Shift+Enter for a new line"
		onSend={report}
	/>
);

const meter = (value: number, text: string, tokens: string) => (
	<ComposerMeter
		data-part="meter"
		value={value}
		aria-label={`Context used: ${value} %, ${tokens}. The session restarts at 60 %.`}
		title="The session restarts at 60 % and hands over to itself."
	>
		{text}
	</ComposerMeter>
);

const builder = "Message Builder … type / for commands and skills";

const working = (
	<ComposerStatus
		data-part="status"
		state="working"
		badge="1 queued"
		stop={stop}
	>
		Editing src/routes/public.ts
	</ComposerStatus>
);

const botComposer = (
	name: string,
	tools: ReturnType<typeof picks>,
	top?: ReactNode,
	value?: string,
	hits?: ComposerHits,
) => (
	<Composer data-part="composer">
		{top}
		<ComposerRow data-part="row">
			{attach}
			<ComposerField
				data-part="field"
				aria-label={name}
				placeholder={name}
				defaultValue={value}
				{...(hits && { hits, onQuery: report })}
			/>
		</ComposerRow>
		<ComposerTools data-part="tools" send={send}>
			{tools}
		</ComposerTools>
	</Composer>
);

const permissions = [
	"Always ask",
	"Auto-accept edits",
	"Plan only",
	"Allow everything",
];

/**
 * Composer cases: the composer foot of docs/screens/chat.md ("Bot chat – new bot", "– working",
 * "– needs approval", "– reply with attachments", "– permission menu", "Team chat", section
 * Devices; with the open lists of "Bot chat – commands and skills", "– commands, typed "/re"" and
 * "Team chat – mentioning") and the example of section Composer of docs/design-system.md, with fixed English sample
 * text. See the reference file for each case. `permission-menu`, `model-effort-menu` and
 * `attach-menu` are overlay cases (demo/matrix.ts): their menu opens into the case wrapper.
 */
export const composerCases: Record<string, Case> = {
	bot: {
		parts,
		render: () => (
			<ComposerFoot data-part="foot">
				{botComposer(
					"Message Inbox … type / for commands and skills",
					picks("Haiku", "Effort low", "Always ask"),
				)}
				{meter(0, "Context 0 % · 0k / 200k", "0k of 200k tokens")}
			</ComposerFoot>
		),
	},
	status: {
		parts,
		render: () => (
			<ComposerFoot data-part="foot">
				{working}
				{botComposer(
					builder,
					picks("Sonnet", "Effort medium", "Auto-accept edits"),
				)}
				{meter(38, "Context 38 % · 76k / 200k", "76k of 200k tokens")}
			</ComposerFoot>
		),
	},
	waiting: {
		parts,
		render: () => (
			<ComposerFoot data-part="foot">
				<ComposerStatus data-part="status" state="waiting" stop={stop}>
					Paused at git push · waiting for you
				</ComposerStatus>
				{botComposer(
					"Message Reviewer … type / for commands and skills",
					picks("GPT-5 Codex", "Effort high", "Read only"),
				)}
				{meter(31, "Context 31 % · 124k / 400k", "124k of 400k tokens")}
			</ComposerFoot>
		),
	},
	reply: {
		parts: { ...parts, ...replyParts },
		render: () => (
			<ComposerFoot data-part="foot">
				{working}
				{botComposer(
					builder,
					picks("Sonnet", "Effort medium", "Auto-accept edits"),
					<>
						<ComposerReply
							data-part="reply"
							label="Reply to Builder"
							cancelLabel="Cancel reply"
							onCancel={report}
						>
							Understood. I am working on it; the files are in data/inbox/.
						</ComposerReply>
						<ChatAttachments data-part="attachments">
							<ComposerChip
								data-part="chip"
								aria-label="Remove screenshot.png"
								icon="image"
								name="screenshot.png"
								size="212 KB"
								onRemove={report}
							/>
							<ComposerChip
								data-part="chip-2"
								aria-label="Remove notes.md"
								name="notes.md"
								size="2 KB"
								onRemove={report}
							/>
						</ChatAttachments>
					</>,
					"Here are two more files for this.",
				)}
				{meter(38, "Context 38 % · 76k / 200k", "76k of 200k tokens")}
			</ComposerFoot>
		),
	},
	team: {
		parts,
		render: () => (
			<ComposerFoot data-part="foot" variant="team">
				<ComposerStatus data-part="status" state="working">
					Reviewer is working · Checking release-2.4.md
				</ComposerStatus>
				<Composer data-part="composer">
					<ComposerRow data-part="row">
						{attach}
						<ComposerField
							data-part="field"
							aria-label="Message release … mention a bot with @"
							placeholder="Message release … mention a bot with @"
						/>
					</ComposerRow>
					<ComposerTools data-part="tools" send={send}>
						<ComposerHint data-part="hint">
							Enter sends · Shift+Enter for a new line
						</ComposerHint>
					</ComposerTools>
				</Composer>
			</ComposerFoot>
		),
	},
	mobile: {
		parts,
		render: () => (
			<ComposerFoot data-part="foot">
				{working}
				<Composer data-part="composer">
					<ComposerRow data-part="row">
						{attach}
						<ComposerField
							data-part="field"
							rows={1}
							aria-label="Message Builder …"
							placeholder="Message Builder …"
						/>
						<ComposerSend
							data-part="send"
							variant="icon"
							label="Send"
							onSend={report}
						/>
					</ComposerRow>
					<ComposerTools data-part="tools">
						<ComposerBar data-part="bar">
							<ComposerPicker
								data-part="pick"
								label="Sonnet · Medium"
								entries={[]}
							/>
							<ComposerPicker
								data-part="pick-2"
								label="Auto-accept edits"
								entries={[]}
							/>
							<ComposerMeter
								data-part="meter"
								variant="inline"
								value={38}
								aria-label="Context used: 38 %"
							>
								38 %
							</ComposerMeter>
						</ComposerBar>
					</ComposerTools>
				</Composer>
			</ComposerFoot>
		),
	},
	commands: {
		parts: listParts,
		render: () =>
			above(
				<ComposerFoot data-part="foot">
					{working}
					{botComposer(
						builder,
						picks("Sonnet", "Effort medium", "Auto-accept edits"),
						undefined,
						"/",
						commandHits([
							{ label: "pulk", options: pulk },
							{ label: "Claude Code commands", options: claude },
							{ label: "Skills of this bot", options: skills },
						]),
					)}
					{meter(38, "Context 38 % · 76k / 200k", "76k of 200k tokens")}
				</ComposerFoot>,
			),
	},
	"commands-typed": {
		parts: listParts,
		render: () =>
			above(
				<ComposerFoot data-part="foot">
					{working}
					{botComposer(
						builder,
						picks("Sonnet", "Effort medium", "Auto-accept edits"),
						undefined,
						"/re",
						commandHits([
							{ label: "Claude Code commands", options: [review] },
							{ label: "Skills of this bot", options: [reviewing, releases] },
						]),
					)}
					{meter(38, "Context 38 % · 76k / 200k", "76k of 200k tokens")}
				</ComposerFoot>,
			),
	},
	mention: {
		parts: mentionParts,
		render: () =>
			above(
				<ComposerFoot data-part="foot" variant="team">
					<ComposerStatus data-part="status" state="working">
						Reviewer is working · Checking release-2.4.md
					</ComposerStatus>
					<Composer data-part="composer">
						<ComposerRow data-part="row">
							{attach}
							<ComposerField
								data-part="field"
								variant="team"
								aria-label="Message release … mention a bot with @"
								placeholder="Message release … mention a bot with @"
								defaultValue="Thanks. @re"
								hits={mentionHits}
								onQuery={report}
							/>
						</ComposerRow>
						<ComposerTools data-part="tools" send={send}>
							<ComposerHint data-part="hint">
								Enter sends · Shift+Enter for a new line
							</ComposerHint>
						</ComposerTools>
					</Composer>
				</ComposerFoot>,
			),
	},
	"permission-menu": {
		parts: { ...menuParts, "[role=menu] > :first-child": "label" },
		render: ({ container }) => (
			<ComposerPicker
				data-part="pick"
				label="Auto-accept edits"
				aria-label="Permissions · Claude Code, current Auto-accept edits"
				entries={[
					{ type: "label", label: "Permissions · Claude Code" },
					radio("Permissions", "Auto-accept edits", permissions),
				]}
				defaultOpen
				container={container}
			/>
		),
	},
	"model-effort-menu": {
		parts: {
			...menuParts,
			"[role=menu] > :first-child": "label",
			"[data-slot=foot]": "foot",
			"[data-slot=foot] > *": "foot-button",
		},
		render: ({ container }) => (
			<ComposerPicker
				data-part="pick"
				label="Sonnet · Medium"
				aria-label="Model and effort, current Sonnet and Medium"
				entries={[
					{ type: "label", label: "Model" },
					radio("Model", "Sonnet", ["Opus", "Sonnet", "Haiku"]),
					{ type: "label", label: "Effort" },
					radio("Effort", "Medium", ["Low", "Medium", "High"]),
					{ type: "foot", label: "Done" },
				]}
				defaultOpen
				container={container}
			/>
		),
	},
	"attach-menu": {
		parts: {
			"[role=menu]": "menu",
			"[role=menuitem]": "item",
			"[role=menuitem] > span": "item-name",
			"[data-part=attach] > svg": "attach-icon",
		},
		render: ({ container }) => (
			<ComposerAttach
				data-part="attach"
				aria-label="Add a file, a photo or a camera picture"
				entries={[
					{ type: "item", label: "File" },
					{ type: "item", label: "Photo" },
					{ type: "item", label: "Take a picture" },
				]}
				defaultOpen
				container={container}
			/>
		),
	},
};
