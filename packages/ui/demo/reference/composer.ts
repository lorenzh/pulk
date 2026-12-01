import { icon } from "./icon.ts";

const mark = (state: string) =>
	`<span class="hx-mark" data-state="${state}" aria-hidden="true" data-part="status-mark"></span>`;

const stop = `<button type="button" class="hx-btn hx-btn--outline hx-btn--sm" data-part="stop">${icon("stop", 10, "stop-icon")}Stop</button>`;

const status = (state: string, text: string, extra: string) =>
	`<div class="hx-chat-status" role="status" data-part="status">${mark(state)}<span class="hx-chat-status-text" data-part="status-text">${text}</span>${extra}</div>`;

const queued = `<span class="hx-badge hx-badge--outline" data-part="status-badge">1 queued</span>`;

const attach = `<button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false" data-part="attach">${icon("plus", 16, "attach-icon")}</button>`;

const field = (name: string, rows = 2, value = "") =>
	`<textarea class="hx-composer-input" rows="${rows}" aria-label="${name}" placeholder="${name}" data-part="field">${value}</textarea>`;

// The field with its lists: a combobox, as the screens' field with `aria-autocomplete="list"`.
const listField = (name: string, value: string) =>
	`<textarea class="hx-composer-input" rows="2" role="combobox" aria-label="${name}" aria-autocomplete="list" aria-expanded="true" placeholder="${name}" data-part="field">${value}</textarea>`;

// The open list above the composer: its bottom 4px above the composer's border, its left edge on
// the composer's left edge (the page's position of section Menu, see the comment below).
const listbox = (variant: string, label: string, rows: string) =>
	`<div class="hx-popover hx-menu hx-menu--${variant}" role="listbox" aria-label="${label}" style="position: absolute; left: -1px; bottom: calc(100% + 5px); z-index: 50" data-part="listbox">${rows}</div>`;

const optionRow = (selected: boolean, content: string, marked: boolean) =>
	`<button type="button" class="hx-sidebar-item" role="option" aria-selected="${selected}" tabindex="-1"${marked ? ` data-part="${selected ? "option-selected" : "option"}"` : ""}>${content}</button>`;

const command = (name: string, sub: string, marked: boolean) =>
	`<span class="hx-sidebar-item-name"${marked ? ` data-part="option-name"` : ""}>${name}</span><span class="hx-sidebar-item-sub"${marked ? ` data-part="option-sub"` : ""}>${sub}</span>`;

// Rows of a command group; the first row of the first group is selected and marked, as is the
// first unselected row of the list (`option`, at index `option` of this group).
const commands = (
	label: string,
	rows: readonly (readonly [string, string])[],
	first: boolean,
	option = first ? 1 : -1,
) =>
	`<div class="hx-menu-group" role="group" aria-label="${label}"${first ? ` data-part="group"` : ""}><span class="hx-sidebar-label"${first ? ` data-part="label"` : ""}>${label}</span>${rows
		.map(([name, sub], index) => {
			const selected = first && index === 0;
			return optionRow(
				selected,
				command(name, sub, selected),
				selected || index === option,
			);
		})
		.join("")}</div>`;

// The small avatar of a mention row (`BotAvatar` `sm`, `static`, without its mark); the figure is
// not a part here.
const avatar = (pg: string, marked: boolean) =>
	`<span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true" style="--pg: ${pg}"${marked ? ` data-part="option-avatar"` : ""}><svg class="pg" viewBox="8 0 48 48" aria-hidden="true"></svg></span>`;

const mention = (pg: string, name: string, handle: string, marked: boolean) =>
	`${avatar(pg, marked)}<span class="hx-sidebar-item-name"${marked ? ` data-part="option-name"` : ""}>${name}</span><span class="hx-sidebar-item-sub" style="display: inline-flex; align-items: center; gap: 10px"${marked ? ` data-part="option-sub"` : ""}><span class="hx-mono"${marked ? ` data-part="option-handle"` : ""}>${handle}</span><span class="hx-badge hx-badge--outline"${marked ? ` data-part="option-badge"` : ""}>Bot</span></span>`;

// The room above an open list keeps it inside its case, as in the catalog.
const above = (content: string) =>
	`<div style="padding-top: 372px">${content}</div>`;

