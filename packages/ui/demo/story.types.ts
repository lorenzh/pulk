import type { ComponentProps } from "react";
import type { Button, LogoProps } from "../src/index.ts";
import type { CompositionDefinition, StoryDefinition } from "./story.ts";

/*
 * Type fixtures of the story contract; `bun run typecheck` is their test. Every negative
 * fixture carries `@ts-expect-error`: when the check it names is removed from story.ts, the
 * directive is unused and the typecheck fails.
 */

type ButtonProps = ComponentProps<typeof Button>;

/** A small union: `only` belongs to one member. */
type Small = { kind: "a"; only: "x" | "y" } | { kind: "b" };
type SmallArgs = { kind: "a" | "b"; only: "x" | "y" };

/** Props that collide with the keys of the route. */
type Routed = {
	all: string;
	preset: string;
	theme: string;
	device: string;
	label: string;
};

// Positive: a key of one member only, with its value type (distributed keys and values).
export type Asymmetric = StoryDefinition<Small, SmallArgs>;
export const asymmetric: Asymmetric["props"] = (args) =>
	args.kind === "a" ? { kind: "a", only: args.only } : { kind: "b" };

// Positive: a prop next to the reserved ones stays usable.
export type RoutedLabel = StoryDefinition<Routed, { label: string }>;

// @ts-expect-error `nope` is a prop of no member of the union.
export type UnknownKey = StoryDefinition<Small, { nope: boolean }>;

// @ts-expect-error "z" is no value of `only`.
export type IllegalValue = StoryDefinition<Small, { only: "x" | "z" }>;

// @ts-expect-error `all` is reserved for the route.
export type ReservedAll = StoryDefinition<Routed, { all: string }>;

// @ts-expect-error `preset` is reserved for the route.
export type ReservedPreset = StoryDefinition<Routed, { preset: string }>;

// @ts-expect-error `theme` is reserved for the route.
export type ReservedTheme = StoryDefinition<Routed, { theme: string }>;

// @ts-expect-error `device` is reserved for the route.
export type ReservedDevice = StoryDefinition<Routed, { device: string }>;

type SizeArgs = { size: "sm" | "lg" };
type SizeControls = StoryDefinition<ButtonProps, SizeArgs>["controls"];

// Positive: the options of a select are values of the prop.
export const sizes: SizeControls = {
	size: { type: "select", options: ["sm", "lg"] },
};

export const illegalOption: SizeControls = {
	// @ts-expect-error "riesig" is no option of the size args.
	size: { type: "select", options: ["sm", "riesig"] },
};

type IconArgs = { "aria-label": string };
type BuildIcon = StoryDefinition<ButtonProps, IconArgs>["props"];

// Positive: an icon Button with its label completes the icon member.
export const labelledIcon: BuildIcon = (args) => ({
	icon: true,
	"aria-label": args["aria-label"],
	children: "i",
});

// @ts-expect-error An icon Button without `aria-label` completes no member.
export const bareIcon: BuildIcon = () => ({ icon: true, children: "i" });

type Composition = CompositionDefinition<Small, { rowTitle: string }>;
export const withNestedControl: Composition["props"] = () => ({ kind: "b" });

type Rows = { rows: string[] };

// @ts-expect-error Composition controls only accept scalar values.
export type NonScalarComposition = CompositionDefinition<Small, Rows>;

type DeviceControl = { device: string };

// @ts-expect-error Composition controls also reserve device for the route.
export type ReservedComposition = CompositionDefinition<Small, DeviceControl>;

// @ts-expect-error A composition builder must return a real member of the props union.
export const brokenComposition: Composition["props"] = () => ({ kind: "a" });

// @ts-expect-error A standalone Logo must have a name.
export const unnamedLogo: LogoProps = { size: "auth", device: "tablet" };

// @ts-expect-error A decorative Logo cannot take a name.
export const namedDecoration: LogoProps = {
	size: "sidebar",
	device: "desktop",
	decorative: true,
	name: "pulk",
};
