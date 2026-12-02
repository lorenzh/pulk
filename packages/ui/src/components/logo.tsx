import type { ComponentProps } from "react";
import type { Device } from "../device.ts";
import { cn } from "../lib/cn.ts";

type LogoBaseProps = Omit<
	ComponentProps<"svg">,
	| "aria-hidden"
	| "aria-label"
	| "aria-labelledby"
	| "children"
	| "height"
	| "name"
	| "role"
	| "viewBox"
	| "width"
> & {
	size: "sidebar" | "auth";
	device: Device;
};

/** A decorative figure beside a word mark, or a standalone figure with a name. */
export type LogoProps = LogoBaseProps &
	({ decorative: true; name?: never } | { decorative?: false; name: string });

/** The pulk penguin. Implements `svg.hx-logo` from Signs → Logo in docs/design-system.md. */
export function Logo({
	size,
	device,
	decorative,
	name,
	className,
	...props
}: LogoProps) {
	const pixels = size === "sidebar" ? 16 : device === "tablet" ? 64 : 56;
	return (
		<svg
			{...props}
			className={cn("inline flex-none overflow-visible border-none", className)}
			width={pixels}
			height={pixels}
			viewBox="0 0 64 64"
			role={decorative ? undefined : "img"}
			aria-hidden={decorative || undefined}
			aria-label={name}
		>
			<path
				className="border-none"
				d="M32 5C40.5 5 46 11 46 19.5C46 22.5 45.6 24.8 47.2 27.3C51 33 53.5 38.5 53.5 45.5C53.5 54.5 45 59 32 59C19 59 10.5 54.5 10.5 45.5C10.5 38.5 13 33 16.8 27.3C18.4 24.8 18 22.5 18 19.5C18 11 23.5 5 32 5Z"
				fill="#0E1A2B"
				stroke="var(--foreground)"
				strokeWidth="2.2"
				strokeLinejoin="round"
				paintOrder="stroke"
			/>
			<path
				d="M32 29C37.5 29 41.5 30.8 44 34.5C46 37.6 47 41.5 47 45.5C47 51.5 41 54.5 32 54.5C23 54.5 17 51.5 17 45.5C17 41.5 18 37.6 20 34.5C22.5 30.8 26.5 29 32 29Z"
				fill="#F4F7FA"
			/>
			<path
				d="M20 34.5C22.5 30.8 26.5 29 32 29C37.5 29 41.5 30.8 44 34.5C44.8 35.8 45.5 37.2 46 38.7C42.3 35.5 37.6 34 32 34C26.4 34 21.7 35.5 18 38.7C18.5 37.2 19.2 35.8 20 34.5Z"
				fill="#F2A91E"
			/>
			<circle cx="26" cy="17" r="2.2" fill="#F4F7FA" />
			<circle cx="38" cy="17" r="2.2" fill="#F4F7FA" />
			<path
				d="M32 25.8C30.2 25.8 28.5 23.6 28.5 22C28.5 20.5 30 19.6 32 19.6C34 19.6 35.5 20.5 35.5 22C35.5 23.6 33.8 25.8 32 25.8Z"
				fill="#F2A91E"
			/>
		</svg>
	);
}
