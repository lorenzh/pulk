import { readFileSync } from "node:fs";

export function navigationSource(
	name: "page" | "item-list" | "settings" | "grid-list" | "data-table",
) {
	return readFileSync(
		new URL(`./${name}-example.tsx`, import.meta.url),
		"utf8",
	);
}
