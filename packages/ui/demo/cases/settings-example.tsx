import {
	Button,
	Field,
	Input,
	ItemList,
	Logo,
	type PageSection,
	SegmentedControl,
	Select,
	Settings,
	type SettingsContent,
	type SettingsProps,
	type SettingsSection,
} from "@pulk/ui";
import { useState } from "react";

type Section = "profile" | "appearance" | "security";
type View = Section | "overview";

export type SettingsExampleProps = Pick<
	SettingsProps,
	"device" | "navigationLabel"
> & {
	initialView: View;
};

const sections = [
	{
		key: "profile",
		title: "Profile",
		summary: "Name, handle, avatar, email",
	},
	{
		key: "appearance",
		title: "Appearance",
		summary: "Theme and language",
	},
	{
		key: "security",
		title: "Security",
		summary: "Password, two-factor, sessions",
	},
] as const satisfies readonly Omit<SettingsSection, "href">[];
const initialProfile = {
	name: "Sam Example",
	handle: "sam",
	email: "sam@example.com",
};
const themes = [
	{ value: "light", label: "Light" },
	{ value: "dark", label: "Dark" },
	{ value: "system", label: "System" },
];
const languages = [
	{ value: "en", label: "English" },
	{ value: "de", label: "Deutsch" },
];

function appearanceSections(
	menuHost: HTMLFormElement | null,
): readonly PageSection[] {
	return [
		{
			key: "theme",
			title: "Theme",
			description: "System follows the setting of your device.",
			children: (
				<SegmentedControl
					aria-label="Theme"
					options={themes}
					defaultValue="system"
				/>
			),
		},
		{
			key: "language",
			title: "Language",
			description:
				"For the interface. Bots answer in the language you write in.",
			children: (
				<Select
					label="Language"
					className="[&>span:first-child]:sr-only"
					placeholder="Language"
					width="narrow"
					options={languages}
					defaultValue="en"
					container={menuHost}
				/>
			),
		},
	];
}

function securitySections(
	authenticator: boolean,
	setAuthenticator: (checked: boolean) => void,
	onAction: (message: string) => void,
): readonly PageSection[] {
	return [
		{
			key: "password",
			title: "Password",
			description: "Other sessions are signed out when you change it.",
			children: (
				<>
					<Field label="Current password">
						<Input type="password" autoComplete="current-password" />
					</Field>
					<Field label="New password" hint="At least 12 characters.">
						<Input type="password" autoComplete="new-password" />
					</Field>
					<div>
						<Button
							variant="outline"
							onClick={() => onAction("Password change requested")}
						>
							Change password
						</Button>
					</div>
				</>
			),
		},
		{
			key: "two-factor",
			title: "Two-factor sign-in",
			description: "A second step after the password.",
			children: (
				<>
					<ItemList
						variant="compact"
						rows={[
							{
								key: "authenticator",
								title: "Authenticator app",
								checked: authenticator,
							},
						]}
						onCheckedChange={(_key, checked) => setAuthenticator(checked)}
					/>
					<div>
						<Button
							variant="outline"
							size="sm"
							onClick={() => onAction("Passkey requested")}
						>
							Add passkey
						</Button>
					</div>
				</>
			),
		},
	];
}

export function SettingsExample({
	device,
	navigationLabel,
	initialView,
}: SettingsExampleProps) {
	const [navigation, setNavigation] = useState({
		initial: initialView,
		current: initialView,
	});
	const [menuHost, setMenuHost] = useState<HTMLFormElement | null>(null);
	const [profile, setProfile] = useState(initialProfile);
	const [saved, setSaved] = useState(initialProfile);
	const [result, setResult] = useState("");
	const [authenticator, setAuthenticator] = useState(true);
	const view =
		navigation.initial === initialView ? navigation.current : initialView;
	if (navigation.initial !== initialView) {
		setNavigation({ initial: initialView, current: initialView });
	}

	const navigate = (next: View) => {
		setNavigation({ initial: initialView, current: next });
		setResult("");
	};
	const edit = (key: keyof typeof initialProfile, value: string) =>
		setProfile((previous) => ({ ...previous, [key]: value }));

	const content: SettingsContent[] = [
		{
			key: "profile",
			mode: "footer",
			footer: {
				note: "Nothing changes until you save.",
				actions: (
					<>
						<Button
							variant="outline"
							onClick={() => {
								setProfile(saved);
								setResult("Changes discarded");
							}}
						>
							Discard
						</Button>
						<Button type="submit">Save changes</Button>
					</>
				),
			},
			sections: [
				{
					key: "identity",
					title: "Profile",
					description:
						"How you appear to your bots and, later, to other people.",
					children: (
						<>
							<Field label="Name">
								<Input
									name="name"
									autoComplete="name"
									value={profile.name}
									onChange={(event) => edit("name", event.currentTarget.value)}
								/>
							</Field>
							<Field label="Handle">
								<Input
									name="handle"
									mono
									value={profile.handle}
									onChange={(event) =>
										edit("handle", event.currentTarget.value)
									}
								/>
							</Field>
						</>
					),
				},
				{
					key: "email",
					title: "Email",
					description: "For sign-in and password reset.",
					children: (
						<Field
							label="Email address"
							hint="A change is confirmed by a link to the new address."
						>
							<Input
								name="email"
								type="email"
								autoComplete="email"
								value={profile.email}
								onChange={(event) => edit("email", event.currentTarget.value)}
							/>
						</Field>
					),
				},
			],
		},
		{
			key: "appearance",
			mode: "notice",
			notice: "Changes on this page apply right away.",
			sections: appearanceSections(menuHost),
		},
		{
			key: "security",
			mode: "point-action",
			sections: securitySections(authenticator, setAuthenticator, setResult),
		},
	];

	return (
		<form
			ref={setMenuHost}
			data-device={device}
			onSubmit={(event) => {
				event.preventDefault();
				if (view === "profile") {
					setSaved(profile);
					setResult(`Saved changes for ${profile.name}`);
				}
			}}
		>
			<Settings
				device={device}
				navigationLabel={navigationLabel}
				sections={sections.map((section) => ({
					...section,
					href: `?#/settings?preset=${section.key}&device=${device === "mobile" ? "phone" : device}`,
					onClick: (event) => {
						if (
							event.button !== 0 ||
							event.altKey ||
							event.ctrlKey ||
							event.metaKey ||
							event.shiftKey
						)
							return;
						event.preventDefault();
						navigate(section.key);
					},
				}))}
				view={
					view === "overview"
						? { kind: "overview" }
						: { kind: "detail", key: view }
				}
				content={content}
				backLabel="Back to Settings"
				onBack={() => navigate("overview")}
				shell={{
					title: "Settings",
					navigationLabel: "Navigation",
					className: "h-[390px]",
					brand: (
						<>
							<Logo device={device} size="sidebar" decorative />
							pulk
						</>
					),
					status: result && (
						<p role="status" className="m-0 px-4 py-1 text-[13px] leading-5">
							{result}
						</p>
					),
				}}
			/>
		</form>
	);
}
