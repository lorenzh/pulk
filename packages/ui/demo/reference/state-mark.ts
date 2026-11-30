const state = (value: string, word: string) =>
	`<span class="hx-state" data-state="${value}" data-part="state"><span class="hx-mark" data-state="${value}" aria-hidden="true" data-part="mark"></span>${word}</span>`;

/**
 * Reference markup of the StateMark cases, from the example of docs/design-system.md, section
 * Badge (`span.hx-state` with `span.hx-mark`), for the seven states and the words of section Bot
 * states. `loading` (no example) is the same markup with `data-state="loading"` on both spans,
 * the display state of `hx-mark` in section Loader.
 */
export const stateMarkReference: Record<string, string> = {
	idle: state("idle", "ready"),
	thinking: state("thinking", "thinking"),
	working: state("working", "working"),
	waiting: state("waiting", "needs approval"),
	blocked: state("blocked", "blocked"),
	done: state("done", "done"),
	offline: state("offline", "offline"),
	loading: state("loading", "loading"),
};
