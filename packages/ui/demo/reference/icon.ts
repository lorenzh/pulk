import { readFileSync } from "node:fs";
import { join } from "node:path";

type Row = { name: string; viewBox: string; markup: string };

// The table of the 28 icons in docs/design-system.md, section Icons, read from the design system
// itself: name, viewBox and the content of the <svg>.
function icons(): Row[] {
	const doc = readFileSync(
		join(import.meta.dir, "../../../../docs/design-system.md"),
		"utf8",
	);
	const section = doc.slice(
		doc.indexOf("The 28 icons"),
		doc.indexOf("## Motion"),
	);
	return section.split("\n").flatMap((line) => {
		const match = line.match(
			/^\|\s*`([a-z-]+)`\s*\|\s*`([\d ]+)`\s*\|[^|]*\|\s*`(.+)`\s*\|$/,
		);
		if (!match) return [];
		const [, name = "", viewBox = "", markup = ""] = match;
		return [{ name, viewBox, markup }];
	});
}

/** The frame of section Icons for one icon at a size, marked with the icon's name. */
export const icon = (name: string, size: number, part = name) => {
	const row = icons().find((r) => r.name === name);
	if (!row) throw new Error(`no icon ${name} in docs/design-system.md`);
	return `<svg width="${size}" height="${size}" viewBox="${row.viewBox}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-part="${part}">${row.markup}</svg>`;
};

const all = (size: number) =>
	`<div style="display: flex; flex-wrap: wrap; gap: 8px">${icons()
		.map((row) => icon(row.name, size))
		.join("")}</div>`;

/**
 * Reference markup of the Icon cases: the frame and the 28 icons of docs/design-system.md, section
 * Icons, verbatim from its table, one case per size (16, 14, 12 and 10px), each icon marked with
 * its name. The icons stand in a wrapping flex row (`gap: 8px`), the catalog's frame.
 */
export const iconReference: Record<string, string> = {
	"16": all(16),
	"14": all(14),
	"12": all(12),
	"10": all(10),
};
