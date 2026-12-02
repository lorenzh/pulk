import {
	AppShell,
	type AppShellProps,
	Button,
	Icon,
	Logo,
	Menu,
	type ShellNav,
	SidebarItem,
	StateMark,
} from "@pulk/ui";
import { type KeyboardEvent, useLayoutEffect, useRef, useState } from "react";

type ExampleProps = Pick<
	AppShellProps,
	"device" | "nav" | "title" | "navigationLabel" | "children" | "panelWidth"
> & {
	startPanel?: boolean;
	offline?: boolean;
};

// A catalog edit replaces the corresponding initial value, preserving unrelated local state.
function useEditable<T>(initial: T) {
	const [previous, setPrevious] = useState(initial);
	const [value, setValue] = useState(initial);
	if (previous !== initial) {
		setPrevious(initial);
		setValue(initial);
	}
	return [value, setValue] as const;
}

export function LoadingPage() {
	return (
		<div aria-label="Loading page" role="status" className="p-4">
			<span className="block h-3 w-40 rounded-[6px] border-none bg-muted" />
		</div>
	);
}

type Surface = "drawer" | "panel" | null;

function topSurface(
	mobile: boolean,
	navOpen: boolean,
	panel: boolean,
): Surface {
	if (!mobile) return null;
	if (navOpen) return "drawer";
	return panel ? "panel" : null;
}

function wrapTab(
	event: KeyboardEvent,
	first: HTMLElement | null,
	last: HTMLElement | null,
) {
	if (event.target !== (event.shiftKey ? first : last)) return;
	event.preventDefault();
	(event.shiftKey ? last : first)?.focus();
}

