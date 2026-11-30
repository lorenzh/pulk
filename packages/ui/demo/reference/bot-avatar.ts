// The base figure of docs/design-system.md, section Avatars, with `data-part="eyes"` on `pg-eyes`.
const base = `<path d="M32 5C40.5 5 46 11 46 19.5C46 22.5 45.6 24.8 47.2 27.3C51 33 53.5 38.5 53.5 45.5C53.5 54.5 45 59 32 59C19 59 10.5 54.5 10.5 45.5C10.5 38.5 13 33 16.8 27.3C18.4 24.8 18 22.5 18 19.5C18 11 23.5 5 32 5Z" fill="#0E1A2B"/><path d="M32 29C37.5 29 41.5 30.8 44 34.5C46 37.6 47 41.5 47 45.5C47 51.5 41 54.5 32 54.5C23 54.5 17 51.5 17 45.5C17 41.5 18 37.6 20 34.5C22.5 30.8 26.5 29 32 29Z" fill="#F4F7FA"/><path d="M20 34.5C22.5 30.8 26.5 29 32 29C37.5 29 41.5 30.8 44 34.5C44.8 35.8 45.5 37.2 46 38.7C42.3 35.5 37.6 34 32 34C26.4 34 21.7 35.5 18 38.7C18.5 37.2 19.2 35.8 20 34.5Z" fill="#F2A91E"/><g class="pg-eyes" data-part="eyes"><circle cx="26" cy="17" r="2.2" fill="#F4F7FA"/><circle cx="38" cy="17" r="2.2" fill="#F4F7FA"/></g><path d="M32 25.8C30.2 25.8 28.5 23.6 28.5 22C28.5 20.5 30 19.6 32 19.6C34 19.6 35.5 20.5 35.5 22C35.5 23.6 33.8 25.8 32 25.8Z" fill="#F2A91E"/>`;

// The accessories of section Avatars, verbatim.
const accessories: Record<string, string> = {
	ohne: ``,
	schal: `<rect x="15.5" y="25.6" width="33" height="6.2" rx="3.1" fill="var(--pg)"/><rect x="38.5" y="28.5" width="6.4" height="12" rx="3.2" fill="var(--pg)"/>`,
	muetze: `<path d="M18.6 13.5C18.6 7 24.5 3 32 3C39.5 3 45.4 7 45.4 13.5Z" fill="var(--pg)"/><rect x="17" y="10.6" width="30" height="4.8" rx="2.4" fill="#F4F7FA"/><circle cx="32" cy="3.4" r="3.2" fill="#F4F7FA"/>`,
	brille: `<circle cx="26" cy="17" r="4.7" fill="none" stroke="var(--pg)" stroke-width="1.9"/><circle cx="38" cy="17" r="4.7" fill="none" stroke="var(--pg)" stroke-width="1.9"/><path d="M30.7 16.4H33.3" stroke="var(--pg)" stroke-width="1.9" stroke-linecap="round"/>`,
	kopfhoerer: `<path d="M17.2 18C17.2 8.5 23.5 3.2 32 3.2C40.5 3.2 46.8 8.5 46.8 18" fill="none" stroke="var(--pg)" stroke-width="2.8" stroke-linecap="round"/><rect x="13.6" y="14.5" width="6.6" height="11" rx="3.3" fill="var(--pg)"/><rect x="43.8" y="14.5" width="6.6" height="11" rx="3.3" fill="var(--pg)"/>`,
	fliege: `<path d="M32 29.5L24.6 25.4C23.6 24.9 22.6 25.5 22.6 26.6V32.4C22.6 33.5 23.6 34.1 24.6 33.6Z" fill="var(--pg)"/><path d="M32 29.5L39.4 25.4C40.4 24.9 41.4 25.5 41.4 26.6V32.4C41.4 33.5 40.4 34.1 39.4 33.6Z" fill="var(--pg)"/><circle cx="32" cy="29.5" r="2.3" fill="var(--pg)"/>`,
	schopf: `<path d="M27 11.5C24 9 20.5 8.3 16.5 9.6M28 9.6C25.5 6.6 22.5 5 18.6 4.8M37 11.5C40 9 43.5 8.3 47.5 9.6M36 9.6C38.5 6.6 41.5 5 45.4 4.8" fill="none" stroke="var(--pg)" stroke-width="2.3" stroke-linecap="round"/>`,
	helm: `<path d="M19.6 12.5C19.6 6.4 25 2.8 32 2.8C39 2.8 44.4 6.4 44.4 12.5Z" fill="var(--pg)"/><rect x="15.8" y="11" width="32.4" height="3.8" rx="1.9" fill="var(--pg)"/><rect x="30.4" y="2.4" width="3.2" height="9" rx="1.6" fill="#0E1A2B" opacity=".28"/>`,
};

