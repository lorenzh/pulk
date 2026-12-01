import {
	type ComponentProps,
	Fragment,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";
import { cn } from "../lib/cn.ts";
import { Button } from "./button.tsx";

/**
 * `default` the quiet form on `code` that follows the theme (the app interface); `terminal` the
 * dark form on `terminal-*` in both themes, only for pages on which a command is the content (an
 * installation guide); `callout` the quiet form inside a `Callout`, on `background`.
 */
export type CodeBlockVariant = "default" | "terminal" | "callout";

/** One line of the block; a `command` gets the prompt `$` before it. */
export type CodeBlockLine = { text: string; command?: boolean };

/**
 * The head: a title (a file name, "Terminal", "On build-box") and the copy button with its two
 * texts. Without a title the block has no head and no copy button.
 */
type CodeBlockHeadProps =
	| { title: ReactNode; copyLabel: string; copiedLabel: string }
	| { title?: never; copyLabel?: never; copiedLabel?: never };

export type CodeBlockProps = Omit<
	ComponentProps<"div">,
	"children" | "className" | "title"
> &
	CodeBlockHeadProps & {
		variant?: CodeBlockVariant;
		lines: readonly CodeBlockLine[];
		/** Layout only (width, margins); the look comes from `variant`. */
		className?: string;
	};

/** How long the copy button shows its "Copied" text. */
const copiedFor = 2000;

// .hx-code, .hx-code--terminal and .hx-callout .hx-code. The terminal form also restyles the
// ghost copy button and the focus ring inside it (.hx-code--terminal .hx-btn--ghost and
// :focus-visible), as descendant rules, so that Button keeps its own variants.
const variants: Record<CodeBlockVariant, string> = {
	default: "bg-code text-code-foreground",
	terminal:
		"bg-terminal text-terminal-foreground [&_button]:text-terminal-foreground [&_button:hover]:bg-terminal-border [&_button:hover]:text-terminal-foreground [&_:focus-visible]:outline-terminal-prompt",
	callout: "bg-background text-code-foreground",
};

// .hx-code-head: the title on the left, the button on the right, 12/16 in `muted-foreground`.
const head =
	"flex min-h-8 items-center justify-between gap-2 border-none pt-1 pr-1 pb-0 pl-4 text-[12px] leading-4";

// .hx-code pre: Geist Mono 12/20; long lines wrap.
const pre =
	"m-0 overflow-x-auto border-none px-4 pt-2 pb-3 font-[family-name:var(--font-mono)] font-normal text-[12px] leading-5 whitespace-pre-wrap wrap-anywhere";

// .hx-code .t-prompt (amber towards the text) and .hx-code--terminal .t-prompt.
const prompts: Record<CodeBlockVariant, string> = {
	default:
		"border-none [color:color-mix(in_oklch,var(--brand)_68%,var(--foreground))]",
	terminal: "border-none text-terminal-prompt",
	callout:
		"border-none [color:color-mix(in_oklch,var(--brand)_68%,var(--foreground))]",
};

/**
 * Writes `text` to the clipboard and reports whether it worked. A page served over http has no
 * `navigator.clipboard`; a refused or missing clipboard reports `false` and never throws.
 */
async function writeClipboard(text: string): Promise<boolean> {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		return false;
	}
}

/**
 * File content or commands to copy, in Geist Mono 12/20, without a border and without syntax
 * highlighting. Implements `hx-code` with `hx-code-head`, `hx-code--terminal` and the prompt
 * `t-prompt` of `docs/design/bundle.css`, and `.hx-callout .hx-code` for a block inside a
 * `Callout`; section CodeBlock of `docs/design-system.md`. The copy button writes the lines
 * (without the prompts) to `navigator.clipboard` and shows `copiedLabel` for 2 seconds; when the
 * clipboard refuses, it keeps `copyLabel`. Both texts are props; the `$` of a command is a sign,
 * not text.
 */
export function CodeBlock({
	variant = "default",
	title,
	copyLabel,
	copiedLabel,
	lines,
	className,
	...props
}: CodeBlockProps) {
	const [copied, setCopied] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);

	const onCopy = async () => {
		if (!(await writeClipboard(lines.map((line) => line.text).join("\n")))) {
			return;
		}
		clearTimeout(timer.current);
		setCopied(true);
		timer.current = setTimeout(() => setCopied(false), copiedFor);
	};

	return (
		<div
			className={cn(
				"overflow-hidden rounded-lg border-none",
				variants[variant],
				className,
			)}
			{...props}
		>
			{title !== undefined && (
				<div
					data-slot="code-head"
					className={cn(
						head,
						variant === "terminal"
							? "text-terminal-muted"
							: "text-muted-foreground",
					)}
				>
					<span data-slot="code-title" className="border-none">
						{title}
					</span>
					<Button variant="ghost" size="sm" aria-live="polite" onClick={onCopy}>
						{copied ? copiedLabel : copyLabel}
					</Button>
				</div>
			)}
			<pre className={pre}>
				{lines.map((line, index) => (
					// Lines may repeat; their order is fixed.
					// biome-ignore lint/suspicious/noArrayIndexKey: see above
					<Fragment key={index}>
						{index > 0 && "\n"}
						{line.command && (
							<>
								<span className={prompts[variant]}>$</span>{" "}
							</>
						)}
						{line.text}
					</Fragment>
				))}
			</pre>
		</div>
	);
}

export type InlineCodeProps = Omit<
	ComponentProps<"code">,
	"children" | "className"
> & {
	/** A path, command or value in a sentence. */
	children: ReactNode;
	/** Layout only (margins); the look is fixed. */
	className?: string;
};

/**
 * A path, command or value inside a sentence, outside a chat message too. Implements
 * `code.hx-code-inline` of `docs/design/bundle.css` (Geist Mono 12/16 on `code`); section CodeBlock
 * of `docs/design-system.md`.
 */
export function InlineCode({ className, ...props }: InlineCodeProps) {
	return (
		<code
			className={cn(
				"rounded-sm border-none bg-code px-[5px] py-px font-[family-name:var(--font-mono)] font-normal text-[12px] text-code-foreground leading-4",
				className,
			)}
			{...props}
		/>
	);
}
