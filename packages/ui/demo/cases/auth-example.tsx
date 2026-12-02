import {
	AuthCard,
	AuthCardAlert,
	AuthCardDivider,
	Button,
	type Device,
	Field,
	Icon,
	Input,
	Loader,
	Menu,
} from "@pulk/ui";
import {
	type FormEvent,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";
import { createPortal } from "react-dom";

const languages = [
	{ value: "en", label: "English", lang: "en" },
	{ value: "de", label: "Deutsch", lang: "de" },
] as const;

const copy = {
	en: {
		heading: "Sign in",
		hint: "With a passkey or with email and password.",
		language: "Language",
		light: "Switch to light theme",
		dark: "Switch to dark theme",
		passkey: "Sign in with a passkey",
		or: "or",
		email: "Email",
		password: "Password",
		emailError: "Enter an email address.",
		formError: "Email or password is incorrect.",
		next: "Continue",
		busy: "Signing in …",
		submitted: "Form submitted.",
		passkeySelected: "Passkey selected.",
	},
	de: {
		heading: "Anmelden",
		hint: "Mit einem Passkey oder mit E-Mail und Passwort.",
		language: "Sprache",
		light: "Zum hellen Theme wechseln",
		dark: "Zum dunklen Theme wechseln",
		passkey: "Mit Passkey anmelden",
		or: "oder",
		email: "E-Mail",
		password: "Passwort",
		emailError: "Gib eine E-Mail-Adresse ein.",
		formError: "E-Mail oder Passwort stimmt nicht.",
		next: "Weiter",
		busy: "Meldet an …",
		submitted: "Formular gesendet.",
		passkeySelected: "Passkey ausgewählt.",
	},
};

type Language = keyof typeof copy;
type Theme = "light" | "dark";
const themeIcons = { light: "sun", dark: "moon" } as const;

function useAuthTheme() {
	const host = useRef<HTMLDivElement>(null);
	const [theme, setTheme] = useState<Theme>("light");
	useEffect(() => {
		const outer = host.current?.parentElement?.closest("[data-theme]");
		if (!outer) return;
		const syncTheme = () =>
			setTheme(outer.getAttribute("data-theme") === "dark" ? "dark" : "light");
		syncTheme();
		const observer = new MutationObserver(syncTheme);
		observer.observe(outer, {
			attributes: true,
			attributeFilter: ["data-theme"],
		});
		return () => observer.disconnect();
	}, []);
	return { host, theme, setTheme };
}

export function AuthExample({
	device,
	brand,
	preset,
	heading,
	hint,
	language,
	portal,
}: {
	device: Device;
	brand: ReactNode;
	preset: string;
	heading?: string;
	hint?: string;
	language: Language;
	portal?: HTMLElement | null;
}) {
	const busy = preset === "busy";
	const [menuHost, setMenuHost] = useState<HTMLDivElement | null>(null);
	const { host, theme, setTheme } = useAuthTheme();
	const [menuOpen, setMenuOpen] = useState(preset === "language-menu");
	const [selected, setSelected] = useState(language);
	const [emailError, setEmailError] = useState(preset === "error");
	const [formError, setFormError] = useState(preset === "error");
	const [result, setResult] = useState<"submitted" | "passkeySelected">();
	const words = copy[selected];
	const nextTheme = theme === "light" ? "dark" : "light";

	useEffect(() => setSelected(language), [language]);

	function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (busy) return;

		const email = event.currentTarget.elements.namedItem(
			"email",
		) as HTMLInputElement;
		const password = event.currentTarget.elements.namedItem(
			"password",
		) as HTMLInputElement;
		const invalidEmail = !email.validity.valid;
		const invalidPassword = !password.validity.valid;
		setEmailError(invalidEmail);
		setFormError(invalidEmail || invalidPassword);
		if (invalidEmail) email.focus();
		else if (invalidPassword) password.focus();
		setResult(invalidEmail || invalidPassword ? undefined : "submitted");
	}

	const languageName = selected === "de" ? "Deutsch" : "English";
	const trigger = (
		<Button
			variant="ghost"
			size="sm"
			aria-label={`${words.language}: ${languageName}`}
		>
			<Icon name="globe" size={12} />
			{languageName}
		</Button>
	);
	const menuTarget = (
		<div ref={setMenuHost} data-theme={theme} lang={selected} />
	);

	return (
		<div ref={host} data-theme={theme} lang={selected}>
			<AuthCard
				device={device}
				tools={
					<>
						<Menu
							variant="language"
							authDevice={device}
							trigger={trigger}
							open={menuOpen && menuHost !== null}
							onOpenChange={setMenuOpen}
							container={menuHost}
							entries={[
								{
									type: "radio",
									label: words.language,
									value: selected,
									options: languages,
									onValueChange: (value) =>
										setSelected(value === "de" ? "de" : "en"),
								},
							]}
						/>
						<Button
							variant="ghost"
							size="sm"
							icon
							aria-label={words[nextTheme]}
							onClick={() => setTheme(nextTheme)}
						>
							<Icon name={themeIcons[nextTheme]} size={14} />
						</Button>
					</>
				}
				brand={brand}
				heading={heading ?? words.heading}
				hint={hint ?? words.hint}
			>
				<form noValidate onSubmit={submit}>
					<Button
						variant="outline"
						type="button"
						onClick={() => setResult("passkeySelected")}
					>
						<Icon name="key" size={16} />
						{words.passkey}
					</Button>
					<AuthCardDivider>{words.or}</AuthCardDivider>
					<Field
						label={words.email}
						error={emailError ? words.emailError : undefined}
					>
						<Input
							type="email"
							name="email"
							autoComplete="username"
							required
							disabled={busy}
							defaultValue={preset === "error" ? "demo" : "sam@example.com"}
						/>
					</Field>
					<Field label={words.password}>
						<Input
							type="password"
							name="password"
							autoComplete="current-password"
							required
							disabled={busy}
							defaultValue={busy ? "demo-password" : undefined}
						/>
					</Field>
					{formError && <AuthCardAlert>{words.formError}</AuthCardAlert>}
					<Button
						type="submit"
						{...(busy && { "aria-label": words.busy })}
						disabled={busy}
						aria-busy={busy || undefined}
					>
						{busy ? <Loader>{words.busy}</Loader> : words.next}
					</Button>
					{result && <p role="status">{words[result]}</p>}
				</form>
			</AuthCard>
			{portal ? createPortal(menuTarget, portal) : menuTarget}
		</div>
	);
}
