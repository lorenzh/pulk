import {
	type ComponentProps,
	createContext,
	type ReactNode,
	useContext,
	useId,
} from "react";
import { cn } from "../lib/cn.ts";

type FieldContextValue = {
	controlId: string;
	labelId: string;
	describedBy: string | undefined;
	invalid: boolean;
};

const FieldContext = createContext<FieldContextValue | null>(null);

type ControlAria = {
	id?: string | undefined;
	"aria-labelledby"?: string | undefined;
	"aria-describedby"?: string | undefined;
	"aria-invalid"?: ComponentProps<"input">["aria-invalid"] | undefined;
};

/**
 * The attributes that tie a control to its `Field`: the id the label points to, the label as
 * its name, hint and error as its description and `aria-invalid` with an error. Attributes the
 * control sets itself win; its own description is kept after the field's.
 */
export function useFieldControl(own: ControlAria): ControlAria {
	const field = useContext(FieldContext);
	if (!field) return own;
	const describedBy = [field.describedBy, own["aria-describedby"]]
		.filter(Boolean)
		.join(" ");
	return {
		id: own.id ?? field.controlId,
		"aria-labelledby": own["aria-labelledby"] ?? field.labelId,
		"aria-describedby": describedBy || undefined,
		"aria-invalid": own["aria-invalid"] ?? (field.invalid || undefined),
	};
}

/**
 * The look shared by `Input`, `Textarea` and the trigger of `Select`: `.hx-input, .hx-textarea,
 * .hx-select` of docs/design/bundle.css with their focus, disabled and device rules. On tablet
 * and mobile the font is 16px (rule G1); `Input` and `Select` also grow to 44px.
 */
export const controlBase =
	"w-full min-w-0 h-8 px-2.5 rounded-md border border-solid border-input bg-transparent font-[family-name:var(--font-sans)] font-normal text-[13px] leading-5 text-foreground focus-visible:outline-offset-1 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground tablet:text-[16px] mobile:text-[16px]";

export type FieldProps = Omit<
	ComponentProps<"label">,
	"children" | "className"
> & {
	/** The visible label; it names the control. */
	label: ReactNode;
	/** Help text below the control; it describes the control. */
	hint?: ReactNode;
	/**
	 * One sentence with the cause and the next step. It describes the control, is announced
	 * (`role="alert"`) and marks the control `aria-invalid`.
	 */
	error?: ReactNode;
	/** Layout only (width, margins, flex). */
	className?: string | undefined;
	/** The control: `Input` or `Textarea`. */
	children: ReactNode;
};

/**
 * A labelled form field: label, control, hint and error. Implements `hx-field` with `hx-label`,
 * `hx-hint` and `hx-hint--error` of `docs/design/bundle.css`; section Input of
 * `docs/design-system.md`. The control inside (`Input`, `Textarea`) takes its id, name,
 * description and `aria-invalid` from the field.
 */
export function Field({
	label,
	hint,
	error,
	className,
	children,
	...props
}: FieldProps) {
	const id = useId();
	const controlId = `${id}-control`;
	const labelId = `${id}-label`;
	const hintId = `${id}-hint`;
	const errorId = `${id}-error`;
	const hasHint = hint !== undefined && hint !== null;
	const hasError = error !== undefined && error !== null;
	const describedBy =
		[hasHint && hintId, hasError && errorId].filter(Boolean).join(" ") ||
		undefined;
	// Every part sets border-none: Tailwind's preflight gives all elements `border: 0 solid`,
	// bundle.css leaves the style at none; the width is 0 either way.
	return (
		<FieldContext.Provider
			value={{ controlId, labelId, describedBy, invalid: hasError }}
		>
			<label
				htmlFor={controlId}
				className={cn("flex min-w-0 flex-col gap-1.5 border-none", className)}
				{...props}
			>
				<span
					id={labelId}
					className="border-none font-[family-name:var(--font-sans)] font-medium text-[13px] leading-5 text-foreground"
				>
					{label}
				</span>
				{children}
				{hasHint && (
					<span
						id={hintId}
						className="border-none text-[12px] leading-4 text-muted-foreground"
					>
						{hint}
					</span>
				)}
				{hasError && (
					<span
						id={errorId}
						role="alert"
						className="border-none text-[12px] leading-4 text-destructive"
					>
						{error}
					</span>
				)}
			</label>
		</FieldContext.Provider>
	);
}