const pick = (text: string, part: string, label = "") =>
	`<button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false"${label && ` aria-label="${label}"`} data-part="${part}"><span${part === "pick" ? ` data-part="pick-label"` : ""}>${text}</span><span class="hx-composer-caret" aria-hidden="true"${part === "pick" ? ` data-part="pick-caret"` : ""}>▾</span></button>`;

const send = `<button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line" data-part="send">Send${icon("send", 16, "send-icon")}</button>`;

const sendIcon = `<button type="button" class="hx-btn hx-btn--icon hx-btn--sm hx-composer-send" aria-label="Send" data-part="send">${icon("send", 16, "send-icon")}</button>`;

const bar = (picks: string) =>
	`<div class="hx-composer-bar" data-part="bar">${picks}</div>`;

const tools = (content: string) =>
	`<div class="hx-composer-tools" data-part="tools">${content}</div>`;

const toolsWithSend = (content: string) =>
	tools(`${content}<span class="hx-grow"></span>${send}`);

const row = (content: string) =>
	`<div class="hx-composer-row" data-part="row">${content}</div>`;

const composer = (content: string) =>
	`<div class="hx-composer" data-part="composer">${content}</div>`;

const meter = (value: number, text: string, tokens: string) =>
	`<div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" aria-label="Context used: ${value} %, ${tokens}. The session restarts at 60 %." title="The session restarts at 60 % and hands over to itself." data-part="meter"><span class="hx-meter" aria-hidden="true" data-part="meter-bar"><span class="hx-meter-fill" style="width:${value}%" data-part="meter-fill"></span><span class="hx-meter-limit" style="left:60%" data-part="meter-limit"></span></span><span data-part="meter-value">${text}</span></div>`;

const inlineMeter = `<div class="hx-composer-ctx hx-composer-ctx--inline" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38" aria-label="Context used: 38 %" data-part="meter"><span class="hx-meter hx-meter--sm" aria-hidden="true" data-part="meter-bar"><span class="hx-meter-fill" style="width:38%" data-part="meter-fill"></span></span><span data-part="meter-value">38 %</span></div>`;

const foot = (content: string, modifier = "") =>
	`<div class="hx-chat-foot${modifier}" data-part="foot"><div class="hx-chat-foot-col" data-part="col">${content}</div></div>`;

const builder = "Message Builder … type / for commands and skills";

const picks = (model: string, effort: string, rights: string) =>
	bar(
		`${pick(model, "pick")}${pick(effort, "pick-2")}${pick(rights, "pick-3")}`,
	);

// The reply line and the attachment chips of "Bot chat – reply with attachments". The screen's
// export has lost their layout (see the comment below).
const reply = `<div style="display: flex; align-items: center; gap: 8px" data-part="reply"><span class="hx-icon" data-part="reply-icon">${icon("reply", 14, "reply-svg")}</span><span class="hx-grow" style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 400 12px/18px var(--font-sans); color: var(--muted-foreground)" data-part="reply-text"><b style="font-weight: 500; color: var(--foreground)" data-part="reply-name">Reply to Builder</b> Understood. I am working on it; the files are in data/inbox/.</span><button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Cancel reply" data-part="cancel">${icon("close", 14, "cancel-icon")}</button></div>`;

const chip = (
	kind: string,
	name: string,
	size: string,
	part: string,
	marked: boolean,
) => {
	const p = (suffix: string) =>
		marked ? ` data-part="${part}-${suffix}"` : "";
	const svg = icon(kind, 14, `${part}-icon`);
	const close = icon("close", 10, `${part}-remove-icon`);
	return `<button type="button" class="hx-attachment" aria-label="Remove ${name}" data-part="${part}">${
		marked ? svg : svg.replace(/ data-part="[^"]*"/, "")
	}<span${p("name")}>${name}</span><small${p("size")}>${size}</small><span class="hx-icon" aria-hidden="true"${p("remove")}>${
		marked ? close : close.replace(/ data-part="[^"]*"/, "")
	}</span></button>`;
};

const attachments = `<div class="hx-row" data-part="attachments">${chip("image", "screenshot.png", "212 KB", "chip", true)}${chip("file", "notes.md", "2 KB", "chip-2", false)}</div>`;

// The open menus of the pickers and the attach button, as the Menu reference draws them: the menu
// stands in a block as wide as its content, after its trigger.
const float = (menu: string) => `<div style="width: max-content">${menu}</div>`;

