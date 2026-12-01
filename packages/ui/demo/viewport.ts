import type { PublicDevice } from "./route.ts";

/** The width of the tablet canvas, from the device sizes of the Screens reference. */
export const tabletWidth = 820;

/** The width of the phone canvas, from the device sizes of the Screens reference. */
export const phoneWidth = 390;

/** The CSS width of the preview iframe: the available width on desktop, else the device's. */
export function frameWidth(device: PublicDevice): string {
	if (device === "tablet") return `${tabletWidth}px`;
	return device === "phone" ? `${phoneWidth}px` : "100%";
}
