import {
	type ComponentProps,
	createContext,
	type KeyboardEvent,
	type ReactNode,
	type RefObject,
	useContext,
	useId,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { cn } from "../lib/cn.ts";
import { Badge } from "./badge.tsx";
import { Button } from "./button.tsx";
import {
	type ComposerFieldVariant,
	type ComposerKeyAction,
	type ComposerQuery,
	findQuery,
	insertChoice,
	resolveKey,
} from "./composer-query.ts";
import { Icon } from "./icon.tsx";
import { MenuListbox, type MenuListboxOption } from "./menu.tsx";
import { type BotState, markClassName, markMotion } from "./state-mark.tsx";

/** `bot`: the foot of a bot chat; `team`: the foot of a team chat (`hx-chat-foot--team`). */
export type ComposerFootVariant = "bot" | "team";

export type ComposerFootProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** `team` keeps more room at the bottom on desktop and tablet, as a team has no meter. */
	variant?: ComposerFootVariant;
	/** `ComposerStatus` (optional), `Composer` and `ComposerMeter` (not in a team chat). */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

// .hx-chat-foot: padding 0 24px 12px (phone 0 16px 16px); --team 24px at the bottom (phone 16px).
const feet: Record<ComposerFootVariant, string> = {
	bot: "pb-3",
	team: "pb-6 mobile:pb-4",
};

/**
 * The chat input at the foot of the history: a centred column of at most 800px with the status
 * line, the composer and the context meter. Implements `div.hx-chat-foot` (with
 * `hx-chat-foot--team`) and its `div.hx-chat-foot-col` of `docs/design/bundle.css`; section
 * Composer of `docs/design-system.md`.
 */
export function ComposerFoot({
	variant = "bot",
	children,
	className,
	...props
}: ComposerFootProps) {
	return (
		<div
			className={cn(
				"flex flex-none flex-col border-none px-6 mobile:px-4 mobile:pb-4",
				feet[variant],
				className,
			)}
			{...props}
		>
			<div
				data-slot="foot-col"
				className="mx-auto flex w-full max-w-[800px] flex-col border-none"
			>
				{children}
			</div>
		</div>
	);
}

/** The Stop button of the status line: its text and the action it reports. */
export type ComposerStop = { label: string; onStop: () => void };

export type ComposerStatusProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "role"
> & {
	/** The bot state its mark shows; the state word stands in the chat head, not here. */
	state: BotState;
	/** The current step, for example "Editing src/routes/public.ts"; shortens with "…". */
	children: ReactNode;
	/** The words of an outline badge after the text, for example "1 queued". */
	badge?: ReactNode;
	/** Stop on the right (outline, small, with the `stop` icon at 10px); none in a team chat. */
	stop?: ComposerStop;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * What the bot does right now, above the composer: the state mark, the text that fills the line
 * and shortens with "…", an optional outline badge and Stop. Implements
 * `div.hx-chat-status[role=status]` with `span.hx-chat-status-text` of `docs/design/bundle.css`;
 * section Composer of `docs/design-system.md`.
 */
export function ComposerStatus({
	state,
	children,
	badge,
	stop,
	className,
	...props
}: ComposerStatusProps) {
	return (
		<div
			role="status"
			data-slot="chat-status"
			className={cn(
				"flex min-h-9 items-center gap-2.5 rounded-t-lg border border-border border-solid bg-card [border-bottom:0] px-3 py-1.5 font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5",
				className,
			)}
			{...props}
		>
			{markMotion}
			<span
				aria-hidden="true"
				data-slot="status-mark"
				data-state={state}
				className={markClassName(state)}
			/>
			<span
				data-slot="status-text"
				className="min-w-0 flex-auto overflow-hidden text-ellipsis whitespace-nowrap border-none"
			>
				{children}
			</span>
			{badge !== undefined && (
				<Badge data-slot="status-badge" variant="outline">
					{badge}
				</Badge>
			)}
			{stop && (
				<Button
					data-slot="stop"
					variant="outline"
					size="sm"
					onClick={stop.onStop}
				>
					<Icon name="stop" size={10} />
					{stop.label}
				</Button>
			)}
		</div>
	);
}

// The send of the field in a `Composer`, for its `ComposerSend`.
const SendSlot = createContext<RefObject<(() => void) | null> | null>(null);

export type ComposerProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/**
	 * Top to bottom: an optional `ComposerReply` and the attachments (`ChatAttachments` with
	 * `ComposerChip`s), `ComposerRow`, and `ComposerTools` (desktop and tablet).
	 */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The box of the composer: a bordered column with the reply line, the attachments, the row with
 * the field and the tools. Below a status line its top corners are square. Implements
 * `div.hx-composer` of `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function Composer({ className, ...props }: ComposerProps) {
	const send = useRef<(() => void) | null>(null);
	return (
		<SendSlot.Provider value={send}>
			<div
				data-slot="composer"
				className={cn(
					"relative flex flex-col gap-2 rounded-lg border border-border border-solid bg-background p-2 mobile:gap-1 [[data-slot=chat-status]+&]:rounded-t-none",
					className,
				)}
				{...props}
			/>
		</SendSlot.Provider>
	);
}

export type ComposerRowProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** `ComposerAttach` and `ComposerField`; on the phone also `ComposerSend` (`icon`). */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The row of the attach button and the field, aligned at the top (6px gap); on the phone aligned
 * at the bottom (4px gap), with Send at its end. Implements `div.hx-composer-row` of
 * `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function ComposerRow({ className, ...props }: ComposerRowProps) {
	return (
		<div
			className={cn(
				"flex items-start gap-1.5 border-none mobile:items-end mobile:gap-1",
				className,
			)}
			{...props}
		/>
	);
}

/** One hit of a list: a `MenuListbox` row, and `value`, the command or handle that choosing writes. */
export type ComposerHit = Omit<MenuListboxOption, "id"> & { value: string };

/** A named group of hits, for example "Skills of this bot". */
export type ComposerHitGroup = {
	label: string;
	options: readonly ComposerHit[];
};

/**
 * The hits the page found for the reported query, already filtered (D2): in groups (the `/`
 * list) or as one list (the `@` list), with the list's name, for example "Commands and skills".
 */
export type ComposerHits = { "aria-label": string } & (
	| { groups: readonly ComposerHitGroup[]; options?: never }
	| { options: readonly ComposerHit[]; groups?: never }
);

export type ComposerFieldProps = Omit<
	ComponentProps<"textarea">,
	"className" | "aria-label" | "placeholder" | "children" | "value" | "role"
> & {
	/** Names the field, for example "Message Builder". */
	"aria-label": string;
	/** Names the recipient, for example "Message Builder … type / for commands and skills". */
	placeholder: string;
	/** `team`: `@` opens the mention list as well as `/` the command list. */
	variant?: ComposerFieldVariant;
	/**
	 * Reports the open list's sign and the text typed after it, or `null` when no list is open.
	 * Given, the field is a combobox with the lists after `/` and `@`.
	 */
	onQuery?: (query: ComposerQuery | null) => void;
	/** The page's hits for the reported query; none or empty keeps the list closed. */
	hits?: ComposerHits;
	/** Reports the text on Enter (or on `ComposerSend` in the same `Composer`); the field then clears. */
	onSend?: (text: string) => void;
	/** Layout only; the look is fixed. */
	className?: string;
};

type Indexed = { group: string | undefined; hit: ComposerHit; id: string };

// The hits in list order, each with the element id of its row.
function listHits(hits: ComposerHits | undefined, base: string): Indexed[] {
	if (!hits) return [];
	const groups = hits.groups ?? [{ label: undefined, options: hits.options }];
	return groups
		.flatMap((group) =>
			group.options.map((hit) => ({ group: group.label, hit })),
		)
		.map((entry, index) => ({ ...entry, id: `${base}-${index}` }));
}

// A row of the listbox: the hit without its `value`, which only the field reads.
function toOption({ hit, id }: Indexed): MenuListboxOption {
	const option: MenuListboxOption & { value?: string } = { ...hit, id };
	delete option.value;
	return option;
}

function listItems(hits: ComposerHits, rows: Indexed[]) {
	if (!hits.groups) return { options: rows.map(toOption) };
	return {
		groups: hits.groups.map((group) => ({
			label: group.label,
			options: rows.filter((row) => row.group === group.label).map(toOption),
		})),
	};
}

const sameQuery = (a: ComposerQuery | null, b: ComposerQuery | null) =>
	a?.trigger === b?.trigger && a?.start === b?.start && a?.query === b?.query;

// The open list above the composer box (`position: relative`): its bottom 4px above the box's
// border, its left edge on the box's left edge (execution decision E18).
const listPlace = "absolute bottom-[calc(100%+5px)] -left-px z-50";

/**
 * The text field of the composer: two rows by default (`rows`), at least 32px high, 44px on
 * tablet and phone, without a border or focus ring of its own. Implements
 * `textarea.hx-composer-input` of `docs/design/bundle.css`; section Composer of
 * `docs/design-system.md`; its lists are `MenuListbox` `list` and `mention` (`hx-menu--list`,
 * `hx-menu--mention`, section Menu). It owns the text: Enter sends (`onSend`) and clears the field,
 * Shift+Enter breaks the line, Enter in an IME composition belongs to the composition. With
 * `onQuery` it is a combobox: `/` (and in a team `@`) at the start, after a space or after a line
 * break reports the query; the page passes the `hits`, which open above the composer. The focus
 * stays in the field: the arrows move the selection, Enter, Tab or a click chooses and writes the
 * hit's `value` plus one space in place of the typed `/…` or `@…` (D9), Escape closes the list.
 */
export function ComposerField({
	rows = 2,
	variant = "bot",
	onQuery,
	hits,
	onSend,
	defaultValue,
	onChange,
	onKeyDown,
	onSelect,
	className,
	...props
}: ComposerFieldProps) {
	const base = useId();
	const ref = useRef<HTMLTextAreaElement>(null);
	const [text, setText] = useState(() =>
		defaultValue === undefined ? "" : String(defaultValue),
	);
	// The caret to set once React has written the text: after a choice, and at the end of the
	// start text, where the field's caret state begins.
	const caretAfter = useRef<number | null>(text.length);
	const [caret, setCaret] = useState(text.length);
	const [closedAt, setClosedAt] = useState<number | null>(null);
	const [active, setActive] = useState(0);
	const reported = useRef<ComposerQuery | null>(null);

	const lists = onQuery !== undefined;
	const found = lists ? findQuery(text, caret, variant) : null;
	const query = found && found.start !== closedAt ? found : null;
	const items = query ? listHits(hits, base) : [];
	const open = items.length > 0;
	const index = Math.min(active, items.length - 1);
	const current = items[index];

	useLayoutEffect(() => {
		if (caretAfter.current === null) return;
		ref.current?.setSelectionRange(caretAfter.current, caretAfter.current);
		caretAfter.current = null;
	});

	// Reports a changed query to the page and selects the first hit of the new list.
	const update = (nextText: string, nextCaret: number, closed = closedAt) => {
		setText(nextText);
		setCaret(nextCaret);
		const next = lists ? findQuery(nextText, nextCaret, variant) : null;
		const shut = next && next.start === closed ? closed : null;
		setClosedAt(shut);
		const visible = next && next.start !== shut ? next : null;
		if (sameQuery(visible, reported.current)) return;
		reported.current = visible;
		setActive(0);
		onQuery?.(visible);
	};

	const send = () => {
		if (!onSend || text.trim() === "") return;
		onSend(text);
		update("", 0, null);
	};

	const choose = (row: Indexed | undefined) => {
		if (!query || !row) return;
		const next = insertChoice(text, query, row.hit.value);
		caretAfter.current = next.caret;
		update(next.text, next.caret);
	};

	// Without `onSend` the field is the plain slot of task 07: Enter breaks the line.
	const actions: Record<ComposerKeyAction, (() => void) | undefined> = {
		send: onSend && send,
		choose: () => choose(current),
		up: () => setActive(Math.max(index - 1, 0)),
		down: () => setActive(Math.min(index + 1, items.length - 1)),
		close: () => query && update(text, caret, query.start),
		newline: undefined,
		none: undefined,
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
		onKeyDown?.(event);
		const action =
			actions[
				resolveKey({
					key: event.key,
					shift: event.shiftKey,
					composing: event.nativeEvent.isComposing || event.keyCode === 229,
					open,
				})
			];
		if (!action) return;
		event.preventDefault();
		action();
	};

	// Lets `ComposerSend` in the same `Composer` send the text, as Enter does.
	const slot = useContext(SendSlot);
	useLayoutEffect(() => {
		if (!slot || !onSend) return;
		slot.current = send;
		return () => {
			slot.current = null;
		};
	});

	const listId = `${base}-list`;
	return (
		<>
			{open && hits && query && (
				<MenuListbox
					id={listId}
					variant={query.trigger === "/" ? "list" : "mention"}
					aria-label={hits["aria-label"]}
					{...listItems(hits, items)}
					{...(current && { activeId: current.id })}
					onChoose={(id) => choose(items.find((row) => row.id === id))}
					className={listPlace}
				/>
			)}
			<textarea
				ref={ref}
				rows={rows}
				value={text}
				{...(lists && {
					role: "combobox",
					"aria-autocomplete": "list",
					"aria-expanded": open,
					...(open && {
						"aria-controls": listId,
						"aria-activedescendant": current?.id,
					}),
				})}
				onChange={(event) => {
					onChange?.(event);
					update(event.target.value, event.target.selectionStart);
				}}
				onSelect={(event) => {
					onSelect?.(event);
					const target = event.currentTarget;
					if (target.selectionStart !== caret)
						update(target.value, target.selectionStart);
				}}
				onKeyDown={handleKeyDown}
				className={cn(
					"min-h-8 min-w-0 flex-auto resize-none bg-transparent [border:0] px-1 py-[5px] font-[family-name:var(--font-sans)] font-normal text-[14px] text-foreground leading-[22px] [outline:0] placeholder:text-muted-foreground placeholder:opacity-100 tablet:min-h-11 mobile:min-h-11 mobile:py-[11px]",
					className,
				)}
				{...props}
			/>
		</>
	);
}

export type ComposerToolsProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** `ComposerBar` in a bot chat, `ComposerHint` in a team chat. */
	children?: ReactNode;
	/** `ComposerSend`, on the right of the line (desktop and tablet). */
	send?: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The line below the field: the pickers (or the hint of a team chat) and Send on the right.
 * Implements `div.hx-composer-tools` with the spacer `span.hx-grow` before Send of
 * `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function ComposerTools({
	children,
	send,
	className,
	...props
}: ComposerToolsProps) {
	return (
		<div
			className={cn("flex min-w-0 items-center gap-2 border-none", className)}
			{...props}
		>
			{children}
			{send !== undefined && (
				<>
					<span className="min-w-0 flex-[1_1_0] border-none" />
					{send}
				</>
			)}
		</div>
	);
}

export type ComposerBarProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	/** The `ComposerPicker`s; on the phone the inline `ComposerMeter` as the last child. */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The pickers in a row with a 2px gap, moved 4px to the left. Implements `div.hx-composer-bar`
 * of `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function ComposerBar({ className, ...props }: ComposerBarProps) {
	return (
		<div
			className={cn(
				"-ml-1 flex min-w-0 items-center gap-0.5 border-none",
				className,
			)}
			{...props}
		/>
	);
}

export type ComposerHintProps = Omit<
	ComponentProps<"span">,
	"children" | "className"
> & {
	/** For example "Enter sends · Shift+Enter for a new line". */
	children: ReactNode;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * The hint below the field of a team chat, in place of the pickers: 12/16 in
 * `muted-foreground`. Implements `span.hx-hint` of `docs/design/bundle.css` in
 * `hx-composer-tools`; section Composer of `docs/design-system.md` (execution decision E16).
 */
export function ComposerHint({ className, ...props }: ComposerHintProps) {
	return (
		<span
			className={cn(
				"border-none text-[12px] text-muted-foreground leading-4",
				className,
			)}
			{...props}
		/>
	);
}

/** `text`: the label with the send icon (desktop and tablet); `icon`: the icon only (phone). */
export type ComposerSendVariant = "text" | "icon";

export type ComposerSendProps = Omit<
	ComponentProps<"button">,
	"children" | "className" | "aria-label" | "onClick" | "type"
> & {
	/** "Send": the visible text, or the accessible name of the icon form. */
	label: string;
	variant?: ComposerSendVariant;
	/** Reports a click on Send; in a `Composer`, the field with `onSend` sends its text first. */
	onSend?: () => void;
	/** Layout only; the look is fixed. */
	className?: string;
};

/**
 * Send: the one primary action of the composer, small, with the `send` icon after the text and
 * an 8px gap; icon only on the phone. Implements `button.hx-btn.hx-composer-send` of
 * `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function ComposerSend({
	label,
	variant = "text",
	onSend,
	className,
	...props
}: ComposerSendProps) {
	const slot = useContext(SendSlot);
	const click = () => {
		slot?.current?.();
		onSend?.();
	};
	const send = <Icon name="send" size={16} />;
	return variant === "icon" ? (
		<Button
			icon
			size="sm"
			aria-label={label}
			onClick={click}
			className={cn("gap-2", className)}
			{...props}
		>
			{send}
		</Button>
	) : (
		<Button
			size="sm"
			onClick={click}
			className={cn("gap-2", className)}
			{...props}
		>
			{label}
			{send}
		</Button>
	);
}

/** `default`: below the composer; `inline`: the last child of the bar on the phone. */
export type ComposerMeterVariant = "default" | "inline";

export type ComposerMeterProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "role" | "aria-label"
> & {
	/** The share of the context in use, 0 to 100. */
	value: number;
	/** For example "Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %." */
	"aria-label": string;
	/** The value text, for example "Context 38 % · 76k / 200k" or "38 %". */
	children: ReactNode;
	variant?: ComposerMeterVariant;
	/** Layout only; the look is fixed. */
	className?: string;
};

// The share at which the session restarts and hands over to itself (section Composer).
const limit = 60;

const meters: Record<ComposerMeterVariant, { ctx: string; bar: string }> = {
	// .hx-composer-ctx: on the right, 10px gap, padding 8px 4px 0; .hx-meter 120×4.
	default: { ctx: "justify-end gap-2.5 px-1 pt-2", bar: "w-[120px]" },
	// .hx-composer-ctx--inline: on the right of the bar, 6px gap; .hx-meter--sm 28px.
	inline: { ctx: "ml-auto flex-none justify-end gap-1.5 pr-1", bar: "w-7" },
};

/**
 * How much of the context the session uses: a bar with the share and, below the composer, the
 * limit at 60 %, then the value text in mono 12/16. Implements `div.hx-composer-ctx[role=meter]`
 * (with `hx-composer-ctx--inline`) and `span.hx-meter` (with `hx-meter--sm`), `hx-meter-fill` and
 * `hx-meter-limit` of `docs/design/bundle.css`; section Composer of `docs/design-system.md`.
 */
export function ComposerMeter({
	value,
	children,
	variant = "default",
	className,
	...props
}: ComposerMeterProps) {
	const meter = meters[variant];
	return (
		// The meter of section Composer: a styled bar plus the value text in one element that
		// carries the value; a native <meter> cannot hold the text or take the bar's look.
		// biome-ignore lint/a11y/useSemanticElements: see above
		<div
			role="meter"
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={value}
			className={cn(
				"flex items-center whitespace-nowrap border-none font-[family-name:var(--font-mono)] font-normal text-[12px] text-muted-foreground leading-4",
				meter.ctx,
				className,
			)}
			{...props}
		>
			<span
				aria-hidden="true"
				data-slot="meter"
				className={cn(
					"relative block h-1 overflow-hidden rounded-[2px] border-none bg-muted",
					meter.bar,
				)}
			>
				<span
					data-slot="meter-fill"
					style={{ width: `${value}%` }}
					className="absolute top-0 bottom-0 left-0 rounded-[2px] border-none bg-muted-foreground"
				/>
				{variant === "default" && (
					<span
						data-slot="meter-limit"
						style={{ left: `${limit}%` }}
						className="absolute top-0 bottom-0 w-px border-none bg-input"
					/>
				)}
			</span>
			<span data-slot="meter-value" className="border-none">
				{children}
			</span>
		</div>
	);
}
