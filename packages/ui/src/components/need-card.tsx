import {
	type ComponentProps,
	type KeyboardEvent,
	type ReactNode,
	useState,
} from "react";
import { cn } from "../lib/cn.ts";
import {
	ApprovalBody,
	type ApprovalBodyProps,
	approvalErrorClassName,
} from "./approval-card.tsx";
import {
	type AvatarColor,
	BotAvatar,
	type BotAvatarFigureProps,
	type BotAvatarPhotoProps,
} from "./bot-avatar.tsx";
import { Button } from "./button.tsx";
import { Icon } from "./icon.tsx";
import { Input } from "./input.tsx";
import { TeamTile } from "./sidebar-item.tsx";
import {
	type BotState,
	markClassName,
	markMotion,
	StateMark,
} from "./state-mark.tsx";

type AvatarOmit =
	| "size"
	| "static"
	| "bare"
	| "state"
	| "loading"
	| "className";

/** What leads the top row: a small bot avatar (without its mark) or the tile of a team. */
export type NeedCardMedia =
	| ({ type: "avatar" } & Omit<BotAvatarFigureProps, AvatarOmit>)
	| ({ type: "avatar" } & Omit<BotAvatarPhotoProps, AvatarOmit>)
	| { type: "team"; letters: string; color?: AvatarColor };

/** Who waits: the name of the bot or team, its media, its state and the fixed word of it. */
export type NeedWho = {
	name: ReactNode;
	media: NeedCardMedia;
	state: BotState;
	word: ReactNode;
};

/** The button "Open chat with …" on the right of the top row; `label` names it. */
export type NeedOpen = { label: string; onOpen?: () => void };

export type NeedCardProps = Omit<
	ComponentProps<"article">,
	"children" | "className" | "aria-label"
> & {
	/** Names the entry, for example "Researcher asks a question". */
	"aria-label": string;
	who: NeedWho;
	/** The time of the entry, for example "10:31". */
	time: ReactNode;
	open: NeedOpen;
	/** The content of the kind: `NeedApproval`, `NeedQuestion`, `NeedText`, `NeedSub`, `NeedActions`. */
	children: ReactNode;
	/** Layout only (margins). */
	className?: string;
};

export type NeedListProps = Omit<
	ComponentProps<"div">,
	"children" | "className"
> & {
	children: ReactNode;
	/** Layout only (margins, width). */
	className?: string;
};

export type NeedApprovalProps = ApprovalBodyProps;

/** The suggested answers: `label` names the group, each option is a small outline button. */
export type NeedAnswers = {
	label: string;
	options: readonly string[];
	onAnswer?: (answer: string) => void;
};

/** The reply row: a text field named by `label` and the "Send" button. */
export type NeedReply = {
	label: string;
	placeholder?: string;
	sendLabel: ReactNode;
	defaultValue?: string;
	onSend?: (text: string) => void;
};

export type NeedQuestionProps = {
	/** The question, in one or two sentences. */
	text: ReactNode;
	answers?: NeedAnswers;
	reply: NeedReply;
	/** Why the answer could not be sent; shown below the reply row, which stays. */
	error?: ReactNode;
};

export type NeedTextProps = { children: ReactNode };

export type NeedSubProps = { children: ReactNode };

/** The look of an action button: primary, outline or ghost. */
export type NeedActionVariant = "default" | "outline" | "ghost";

export type NeedAction = {
	label: ReactNode;
	variant: NeedActionVariant;
	onClick?: () => void;
};

export type NeedActionsProps = {
	actions: readonly NeedAction[];
	/** An action on the right (`hx-need-open`), for example "Open team chat". */
	open?: NeedAction;
	/** Why the action could not be sent; shown below the actions, the buttons stay. */
	error?: ReactNode;
};

export type NeedDoneProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "role"
> & {
	/** The result in one sentence, for example "You approved git push for Reviewer. It continues." */
	children: ReactNode;
	/** Layout only (margins). */
	className?: string;
};

