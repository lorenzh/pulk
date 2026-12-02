import { afterEach, expect, test } from "bun:test";
import {
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import { type ComponentProps, useState } from "react";
import {
	Button,
	Input,
	Settings,
	type SettingsContent,
	type SettingsProps,
} from "../index.ts";

afterEach(cleanup);

const sections = [
	{
		key: "profile",
		title: "Profile",
		href: "/settings/profile",
		summary: "Name and email",
	},
	{ key: "appearance", title: "Appearance", href: "/settings/appearance" },
	{ key: "security", title: "Security", href: "/settings/security" },
] as const;
const selected = { kind: "detail", key: "profile" } as const;
const overview = { kind: "overview" } as const;
const profile = {
	key: "profile",
	sections: [
		{ key: "identity", title: "Identity", children: <p>Profile fields</p> },
	],
};
const footer = { actions: <Button type="submit">Save changes</Button> };
const conflicting = {
	...profile,
	mode: "footer",
	footer,
	notice: "Applies immediately",
} as const;
// @ts-expect-error A section cannot have both apply controls.
const rawContent: SettingsContent = conflicting;
const props = {
	device: "desktop",
	navigationLabel: "Personal settings",
	shell: { title: "Settings", navigationLabel: "Main navigation" },
	sections,
	view: selected,
	backLabel: "Back to Settings",
	onBack: () => undefined,
	content: [{ ...profile, mode: "footer", footer }],
} satisfies SettingsProps;

const links = () =>
	within(
		screen.getByRole("navigation", { name: props.navigationLabel }),
	).getAllByRole("link");

test("Settings uses caller order and native destinations, and only the active detail's content", () => {
	const { rerender } = render(<Settings {...props} />);
	expect(links().map((link) => link.getAttribute("href"))).toEqual(
		sections.map(({ href }) => href),
	);
	expect(
		screen.getByRole("link", { name: "Profile" }).getAttribute("aria-current"),
	).toBe("page");
	expect(screen.getByText("Profile fields")).toBeTruthy();
	expect(
		screen.getByRole("button", { name: "Save changes" }).getAttribute("type"),
	).toBe("submit");
	rerender(
		<Settings {...props} sections={[...sections].reverse()} device="tablet" />,
	);
	expect(links().map((link) => link.textContent)).toEqual([
		"Security",
		"Appearance",
		"Profile",
	]);
	expect(
		screen.getByRole("link", { name: "Profile" }).getAttribute("aria-current"),
	).toBe("page");
	rerender(<Settings {...props} sections={sections.slice(1)} />);
	expect(links().every((link) => !link.hasAttribute("aria-current"))).toBe(
		true,
	);
	expect(screen.queryByText("Profile fields")).toBeNull();
	expect(screen.queryByRole("button", { name: "Save changes" })).toBeNull();
	rerender(<Settings {...props} view={overview} />);
	expect(links().every((link) => !link.hasAttribute("aria-current"))).toBe(
		true,
	);
	expect(screen.queryByText("Name and email")).toBeNull();
	rerender(
		<Settings
			{...props}
			view={{ kind: "detail", key: "missing" }}
			device="mobile"
		/>,
	);
	expect(links().map((link) => link.getAttribute("href"))).toEqual(
		sections.map(({ href }) => href),
	);
	expect(screen.getByText("Name and email")).toBeTruthy();
	expect(screen.queryByText("Profile fields")).toBeNull();
	expect(screen.queryByRole("button", { name: "Back to Settings" })).toBeNull();
});

test("Settings keeps the body when raw apply controls conflict and switches between valid modes", () => {
	const appearance = {
		...profile,
		key: "appearance",
		mode: "notice",
		notice: "Applies immediately",
	} as const;
	const security = {
		...profile,
		key: "security",
		mode: "point-action",
	} as const;
	const { rerender } = render(
		<Settings {...props} content={[rawContent, appearance, security]} />,
	);
	const noFooter = () =>
		expect(screen.queryByRole("button", { name: "Save changes" })).toBeNull();
	expect(screen.getByText("Profile fields")).toBeTruthy();
	expect(
		screen.getByRole("link", { name: "Profile" }).getAttribute("aria-current"),
	).toBe("page");
	expect(screen.queryByText("Applies immediately")).toBeNull();
	noFooter();
	rerender(
		<Settings
			{...props}
			content={[appearance, security]}
			view={{ kind: "detail", key: "appearance" }}
		/>,
	);
	expect(
		screen
			.getByText("Applies immediately")
			.querySelector('[data-state="done"][aria-hidden="true"]'),
	).toBeTruthy();
	noFooter();
	rerender(
		<Settings
			{...props}
			content={[appearance, security]}
			view={{ kind: "detail", key: "security" }}
		/>,
	);
	expect(screen.getByText("Profile fields")).toBeTruthy();
	expect(screen.queryByText("Applies immediately")).toBeNull();
	noFooter();
	rerender(<Settings {...props} content={[appearance]} />);
	expect(screen.queryByText("Profile fields")).toBeNull();
	noFooter();
});

function Caller({
	accept,
	onRequest,
	onSubmit,
}: {
	accept: boolean;
	onRequest: () => void;
	onSubmit: () => void;
}) {
	const [view, setView] = useState<SettingsProps["view"]>(selected);
	const [name, setName] = useState("Sam");
	const open: ComponentProps<"a">["onClick"] = (event) => {
		event.preventDefault();
		setView(selected);
	};
	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				onSubmit();
			}}
		>
			<Settings
				{...props}
				device="mobile"
				view={view}
				sections={sections.map((section) => ({ ...section, onClick: open }))}
				onBack={() => {
					onRequest();
					if (accept) setView(overview);
				}}
				content={[
					{
						...profile,
						mode: "footer",
						footer,
						sections: [
							{
								key: "identity",
								title: "Identity",
								children: (
									<Input
										aria-label="Name"
										value={name}
										onChange={(event) => setName(event.currentTarget.value)}
									/>
								),
							},
						],
					},
				]}
			/>
		</form>
	);
}

test("phone Back is a non-submit request and the caller retains edits across a round trip", () => {
	let requests = 0;
	let submits = 0;
	const callbacks = {
		onRequest: () => {
			requests++;
		},
		onSubmit: () => {
			submits++;
		},
	};
	const { rerender } = render(<Caller accept={false} {...callbacks} />);
	expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
	fireEvent.change(screen.getByRole("textbox", { name: "Name" }), {
		target: { value: "Edited" },
	});
	const back = () => screen.getByRole("button", { name: "Back to Settings" });
	fireEvent.click(back());
	expect(requests).toBe(1);
	expect(submits).toBe(0);
	expect(screen.getByRole("textbox", { name: "Name" })).toHaveProperty(
		"value",
		"Edited",
	);
	rerender(<Caller accept {...callbacks} />);
	fireEvent.click(back());
	expect(requests).toBe(2);
	expect(screen.queryByRole("textbox", { name: "Name" })).toBeNull();
	fireEvent.click(screen.getByRole("link", { name: "Profile" }));
	expect(screen.getByRole("textbox", { name: "Name" })).toHaveProperty(
		"value",
		"Edited",
	);
	fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
	expect(submits).toBe(1);
});
