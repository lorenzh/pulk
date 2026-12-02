import type { Device } from "../matrix.ts";
import type { ReferenceMarkup } from "../reference.ts";
import { icon } from "./icon.ts";
import { logoReference } from "./logo.ts";

const unmarked = (html: string) => html.replaceAll(/ data-part="[^"]+"/g, "");
const brand = unmarked(String(logoReference.sidebar));
const glyphs = {
	menu: unmarked(icon("menu", 16)),
	sidebar: unmarked(icon("sidebar", 16)),
	panel: unmarked(icon("panel", 16)),
	close: unmarked(icon("close", 16)),
	search: unmarked(icon("search", 14)),
	gear: unmarked(icon("gear", 14)),
};
const button = (label: string, glyph: keyof typeof glyphs) =>
	`<button type="button" class="hx-btn hx-btn--icon hx-btn--ghost" aria-label="${label}">${glyphs[glyph]}</button>`;
const menu = button("Open navigation", "menu");

function navigation(rail: boolean, modal: boolean) {
	return `<aside class="hx-sidebar hx-shell-side" aria-label="Navigation" data-part="navigation" ${modal ? 'role="dialog" aria-modal="true"' : ""}>
	<div class="hx-sidebar-header" data-part="navigation-head">
		<span class="hx-sidebar-brand hx-shell-x" data-part="brand">${brand}</span><span class="hx-grow hx-shell-x"></span>${button(rail ? "Expand navigation" : "Close navigation", "sidebar")}
	</div>
	<div style="flex:1 1 auto;min-height:0;overflow:auto"><nav aria-label="Pages" style="display:flex;flex-direction:column;gap:1px;padding:0 8px">
		<div class="hx-sidebar-label hx-shell-x" style="padding-top:12px">Workspace</div>
		<button class="hx-sidebar-item hx-sidebar-item--muted" type="button" aria-label="Search" data-part="search"><span class="hx-sidebar-glyph" aria-hidden="true">${glyphs.search}</span><span class="hx-sidebar-item-name hx-shell-x">Search</span><span class="hx-keys hx-shell-x"><kbd class="hx-kbd">⌘</kbd><kbd class="hx-kbd">K</kbd></span></button>
		<button class="hx-sidebar-item" type="button" aria-label="Needs you, 4 waiting"><span class="hx-sidebar-glyph"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span><span class="hx-sidebar-item-name hx-shell-x">Needs you</span><span class="hx-count" aria-hidden="true">4</span></button>
	</nav></div>
	<div class="hx-sidebar-foot" data-part="account-foot">
		<button type="button" class="hx-sidebar-item hx-sidebar-account" aria-label="Account" aria-haspopup="menu" aria-expanded="false" data-part="account"><span class="hx-sidebar-glyph">${glyphs.gear}</span><span class="hx-sidebar-item-name hx-shell-x">Sam Example</span></button>
	</div></aside>`;
}

function panel(device: Device) {
	const mobile = device === "mobile";
	return `<aside class="hx-shell-panel" aria-label="Side panel" data-part="panel" ${mobile ? 'role="dialog" aria-modal="true"' : 'style="width:360px"'}>
	${mobile ? "" : '<span class="hx-grip" role="separator" aria-label="Resize side panel" tabindex="0" aria-orientation="vertical" aria-valuemin="320" aria-valuemax="560" aria-valuenow="360" data-part="grip"></span>'}
	<header class="hx-shell-head" data-part="panel-head"${mobile ? ' style="padding:0 16px"' : ""}><span class="hx-shell-title" style="min-width:0;flex:1 1 0%">Side panel</span>${button("Close side panel", "close")}</header>
	<div style="padding:16px">${mobile ? menu : ""}Panel content</div></aside>`;
}

const offline = `<div role="status" data-part="status" style="display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--border);padding:8px 16px"><span class="hx-state" data-state="offline"><span class="hx-mark" data-state="offline" aria-hidden="true"></span>offline</span><span style="flex:1 1 auto">Connection to the hub lost. Reconnecting …</span><button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Retry now</button></div>`;
const loading =
	'<div aria-label="Loading page" role="status" style="padding:16px"><span class="hx-skel" style="width:160px" data-part="skeleton"></span></div>';

function navigationMode(preset: string, device: Device) {
	if (preset === "open") return "open";
	if (device === "mobile") return "closed";
	return device === "tablet" || preset === "rail" ? "rail" : "open";
}
function shell(preset: string, device: Device) {
	const mobile = device === "mobile";
	const mode = navigationMode(preset, device);
	const modal = mobile && mode === "open";
	const title =
		preset === "default"
			? "Übersicht über alle verbundenen Maschinen und ausstehenden Genehmigungen im gemeinsamen Arbeitsbereich"
			: "Page title";
	return `<div class="hx-root hx-shell" data-part="shell" data-nav="${mode}" data-device="${device}" style="height:400px;width:100%">
	${modal ? '<button type="button" class="hx-scrim" style="font:inherit;color:inherit" aria-hidden="true" tabindex="-1" data-part="scrim"></button>' : ""}
	${mode === "closed" ? "" : navigation(mode === "rail", modal)}
	<div class="hx-shell-main" data-part="main" ${modal || (mobile && preset === "panel") ? "inert" : ""}>
	<header class="hx-shell-head" data-part="head">${mobile ? menu : ""}<div class="hx-shell-heading" style="flex:1 1 0%"><h1 class="hx-shell-title" tabindex="-1" data-part="title">${title}</h1></div>${button("Open side panel", "panel")}</header>
	${preset === "offline" ? offline : ""}${preset === "loading" ? loading : "Page content"}</div>
	${preset === "panel" ? panel(device) : ""}</div>`;
}

export const appShellReference: Record<string, ReferenceMarkup> =
	Object.fromEntries(
		["default", "open", "rail", "panel", "loading", "offline"].map((preset) => [
			preset,
			(device: Device) => shell(preset, device),
		]),
	);
