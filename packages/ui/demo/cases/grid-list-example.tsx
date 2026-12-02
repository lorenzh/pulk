import {
	Badge,
	BotAvatar,
	GridList,
	type GridListProps,
	type GridListRow,
	Page,
} from "@pulk/ui";
import { useState } from "react";

export type GridListExampleProps = Pick<GridListProps, "device"> & {
	entryName: string;
	phoneSummary: string;
	loadingLabel?: string;
};
const columns = [
	{ key: "harnesses", label: "Harnesses", width: "minmax(0, 1.4fr)" },
	{ key: "bots", label: "Bots", width: "120px" },
	{ key: "version", label: "pulkd", width: "96px" },
];
function machine(
	key: string,
	name: string,
	status: string,
	phoneSummary: string,
	bots: string[],
): GridListRow {
	const online = key !== "laptop";
	const update = key === "build";
	const harnesses = online
		? ["Claude Code", update ? "Codex · not signed in" : "Codex"]
		: ["Claude Code"];
	const version = update ? "0.4.1" : "0.4.2";
	return {
		key,
		name,
		subline: status,
		phoneSummary,
		mark: (
			<span
				aria-hidden="true"
				className={
					online
						? "size-2 flex-none rounded-full bg-state-done"
						: "size-2 flex-none rounded-full [box-shadow:inset_0_0_0_1.5px_var(--muted-foreground)]"
				}
			/>
		),
		cells: {
			harnesses: {
				text: harnesses.join(", "),
				content: (
					<span className="flex flex-wrap gap-1">
						{harnesses.map((harness) => (
							<Badge
								key={harness}
								variant={
									harness.includes("not signed") ? "warn-soft" : "outline"
								}
							>
								{harness}
							</Badge>
						))}
					</span>
				),
			},
			bots: {
				text: bots.join(", ") || "No bots",
				content: bots.length ? (
					<span
						role="img"
						aria-label={bots.join(", ")}
						className="flex [&>*]:-ml-1.5 [&>*]:rounded-lg [&>*]:shadow-[0_0_0_2px_var(--card)] [&>*:first-child]:ml-0"
					>
						{bots.map((bot) => (
							<BotAvatar
								key={bot}
								size="sm"
								accessory="ohne"
								color="bernstein"
								state="idle"
								static
								bare
							/>
						))}
					</span>
				) : (
					"No bots"
				),
			},
			version: {
				text: update ? `${version} Update` : version,
				content: (
					<span className="font-[family-name:var(--font-mono)] text-[12px]">
						{version}
						{update && (
							<>
								{" "}
								<Badge variant="info-soft">Update</Badge>
							</>
						)}
					</span>
				),
			},
		},
	};
}

export function GridListExample({
	device,
	entryName,
	phoneSummary,
	loadingLabel,
}: GridListExampleProps) {
	const [opened, setOpened] = useState<string>();
	const rows = [
		machine("studio", entryName, "Online · macOS", phoneSummary, [
			"Builder",
			"Reviewer",
			"Inbox",
		]),
		machine("build", "build-box", "Online · Linux", "Online · 2 bots", [
			"Researcher",
			"Deploy",
		]),
		machine(
			"laptop",
			"laptop",
			"Offline since 09:40 · macOS",
			"Offline since 09:40 · no bots",
			[],
		),
	];
	return (
		<Page device={device} width="wide" spacing="list">
			<GridList
				device={device}
				nameLabel="Machine"
				columns={columns}
				rows={rows}
				tabletColumn="bots"
				onActivate={setOpened}
				{...(loadingLabel && { loading: { label: loadingLabel } })}
			/>
			{opened && (
				<output>Opened {rows.find((row) => row.key === opened)?.name}</output>
			)}
		</Page>
	);
}