const check = `<span class="hx-menu-check" aria-hidden="true" data-part="check">✓</span>`;

const radio = (text: string, checked: boolean, marked: boolean) => {
	const part = (name: string) => (marked ? ` data-part="${name}"` : "");
	return checked
		? `<div class="hx-sidebar-item" role="menuitemradio" aria-checked="true" tabindex="-1"${part("radio-checked")}><span class="hx-sidebar-item-name"${part("radio-name")}>${text}</span>${marked ? check : check.replace(' data-part="check"', "")}</div>`
		: `<div class="hx-sidebar-item" role="menuitemradio" aria-checked="false" tabindex="-1"${part("radio")}><span class="hx-sidebar-item-name">${text}</span></div>`;
};

const radios = (
	label: string,
	options: readonly string[],
	current: string,
	marked: boolean,
) =>
	`<div class="hx-menu-group" role="group" aria-label="${label}"${marked ? ` data-part="group"` : ""}>${options
		.map((option, index) =>
			radio(
				option,
				option === current,
				marked && (option === current || index === 0),
			),
		)
		.join("")}</div>`;

const menuLabel = (text: string, marked: boolean) =>
	`<div class="hx-sidebar-label"${marked ? ` data-part="label"` : ""}>${text}</div>`;

const menuItem = (text: string, marked: boolean) =>
	`<div class="hx-sidebar-item" role="menuitem" tabindex="-1"${marked ? ` data-part="item"` : ""}><span class="hx-sidebar-item-name"${marked ? ` data-part="item-name"` : ""}>${text}</span></div>`;

const openPick = (text: string, label: string) =>
	pick(text, "pick", label).replace(
		'aria-expanded="false"',
		'aria-expanded="true"',
	);

const pulk = [
	["/handoff", "Write a handover and restart the session"],
	["/memory", "Show what this bot remembers"],
	["/stop", "Stop the current task"],
] as const;

const claude = [
	["/compact", "Summarize the conversation to free context"],
	["/clear", "Start over with an empty context"],
	["/review", "Review the current changes"],
	["/init", "Write a CLAUDE.md for this workspace"],
] as const;

const skills = [
	["/reviewing-changes", "Review a diff and write one report with proof"],
	["/cutting-releases", "Release workflow from version bump to install"],
	["/frontend-design:frontend-design", "Plugin skill · distinctive UI design"],
] as const;

const commandFoot = (value: string, groups: string) =>
	above(
		foot(
			`${status("working", "Editing src/routes/public.ts", `${queued}${stop}`)}${composer(
				`${listbox("list", "Commands and skills", groups)}${row(
					`${attach}${listField(builder, value)}`,
				)}${toolsWithSend(picks("Sonnet", "Effort medium", "Auto-accept edits"))}`,
			)}${meter(38, "Context 38 % · 76k / 200k", "76k of 200k tokens")}`,
		),
	);

