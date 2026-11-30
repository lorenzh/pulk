import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";

/**
 * The seven states of a bot (docs/design-system.md, section Bot states). `loading` is not one of
 * them: it is a display state, set with the separate `loading` prop.
 */
export type BotState =
	| "idle"
	| "thinking"
	| "working"
	| "waiting"
	| "blocked"
	| "done"
	| "offline";

/** What a mark shows: a bot state, or the display state `loading` while the state is unknown. */
export type MarkState = BotState | "loading";

// The movement of the marks and the loader, which Tailwind classes cannot declare. A Tailwind
// class only sets properties on the element it is on; `@property` and `@keyframes` are rules of
// the stylesheet itself, not properties of an element, so no utility (arbitrary or not) can
// produce them. They are copied here from docs/design/bundle.css under names of this package:
// the registered custom properties `--hx-ph`, `--hx-ph2`, `--sway`, `--breath`, `--sz` as
// `--mark-…` (registered, so that they animate and transition instead of jumping), and the
// keyframes `hx-mark-phase` and `hx-loader` as `pulk-mark-phase` and `pulk-loader`. A change of
// those rules in bundle.css is copied here; the drift check compares the resulting shapes and the
// timing of the animations, not the keyframes themselves. The `<style>` element has `href` and
// `precedence`, so React 19 hoists it into the document head and renders it once, however many
// marks and loaders render, also where no stylesheet of the app is loaded.
const motionCss = `@property --mark-ph { syntax: "<number>"; inherits: false; initial-value: 0; }
@property --mark-ph2 { syntax: "<number>"; inherits: false; initial-value: 0; }
@property --mark-sway { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --mark-breath { syntax: "<number>"; inherits: false; initial-value: 0; }
@property --mark-sz { syntax: "<number>"; inherits: false; initial-value: 1; }
@keyframes pulk-mark-phase { 0%, 100% { --mark-ph: 0; --mark-ph2: 0; } 25% { --mark-ph: -1; } 50% { --mark-ph2: 1; } 75% { --mark-ph: 1; } }
@keyframes pulk-loader {
0%, 10% { width: calc(9px * var(--k)); height: calc(9px * var(--k)); border-radius: 50%; background: var(--state-idle); transform: translateX(0) rotate(0deg); }
16% { width: calc(4px * var(--k)); height: calc(4px * var(--k)); border-radius: 50%; background: var(--state-thinking); transform: translateX(0) rotate(0deg); }
20% { width: calc(4px * var(--k)); height: calc(4px * var(--k)); border-radius: 50%; background: var(--state-thinking); transform: translateX(calc(-4px * var(--k))) rotate(0deg); }
25% { width: calc(4px * var(--k)); height: calc(4px * var(--k)); border-radius: 50%; background: var(--state-thinking); transform: translateX(calc(4px * var(--k))) rotate(0deg); }
30% { width: calc(4px * var(--k)); height: calc(4px * var(--k)); border-radius: 50%; background: var(--state-thinking); transform: translateX(0) rotate(0deg); }
35% { width: calc(9px * var(--k)); height: calc(9px * var(--k)); border-radius: 50%; background: var(--state-working); transform: translateX(0) rotate(0deg); }
40% { width: calc(4px * var(--k)); height: calc(4px * var(--k)); border-radius: 50%; background: var(--state-working); transform: translateX(0) rotate(0deg); }
46% { width: calc(9px * var(--k)); height: calc(9px * var(--k)); border-radius: 50%; background: var(--state-working); transform: translateX(0) rotate(0deg); }
52%, 62% { width: calc(7px * var(--k)); height: calc(7px * var(--k)); border-radius: calc(1px * var(--k)); background: var(--state-waiting); transform: translateX(0) rotate(45deg); }
68%, 78% { width: calc(7px * var(--k)); height: calc(7px * var(--k)); border-radius: calc(1px * var(--k)); background: var(--state-blocked); transform: translateX(0) rotate(90deg); }
84%, 94% { width: calc(7px * var(--k)); height: calc(7px * var(--k)); border-radius: 50%; background: var(--state-done); transform: translateX(0) rotate(90deg); }
100% { width: calc(9px * var(--k)); height: calc(9px * var(--k)); border-radius: 50%; background: var(--state-idle); transform: translateX(0) rotate(90deg); }
}`;

/** The movement of marks and loaders; rendered by every component that shows one. */
export const markMotion = (
	<style href="pulk-ui-mark-motion" precedence="pulk-ui">
		{motionCss}
	</style>
);

// .hx-mark and .hx-mark::before: the mark is a 12px box, its ::before the shape in --m. The
// movement runs on every mark; the state sets only its strength (--mark-sway, --mark-breath).
const mark =
	"relative inline-grid size-3 flex-none place-items-center border-none [color:var(--m)] before:block before:box-border before:size-[9px] before:[translate:calc(var(--mark-ph)*var(--mark-sway))_0] before:[scale:calc(var(--mark-sz)*(1-var(--mark-ph2)*var(--mark-breath)))] before:[transition:--mark-sz_.3s_ease-in-out,border-radius_.3s_ease-in-out,border-width_.3s_ease-in-out,background-color_.3s_ease-in-out,rotate_.3s_ease-in-out,--mark-sway_.3s_ease-in-out,--mark-breath_.3s_ease-in-out] motion-reduce:[transition:none]! motion-reduce:before:[transition:none]! motion-reduce:before:[animation:none]!";