const colors: Record<string, string> = {
	bernstein: "#F2A91E",
	gletscher: "#3E8FC2",
	koralle: "#E5604D",
	violett: "#8B6FD6",
	gruen: "#3FA66B",
	rosa: "#D9609F",
	gelb: "#E0B100",
	orange: "#F2801E",
};

/** A photo without network access: a one-colour SVG as a data URL (the catalog uses the same). */
export const photo = `data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 2'><rect width='2' height='2' fill='#3E8FC2'/></svg>")}`;

const mark = (state: string) =>
	`<span class="hx-mark" data-state="${state}" aria-hidden="true" data-part="mark"></span>`;

type Tile = {
	modifiers?: string;
	tileState?: string;
	state?: string;
	bare?: boolean;
};

/** A figure tile of these cases; the EmptyState reference reuses it. */
export const figure = (
	accessory: string,
	color: string,
	{ modifiers = "", tileState, state = "idle", bare = false }: Tile = {},
) =>
	`<span class="hx-avatar hx-avatar--pg${modifiers}"${tileState ? ` data-state="${tileState}"` : ""} aria-hidden="true" style="--pg: ${colors[color]}" data-part="avatar"><svg class="pg" viewBox="8 0 48 48" aria-hidden="true" data-part="figure"><g class="pg-fig">${base}${accessories[accessory]}</g></svg>${bare ? "" : mark(state)}</span>`;

const photoTile = (tileState: string | undefined, state: string) =>
	`<span class="hx-avatar hx-avatar--photo"${tileState ? ` data-state="${tileState}"` : ""} aria-hidden="true" data-part="avatar"><img src="${photo}" alt="" data-part="photo">${mark(state)}</span>`;

/**
 * Reference markup of the BotAvatar cases, from the example of docs/design-system.md, section
 * BotAvatar, with the figure, the 8 accessories and the 8 colours of section Avatars (one case per
 * accessory, each with another colour and mark state). Where the design system gives no example,
 * the markup follows its rules and `docs/design/bundle.css`: the sizes (`hx-avatar--sm`, `--lg`,
 * `--xl`), the photo (`hx-avatar--photo` with `<img alt="">`, also offline), the offline look
 * (`data-state="offline"` on the tile and on the mark), `static` (`data-state="static"` on the
 * tile, the mark stays), `bare` (`hx-avatar--bare`; the component leaves the hidden mark out, so
 * the reference has none either), the display state `loading` on the mark, and the human with an
 * initial or a photo (`hx-avatar--human`, without a mark).
 */
export const botAvatarReference: Record<string, string> = {
	"ohne-bernstein": figure("ohne", "bernstein", { state: "idle" }),
	"schal-gletscher": figure("schal", "gletscher", { state: "thinking" }),
	"muetze-koralle": figure("muetze", "koralle", { state: "working" }),
	"brille-violett": figure("brille", "violett", { state: "waiting" }),
	"kopfhoerer-gruen": figure("kopfhoerer", "gruen", { state: "blocked" }),
	"fliege-rosa": figure("fliege", "rosa", { state: "done" }),
	"schopf-gelb": figure("schopf", "gelb", { state: "idle" }),
	"helm-orange": figure("helm", "orange", { state: "working" }),
	sm: figure("brille", "violett", {
		modifiers: " hx-avatar--sm",
		state: "waiting",
	}),
	lg: figure("brille", "violett", {
		modifiers: " hx-avatar--lg",
		state: "waiting",
	}),
	xl: figure("brille", "violett", {
		modifiers: " hx-avatar--xl",
		state: "waiting",
	}),
	offline: figure("kopfhoerer", "gruen", {
		tileState: "offline",
		state: "offline",
	}),
	static: figure("schal", "gletscher", {
		modifiers: " hx-avatar--sm",
		tileState: "static",
		state: "waiting",
	}),
	bare: figure("fliege", "rosa", {
		modifiers: " hx-avatar--bare",
		bare: true,
	}),
	loading: figure("ohne", "bernstein", {
		tileState: "static",
		state: "loading",
	}),
	photo: photoTile(undefined, "done"),
	"photo-offline": photoTile("offline", "offline"),
	human: `<span class="hx-avatar hx-avatar--human" aria-hidden="true" data-part="avatar">L</span>`,
	"human-photo": `<span class="hx-avatar hx-avatar--human hx-avatar--photo" aria-hidden="true" data-part="avatar"><img src="${photo}" alt="" data-part="photo"></span>`,
};
