import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn.ts";

/** The 28 icons of docs/design-system.md, section Icons. */
export type IconName =
	| "chevron-right"
	| "chevron-left"
	| "chevron-up"
	| "chevron-down"
	| "check"
	| "check-small"
	| "check-circle"
	| "close"
	| "plus"
	| "menu"
	| "sidebar"
	| "panel"
	| "search"
	| "gear"
	| "mcp"
	| "skill"
	| "plugin"
	| "moon"
	| "sun"
	| "globe"
	| "file"
	| "image"
	| "camera"
	| "send"
	| "reply"
	| "key"
	| "shuffle"
	| "stop";

/**
 * 16px in buttons, 14px in sidebar rows and the command menu, 12px for chevrons and check marks,
 * 10px in the Stop button and in attachment chips.
 */
export type IconSize = 16 | 14 | 12 | 10;

export type IconProps = Omit<
	ComponentProps<"svg">,
	| "children"
	| "className"
	| "viewBox"
	| "width"
	| "height"
	| "fill"
	| "stroke"
	| "aria-hidden"
> & {
	name: IconName;
	size?: IconSize;
	/** Layout only (margins, alignment); the icon takes its colour from the text. */
	className?: string;
};

// The viewBox and the content of the <svg> of each icon, copied from the table of section Icons.
const icons: Record<IconName, { viewBox: string; content: ReactNode }> = {
	"chevron-right": {
		viewBox: "0 0 12 12",
		content: <path d="M4.5 3l3 3-3 3" />,
	},
	"chevron-left": { viewBox: "0 0 16 16", content: <path d="M10 3L5 8l5 5" /> },
	"chevron-up": { viewBox: "0 0 12 12", content: <path d="M3 7.5l3-3 3 3" /> },
	"chevron-down": {
		viewBox: "0 0 12 12",
		content: <path d="M3 4.5l3 3 3-3" />,
	},
	check: { viewBox: "0 0 16 16", content: <path d="M3.5 8.5l3 3 6-7" /> },
	"check-small": {
		viewBox: "0 0 12 12",
		content: <path d="M2.5 6.5l2.3 2.3 4.7-5.3" />,
	},
	"check-circle": {
		viewBox: "0 0 24 24",
		content: (
			<>
				<circle cx="12" cy="12" r="9" />
				<path d="M8 12.5l2.8 2.8L16 9.6" />
			</>
		),
	},
	close: { viewBox: "0 0 14 14", content: <path d="M3 3l8 8M11 3l-8 8" /> },
	plus: { viewBox: "0 0 16 16", content: <path d="M8 3v10M3 8h10" /> },
	menu: { viewBox: "0 0 18 18", content: <path d="M3 5h12M3 9h12M3 13h12" /> },
	sidebar: {
		viewBox: "0 0 16 16",
		content: (
			<>
				<rect x="2" y="3" width="12" height="10" rx="2" />
				<path d="M6 3v10" />
			</>
		),
	},
	panel: {
		viewBox: "0 0 16 16",
		content: (
			<>
				<rect x="2" y="3" width="12" height="10" rx="2" />
				<path d="M10 3v10" />
			</>
		),
	},
	search: {
		viewBox: "0 0 16 16",
		content: (
			<>
				<circle cx="7" cy="7" r="4.5" />
				<path d="M10.5 10.5L14 14" />
			</>
		),
	},
	gear: {
		viewBox: "0 0 16 16",
		content: (
			<>
				<circle cx="8" cy="8" r="2.2" />
				<path d="M8 1.8v1.7M8 12.5v1.7M1.8 8h1.7M12.5 8h1.7M3.6 3.6l1.2 1.2M11.2 11.2l1.2 1.2M3.6 12.4l1.2-1.2M11.2 4.8l1.2-1.2" />
			</>
		),
	},
	mcp: {
		viewBox: "0 0 16 16",
		content: <path d="M6 2v3M10 2v3M4.5 5h7v2.5a3.5 3.5 0 0 1-7 0zM8 11v3" />,
	},
	skill: {
		viewBox: "0 0 16 16",
		content: (
			<path d="M3 2.5h7.5a2 2 0 0 1 2 2v9H5a2 2 0 0 1-2-2zM3 11.5a2 2 0 0 1 2-2h7.5" />
		),
	},
	plugin: {
		viewBox: "0 0 16 16",
		content: (
			<path d="M2.5 5L8 2.2 13.5 5v6L8 13.8 2.5 11zM2.5 5L8 7.8 13.5 5M8 7.8v6" />
		),
	},
	moon: {
		viewBox: "0 0 16 16",
		content: <path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7z" />,
	},
	sun: {
		viewBox: "0 0 16 16",
		content: (
			<>
				<circle cx="8" cy="8" r="3" />
				<path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" />
			</>
		),
	},
	globe: {
		viewBox: "0 0 16 16",
		content: (
			<>
				<circle cx="8" cy="8" r="6" />
				<path d="M2 8h12M8 2c2 2 2.5 4 2.5 6S10 12 8 14c-2-2-2.5-4-2.5-6S6 4 8 2z" />
			</>
		),
	},
	file: { viewBox: "0 0 16 16", content: <path d="M4 2h5l3 3v9H4zM9 2v3h3" /> },
	image: {
		viewBox: "0 0 16 16",
		content: (
			<>
				<rect x="2" y="3" width="12" height="10" rx="2" />
				<circle cx="6" cy="7" r="1.2" />
				<path d="M3 12l3.5-3 2.5 2 2-1.5 2 2" />
			</>
		),
	},
	camera: {
		viewBox: "0 0 16 16",
		content: (
			<>
				<path d="M2.5 5.5h2.5l1-1.5h4l1 1.5h2.5v7h-11z" />
				<circle cx="8" cy="9" r="2.3" />
			</>
		),
	},
	send: {
		viewBox: "0 0 16 16",
		content: <path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z" />,
	},
	reply: {
		viewBox: "0 0 16 16",
		content: <path d="M6.5 4L3 7.5 6.5 11M3 7.5h6a4 4 0 0 1 4 4V12" />,
	},
	key: {
		viewBox: "0 0 16 16",
		content: (
			<>
				<circle cx="5.5" cy="6" r="3" />
				<path d="M8 8l6 0M11.5 8v2.5M14 8v2" />
			</>
		),
	},
	shuffle: {
		viewBox: "0 0 14 14",
		content: (
			<path d="M1.5 4h2.2c2.6 0 3.6 6 6.4 6h2.4M10.5 8l2 2-2 2M1.5 10h2.2c.9 0 1.6-.7 2.2-1.6M8 5.4c.6-.8 1.3-1.4 2.1-1.4h2.4M10.5 2l2 2-2 2" />
		),
	},
	stop: {
		viewBox: "0 0 10 10",
		content: (
			<rect width="10" height="10" rx="2" fill="currentColor" stroke="none" />
		),
	},
};

/**
 * An icon of the design system as inline SVG: 1.5px stroke in `currentColor`, round ends and
 * joins, no fill (except `stop`), always `aria-hidden`; the meaning comes from the label of the
 * button or row it stands in. Implements the frame and the 28 icons of section Icons of
 * `docs/design-system.md` (there is no `hx-` class: the icons are inline SVG in the markup of
 * `docs/design/bundle.css`). `size` sets width and height; the viewBox is the icon's own. The
 * SVG is `inline`, as without a stylesheet, so that it sits the same in text and in flex rows.
 */
export function Icon({ name, size = 16, className, ...props }: IconProps) {
	const { viewBox, content } = icons[name];
	return (
		<svg
			{...props}
			width={size}
			height={size}
			viewBox={viewBox}
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={cn("inline border-none", className)}
		>
			{content}
		</svg>
	);
}
