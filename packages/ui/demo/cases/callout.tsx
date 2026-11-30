import { Callout } from "../../src/index.ts";
import type { Case } from "../cases.ts";

const parts = { "[data-part='callout'] > div": "text", b: "title" };

/** Callout cases: the examples of docs/design-system.md, section Callout, with fixed sample text. */
export const calloutCases: Record<string, Case> = {
	info: {
		parts,
		render: () => (
			<Callout
				data-part="callout"
				variant="info"
				title="Bots run on your machines."
			>
				The hub only shows them and passes on your approvals.
			</Callout>
		),
	},
	ok: {
		parts,
		render: () => (
			<Callout data-part="callout" variant="ok" title="studio-mac answered.">
				Check the name and connect it.
			</Callout>
		),
	},
	warn: {
		parts,
		render: () => (
			<Callout
				data-part="callout"
				variant="warn"
				title="laptop is offline since 09:40."
			>
				You can create the bot now. It starts as soon as the machine is back.
			</Callout>
		),
	},
};
