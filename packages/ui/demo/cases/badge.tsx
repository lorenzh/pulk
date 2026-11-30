import { Badge } from "../../src/index.ts";

/** Badge cases: the examples of docs/design-system.md, section Badge, with fixed sample text. */
export const badgeCases = {
	default: () => <Badge data-part="badge">3 bots</Badge>,
	primary: () => (
		<Badge data-part="badge" variant="primary">
			New
		</Badge>
	),
	outline: () => (
		<Badge data-part="badge" variant="outline">
			Claude Code
		</Badge>
	),
	"outline-mono": () => (
		<Badge data-part="badge" variant="outline" mono>
			claude-sonnet-4-5
		</Badge>
	),
	destructive: () => (
		<Badge data-part="badge" variant="destructive">
			Failed
		</Badge>
	),
	success: () => (
		<Badge data-part="badge" variant="success">
			Connected
		</Badge>
	),
	warning: () => (
		<Badge data-part="badge" variant="warning">
			Expires soon
		</Badge>
	),
	info: () => (
		<Badge data-part="badge" variant="info">
			Beta
		</Badge>
	),
	"warn-soft": () => (
		<Badge data-part="badge" variant="warn-soft">
			Codex · not signed in
		</Badge>
	),
	"info-soft": () => (
		<Badge data-part="badge" variant="info-soft">
			Update
		</Badge>
	),
	"ok-soft": () => (
		<Badge data-part="badge" variant="ok-soft">
			Signed in
		</Badge>
	),
};
