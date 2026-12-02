import type { Device } from "../matrix.ts";
import { icon } from "./icon.ts";
import { logoReference } from "./logo.ts";

const glyph = (name: "chevron-left" | "chevron-right", size: number) =>
	icon(name, size).replace(/ data-part="[^"]+"/, "");
const brand = String(logoReference.sidebar).replaceAll(
	/ data-part="[^"]+"/g,
	"",
);

const destinations = [
	["profile", "Profile", "Name, handle, avatar, email"],
	["appearance", "Appearance", "Theme and language"],
	["security", "Security", "Password, two-factor, sessions"],
] as const;
type Section = (typeof destinations)[number][0];

const overview = `<div class="hx-page-col hx-page-col--index"><nav aria-label="Settings" data-part="overview"><div class="hx-items">${destinations
	.map(
		([key, title, summary], index) =>
			`<a href="#${key}" aria-labelledby="settings-${key}" class="hx-item hx-item--link"${index === 0 ? ' data-part="overview-row"' : ""}>
		<span class="hx-grow" style="display:flex;flex-direction:column"><span id="settings-${key}">${title}</span><span class="hx-hint"${index === 0 ? ' data-part="summary"' : ""}>${summary}</span></span>
		<span class="hx-icon">${glyph("chevron-right", 14)}</span>
	</a>`,
	)
	.join("")}</div></nav></div>`;

function navigation(active: Section, device: Device) {
	const touch = device === "tablet" ? ' style="min-width:44px"' : "";
	const other = active === "profile" ? "appearance" : "profile";
	return `<nav class="hx-settings-nav" aria-label="Settings" data-part="nav">${destinations
		.map(
			([key, title]) =>
				`<a href="#${key}" class="hx-sidebar-item"${touch}${key === active ? ' aria-current="page" data-part="current-link"' : ""}${key === other ? ' data-part="section-link"' : ""}><span class="hx-sidebar-item-name">${title}</span></a>`,
		)
		.join("")}</nav>`;
}

const group = (
	title: string,
	description: string,
	content: string,
	measured = false,
) =>
	`<section class="hx-page-section"${measured ? ' data-part="section"' : ""}><div><h2>${title}</h2><p>${description}</p></div><div class="hx-fields"${measured ? ' data-part="fields"' : ""}>${content}</div></section>`;

const profile =
	group(
		"Profile",
		"How you appear to your bots and, later, to other people.",
		`<label class="hx-field"><span class="hx-label">Name</span><input class="hx-input" autocomplete="name" name="name" value="Sam Example" data-part="name"></label>
		<label class="hx-field"><span class="hx-label">Handle</span><input class="hx-input hx-input--mono" name="handle" value="sam"></label>`,
		true,
	) +
	group(
		"Email",
		"For sign-in and password reset.",
		'<label class="hx-field"><span class="hx-label">Email address</span><input class="hx-input" type="email" name="email" value="sam@example.com" autocomplete="email"><span class="hx-hint">A change is confirmed by a link to the new address.</span></label>',
	);

const appearance =
	'<p class="hx-settings-now" data-part="notice"><span class="hx-mark" data-state="done" aria-hidden="true" data-part="notice-mark"></span>Changes on this page apply right away.</p>' +
	group(
		"Theme",
		"System follows the setting of your device.",
		`<div class="hx-seg" role="group" aria-label="Theme">
			<button class="hx-btn hx-btn--sm hx-btn--ghost" type="button" aria-pressed="false">Light</button>
			<button class="hx-btn hx-btn--sm hx-btn--ghost" type="button" aria-pressed="false">Dark</button>
			<button class="hx-btn hx-btn--sm hx-btn--secondary" type="button" aria-pressed="true">System</button>
		</div>`,
		true,
	) +
	group(
		"Language",
		"For the interface. Bots answer in the language you write in.",
		'<label class="hx-field"><span class="hx-sr-only">Language</span><select class="hx-select hx-select--narrow"><option selected>English</option><option>Deutsch</option></select></label>',
	);

const security =
	group(
		"Password",
		"Other sessions are signed out when you change it.",
		`<label class="hx-field"><span class="hx-label">Current password</span><input class="hx-input" type="password" autocomplete="current-password"></label>
		<label class="hx-field"><span class="hx-label">New password</span><input class="hx-input" type="password" autocomplete="new-password"><span class="hx-hint">At least 12 characters.</span></label>
		<div><button type="button" class="hx-btn hx-btn--outline" data-part="point-action">Change password</button></div>`,
		true,
	) +
	group(
		"Two-factor sign-in",
		"A second step after the password.",
		`<div class="hx-items"><button type="button" class="hx-item hx-item--compact hx-check-row" style="border-radius:var(--radius-lg)" aria-checked="true" role="checkbox" data-part="compact-row"><span class="hx-checkbox" aria-hidden="true"></span><span class="hx-grow">Authenticator app</span></button></div>
		<div><button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Add passkey</button></div>`,
	);

const bodies = { profile, appearance, security };
function footer(device: Device) {
	const touch =
		device === "mobile"
			? ' style="height:auto;min-height:44px;min-width:0;white-space:normal;overflow-wrap:anywhere"'
			: "";
	return `<footer class="hx-page-foot hx-page-foot--settings" data-part="footer"><div class="hx-page-col">
	<span class="hx-page-foot-note">Nothing changes until you save.</span>
	<button type="button" class="hx-btn hx-btn--outline"${touch}>Discard</button>
	<button type="submit" class="hx-btn" data-part="save"${touch}>Save changes</button>
</div></footer>`;
}

function settings(device: Device, active?: Section) {
	const nav = { desktop: "open", tablet: "rail", mobile: "closed" }[device];
	const detail = active && device === "mobile";
	const title = detail
		? destinations.find(([key]) => key === active)?.[1]
		: "Settings";
	const back = detail
		? `<button class="hx-btn hx-btn--ghost hx-btn--icon" type="button" aria-label="Back to Settings" data-part="back"><span class="hx-icon">${glyph("chevron-left", 16)}</span></button>`
		: "";
	const body = active
		? `<div class="hx-settings">${device === "mobile" ? "" : navigation(active, device)}<div class="hx-settings-body" data-part="body">${bodies[active]}</div></div>`
		: overview;
	return `<form><div class="hx-root hx-shell" data-device="${device}" data-nav="${nav}" data-part="layout" style="height:390px">
		<aside class="hx-sidebar hx-shell-side" aria-label="Navigation"><div class="hx-sidebar-header"><span class="hx-sidebar-brand hx-shell-x">${brand}pulk</span></div><div style="flex:1 1 auto"></div><div class="hx-sidebar-foot"></div></aside>
		<div class="hx-shell-main">
			<header class="hx-shell-head" data-part="head">${back}<div class="hx-shell-heading"><h1 class="hx-shell-title" data-part="title">${title}</h1></div></header>
			<div class="hx-page-scroll" data-part="scroll">${body}</div>
			${active === "profile" ? footer(device) : ""}
		</div>
	</div></form>`;
}

export const settingsReference = {
	profile: (device: Device) => settings(device, "profile"),
	appearance: (device: Device) => settings(device, "appearance"),
	security: (device: Device) => settings(device, "security"),
	overview: (device: Device) =>
		settings(device, device === "mobile" ? undefined : "profile"),
};