/**
 * Reference markup of the Composer cases, from the example of section Composer of
 * docs/design-system.md and the composer foot of docs/screens/chat.md: `bot` the foot of "Bot
 * chat – new bot" (no status line, the meter at 0 %), `status` the foot of "Bot chat – working"
 * (status line with the `working` mark, the outline badge "1 queued" and Stop), `waiting` the foot
 * of "Bot chat – needs approval" (status line with the `waiting` mark and Stop, no badge), `reply`
 * the foot of "Bot chat – reply with attachments", `team` the foot of "Team chat" (status line
 * without Stop, the hint and Send, no meter), `mobile` the phone composer of section Devices
 * (one row with `+`, a one-line field and the icon-only Send; below it the shared picker
 * "Sonnet · Medium", the permissions picker and the inline meter), and the overlay cases
 * `permission-menu` ("Bot chat – permission menu"), `model-effort-menu` (the phone's menu
 * "Model and effort" with a group per setting and "Done" in `hx-menu-foot`) and `attach-menu`
 * (the menu of `+`: File, Photo, Take a picture), each the trigger and the open menu.
 *
 * The open lists: `commands` the foot of "Bot chat – commands and skills" (`/` typed, three groups,
 * the first row selected), `commands-typed` that of "Bot chat – commands, typed "/re"" (two groups,
 * `/review` selected) and `mention` that of "Team chat – mentioning" ("Thanks. @re" typed, Reviewer
 * selected), each the status line, the composer with the open list and the meter (none in a team).
 *
 * Deviations from the screens, recorded here:
 * - The screens' line breaks and indentation between the elements are left out (they stand in
 *   flex rows and columns).
 * - The screens wrap the attach button and every picker in a plain `<div>`; the section example
 *   has no wrapper, and the component renders the button itself as the menu's trigger (the design
 *   system wins, E15).
 * - Send stands after `span.hx-grow`, as in the section example; the screens leave the spacer out,
 *   so that Send would stand next to the pickers, not "on the right" as the screens describe it
 *   (E15).
 * - The Stop icon and every other icon use the frame of section Icons (1.5px stroke,
 *   `currentColor`); the screen's Stop SVG has no stroke attributes (the stop icon is filled).
 * - The meter's fill and limit carry their position inline (`width`, `left`), as the section
 *   example; the screen's export has lost these styles.
 * - The textarea of a case without an open list leaves out `aria-autocomplete="list"`, which
 *   belongs to the lists of `/` and `@`; every textarea holds its text as content (a textarea has
 *   no `value` attribute).
 * - The reply line and the attachment row lost their classes in the screen's export. The
 *   attachments stand in `div.hx-row`, as the attachments of section ChatMessage (E15). The reply
 *   line is a flex row with an 8px gap: `span.hx-icon` with the `reply` icon, the text in the type
 *   of the quote (`hx-quote`: 12/18 in `muted-foreground`, the name in `<b>` 500 in `foreground`),
 *   one line that shortens with "…" and takes the remaining width (`hx-grow`), and the ghost icon
 *   button "Cancel reply" (section Composer: "a line with the quote and ×").
 * - The hint of the team composer lost its class in the export; it is `span.hx-hint` (12/16 in
 *   `muted-foreground`), the hint text of the design system, with `span.hx-grow` before Send.
 * - The phone composer has no screen markup; it follows the section's phone rules and example
 *   (Send in the row as `hx-btn--icon hx-btn--sm hx-composer-send`, the meter as the last child of
 *   the bar). Its field has one row and the placeholder without the hint on `/`, as section
 *   Devices of the screen says.
 * - The open list stands in `hx-composer` before the row, as in the screens, but placed by the
 *   page (section Menu: "The page provides position, inset and z-index"; section Composer: "`/`
 *   opens `hx-menu hx-menu--list` above the field"): absolute in the composer (`position:
 *   relative`), its bottom 4px above the composer's border, its left edge on the composer's left
 *   edge, `z-index` 50 as the other menus. The screens' export has no position, so the list would
 *   push the field down inside the composer box (the design system wins, E15).
 * - The rows of the lists show the command as `hx-sidebar-item-name` and its description as
 *   `hx-sidebar-item-sub`, and a mention row its handle in `hx-mono` and the badge inside
 *   `hx-sidebar-item-sub`, as the `list` and `mention` cases of the Menu reference (the screens'
 *   export has lost these classes); rows have `tabindex="-1"` (the field keeps the focus).
 * - The field of a case with an open list is a combobox (`role`, `aria-expanded`), as the
 *   component renders it; the screens' field has `aria-autocomplete="list"` only.
 * - The picker menus put their radio rows into `hx-menu-group[role=group]`, as every radio row of
 *   `Menu` stands in a named group, and leave out the menu's own `aria-label` (Radix names a menu
 *   by its trigger). Rows are `div` with `tabindex="-1"` as Radix renders them.
 */
