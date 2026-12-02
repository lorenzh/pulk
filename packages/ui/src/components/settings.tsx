import {
	type ComponentProps,
	type ReactNode,
	useLayoutEffect,
	useRef,
} from "react";
import type { Device } from "../device.ts";
import { cn } from "../lib/cn.ts";
import { AppShell, type AppShellProps } from "./app-shell.tsx";
import { Button } from "./button.tsx";
import { Icon } from "./icon.tsx";
import { ItemList } from "./item-list.tsx";
import { Page, type PageFooter, PageFrame, type PageSection } from "./page.tsx";
import {
	sidebarItemName,
	sidebarItemRow,
	sidebarItemStates,
} from "./sidebar-item.tsx";
import { StateMark } from "./state-mark.tsx";

export type SettingsSection = {
	key: string;
	title: string;
	href: string;
	summary?: ReactNode;
	onClick?: ComponentProps<"a">["onClick"];
};

export type SettingsView =
	| { kind: "overview" }
	| { kind: "detail"; key: string };

export type SettingsContent = {
	key: string;
	sections: readonly PageSection[];
} & (
	| { mode: "footer"; footer: PageFooter; notice?: never }
	| { mode: "notice"; notice: string; footer?: never }
	| { mode: "point-action"; footer?: never; notice?: never }
);

export type SettingsProps = {
	device: Device;
	/** Label for the section navigation on every device. */
	navigationLabel: string;
	/** Use unique, stable keys in sections and bind content by those keys. */
	sections: readonly SettingsSection[];
	view: SettingsView;
	content: readonly SettingsContent[];
	backLabel: string;
	/** Requests the phone overview. The caller decides when to change the view. */
	onBack: () => void;
	shell: Omit<AppShellProps, "device" | "children" | "ref">;
};

function SectionNavigation({
	label,
	sections,
	current,
}: {
	label: string;
	sections: readonly SettingsSection[];
	current?: string | undefined;
}) {
	return (
		<nav
			aria-label={label}
			data-slot="settings-nav"
			className="sticky top-0 flex w-[200px] flex-none flex-col gap-0.5 self-start border-none pt-[22px] tablet:static tablet:mb-2 tablet:w-auto tablet:max-w-full tablet:flex-row tablet:gap-5 tablet:overflow-x-auto tablet:[border-bottom:1px_solid_var(--border)] tablet:pt-0"
		>
			{sections.map(({ key, title, href, onClick }) => (
				<a
					key={key}
					href={href}
					onClick={onClick}
					aria-current={key === current ? "page" : undefined}
					className={cn(
						sidebarItemRow,
						sidebarItemStates,
						"text-inherit no-underline tablet:w-auto tablet:min-w-11 tablet:flex-none tablet:rounded-none tablet:[border-bottom:1.5px_solid_transparent] tablet:px-0 tablet:hover:bg-transparent tablet:aria-[current=page]:[border-bottom-color:var(--foreground)] tablet:aria-[current=page]:bg-transparent",
					)}
				>
					<span className={sidebarItemName}>{title}</span>
				</a>
			))}
		</nav>
	);
}

function Overview({
	label,
	sections,
}: {
	label: string;
	sections: readonly SettingsSection[];
}) {
	return (
		<nav
			aria-label={label}
			data-slot="settings-overview"
			className="border-none"
		>
			<ItemList
				variant="link"
				rows={sections.map(({ summary, ...section }) => ({
					...section,
					subline: summary,
					mark: <Icon name="chevron-right" size={14} />,
				}))}
			/>
		</nav>
	);
}

function applyControls(content: SettingsContent | undefined) {
	// Both values can arrive from an untyped caller.
	const { footer, notice, mode } = content ?? {};
	if (footer != null && notice != null) return {};
	return {
		footer: mode === "footer" ? footer : undefined,
		notice: mode === "notice" ? notice : undefined,
	};
}

function Detail({
	content,
	navigation,
}: {
	content: SettingsContent | undefined;
	navigation: ReactNode;
}) {
	const { footer, notice } = applyControls(content);
	return (
		<PageFrame
			page={{
				...(content && { sections: content.sections }),
				...(footer && { footer }),
			}}
			layout={{
				wrapColumn: (column) => (
					<div className="mx-auto flex max-w-[960px] gap-12 border-none px-8 pt-6 pb-10 tablet:flex-col tablet:gap-0 tablet:px-6 tablet:pt-0 mobile:block mobile:px-4 mobile:pt-1 mobile:pb-8">
						{navigation}
						{content && (
							<div
								key={content.key}
								data-slot="settings-body"
								className="min-w-0 max-w-[640px] flex-auto border-none"
							>
								{column}
							</div>
						)}
					</div>
				),
				columnClassName:
					"max-w-none p-0 tablet:px-0 mobile:px-0 mobile:pt-0 mobile:pb-0",
				footerColumnClassName:
					"desktop:max-w-[960px] desktop:pr-10 desktop:pl-[280px]",
			}}
		>
			{notice != null && (
				<StateMark
					data-slot="settings-notice"
					state="done"
					className="mt-[22px] flex gap-2 whitespace-normal text-[13px] leading-5 tablet:mt-4 mobile:mt-4 [&+[data-slot=page-section]]:[border-top:0] [&+[data-slot=page-section]]:pt-4 tablet:[&+[data-slot=page-section]]:pt-4 mobile:[&+[data-slot=page-section]]:pt-4"
				>
					{notice}
				</StateMark>
			)}
		</PageFrame>
	);
}

/** Personal settings with caller-owned destinations, view, field values and actions. */
export function Settings({
	device,
	navigationLabel,
	sections,
	view,
	content,
	backLabel,
	onBack,
	shell,
}: SettingsProps) {
	const current =
		view.kind === "detail"
			? sections.find(({ key }) => key === view.key)
			: undefined;
	const active = current && content.find(({ key }) => key === current.key);
	const phone = device === "mobile";
	const phoneDetail = phone && current !== undefined;
	const root = useRef<HTMLDivElement>(null);
	const lastFocus = useRef<HTMLElement | null>(null);
	const { headingBindings, onFocusCapture, ...shellProps } = shell;

	useLayoutEffect(() => {
		const previous = lastFocus.current;
		if (!previous || previous.isConnected) return;
		lastFocus.current = null;
		const doc = previous.ownerDocument;
		if (doc.hasFocus() && doc.activeElement === doc.body) {
			root.current
				?.querySelector<HTMLHeadingElement>(
					':scope > [data-slot="main"] > [data-slot="head"] h1',
				)
				?.focus({ preventScroll: true });
		}
	});

	return (
		<AppShell
			{...shellProps}
			data-slot="settings"
			ref={root}
			device={device}
			title={phoneDetail ? current.title : shell.title}
			headingBindings={{ tabIndex: -1, ...headingBindings }}
			onFocusCapture={(event) => {
				lastFocus.current = event.target as HTMLElement;
				onFocusCapture?.(event);
			}}
			opener={
				phoneDetail ? (
					<Button
						data-slot="settings-back"
						variant="ghost"
						icon
						aria-label={backLabel}
						onClick={onBack}
					>
						<Icon name="chevron-left" />
					</Button>
				) : (
					shell.opener
				)
			}
		>
			{phone && !phoneDetail ? (
				<Page spacing="index">
					<Overview label={navigationLabel} sections={sections} />
				</Page>
			) : (
				<Detail
					content={active}
					navigation={
						phone ? null : (
							<SectionNavigation
								label={navigationLabel}
								sections={sections}
								current={current?.key}
							/>
						)
					}
				/>
			)}
		</AppShell>
	);
}
