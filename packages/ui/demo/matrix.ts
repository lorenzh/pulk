/** Every case of the catalog and of the reference page is shown in each theme on each device. */
export const themes = ["light", "dark"] as const;
export const devices = ["desktop", "tablet", "mobile"] as const;

export type Theme = (typeof themes)[number];
export type Device = (typeof devices)[number];

/** The `data-case` id shared by the catalog and the reference page. */
export function caseId(
	component: string,
	variant: string,
	theme: Theme,
	device: Device,
): string {
	return `${component}/${variant}/${theme}/${device}`;
}