export function ShellExample({
	device,
	title,
	nav: initialNav,
	navigationLabel,
	children,
	panelWidth = 360,
	startPanel = false,
	offline = false,
}: ExampleProps) {
	const [nav, setNav] = useEditable<ShellNav | undefined>(initialNav);
	const [width, setWidth] = useEditable(panelWidth);
	const [panel, setPanel] = useState(startPanel);
	const [disconnected, setDisconnected] = useState(offline);
	const [selection, setSelection] = useState("");
	const [drawer, setDrawer] = useState<HTMLElement | null>(null);
	const [accountOpen, setAccountOpen] = useState(false);
	const mobile = device === "mobile";
	const navOpen = nav === "open" || (device === "desktop" && nav !== "rail");
	const surface = topSurface(mobile, navOpen, panel);
	const last = useRef<Surface>(null);
	const lastFocused = useRef<HTMLElement | null>(null);
	const opener = useRef<HTMLButtonElement>(null);
	const drawerToggle = useRef<HTMLButtonElement>(null);
	const account = useRef<HTMLButtonElement>(null);
	const showPanel = useRef<HTMLButtonElement>(null);
	const closePanel = useRef<HTMLButtonElement>(null);
	const panelMenu = useRef<HTMLButtonElement>(null);
	const heading = useRef<HTMLHeadingElement>(null);

	useLayoutEffect(() => {
		const previous = last.current;
		last.current = surface;
		if (previous === surface) return;
		switch (surface) {
			case "drawer":
				drawerToggle.current?.focus();
				return;
			case "panel":
				(previous === "drawer" ? panelMenu : closePanel).current?.focus();
				return;
		}
		if (previous === "drawer")
			(opener.current ?? drawerToggle.current ?? heading.current)?.focus();
		if (previous === "panel") (panel ? closePanel : showPanel).current?.focus();
	}, [surface, panel]);

	// An unmounted non-modal opener or navigation row loses focus to the document body.
	// Keep focus in the catalog toolbar when the preview did not own it.
	useLayoutEffect(() => {
		const previous = lastFocused.current;
		if (!previous || previous.isConnected) return;
		const doc = previous.ownerDocument;
		if (doc.hasFocus() && doc.activeElement === doc.body) {
			const navigationButton = device === "mobile" ? opener : drawerToggle;
			(navigationButton.current ?? heading.current)?.focus();
		}
	}, [device]);

	function toggleNav() {
		setNav(navOpen ? (mobile ? "closed" : "rail") : "open");
	}

	function choose(page: string) {
		setSelection(page);
		if (mobile) setNav("closed");
	}

	function dismissPanel() {
		setPanel(false);
		if (!mobile) showPanel.current?.focus();
	}

	function dismissTop() {
		if (device !== "desktop" && navOpen) toggleNav();
		else if (panel) dismissPanel();
		else return false;
		return true;
	}

	function shortcut(key: string) {
		switch (key.toLowerCase()) {
			case "b":
				toggleNav();
				break;
			case ".":
				if (surface !== "drawer") setPanel(!panel);
				break;
			case "k":
				if (surface !== "panel") choose("Search");
				break;
			default:
				return false;
		}
		return true;
	}

	function handleTab(event: KeyboardEvent) {
		if (surface === "drawer")
			wrapTab(event, drawerToggle.current, account.current);
		if (surface === "panel")
			wrapTab(event, closePanel.current, panelMenu.current);
	}

	function keyDown(event: KeyboardEvent<HTMLDivElement>) {
		if (event.defaultPrevented || accountOpen) return;
		if (event.ctrlKey || event.metaKey) {
			if (shortcut(event.key)) event.preventDefault();
			return;
		}
		if (event.key === "Escape" && dismissTop()) event.preventDefault();
		if (event.key === "Tab") handleTab(event);
	}

	const menuButton = (insidePanel: boolean) => (
		<Button
			ref={insidePanel ? panelMenu : opener}
			icon
			variant="ghost"
			aria-label="Open navigation"
			onClick={toggleNav}
		>
			<Icon name="menu" />
		</Button>
	);
	return (
		<AppShell
			className="h-[400px] w-full"
			device={device}
			title={title}
			{...(nav && { nav })}
			onKeyDown={keyDown}
			onFocusCapture={(event) => {
				lastFocused.current = event.target;
			}}
			navigationLabel={navigationLabel}
			drawerBindings={{
				ref: setDrawer,
				inert: surface === "panel",
				...(surface === "drawer" && { role: "dialog", "aria-modal": true }),
			}}
			mainBindings={{ inert: surface !== null }}
			headingBindings={{ ref: heading, tabIndex: -1 }}
			scrimBindings={{ onClick: toggleNav }}
			brand={
				<>
					<Logo size="sidebar" device={device} decorative />
					<span className="font-semibold text-[15px] leading-5 tracking-[-0.02em]">
						pulk
					</span>
				</>
			}
			navigationActions={
				<Button
					ref={drawerToggle}
					variant="ghost"
					icon
					aria-label={navOpen ? "Close navigation" : "Expand navigation"}
					onClick={toggleNav}
				>
					<Icon name="sidebar" />
				</Button>
			}
			navigation={
				<nav aria-label="Pages" className="flex flex-col gap-px px-2">
					<div className="px-2 pt-3 pb-1 text-[12px] leading-4 text-muted-foreground rail:hidden">
						Workspace
					</div>
					<SidebarItem
						aria-label="Search"
						muted
						media={{ type: "icon", icon: "search" }}
						keys={["⌘", "K"]}
						onClick={() => choose("Search")}
					>
						Search
					</SidebarItem>
					<SidebarItem
						media={{ type: "mark", state: "waiting" }}
						count={{ value: 4, label: "Needs you, 4 waiting" }}
						onClick={() => choose("Needs you")}
					>
						Needs you
					</SidebarItem>
				</nav>
			}
			account={
				<Menu
					variant="account"
					side="top"
					container={drawer}
					open={accountOpen}
					onOpenChange={setAccountOpen}
					trigger={
						<SidebarItem
							ref={account}
							aria-label="Account"
							media={{ type: "icon", icon: "gear" }}
						>
							Sam Example
						</SidebarItem>
					}
					entries={[
						{
							type: "item",
							label: "Settings",
							onSelect: () => choose("Settings"),
						},
					]}
				/>
			}
			opener={mobile && menuButton(false)}
			actions={
				<Button
					ref={showPanel}
					variant="ghost"
					icon
					aria-label="Open side panel"
					onClick={() => setPanel(true)}
				>
					<Icon name="panel" />
				</Button>
			}
			status={
				disconnected && (
					<div
						role="status"
						className="flex items-center gap-2 border-none [border-bottom:1px_solid_var(--border)] px-4 py-2"
					>
						<StateMark state="offline">offline</StateMark>
						<span className="flex-auto">
							Connection to the hub lost. Reconnecting …
						</span>
						<Button
							variant="outline"
							size="sm"
							onClick={() => setDisconnected(false)}
						>
							Retry now
						</Button>
					</div>
				)
			}
			panelWidth={width}
			onPanelWidthChange={setWidth}
			{...(panel && {
				panel: {
					title: "Side panel",
					resizeLabel: "Resize side panel",
					bindings: {
						inert: surface === "drawer",
						...(surface === "panel" && { role: "dialog", "aria-modal": true }),
					},
					close: (
						<Button
							ref={closePanel}
							variant="ghost"
							icon
							aria-label="Close side panel"
							onClick={dismissPanel}
						>
							<Icon name="close" />
						</Button>
					),
					children: (
						<div className="p-4">{mobile && menuButton(true)}Panel content</div>
					),
				},
			})}
		>
			{selection || children}
		</AppShell>
	);
}
