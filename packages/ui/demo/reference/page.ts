import type { Device } from "../matrix.ts";
import { icon } from "./icon.ts";
import { logoReference } from "./logo.ts";

const glyph = icon("chevron-right", 14).replace(/ data-part="[^"]+"/, "");
const brand = String(logoReference.sidebar).replaceAll(
	/ data-part="[^"]+"/g,
	"",
);
const heading =
	"Einstellungen für einen neuen Bot im gemeinsamen Arbeitsbereich mit mehreren verbundenen Maschinen";

const field = (label: string, value: string, mono = false, part = "") =>
	`<label class="hx-field"><span class="hx-label">${label}</span><input class="hx-input${mono ? " hx-input--mono" : ""}" value="${value}" ${part}></label>`;

const group = (title: string, children: string, tight = false, mark = true) =>
	`<section class="hx-page-section"${mark ? ' data-part="section"' : ""}><div><h2>${title}</h2></div><div class="hx-fields${tight ? " hx-fields--tight" : ""}" data-part="${tight ? "tight-fields" : "fields"}">${children}</div></section>`;

const identity = group(
	"Identität",
	field("Name", "Builder", false, 'data-part="input"') +
		field("Handle", "builder", true),
);
const description = group(
	"Beschreibung",
	field("Aufgabe", "Builds prüfen") +
		field("Arbeitsverzeichnis", "/workspaces/build", true) +
		'<p style="margin:0;font:400 13px/20px var(--font-sans)"><a class="hx-link" href="#hilfe" data-part="page-link">Hilfe</a></p>',
	true,
	false,
);
const loading =
	'<div role="status" aria-label="Identität wird geladen"><div class="hx-skel-section" aria-hidden="true" data-part="skeleton"><span class="hx-skel" data-part="skeleton-bar" style="width:40%"></span><span class="hx-skel" style="width:60%"></span></div><div class="hx-skel-section" aria-hidden="true"><span class="hx-skel" style="width:40%"></span><span class="hx-skel" style="width:60%"></span></div></div>';
const machines =
	'<div style="display:flex;gap:8px"><button type="button" class="hx-btn hx-btn--outline hx-btn--sm" aria-pressed="false">Laden</button><button type="button" class="hx-btn hx-btn--outline hx-btn--sm" aria-pressed="false">Fehler anzeigen</button></div>' +
	group(
		"Verbundene Maschinen",
		'<div class="hx-empty"><div class="hx-empty-body"><h3 class="hx-empty-title">Keine Maschinen verbunden</h3><p class="hx-empty-text">Verbinde eine Maschine, um einen Bot zu starten.</p></div></div>',
	);
const needs = group(
	"Blockierte Bots",
	'<span class="hx-state" data-state="blocked"><span class="hx-mark" data-state="blocked" aria-hidden="true"></span>Deploy ist blockiert</span>',
);
const index = group(
	"Übersicht",
	`<div class="hx-items"><a class="hx-item hx-item--link" href="#profil" data-part="index-row"><span class="hx-grow" style="display:flex;flex-direction:column"><span>Profil</span><span class="hx-hint">Name, Handle, Avatar, E-Mail</span></span><span class="hx-icon">${glyph}</span></a><a class="hx-item hx-item--link" href="#darstellung"><span class="hx-grow" style="display:flex;flex-direction:column"><span>Darstellung</span><span class="hx-hint">Theme und Sprache</span></span><span class="hx-icon">${glyph}</span></a></div>`,
);

function footer(device: Device) {
	const mobile = device === "mobile";
	// Allow the German actions to wrap. The design has a single line for its shorter labels.
	const phone = mobile
		? ' style="height:auto;min-height:44px;min-width:0;white-space:normal;overflow-wrap:anywhere"'
		: "";
	return `<footer class="hx-page-foot" data-part="footer"><div class="hx-page-col"><span class="hx-page-foot-note"${mobile ? "" : ' data-part="note"'}>Der Bot startet direkt nach dem Erstellen.</span><button type="button" class="hx-btn hx-btn--ghost" data-part="cancel"${phone}>Erstellung abbrechen</button><button type="submit" class="hx-btn" data-part="submit"${phone}>Neuen Bot jetzt erstellen</button></div></footer>`;
}

function page(
	device: Device,
	title: string,
	content: string,
	modifier = "",
	form = false,
) {
	const nav = { desktop: "open", tablet: "rail", mobile: "closed" }[device];
	const crumbs = form
		? `<div class="hx-crumb"><a href="#bots" data-part="breadcrumb">Bots</a><span class="hx-icon">${glyph}</span></div>`
		: "";
	return `<form><div class="hx-root hx-shell" data-device="${device}" data-nav="${nav}" style="height:460px">
		<aside class="hx-sidebar hx-shell-side" aria-label="Navigation"><div class="hx-sidebar-header"><span class="hx-sidebar-brand hx-shell-x">${brand}pulk</span></div><div style="flex:1 1 auto"></div><div class="hx-sidebar-foot"></div></aside>
		<div class="hx-shell-main">
			<header class="hx-shell-head" data-part="head">${crumbs}<div class="hx-shell-heading"><h1 class="hx-shell-title" data-part="title">${title}</h1></div></header>
			<div style="display:flex;min-height:0;flex:1 1 auto;flex-direction:column">
				<div class="hx-page-scroll" data-part="scroll"><div class="hx-page-col${modifier}" data-part="column">${content}</div></div>
				${form ? footer(device) : ""}
			</div>
		</div>
	</div></form>`;
}

export const pageReference = {
	default: (device: Device) =>
		page(device, heading, identity + description, "", true),
	"wide-list": (device: Device) =>
		page(device, "Maschinen", machines, " hx-page-col--wide hx-page-col--list"),
	needs: (device: Device) =>
		page(
			device,
			"Braucht dich",
			needs,
			" hx-page-col--wide hx-page-col--needs",
		),
	index: (device: Device) =>
		page(device, "Einstellungen", index, " hx-page-col--index"),
	loading: (device: Device) => page(device, heading, loading, "", true),
};