const sans = "font-[family-name:var(--font-sans)] font-normal";

/**
 * The list of the entries under "Needs you", oldest first: a column with a 12px gap. Implements
 * `hx-need-list` of `docs/design/bundle.css`; section NeedCard of `docs/design-system.md`.
 */
export function NeedList({ className, ...props }: NeedListProps) {
	return (
		<div
			{...props}
			className={cn("flex flex-col gap-3 border-none", className)}
		/>
	);
}

function Media({ media, state }: { media: NeedCardMedia; state: BotState }) {
	if (media.type === "team") {
		return (
			<TeamTile
				data-slot="need-team"
				letters={media.letters}
				{...(media.color && { color: media.color })}
			/>
		);
	}
	const { type: _type, ...avatar } = media;
	return (
		<BotAvatar
			{...avatar}
			state={state}
			size="sm"
			static
			bare
			data-slot="need-avatar"
		/>
	);
}

/**
 * An entry under "Needs you": a card with a top row (avatar or team tile, who, state as mark and
 * word, time and the ghost icon button "Open chat with …") and the content of its kind as
 * children (`NeedApproval`, `NeedQuestion`, `NeedText` for a block, `NeedSub` and `NeedActions`
 * for a team). Implements `hx-need` with `hx-need-top`, `-who`, `-time` of
 * `docs/design/bundle.css`; section NeedCard of `docs/design-system.md`. The open button reports
 * through `open.onOpen`; on tablet and mobile it is 44 × 44px (G1). Every text is a prop.
 */
export function NeedCard({
	who,
	time,
	open,
	children,
	className,
	...props
}: NeedCardProps) {
	return (
		<article
			{...props}
			className={cn(
				"flex flex-col gap-3 rounded-lg border border-solid border-border bg-card p-4",
				className,
			)}
		>
			<div
				data-slot="need-top"
				className="flex min-w-0 flex-wrap items-center gap-2.5 border-none"
			>
				<Media media={who.media} state={who.state} />
				<span
					data-slot="need-who"
					className={cn(sans, "border-none font-medium text-[14px] leading-5")}
				>
					{who.name}
				</span>
				<StateMark data-slot="need-state" state={who.state}>
					{who.word}
				</StateMark>
				<time
					data-slot="need-time"
					className={cn(
						sans,
						"ml-auto whitespace-nowrap border-none text-[12px] leading-4 text-muted-foreground",
					)}
				>
					{time}
				</time>
				<Button
					data-slot="need-open"
					variant="ghost"
					size="sm"
					icon
					aria-label={open.label}
					title={open.label}
					onClick={open.onOpen}
				>
					<Icon name="chevron-right" size={12} />
				</Button>
			</div>
			{children}
		</article>
	);
}

/**
 * The content of an approval in a `NeedCard`: sentence, command and actions as in `ApprovalCard`
 * (`hx-approval-text`, `hx-code`, `hx-approval-actions`), with its error below the actions.
 */
export function NeedApproval(props: NeedApprovalProps) {
	return <ApprovalBody {...props} />;
}

/** The text of a question or of a block, with its cause and next step (`hx-need-text`). */
export function NeedText({ children }: NeedTextProps) {
	return (
		<p
			data-slot="need-text"
			className={cn(sans, "m-0 border-none text-[14px] leading-[22px]")}
		>
			{children}
		</p>
	);
}

/** The team and the quote of a team mention (`hx-need-sub`), 13/20 in `muted-foreground`. */
export function NeedSub({ children }: NeedSubProps) {
	return (
		<p
			data-slot="need-sub"
			className={cn(
				sans,
				"m-0 border-none text-[13px] leading-5 text-muted-foreground",
			)}
		>
			{children}
		</p>
	);
}

function NeedError({ children }: { children: ReactNode }) {
	return (
		<p data-slot="need-error" role="alert" className={approvalErrorClassName}>
			{children}
		</p>
	);
}

