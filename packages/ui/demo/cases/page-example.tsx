import {
	AppShell,
	Button,
	Callout,
	EmptyState,
	Field,
	Icon,
	Input,
	ItemList,
	Logo,
	Page,
	type PageProps,
	StateMark,
} from "@pulk/ui";
import { type MouseEvent, useState } from "react";

export type PageExampleProps = PageProps & {
	sectionTitle: string;
	footerNote?: string;
	content: "form" | "machines" | "needs" | "index";
};

const longTitle =
	"Einstellungen für einen neuen Bot im gemeinsamen Arbeitsbereich mit mehreren verbundenen Maschinen";
const titles = {
	form: longTitle,
	machines: "Maschinen",
	needs: "Braucht dich",
	index: "Einstellungen",
};

export function PageExample({
	device = "desktop",
	content,
	sectionTitle,
	footerNote,
	...page
}: PageExampleProps) {
	const [result, setResult] = useState("");
	const [machines, setMachines] = useState<"empty" | "loading" | "error">(
		"empty",
	);
	const form = content === "form";
	const openLocal =
		(label: string) => (event: MouseEvent<HTMLAnchorElement>) => {
			event.preventDefault();
			setResult(`${label} geöffnet`);
		};
	const crumbArea =
		"border-none text-muted-foreground no-underline font-normal tablet:relative mobile:relative tablet:before:absolute mobile:before:absolute tablet:before:top-1/2 mobile:before:top-1/2 tablet:before:left-1/2 mobile:before:left-1/2 tablet:before:h-[max(100%,44px)] mobile:before:h-[max(100%,44px)] tablet:before:w-[max(100%,44px)] mobile:before:w-[max(100%,44px)] tablet:before:[transform:translate(-50%,-50%)] mobile:before:[transform:translate(-50%,-50%)]";
	const fields = (
		<>
			<Field label="Name">
				<Input defaultValue="Builder" name="name" />
			</Field>
			<Field label="Handle">
				<Input defaultValue="builder" name="handle" mono />
			</Field>
		</>
	);
	const body = {
		form: fields,
		machines:
			machines === "error" ? (
				<Callout variant="warn" title="Laden fehlgeschlagen">
					Die Maschinen konnten nicht geladen werden.
				</Callout>
			) : (
				<EmptyState title="Keine Maschinen verbunden">
					Verbinde eine Maschine, um einen Bot zu starten.
				</EmptyState>
			),
		needs: <StateMark state="blocked">Deploy ist blockiert</StateMark>,
		index: (
			<ItemList
				variant="link"
				rows={[
					{
						key: "profile",
						title: "Profil",
						href: "#profil",
						subline: "Name, Handle, Avatar, E-Mail",
						onClick: openLocal("Profil"),
						mark: <Icon name="chevron-right" size={14} />,
					},
					{
						key: "appearance",
						title: "Darstellung",
						href: "#darstellung",
						subline: "Theme und Sprache",
						onClick: openLocal("Darstellung"),
						mark: <Icon name="chevron-right" size={14} />,
					},
				]}
			/>
		),
	};

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				setResult("Bot erstellt");
			}}
		>
			<AppShell
				device={device}
				title={titles[content]}
				navigationLabel="Navigation"
				className="h-[460px]"
				brand={
					<>
						<Logo device={device} size="sidebar" decorative />
						pulk
					</>
				}
				breadcrumbs={
					form && (
						<div className="flex items-center gap-1.5 border-none text-[15px] leading-5">
							{/* biome-ignore lint/a11y/useValidAnchor: the catalog handles this navigation locally. */}
							<a className={crumbArea} href="#bots" onClick={openLocal("Bots")}>
								Bots
							</a>
							<Icon
								name="chevron-right"
								size={14}
								className="text-muted-foreground"
							/>
						</div>
					)
				}
			>
				<Page
					{...page}
					{...(machines === "loading" && {
						loading: { label: "Maschinen werden geladen" },
					})}
					sections={[
						{ key: "main", title: sectionTitle, children: body[content] },
						...(form
							? [
									{
										key: "description",
										title: "Beschreibung",
										tight: true,
										children: (
											<>
												<Field label="Aufgabe">
													<Input name="task" defaultValue="Builds prüfen" />
												</Field>
												<Field label="Arbeitsverzeichnis">
													<Input
														name="workspace"
														defaultValue="/workspaces/build"
														mono
													/>
												</Field>
												<p className="m-0 text-[13px] leading-5">
													{/* biome-ignore lint/a11y/useValidAnchor: the catalog handles this navigation locally. */}
													<a
														className="border-none text-primary underline underline-offset-2 hover:text-foreground"
														href="#hilfe"
														onClick={openLocal("Hilfe")}
													>
														Hilfe
													</a>
												</p>
											</>
										),
									},
								]
							: []),
					]}
					{...(footerNote !== undefined && {
						footer: {
							note: footerNote,
							actions: (
								<>
									<Button
										variant="ghost"
										onClick={() => setResult("Erstellung abgebrochen")}
									>
										Erstellung abbrechen
									</Button>
									<Button type="submit">Neuen Bot jetzt erstellen</Button>
								</>
							),
						},
					})}
				>
					{content === "machines" && (
						<div className="flex gap-2">
							<Button
								size="sm"
								variant="outline"
								aria-pressed={machines === "loading"}
								onClick={() =>
									setMachines(machines === "loading" ? "empty" : "loading")
								}
							>
								Laden
							</Button>
							<Button
								size="sm"
								variant="outline"
								aria-pressed={machines === "error"}
								onClick={() =>
									setMachines(machines === "error" ? "empty" : "error")
								}
							>
								Fehler anzeigen
							</Button>
						</div>
					)}
					{result && (
						<p role="status" className="m-0 text-[13px] leading-5">
							{result}
						</p>
					)}
				</Page>
			</AppShell>
		</form>
	);
}
