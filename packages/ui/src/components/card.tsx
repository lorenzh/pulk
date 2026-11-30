import { type ComponentProps, type ReactNode, useId } from "react";
import { cn } from "../lib/cn.ts";

type CardBaseProps = Omit<
	ComponentProps<"section">,
	"children" | "className" | "title"
> & {
	/** The body (`hx-card-body`). */
	children: ReactNode;
	/** The buttons at the end (`hx-card-footer`). */
	footer?: ReactNode;
	/** Layout only (width, margins); the look is fixed. */
	className?: string;
};

/** A card with a header: the title names the card (a `region`). */
type CardWithHeaderProps = CardBaseProps & {
	title: ReactNode;
	description?: ReactNode;
	/** On the right of the header, for example a `StateMark`. */
	aside?: ReactNode;
};

type CardWithoutHeaderProps = CardBaseProps & {
	title?: undefined;
	description?: undefined;
	aside?: undefined;
};

export type CardProps = CardWithHeaderProps | CardWithoutHeaderProps;

/**
 * A bordered surface for exactly one separate thing. Implements `hx-card` with its parts
 * `hx-card-header` (`hx-card-title`, `hx-card-desc`), `hx-card-body` and `hx-card-footer` of
 * `docs/design/bundle.css`; section Card of `docs/design-system.md`. No shadow, no inner line;
 * not inside another card. Not included in this slice: `hx-section`, `hx-section-title` and the
 * key-value list `hx-kv` of the same section.
 */
export function Card({
	title,
	description,
	aside,
	footer,
	children,
	className,
	...props
}: CardProps) {
	const titleId = useId();
	const hasHeader = title !== undefined;
	return (
		<section
			aria-labelledby={hasHeader ? titleId : undefined}
			className={cn(
				"rounded-lg border border-solid border-border bg-card text-card-foreground",
				className,
			)}
			{...props}
		>
			{hasHeader && (
				<header className="flex items-center justify-between gap-3 border-none px-4 pt-4 pb-0">
					<div>
						<h3
							id={titleId}
							className="m-0 border-none font-[family-name:var(--font-sans)] font-medium text-[14px] leading-5"
						>
							{title}
						</h3>
						{description !== undefined && (
							<p className="m-0 border-none text-[12px] leading-4 text-muted-foreground">
								{description}
							</p>
						)}
					</div>
					{aside}
				</header>
			)}
			<div className="border-none p-4">{children}</div>
			{footer !== undefined && (
				<footer className="flex items-center justify-end gap-2 border-none px-4 pt-0 pb-4">
					{footer}
				</footer>
			)}
		</section>
	);
}
