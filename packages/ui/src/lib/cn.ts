import { twMerge } from "tailwind-merge";

export type ClassValue = string | false | null | undefined;

/**
 * Joins class values, drops falsy ones and resolves conflicting Tailwind utilities with
 * `tailwind-merge`: a later utility wins over an earlier one of the same group.
 */
export function cn(...classes: ClassValue[]): string {
	return twMerge(classes.filter(Boolean).join(" "));
}
