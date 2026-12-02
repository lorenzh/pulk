import type { Device, Theme } from "../matrix.ts";
import { figure } from "./bot-avatar.ts";
import { icon } from "./icon.ts";

const machines = [
	{
		name: "studio-mac",
		status: "Online · macOS",
		summary: "Online · 3 bots",
		bots: ["Builder", "Reviewer", "Inbox"],
		harnesses: ["Claude Code", "Codex"],
		version: "0.4.2",
	},
	{
		name: "build-box",
		status: "Online · Linux",
		summary: "Online · 2 bots",
		bots: ["Researcher", "Deploy"],
		harnesses: ["Claude Code", "Codex · not signed in"],
		version: "0.4.1",
		update: true,
	},
	{
		name: "laptop",
		status: "Offline since 09:40 · macOS",
		summary: "Offline since 09:40 · no bots",
		bots: [],
		harnesses: ["Claude Code"],
		version: "0.4.2",
	},
];
const avatar = figure("ohne", "bernstein", {
	modifiers: " hx-avatar--sm",
	tileState: "static",
	bare: true,
}).replaceAll(/ data-part="[^"]+"/g, "");
const arrow = icon("chevron-right", 12).replace(/ data-part="[^"]+"/, "");
const page = (content: string) =>
	`<div class="hx-page-scroll"><div class="hx-page-col hx-page-col--wide hx-page-col--list">${content}</div></div>`;

function comparisons(machine: (typeof machines)[number], device: Device) {
	if (device === "mobile") return [];
	const bots = machine.bots.join(", ") || "No bots";
	const stack = {
		part: "bots",
		description: `Bots: ${bots}`,
		html: machine.bots.length
			? `<span class="hx-avatar-stack" role="img" aria-label="${bots}">${avatar.repeat(machine.bots.length)}</span>`
			: bots,
	};
	if (device === "tablet") return [stack];
	const badges = machine.harnesses.map(
		(harness) =>
			`<span class="hx-badge hx-badge--${harness.includes("not signed") ? "warn-soft" : "outline"}">${harness}</span>`,
	);
	return [
		{
			part: "harnesses",
			description: `Harnesses: ${machine.harnesses.join(", ")}`,
			html: `<span class="hx-tags">${badges.join("")}</span>`,
		},
		stack,
		{
			part: "version",
			description: `pulkd: ${machine.version}${machine.update ? " Update" : ""}`,
			html: `<span class="hx-mono">${machine.version}${machine.update ? ' <span class="hx-badge hx-badge--info-soft">Update</span>' : ""}</span>`,
		},
	];
}

function list(device: Device, theme: Theme) {
	const head =
		device === "desktop"
			? '<div class="hx-grid-row hx-grid-row--head" data-part="header"><span>Machine</span><span>Harnesses</span><span>Bots</span><span>pulkd</span><span></span></div>'
			: "";
	const rows = machines
		.map((machine, index) => {
			const part = (name: string) =>
				index === 0 ? ` data-part="${name}"` : "";
			const id = `ref-${device}-${theme}-${machine.name}`;
			const sub = device === "mobile" ? machine.summary : machine.status;
			const cells = comparisons(machine, device);
			const desc = [sub, ...cells.map((c) => c.description)].join(", ");
			return `<li><button type="button" class="hx-grid-row" aria-labelledby="${id}" aria-describedby="${id}-desc" ${part("row")} style="${device === "desktop" || index > 0 ? "border-top:1px solid var(--border)" : "border-top:0"}">
			<span style="display:flex;align-items:center;gap:8px;min-width:0"><span class="hx-dot" data-on="${machine.name !== "laptop"}" aria-hidden="true"></span><span style="display:flex;min-width:0;flex-direction:column;overflow-wrap:anywhere"><span id="${id}" style="font-weight:500"${part("name")}>${machine.name}</span><span class="hx-hint"${part("subline")}>${sub}</span></span></span>
			${cells.map((cell) => `<span${part(cell.part)}>${cell.html}</span>`).join("")}
			<span class="hx-icon" aria-hidden="true"${part("chevron")}>${arrow}</span><span hidden id="${id}-desc">${desc}</span>
		</button></li>`;
		})
		.join("");
	return page(
		`<div class="hx-grid-list" data-part="frame">${head}<ul role="list" style="list-style:none;padding:0;margin:0">${rows}</ul></div>`,
	);
}
const skeleton = (
	first: boolean,
) => `<div class="hx-grid-row hx-grid-row--loading" aria-hidden="true"${first ? ' data-part="skeleton"' : ""}>
	<span class="hx-skel" style="width:28px;height:28px;border-radius:50%"></span><span style="display:flex;flex-direction:column;gap:6px"><span class="hx-skel" style="width:96px"${first ? ' data-part="skeleton-bar"' : ""}></span><span class="hx-skel" style="width:128px"></span></span>
</div>`;
export const gridListReference = {
	machines: list,
	loading: page(
		`<div class="hx-grid-list" role="status" aria-label="Loading machines" data-part="frame">${skeleton(true)}${skeleton(false)}${skeleton(false)}</div>`,
	),
};
