import type { ReactNode } from "react";
import { buttonCases } from "./cases/button.tsx";

/** The catalog: component name to its cases, each case by variant name. */
export const catalog: Record<string, Record<string, () => ReactNode>> = {
	button: buttonCases,
};
