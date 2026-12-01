type Option = {
	name: string;
	info: string;
	checked?: boolean;
	dot?: boolean;
	disabled?: boolean;
	/** The marked part of the card; its dot, text, name, info and radio are marked with it. */
	part?: string;
};

const option = ({ name, info, checked, dot, disabled, part }: Option) => {
	const p = (suffix: string) => (part ? ` data-part="${part}${suffix}"` : "");
	const tab = checked ? "" : ` tabindex="-1"`;
	const off = disabled ? ` aria-disabled="true"` : "";
	const dotHtml =
		dot === undefined
			? ""
			: `<span class="hx-dot" data-on="${dot}" aria-hidden="true"${p("-dot")}></span>`;
	return `<button type="button" role="radio" class="hx-option" aria-checked="${checked === true}"${off}${tab}${p("")}>${dotHtml}<span class="hx-option-text"${p("-text")}><b${p("-name")}>${name}</b><span${p("-info")}>${info}</span></span><span class="hx-radio" aria-hidden="true"${p("-radio")}></span></button>`;
};

const group = (label: string, id: string, grid: boolean, options: Option[]) =>
	`<div class="hx-field"><span class="hx-label" id="${id}">${label}</span><div class="hx-options${grid ? " hx-grid-3" : ""}" role="radiogroup" aria-labelledby="${id}" data-part="options">${options.map(option).join("")}</div></div>`;

/**
 * Reference markup of the OptionCard cases, from the "Where it runs" section of
 * docs/screens/bots.md (the structure of the example in section OptionCard of
 * docs/design-system.md): `machine` the machine cards of "New bot" (studio-mac selected,
 * build-box online, laptop offline, with dots), `machine-offline` the same with the offline
 * laptop selected ("New bot – machine offline"), `harness` the three harness columns of "New bot"
 * with Cursor not installed and disabled, `harness-disabled` the harness columns of "New bot –
 * machine offline" with Codex and Cursor disabled.
 *
 * Deviations: the label is the page's, not part of the component, and not marked. The cards that
 * are not checked have `tabindex="-1"`: one tab stop per group, as the component's arrow-key
 * navigation has it, so that both pages have the same tab stops for the focus comparison; it
 * carries no look. The screen's `aria-disabled="false"` on the selectable harnesses is left out
 * (no look).
 */
export const optionCardReference: Record<string, string> = {
	machine: group("Machine", "ref-mach-lbl", false, [
		{
			name: "studio-mac",
			info: "macOS · 3 bots",
			checked: true,
			dot: true,
			part: "checked",
		},
		{ name: "build-box", info: "Linux · 2 bots", dot: true, part: "option" },
		{
			name: "laptop",
			info: "macOS · offline since 09:40",
			dot: false,
			part: "offline",
		},
	]),
	"machine-offline": group("Machine", "ref-mach-off-lbl", false, [
		{ name: "studio-mac", info: "macOS · 3 bots", dot: true, part: "option" },
		{ name: "build-box", info: "Linux · 2 bots", dot: true },
		{
			name: "laptop",
			info: "macOS · offline since 09:40",
			checked: true,
			dot: false,
			part: "checked",
		},
	]),
	harness: group("Harness", "ref-har-lbl", true, [
		{ name: "Claude Code", info: "Signed in", checked: true, part: "checked" },
		{ name: "Codex", info: "Signed in", part: "option" },
		{ name: "Cursor", info: "Not installed", disabled: true, part: "disabled" },
	]),
	"harness-disabled": group("Harness", "ref-har-off-lbl", true, [
		{ name: "Claude Code", info: "Signed in", checked: true, part: "checked" },
		{ name: "Codex", info: "Not installed", disabled: true, part: "disabled" },
		{ name: "Cursor", info: "Not installed", disabled: true },
	]),
};
