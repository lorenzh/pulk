import { Button, Card, StateMark } from "../../src/index.ts";
import type { Case } from "../cases.ts";

const parts = {
	header: "header",
	h3: "title",
	"header p": "desc",
	"[data-part='card'] > div": "body",
	footer: "footer",
};

/** Card cases: the example of docs/design-system.md, section Card, with fixed sample text. */
export const cardCases: Record<string, Case> = {
	default: {
		parts,
		render: () => (
			<Card
				data-part="card"
				title="falke-vm"
				description="Daemon 0.4.2 · connected since 09:14"
				aside={
					<StateMark data-part="state" state="done">
						online
					</StateMark>
				}
				footer={
					<Button data-part="button" variant="outline">
						Remove machine
					</Button>
				}
			>
				Address 10.0.4.17:7420
			</Card>
		),
	},
	body: {
		parts,
		render: () => <Card data-part="card">Ubuntu 24.04 · 8 cores</Card>,
	},
};
