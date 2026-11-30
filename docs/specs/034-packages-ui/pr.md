# packages/ui with the design-system components (first slice)

## In one minute

- **Neu:** Das Paket `packages/ui` entsteht. Es enthält 18 Basiskomponenten des Design Systems als React-Komponenten: Button, Eingabefelder, Auswahl, Checkbox, Schalter, Tabs, Badge, Karte, Dialog, Menü, Zustandszeichen, Avatar und weitere (Liste unten). Das sind 16 der 36 Abschnitte des Design Systems.
- **Umfang:** Nur diese erste Scheibe. Die übrigen 20 Abschnitte (AppShell, Composer, ChatMessage, ApprovalCard, DataTable, Logo, Icons …) folgen in zwei neuen Folge-Issues, die der Abschluss anlegt.
- **Aussehen:** Tailwind v4 und die Design-Tokens. `bundle.css` mit den `hx-`-Klassen bleibt die Referenz, nicht die Laufzeit-CSS. Varianten sind typisierte Props.
- **Verhalten:** Tastatur und Bedienung sind getestet (Dialog fängt den Fokus, Menü und Tabs laufen mit Pfeiltasten), jede Komponente hat einen zugänglichen Namen. Ein Bot-Zustand zeigt immer Zeichen plus festes Wort.
- **Texte:** Komponenten enthalten keinen sichtbaren Text. Feste Texte sind Pflicht-Props. Paraglide kommt nicht ins Paket.
- **Katalog:** Eine Seite `demo/` zeigt jede Komponente in allen Varianten, beiden Themes und den drei Geräten. Sie läuft ohne React Compiler (ADR 0007).
- **Drift-Check:** `bun run drift` vergleicht im Browser die berechneten Styles des Katalogs mit `bundle.css` und prüft sich selbst mit einer absichtlichen Abweichung. Er läuft als Gate am Ende, nicht in CI und nicht in den Hooks. Dafür gibt es eine Ergänzung der Constitution (Amendment K12).
- **Abhängigkeiten:** 13 neue npm-Pakete, alle exakt gepinnt und gegen Regel 13 geprüft (Tabelle unten). Playwright ist schon da (`playwright-core` in `design-export`) und wird wiederverwendet.
- **Außerdem:** Biome lernt Tailwind-Direktiven, im Root ändern sich `tsconfig.json` (DOM-Typen) und `bunfig.toml` (Test-Preload). Dokumente: `tech-stack.md`, `code-conventions.md`, `CLAUDE.md` und die README des Pakets.
- **Unverändert:** Keine App, kein Routing, keine Datenzugriffe, kein Storybook. #57 und #58 bleiben außen vor.
- **Bitte prüfen:** den Zuschnitt der Scheibe und des Avatars (ohne Presets und Teamkachel), Amendment K12 und die Abhängigkeitsliste.

**Plan, in one minute:**

- **Vorgehen:** Zuerst das Gerüst mit Werkzeugen und Tokens. Dann der Katalog mit dem Drift-Check, und der Button entsteht erst danach, damit sein Drift-Fall zuerst rot ist. Danach die Komponenten in drei Gruppen. Zuletzt die Dokumentation.
- **Betroffen:** Neu ist `packages/ui`. Im Root ändern sich `package.json`, `tsconfig.json`, `bunfig.toml`, `biome.json`, `bun.lock` und `CLAUDE.md`. Dazu kommen `docs/tech-stack.md` und `docs/code-conventions.md`.
- **Tasks:** Sechs. (1) Gerüst und Tokens. (2) Katalog, Drift-Check und Button. (3) Formularfelder. (4) Tabs, Segmente, Menü, Dialog. (5) Badge, Karte, Callout, Loader, EmptyState, Zustandszeichen, Avatar. (6) Dokumentation.
- **Drift-Check:** Zwei Seiten mit denselben `data-case`-Ids: der Katalog mit den React-Komponenten und eine Referenzseite mit `bundle.css`. Verglichen werden berechnete Styles je markiertem Teil (`data-part`).
- **Risiken:** Radix-Teile (Dialog, Menü, Select) verhalten sich in happy-dom anders als im Browser und rendern in ein Portal. Deshalb prüft die Tastatur ein Unit-Test, die Optik der Drift-Check, und jede Überlagerung hat einen eigenen Portal-Container im Katalogfall. Das zweite Risiko ist der Bun-Dev-Server für den Katalog; Task 2 beweist ihn früh.
- **Kosten:** Alle Tasks mittel, die Dokumentation niedrig. Fable ist bis 1. Dezember gesperrt, deshalb läuft die Tiefenprüfung auf Opus mit vermerkter Einschränkung.

