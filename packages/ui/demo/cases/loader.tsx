import { Loader } from "../../src/index.ts";
import type { Case } from "../cases.ts";

const parts = { "[data-part='status'] > span": "loader" };

/** Loader cases: the examples of docs/design-system.md, section Loader, with fixed sample text. */
export const loaderCases: Record<string, Case> = {
	default: {
		parts,
		render: () => <Loader data-part="status">Loading history …</Loader>,
	},
	md: {
		parts,
		render: () => (
			<Loader data-part="status" size="md">
				Connecting …
			</Loader>
		),
	},
	lg: {
		parts,
		render: () => (
			<Loader data-part="status" size="lg">
				Loading bots …
			</Loader>
		),
	},
};