export const composerReference: Record<string, string> = {
	bot: foot(
		`${composer(
			`${row(`${attach}${field("Message Inbox … type / for commands and skills")}`)}${toolsWithSend(
				picks("Haiku", "Effort low", "Always ask"),
			)}`,
		)}${meter(0, "Context 0 % · 0k / 200k", "0k of 200k tokens")}`,
	),
	status: foot(
		`${status("working", "Editing src/routes/public.ts", `${queued}${stop}`)}${composer(
			`${row(`${attach}${field(builder)}`)}${toolsWithSend(
				picks("Sonnet", "Effort medium", "Auto-accept edits"),
			)}`,
		)}${meter(38, "Context 38 % · 76k / 200k", "76k of 200k tokens")}`,
	),
	waiting: foot(
		`${status("waiting", "Paused at git push · waiting for you", stop)}${composer(
			`${row(`${attach}${field("Message Reviewer … type / for commands and skills")}`)}${toolsWithSend(
				picks("GPT-5 Codex", "Effort high", "Read only"),
			)}`,
		)}${meter(31, "Context 31 % · 124k / 400k", "124k of 400k tokens")}`,
	),
	reply: foot(
		`${status("working", "Editing src/routes/public.ts", `${queued}${stop}`)}${composer(
			`${reply}${attachments}${row(
				`${attach}${field(builder, 2, "Here are two more files for this.")}`,
			)}${toolsWithSend(picks("Sonnet", "Effort medium", "Auto-accept edits"))}`,
		)}${meter(38, "Context 38 % · 76k / 200k", "76k of 200k tokens")}`,
	),
	team: foot(
		`${status("working", "Reviewer is working · Checking release-2.4.md", "")}${composer(
			`${row(`${attach}${field("Message release … mention a bot with @")}`)}${toolsWithSend(
				`<span class="hx-hint" data-part="hint">Enter sends · Shift+Enter for a new line</span>`,
			)}`,
		)}`,
		" hx-chat-foot--team",
	),
	mobile: foot(
		`${status("working", "Editing src/routes/public.ts", `${queued}${stop}`)}${composer(
			`${row(`${attach}${field("Message Builder …", 1)}${sendIcon}`)}${tools(
				bar(
					`${pick("Sonnet · Medium", "pick")}${pick("Auto-accept edits", "pick-2")}${inlineMeter}`,
				),
			)}`,
		)}`,
	),
	commands: commandFoot(
		"/",
		`${commands("pulk", pulk, true)}${commands("Claude Code commands", claude, false)}${commands("Skills of this bot", skills, false)}`,
	),
	"commands-typed": commandFoot(
		"/re",
		`${commands("Claude Code commands", claude.slice(2, 3), true)}${commands("Skills of this bot", skills.slice(0, 2), false, 0)}`,
	),
	mention: above(
		foot(
			`${status("working", "Reviewer is working · Checking release-2.4.md", "")}${composer(
				`${listbox(
					"mention",
					"Mention",
					`${optionRow(true, mention("#8B6FD6", "Reviewer", "@reviewer", true), true)}${optionRow(false, mention("#3E8FC2", "Researcher", "@researcher", false), true)}`,
				)}${row(
					`${attach}${listField("Message release … mention a bot with @", "Thanks. @re")}`,
				)}${toolsWithSend(
					`<span class="hx-hint" data-part="hint">Enter sends · Shift+Enter for a new line</span>`,
				)}`,
			)}`,
			" hx-chat-foot--team",
		),
	),
	"permission-menu": `${openPick("Auto-accept edits", "Permissions · Claude Code, current Auto-accept edits")}${float(
		`<div class="hx-popover hx-menu hx-menu--compact" role="menu" data-part="menu">${menuLabel("Permissions · Claude Code", true)}${radios(
			"Permissions",
			["Always ask", "Auto-accept edits", "Plan only", "Allow everything"],
			"Auto-accept edits",
			true,
		)}</div>`,
	)}`,
	"model-effort-menu": `${openPick("Sonnet · Medium", "Model and effort, current Sonnet and Medium")}${float(
		`<div class="hx-popover hx-menu hx-menu--compact" role="menu" data-part="menu">${menuLabel("Model", true)}${radios(
			"Model",
			["Opus", "Sonnet", "Haiku"],
			"Sonnet",
			true,
		)}${menuLabel("Effort", false)}${radios(
			"Effort",
			["Low", "Medium", "High"],
			"Medium",
			false,
		)}<div class="hx-menu-foot" data-part="foot"><button type="button" class="hx-btn hx-btn--outline" tabindex="-1" data-part="foot-button">Done</button></div></div>`,
	)}`,
	"attach-menu": `${attach.replace('aria-expanded="false"', 'aria-expanded="true"')}${float(
		`<div class="hx-popover hx-menu" role="menu" data-part="menu">${menuItem("File", true)}${menuItem("Photo", false)}${menuItem("Take a picture", false)}</div>`,
	)}`,
};
