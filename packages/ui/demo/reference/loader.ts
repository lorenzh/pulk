const loader = (modifier: string, label: string) =>
	`<span class="hx-state" role="status" data-part="status"><span class="hx-loader${modifier}" aria-hidden="true" data-part="loader"></span>${label}</span>`;

/**
 * Reference markup of the Loader cases, from the first example of docs/design-system.md, section
 * Loader (`span.hx-state[role=status]` with `hx-loader` and the word). The sizes `md` and `lg`
 * stand in the same markup with their word, as the section requires a word next to every loader.
 */
export const loaderReference: Record<string, string> = {
	default: loader("", "Loading history …"),
	md: loader(" hx-loader--md", "Connecting …"),
	lg: loader(" hx-loader--lg", "Loading bots …"),
};
