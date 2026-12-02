import { icon } from "./icon.ts";

const arrow = icon("chevron-right", 14).replace(/ data-part="[^"]+"/, "");
const mark = (content: string, measured = true) =>
	`<span${measured ? ' data-part="mark"' : ""} style="display:inline-flex;flex:none;align-items:center">${content}</span>`;
const state = (state: string, label: string) =>
	`<span class="hx-state" data-state="${state}"><span class="hx-mark" data-state="${state}" aria-hidden="true"></span>${label}</span>`;
const borderedText = (
	title: string,
	subline = "",
	titlePart = false,
	sublinePart = "subline",
) =>
	`<span class="hx-grow" style="display:flex;flex-direction:column"><span${titlePart ? ' data-part="row-title"' : ""} style="overflow-wrap:anywhere">${title}</span>${subline ? `<span class="hx-hint" data-part="${sublinePart}">${subline}</span>` : ""}</span>`;

const plain = `<div class="hx-list" data-part="list">
	<button type="button" class="hx-list-item" aria-labelledby="item-deploy" aria-pressed="false" data-part="row">
		${mark(state("blocked", "blockiert"))}
		<span class="hx-list-item-text"><span id="item-deploy" class="hx-list-item-title" data-part="row-title">Deploy</span><span class="hx-list-item-sub" data-part="subline">Deploy wartet auf Freigabe</span></span>
		<span class="hx-list-item-meta" data-part="meta" style="text-align:right">12:04</span>
	</button>
	<button type="button" class="hx-list-item" aria-labelledby="item-builder" aria-pressed="true" data-part="selected-row"><span class="hx-list-item-text"><span id="item-builder" class="hx-list-item-title">Builder</span><span class="hx-list-item-sub" data-part="builder-subline">Builds prüfen</span></span></button>
</div>`;

const bordered = `<div class="hx-items" data-part="list">
	<div class="hx-item" data-part="row">${mark('<span class="hx-dot" aria-hidden="true"></span>')}${borderedText("studio-mac", "Online · macOS", true)}<button type="button" class="hx-btn hx-btn--outline hx-btn--sm" data-part="action">Details</button></div>
	<div class="hx-item">${mark('<span class="hx-dot" data-on="false" aria-hidden="true"></span>', false)}${borderedText("laptop", "Offline seit 09:40 · macOS", false, "offline")}<button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Details</button></div>
</div>`;

const wrap = `<div class="hx-items" data-part="list">
	<div class="hx-item hx-item--wrap" data-part="row">
		${mark(state("done", "gültig"))}
		${borderedText("GitHub token", "", true)}
		<button type="button" class="hx-btn hx-btn--outline hx-btn--sm" data-part="action">Erneuern</button>
		<code class="hx-code-inline" style="width:100%" data-part="detail">gh auth status</code>
	</div>
</div>`;

const compact = `<div class="hx-items" data-part="list">
	<button type="button" class="hx-item hx-item--compact hx-check-row" aria-checked="true" role="checkbox" data-part="row">
		<span class="hx-checkbox" aria-hidden="true" data-part="checkbox"></span><span class="hx-grow" style="display:flex;align-items:center;gap:12px">${borderedText("reviewing-changes", "", true)}</span>
	</button>
	<button type="button" class="hx-item hx-item--compact hx-check-row" aria-checked="true" role="checkbox" data-part="checked-row">
		<span class="hx-checkbox" aria-hidden="true"></span><span class="hx-grow" style="display:flex;align-items:center;gap:12px">${borderedText("linear")}</span>
	</button>
</div>`;

const link = `<div class="hx-items" data-part="list">
	<a href="#profil" class="hx-item hx-item--link" data-part="row">${borderedText("Profil", "Name, Handle, Avatar, E-Mail", true)}${mark(`<span class="hx-icon">${arrow}</span>`)}</a>
	<a href="#darstellung" class="hx-item hx-item--link" data-part="link">${borderedText("Darstellung", "Theme und Sprache", false, "appearance-subline")}${mark(`<span class="hx-icon">${arrow}</span>`, false)}</a>
</div>`;

// The stories put the list in a Page column to show its caller context.
const column = (body: string) =>
	`<form><div style="display:flex;max-width:704px;flex-direction:column"><div class="hx-page-scroll"><div class="hx-page-col">${body}</div></div></div></form>`;

export const itemListReference = {
	plain: column(plain),
	bordered: column(bordered),
	wrap: column(wrap),
	compact: column(compact),
	link: column(link),
};
