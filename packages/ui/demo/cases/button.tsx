import type { ReactNode } from "react";
import { Button } from "../../src/index.ts";

/** Button cases: the examples of docs/design-system.md, section Button, with fixed sample text. */
export const buttonCases: Record<string, () => ReactNode> = {
	default: () => <Button data-part="button">Create bot</Button>,
	secondary: () => (
		<Button data-part="button" variant="secondary">
			Approve
		</Button>
	),
	outline: () => (
		<Button data-part="button" variant="outline">
			Deny
		</Button>
	),
	ghost: () => (
		<Button data-part="button" variant="ghost">
			Cancel
		</Button>
	),
	destructive: () => (
		<Button data-part="button" variant="destructive">
			Revoke access
		</Button>
	),
	sm: () => (
		<Button data-part="button" size="sm">
			Send
		</Button>
	),
	lg: () => (
		<Button data-part="button" size="lg">
			Connect a machine
		</Button>
	),
	disabled: () => (
		<Button data-part="button" disabled>
			Create bot
		</Button>
	),
	"outline-disabled": () => (
		<Button data-part="button" variant="outline" disabled>
			Deny
		</Button>
	),
	"ghost-disabled": () => (
		<Button data-part="button" variant="ghost" disabled>
			Cancel
		</Button>
	),
	"ghost-pressed": () => (
		<Button data-part="button" variant="ghost" aria-pressed="true">
			Details
		</Button>
	),
	icon: () => (
		<Button data-part="button" variant="ghost" icon aria-label="Details">
			i
		</Button>
	),
	"icon-sm": () => (
		<Button
			data-part="button"
			variant="ghost"
			size="sm"
			icon
			aria-label="Details"
		>
			i
		</Button>
	),
};
