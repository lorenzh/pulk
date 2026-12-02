import {
	AuthCard,
	AuthCardAlert,
	AuthCardDivider,
	type AuthCardProps,
	Button,
	Field,
	Icon,
	Input,
	Loader,
	Logo,
	Menu,
} from "../../src/index.ts";
import { toJsx } from "../source.ts";
import { compositionStory, type StoryContext } from "../story.ts";
import { AuthExample } from "./auth-example.tsx";
import { authSource } from "./auth-source.ts" with { type: "macro" };

type AuthArgs = { heading: string; hint: string; language: "en" | "de" };
type InitialProps = AuthCardProps & AuthArgs;

const parts = {
	'[data-device]:has(> [data-slot="auth-frame"])': "auth",
	'[data-slot="auth-frame"]': "frame",
	'[data-slot="auth-brand"]': "brand",
	'[data-slot="auth-brand"] > span': "wordmark",
	'[data-slot="auth-tools"]': "tools",
	'input[type="email"]': "field",
	'button[type="submit"]': "submit",
	'[data-slot="auth-error"]': "error",
	'[role="menu"]': "menu",
	'[role="menuitemradio"][aria-checked="true"]': "language-row",
};
const args: AuthArgs = {
	heading: "Sign in",
	hint: "With a passkey or with email and password.",
	language: "en",
};
const form = (preset: string) => ({
	args,
	controls: ["heading", "hint"] as const,
	parts,
	render: (
		{ device, brand, heading, hint, language }: InitialProps,
		{ container }: StoryContext,
	) => (
		<AuthExample
			device={device}
			brand={brand}
			{...(heading !== args.heading && { heading })}
			{...(hint !== args.hint && { hint })}
			language={language}
			preset={preset}
			{...(container && { portal: container })}
		/>
	),
});
const source = authSource();
const names = new Map<unknown, string>([
	[AuthExample, "AuthExample"],
	[Logo, "Logo"],
]);
const defaultForm = form("default");

export const authCardStory = compositionStory<InitialProps>(AuthCard)<AuthArgs>(
	{
		slug: "auth-card",
		title: "AuthCard",
		anchor: "authcard",
		hx: [
			"hx-auth",
			"hx-auth-tools",
			"hx-auth-brand",
			"hx-auth-card",
			"hx-auth-error",
		],
		components: {
			AuthCard,
			AuthCardAlert,
			AuthCardDivider,
			Button,
			Field,
			Icon,
			Input,
			Loader,
			Logo,
			Menu,
		},
		controls: {
			heading: { type: "text", required: true },
			hint: { type: "text" },
			language: { type: "select", options: ["en", "de"] },
		},
		props: (selection, { device }) => ({
			...selection,
			device,
			brand: (
				<>
					<Logo size="auth" device={device} decorative />
					<span>pulk</span>
				</>
			),
			children: null,
		}),
		render: defaultForm.render,
		source: (selection, preset, context): string => {
			const jsx = toJsx(
				authCardStory.render(preset, selection, context),
				names,
			);
			return `import { Logo } from "@pulk/ui";
${source.replace("export function AuthExample", "function AuthExample")}
function Example() {
	return (
${jsx}
	);
}`;
		},
		presets: {
			default: defaultForm,
			error: form("error"),
			busy: form("busy"),
			"language-menu": {
				...form("language-menu"),
				controls: ["heading", "hint", "language"],
			},
		},
	},
);