/**
 * A question: the text (`hx-need-text`), the suggested answers as small outline buttons
 * (`hx-chips`, a group named by `answers.label`) and the reply row (`hx-need-reply`) with a text
 * field and "Send". A suggested answer is put into the field and reported through
 * `answers.onAnswer`; Send and Enter in the field (not during an IME composition) report the text
 * through `reply.onSend`. The page sends it; an `error` shows below the reply row, which stays.
 */
export function NeedQuestion({
	text,
	answers,
	reply,
	error,
}: NeedQuestionProps) {
	const [value, setValue] = useState(reply.defaultValue ?? "");
	const send = () => reply.onSend?.(value);
	const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
		event.preventDefault();
		send();
	};
	return (
		<>
			<NeedText>{text}</NeedText>
			{answers && (
				// A fieldset would draw its own frame and legend; the screen has a div named by
				// aria-label, so the group is a div with the role.
				// biome-ignore lint/a11y/useSemanticElements: see above
				<div
					data-slot="need-chips"
					role="group"
					aria-label={answers.label}
					className="flex flex-wrap gap-1.5 border-none"
				>
					{answers.options.map((option) => (
						<Button
							key={option}
							data-slot="need-chip"
							variant="outline"
							size="sm"
							onClick={() => {
								setValue(option);
								answers.onAnswer?.(option);
							}}
						>
							{option}
						</Button>
					))}
				</div>
			)}
			<div data-slot="need-reply" className="flex items-end gap-2 border-none">
				<Input
					aria-label={reply.label}
					placeholder={reply.placeholder}
					value={value}
					onChange={(event) => setValue(event.target.value)}
					onKeyDown={onKeyDown}
					className="flex-auto"
				/>
				<Button data-slot="need-send" onClick={send}>
					{reply.sendLabel}
				</Button>
			</div>
			{error !== undefined && <NeedError>{error}</NeedError>}
		</>
	);
}

// .hx-need-actions: a wrapping row with an 8px gap; on mobile the buttons grow and `hx-need-open`
// stands below them at full width.
const grow = "mobile:flex-auto";

/**
 * The actions of a team entry (`hx-need-actions`), for example "Continue" or "Reply", and an
 * optional action on the right (`hx-need-open`). Each button reports through its `onClick`; an
 * `error` shows below the actions and the buttons stay.
 */
export function NeedActions({ actions, open, error }: NeedActionsProps) {
	return (
		<>
			<div
				data-slot="need-actions"
				className="flex flex-wrap items-center gap-2 border-none"
			>
				{actions.map((action, index) => (
					<Button
						// The actions are fixed by the page and do not move.
						// biome-ignore lint/suspicious/noArrayIndexKey: see above
						key={index}
						data-slot="need-action"
						variant={action.variant}
						className={grow}
						onClick={action.onClick}
					>
						{action.label}
					</Button>
				))}
				{open && (
					<Button
						data-slot="need-action-open"
						variant={open.variant}
						className="ml-auto mobile:ml-0 mobile:flex-[1_1_100%]"
						onClick={open.onClick}
					>
						{open.label}
					</Button>
				)}
			</div>
			{error !== undefined && <NeedError>{error}</NeedError>}
		</>
	);
}

/**
 * The line that replaces an entry once it is answered: dashed, the `done` mark and one sentence,
 * announced as a status. Implements `hx-need-done` of `docs/design/bundle.css`; section NeedCard
 * of `docs/design-system.md`. A command in the sentence is an `InlineCode`.
 */
export function NeedDone({ children, className, ...props }: NeedDoneProps) {
	return (
		<div
			role="status"
			{...props}
			className={cn(
				sans,
				"flex items-center gap-2.5 rounded-lg border border-dashed border-border px-4 py-3 text-[13px] leading-5 text-muted-foreground",
				className,
			)}
		>
			{markMotion}
			<span
				aria-hidden="true"
				data-slot="need-done-mark"
				data-state="done"
				className={markClassName("done")}
			/>
			<span data-slot="need-done-text" className="border-none">
				{children}
			</span>
		</div>
	);
}