// The phase animation and the filled shape of every bot state.
const phase =
	"before:[animation:pulk-mark-phase_1.2s_ease-in-out_infinite] before:[background-color:var(--m)] before:[border:0_solid_var(--m)]";

// One shape per state (docs/design-system.md, Bot states), never colour alone; with
// prefers-reduced-motion the moving shapes (thinking, working, loading) stand still as in
// bundle.css. Each string mirrors the bundle.css rules of its state: the colour `--m` of
// `.hx-mark[data-state="<state>"]`, its `::before` (`--sz`, radius, `rotate`, `--sway`,
// `--breath`, the offline ring), the shared `.hx-mark::before` rules (fill, border, animation; the
// `phase` string) and the rules of the state in `@media (prefers-reduced-motion: reduce)` as
// `motion-reduce:` variants; `loading` mirrors `.hx-mark[data-state="loading"]` and the
// `hx-loader` rules. Keep a string in step by comparing it with those rules, then run
// `bun run drift`. The open arc sets its four border colours at once: a border shorthand and a
// separate right colour, both important, would depend on their order in the stylesheet.
const shapes: Record<MarkState, string> = {
	idle: `${phase} [--m:var(--state-idle)] before:rounded-[50%] before:[rotate:0deg] before:[--mark-sz:1]`,
	thinking: `${phase} [--m:var(--state-thinking)] before:rounded-[50%] before:[rotate:0deg] before:[--mark-sz:.444] before:[--mark-sway:4px] motion-reduce:before:[--mark-sz:1]! motion-reduce:before:w-3! motion-reduce:before:h-1! motion-reduce:before:rounded-none! motion-reduce:before:[background:radial-gradient(circle,currentColor_1.5px,transparent_1.9px)_0_0/4px_4px_repeat-x]!`,
	working: `${phase} [--m:var(--state-working)] before:rounded-[50%] before:[rotate:0deg] before:[--mark-sz:1] before:[--mark-breath:.55] motion-reduce:before:size-[10px]! motion-reduce:before:[background:none]! motion-reduce:before:[border-width:1.5px]! motion-reduce:before:[border-style:solid]! motion-reduce:before:[border-color:currentColor_transparent_currentColor_currentColor]!`,
	waiting: `${phase} [--m:var(--state-waiting)] before:rounded-[1.3px] before:[rotate:45deg] before:[--mark-sz:.778]`,
	blocked: `${phase} [--m:var(--state-blocked)] before:rounded-[1.3px] before:[rotate:90deg] before:[--mark-sz:.778]`,
	done: `${phase} [--m:var(--state-done)] before:rounded-[50%] before:[rotate:0deg] before:[--mark-sz:.778]`,
	offline:
		"before:[animation:pulk-mark-phase_1.2s_ease-in-out_infinite] [--m:var(--state-offline)] before:rounded-[50%] before:[rotate:0deg] before:[--mark-sz:.889] before:[background-color:transparent] before:[border:1.7px_solid_var(--m)]",
	// The loop of the loader as the display state of the mark (bundle.css, mark data-state loading).
	loading:
		"[--m:var(--state-idle)] [--k:1] before:rounded-[50%] before:[rotate:0deg] before:[background:var(--state-idle)] before:[border:0_solid_var(--m)] before:[animation:pulk-loader_6s_ease-in-out_infinite] motion-reduce:before:size-[10px]! motion-reduce:before:[background:none]! motion-reduce:before:[border-width:1.5px]! motion-reduce:before:[border-style:solid]! motion-reduce:before:[border-color:var(--state-working)_transparent_var(--state-working)_var(--state-working)]!",
};

/** The classes of a mark (`hx-mark` with its `data-state`); `BotAvatar` places one on its tile. */
export function markClassName(state: MarkState): string {
	return `${mark} ${shapes[state]}`;
}

export type StateMarkProps = Omit<
	ComponentProps<"span">,
	"children" | "className"
> & {
	state: BotState;
	/** The state is not known yet: the mark shows the display state `loading`. */
	loading?: boolean;
	/** The fixed word of the state (or of `loading`) in the user's language, lower case. */
	children: ReactNode;
	/** Layout only (margins, alignment); the look comes from `state`. */
	className?: string;
};

/**
 * A bot state as mark plus word, never colour alone. Implements `hx-state` with `hx-mark` of
 * `docs/design/bundle.css` for the seven states and the display state `loading`; section Bot
 * states of `docs/design-system.md` (the markup is in section Badge). The word is `children`.
 * The mark moves as in bundle.css and stands still with `prefers-reduced-motion: reduce`.
 * Not included in this slice: `hx-state--soft` (tinted ground of the state legend),
 * `hx-state--end`, the word before the mark in the navigation, and the mark at double size in
 * `hx-empty-media`.
 */
export function StateMark({
	state,
	loading = false,
	className,
	children,
	...props
}: StateMarkProps) {
	const shown: MarkState = loading ? "loading" : state;
	return (
		<span
			data-state={shown}
			className={cn(
				"inline-flex items-center gap-1.5 whitespace-nowrap border-none font-[family-name:var(--font-sans)] font-normal text-[12px] leading-4 text-muted-foreground",
				className,
			)}
			{...props}
		>
			{markMotion}
			<span
				aria-hidden="true"
				data-state={shown}
				className={markClassName(shown)}
			/>
			{children}
		</span>
	);
}
