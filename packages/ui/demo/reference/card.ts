/**
 * Reference markup of the Card cases, from the example of docs/design-system.md, section Card.
 * Changes against the example, recorded here: the body holds a line of text instead of the
 * `hx-kv` list (not a part of this component); `default` adds `footer.hx-card-footer` with one
 * outline button, which the example leaves out; `body` is a card without header and footer.
 */
export const cardReference: Record<string, string> = {
	default: `<section class="hx-card" data-part="card"><header class="hx-card-header" data-part="header"><div><h3 class="hx-card-title" data-part="title">falke-vm</h3><p class="hx-card-desc" data-part="desc">Daemon 0.4.2 · connected since 09:14</p></div><span class="hx-state" data-state="done" data-part="state"><span class="hx-mark" data-state="done" aria-hidden="true"></span>online</span></header><div class="hx-card-body" data-part="body">Address 10.0.4.17:7420</div><footer class="hx-card-footer" data-part="footer"><button type="button" class="hx-btn hx-btn--outline" data-part="button">Remove machine</button></footer></section>`,
	body: `<section class="hx-card" data-part="card"><div class="hx-card-body" data-part="body">Ubuntu 24.04 · 8 cores</div></section>`,
};
