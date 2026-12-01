import type { ReactElement, ReactNode } from "react";
import {
	ChatAttachments,
	Composer,
	ComposerAttach,
	ComposerBar,
	ComposerChip,
	ComposerField,
	type ComposerFieldProps,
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
import { type StoryContext, story } from "../story.ts";

type ComposerArgs = { placeholder: string };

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

// What the page does on a query, a send, a stop, a cancelled reply and a removed attachment; the
// catalog does nothing, the copied code takes them as props of the example.
const query = () => {};
const send = () => {};
const stopTask = () => {};
const cancelReply = () => {};
const removeAttachment = () => {};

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

const stop = { label: "Stop", onStop: stopTask };

const attachEntries: MenuEntry[] = [
	{ type: "item", label: "File" },
	{ type: "item", label: "Photo" },
	{ type: "item", label: "Take a picture" },
];

const attach = ({ mark }: StoryContext) => (
	<ComposerAttach
		{...mark("attach")}
		aria-label="Add a file, a photo or a camera picture"
		entries={attachEntries}
	/>
);

const radio = (label: string, value: string, options: string[]): MenuEntry => ({
	type: "radio",
	label,
	value,
	options: options.map((option) => ({ value: option, label: option })),
});

const picks =
	(model: string, effort: string, rights: string) =>
	({ mark }: StoryContext) => (
		<ComposerBar {...mark("bar")}>
			<ComposerPicker
				{...mark("pick")}
				label={model}
				entries={[radio("Model", model, [model])]}
			/>
			<ComposerPicker
				{...mark("pick-2")}
				label={effort}
				entries={[radio("Effort", effort, [effort])]}
			/>
			<ComposerPicker
				{...mark("pick-3")}
				label={rights}
				entries={[radio("Permissions", rights, [rights])]}
			/>
		</ComposerBar>
	);

const sendButton = ({ mark }: StoryContext) => (
	<ComposerSend
		{...mark("send")}
		label="Send"
		title="Enter sends · Shift+Enter for a new line"
		onSend={send}
	/>
);

const meter =
	(value: number, text: string, tokens: string) =>
	({ mark }: StoryContext) => (
		<ComposerMeter
			{...mark("meter")}
			value={value}
			aria-label={`Context used: ${value} %, ${tokens}. The session restarts at 60 %.`}
			title="The session restarts at 60 % and hands over to itself."
		>
			{text}
		</ComposerMeter>
	);

const working = ({ mark }: StoryContext) => (
	<ComposerStatus
		{...mark("status")}
		state="working"
		badge="1 queued"
		stop={stop}
	>
		Editing src/routes/public.ts
	</ComposerStatus>
);

const teamStatus = ({ mark }: StoryContext) => (
	<ComposerStatus {...mark("status")} state="working">
		Reviewer is working · Checking release-2.4.md
	</ComposerStatus>
);

type Part = (context: StoryContext) => ReactElement;

// The composer of a bot chat around its field: the attach button, the field, the pickers and Send.
const botComposer = (
	field: ComposerFieldProps,
	context: StoryContext,
	tools: Part,
	top?: ReactNode,
) => (
	<Composer {...context.mark("composer")}>
		{top}
		<ComposerRow {...context.mark("row")}>
			{attach(context)}
			<ComposerField {...field} />
		</ComposerRow>
		<ComposerTools {...context.mark("tools")} send={sendButton(context)}>
			{tools(context)}
		</ComposerTools>
	</Composer>
);

// The composer of a team chat: no pickers, the hint in their place.
const teamComposer = (field: ComposerFieldProps, context: StoryContext) => (
	<Composer {...context.mark("composer")}>
		<ComposerRow {...context.mark("row")}>
			{attach(context)}
			<ComposerField {...field} />
		</ComposerRow>
		<ComposerTools {...context.mark("tools")} send={sendButton(context)}>
			<ComposerHint {...context.mark("hint")}>
				Enter sends · Shift+Enter for a new line
			</ComposerHint>
		</ComposerTools>
	</Composer>
);

type Fixed = Pick<
	ComposerFieldProps,
	"rows" | "variant" | "defaultValue" | "hits"
>;

// The field: its edited placeholder names it, the rest is fixed by the preset. With hits the
// field is a combobox that reports its query.
const field =
	({ rows, variant, defaultValue, hits }: Fixed = {}) =>
	(args: ComposerArgs, { mark }: StoryContext): ComposerFieldProps => ({
		...mark("field"),
		...(rows !== undefined && { rows }),
		...(variant !== undefined && { variant }),
		"aria-label": args.placeholder,
		placeholder: args.placeholder,
		...(defaultValue !== undefined && { defaultValue }),
		...(hits !== undefined && { hits, onQuery: query }),
	});

const builder = "Message Builder … type / for commands and skills";
const team = "Message release … mention a bot with @";
const sonnet = picks("Sonnet", "Effort medium", "Auto-accept edits");
const meter38 = meter(38, "Context 38 % · 76k / 200k", "76k of 200k tokens");

const permissions = [
	"Always ask",
	"Auto-accept edits",
	"Plan only",
	"Allow everything",
];

// A menu of the composer, open into the case wrapper; it has no field.
const menuPreset = (
	parts: Record<string, string>,
	render: (context: StoryContext) => ReactElement,
) => ({
	parts,
	args: { placeholder: builder },
	controls: [],
	render: (_props: unknown, context: StoryContext) => render(context),
});

/**
 * The Composer story with ComposerFoot, ComposerStatus, ComposerRow, ComposerTools, ComposerBar,
 * the pickers, Send, the meter, the reply line and the attachment chips: the composer foot of
 * docs/screens/chat.md ("Bot chat – new bot", "– working", "– needs approval", "– reply with
 * attachments", "– permission menu", "Team chat", section Devices; with the open lists of "Bot
 * chat – commands and skills", "– commands, typed "/re"" and "Team chat – mentioning") and the
 * example of section Composer of docs/design-system.md, as its presets. The story edits the
 * field. `permission-menu`, `model-effort-menu` and `attach-menu` are overlay cases
 * (demo/matrix.ts): their menu opens into the case wrapper.
 */
export const composerStory = story(ComposerField)<ComposerArgs>({
	slug: "composer",
	title: "Composer",
	hx: ["hx-composer", "hx-chat-foot"],
	anchor: "composer",
	components: {
		ComposerFoot,
		ComposerStatus,
		Composer,
		ComposerRow,
		ComposerField,
		ComposerTools,
		ComposerBar,
		ComposerHint,
		ComposerSend,
		ComposerMeter,
		ComposerAttach,
		ComposerPicker,
		ComposerChip,
		ComposerReply,
		ChatAttachments,
	},
	controls: { placeholder: { type: "text", required: true } },
	props: field(),
	render: (props, context) => (
		<ComposerFoot {...context.mark("foot")}>
			{working(context)}
			{botComposer(props, context, sonnet)}
			{meter38(context)}
		</ComposerFoot>
	),
	example: () => ({
		params: [
			{ name: "onQuery", type: 'NonNullable<ComposerFieldProps["onQuery"]>' },
			{ name: "onSend", type: 'NonNullable<ComposerSendProps["onSend"]>' },
			{ name: "onStop", type: 'ComposerStop["onStop"]' },
			{ name: "onCancelReply", type: 'ComposerReplyProps["onCancel"]' },
			{ name: "onRemoveAttachment", type: 'ComposerChipProps["onRemove"]' },
		],
		bindings: [
			{ value: query, code: "onQuery" },
			{ value: send, code: "onSend" },
			{ value: stopTask, code: "onStop" },
			{ value: cancelReply, code: "onCancelReply" },
			{ value: removeAttachment, code: "onRemoveAttachment" },
		],
	}),
	presets: {
		bot: {
			parts,
			args: { placeholder: "Message Inbox … type / for commands and skills" },
			render: (props, context) => (
				<ComposerFoot {...context.mark("foot")}>
					{botComposer(
						props,
						context,
						picks("Haiku", "Effort low", "Always ask"),
					)}
					{meter(0, "Context 0 % · 0k / 200k", "0k of 200k tokens")(context)}
				</ComposerFoot>
			),
		},
		status: { parts, args: { placeholder: builder } },
		waiting: {
			parts,
			args: {
				placeholder: "Message Reviewer … type / for commands and skills",
			},
			render: (props, context) => (
				<ComposerFoot {...context.mark("foot")}>
					<ComposerStatus
						{...context.mark("status")}
						state="waiting"
						stop={stop}
					>
						Paused at git push · waiting for you
					</ComposerStatus>
					{botComposer(
						props,
						context,
						picks("GPT-5 Codex", "Effort high", "Read only"),
					)}
					{meter(
						31,
						"Context 31 % · 124k / 400k",
						"124k of 400k tokens",
					)(context)}
				</ComposerFoot>
			),
		},
		reply: {
			parts: { ...parts, ...replyParts },
			args: { placeholder: builder },
			props: field({ defaultValue: "Here are two more files for this." }),
			render: (props, context) => (
				<ComposerFoot {...context.mark("foot")}>
					{working(context)}
					{botComposer(
						props,
						context,
						sonnet,
						<>
							<ComposerReply
								{...context.mark("reply")}
								label="Reply to Builder"
								cancelLabel="Cancel reply"
								onCancel={cancelReply}
							>
								Understood. I am working on it; the files are in data/inbox/.
							</ComposerReply>
							<ChatAttachments {...context.mark("attachments")}>
								<ComposerChip
									{...context.mark("chip")}
									aria-label="Remove screenshot.png"
									icon="image"
									name="screenshot.png"
									size="212 KB"
									onRemove={removeAttachment}
								/>
								<ComposerChip
									{...context.mark("chip-2")}
									aria-label="Remove notes.md"
									name="notes.md"
									size="2 KB"
									onRemove={removeAttachment}
								/>
							</ChatAttachments>
						</>,
					)}
					{meter38(context)}
				</ComposerFoot>
			),
		},
		team: {
			parts,
			args: { placeholder: team },
			render: (props, context) => (
				<ComposerFoot {...context.mark("foot")} variant="team">
					{teamStatus(context)}
					{teamComposer(props, context)}
				</ComposerFoot>
			),
		},
		mobile: {
			parts,
			args: { placeholder: "Message Builder …" },
			props: field({ rows: 1 }),
			render: (props, context) => (
				<ComposerFoot {...context.mark("foot")}>
					{working(context)}
					<Composer {...context.mark("composer")}>
						<ComposerRow {...context.mark("row")}>
							{attach(context)}
							<ComposerField {...props} />
							<ComposerSend
								{...context.mark("send")}
								variant="icon"
								label="Send"
								onSend={send}
							/>
						</ComposerRow>
						<ComposerTools {...context.mark("tools")}>
							<ComposerBar {...context.mark("bar")}>
								<ComposerPicker
									{...context.mark("pick")}
									label="Sonnet · Medium"
									entries={[]}
								/>
								<ComposerPicker
									{...context.mark("pick-2")}
									label="Auto-accept edits"
									entries={[]}
								/>
								<ComposerMeter
									{...context.mark("meter")}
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
			args: { placeholder: builder },
			props: field({
				defaultValue: "/",
				hits: commandHits([
					{ label: "pulk", options: pulk },
					{ label: "Claude Code commands", options: claude },
					{ label: "Skills of this bot", options: skills },
				]),
			}),
			render: (props, context) =>
				above(
					<ComposerFoot {...context.mark("foot")}>
						{working(context)}
						{botComposer(props, context, sonnet, undefined)}
						{meter38(context)}
					</ComposerFoot>,
				),
		},
		"commands-typed": {
			parts: listParts,
			args: { placeholder: builder },
			props: field({
				defaultValue: "/re",
				hits: commandHits([
					{ label: "Claude Code commands", options: [review] },
					{ label: "Skills of this bot", options: [reviewing, releases] },
				]),
			}),
			render: (props, context) =>
				above(
					<ComposerFoot {...context.mark("foot")}>
						{working(context)}
						{botComposer(props, context, sonnet, undefined)}
						{meter38(context)}
					</ComposerFoot>,
				),
		},
		mention: {
			parts: mentionParts,
			args: { placeholder: team },
			props: field({
				variant: "team",
				defaultValue: "Thanks. @re",
				hits: mentionHits,
			}),
			render: (props, context) =>
				above(
					<ComposerFoot {...context.mark("foot")} variant="team">
						{teamStatus(context)}
						{teamComposer(props, context)}
					</ComposerFoot>,
				),
		},
		"permission-menu": menuPreset(
			{ ...menuParts, "[role=menu] > :first-child": "label" },
			({ mark, container }) => (
				<ComposerPicker
					{...mark("pick")}
					label="Auto-accept edits"
					aria-label="Permissions · Claude Code, current Auto-accept edits"
					entries={[
						{ type: "label", label: "Permissions · Claude Code" },
						radio("Permissions", "Auto-accept edits", permissions),
					]}
					defaultOpen
					{...(container && { container })}
				/>
			),
		),
		"model-effort-menu": menuPreset(
			{
				...menuParts,
				"[role=menu] > :first-child": "label",
				"[data-slot=foot]": "foot",
				"[data-slot=foot] > *": "foot-button",
			},
			({ mark, container }) => (
				<ComposerPicker
					{...mark("pick")}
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
					{...(container && { container })}
				/>
			),
		),
		"attach-menu": menuPreset(
			{
				"[role=menu]": "menu",
				"[role=menuitem]": "item",
				"[role=menuitem] > span": "item-name",
				"[data-part=attach] > svg": "attach-icon",
			},
			({ mark, container }) => (
				<ComposerAttach
					{...mark("attach")}
					aria-label="Add a file, a photo or a camera picture"
					entries={attachEntries}
					defaultOpen
					{...(container && { container })}
				/>
			),
		),
	},
});