Full behaviour contract: [Behaviour after the change](https://github.com/lorenzh/pulk/blob/034-packages-ui/docs/specs/034-packages-ui/spec.md#behaviour-after-the-change). Plan: [plan.md](https://github.com/lorenzh/pulk/blob/034-packages-ui/docs/specs/034-packages-ui/plan.md).

Closes #34. The issue asks for every component. This change delivers the first slice agreed with the owner (18 components, 16 of the 36 sections of the design system); the rest is tracked in #60 (composed and chat components) and #61 (navigation, page and data components).

## Status

Ready for the CI run. Spec approved by Lorenz Hilpert on 2026-11-30 (version `e206108`, with the constitution amendment K12). Six tasks done, branch review clean in the fourth cycle, local gates green. The job `ci` starts now that the pull request is ready.

## What changes

- New workspace `@pulk/ui` (`packages/ui`): `Button`, `Input`, `Textarea`, `Field`, `Select`, `Checkbox`, `Switch`, `Tabs`, `SegmentedControl`, `Badge`, `Card`, `Callout`, `Dialog`, `Menu`, `Loader`, `EmptyState`, `StateMark`, `BotAvatar`, the stylesheet `@pulk/ui/styles.css` and the helper `cn`.
- The catalog `packages/ui/demo/` and the drift check `bun run drift` (computed styles of the React components against `bundle.css`, per case, in Chromium).
- Root: `drift` script, `tsconfig.json` (DOM libraries), `bunfig.toml` (happy-dom test preload, three coverage ignores), `biome.json` (Tailwind directives, off for `docs/**`), `.gitignore`, `bun.lock` with the 14 pinned dependencies of the spec.
- Constitution amendment K12 (drift check as a head gate), `docs/tech-stack.md`, `docs/code-conventions.md`, `CLAUDE.md` and the README of the package.

## Tasks

1. Workspace tooling and tokens: done. 2. Catalog, drift check and Button: done. 3. Form controls: done. 4. Tabs, segments, menu and dialog: done. 5. Display components and bot states: done. 6. Documentation: done. Tasks 03 to 06 needed a second attempt after the branch review (fix packet `tasks/fix-cycle-1.md`). Records: [tasks/](https://github.com/lorenzh/pulk/blob/034-packages-ui/docs/specs/034-packages-ui/tasks/).

## Execution decisions

Eleven agent decisions after approval, none of which changes the approved contract: [Execution decisions](https://github.com/lorenzh/pulk/blob/034-packages-ui/docs/specs/034-packages-ui/spec.md#execution-decisions). Two need the owner's eye: `SegmentedControl` uses radio semantics where `docs/design-system.md` says `aria-pressed` (the design owner should align one of them), and the mark motion CSS is rendered by `state-mark.tsx` instead of living in `styles.css`.

## Review

Branch review: clean in cycle 4 of 4 at `aa6784c`; details in [review.md](https://github.com/lorenzh/pulk/blob/034-packages-ui/docs/specs/034-packages-ui/review.md). Cycle 1 found four proven drift gaps (switch knob, check mark, menu focus ring, mark motion), all fixed with probes. The cycle limit of 3 was raised once by the owner for a focused fourth pass on one corrected comment. Limitations: Fable 5.2 was unavailable (usage limit until 2026-12-01 06:00 Europe/Berlin), so the deep-tier spec challenge, plan review and correctness passes ran on Opus 5.5; all workers are Anthropic models, so the cross-family review is not met.

## Run it

From the repository root: `bun install --frozen-lockfile`, then `bun run check`, `bun run typecheck`, `bun test`, `bun run boundaries`, `bun audit`. Catalog: `bun run demo` in `packages/ui` (http://localhost:3000, overlay cases through `?case=<id>`). Drift check: `bun run drift` (needs Chromium; in a sandbox without the Playwright browser revision set `PLAYWRIGHT_CHROMIUM_EXECUTABLE`). The drift check is a head gate and does not run in CI.
