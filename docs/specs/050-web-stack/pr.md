Closes #50

## In one minute

- Zweiter Probelauf nach deiner Entscheidung: dieselbe Mini-App mit React Router 7 (Data-Mode, Routen im Code), Tailwind über `@tailwindcss/cli`, React Compiler, TanStack Query, Zustand, shadcn Button und Dialog, Paraglide, alles auf Buns Dev-Server und `Bun.build`. Ergebnis: alles funktioniert.
- Zahlen gegen Vite mit TanStack Router: erste Seite 1,0 s statt 2,2 s, Hot Reload 32 ms statt 61 ms mit erhaltenem Zustand, Build 0,6 s (0,9 s mit Tailwind und Texten) statt 1,6 s; das Bundle ist 10 KB gzip größer. Änderungen am Routen-Modul laden die Seite neu, bei Vite mit Code-Routen ebenso (Befund der Prüfung).
- ADR 0007: Bun statt Vite, React Router statt TanStack Router. Kein Vite mehr: `packages/ui` bekommt statt Storybook einen eigenen Katalog (`demo/`, im Probelauf 62 Zeilen, 66 Fälle über Varianten × Theme × Gerät, Hot Reload, Stile per Playwright lesbar für den Drift-Check von #34).
- Preis: React Router prüft Pfade, Parameter und Suchparameter nicht im Typsystem (nur im Framework-Mode mit Vite). Ausgleich: Zod-Parse am Seitenrand und typisierte Pfad-Helfer.
- ADR 0006 (Paraglide): jede UI-Workspace hat eigene Texte, der Compile-Schritt läuft vor `tsc` über `prepare` und `typecheck`; nichts Generiertes wird eingecheckt.
- Deine Entscheidungen sind eingetragen: Bun mit React Router 8 ohne Vite, eigener Katalog statt Storybook, TanStack Form mit Zod, Paraglide. `hono/client` entfällt (048).
- Zur Bestätigung mit der Spec-Freigabe: Q3 (experimentelle Releases des React Compilers zählen als Release) und Q4 (`cva` und `clsx` durch typisierte Varianten und `twMerge` ersetzen), jeweils die empfohlene Option A.

- Bitte prüfen: ADR 0007 (Bun statt Vite, React Router statt TanStack Router, ersetzt die Worte „with TanStack Router“ in ADR 0005), ADR 0006 (Paraglide), Q3 und Q4.

## Status

Draft: the contract and ADRs 0006 and 0007 wait for Spec approval by Lorenz Hilpert. Nothing outside the change folder and the proposed ADRs has changed yet.

- Contract: [docs/specs/050-web-stack/task.md](https://github.com/lorenzh/pulk/blob/050-web-stack/docs/specs/050-web-stack/task.md)
- ADR 0006: [docs/adr/0006-ui-texts-with-paraglide.md](https://github.com/lorenzh/pulk/blob/050-web-stack/docs/adr/0006-ui-texts-with-paraglide.md)
- ADR 0007: [docs/adr/0007-web-ui-with-bun-and-react-router.md](https://github.com/lorenzh/pulk/blob/050-web-stack/docs/adr/0007-web-ui-with-bun-and-react-router.md)
- Log: [docs/specs/050-web-stack/log.md](https://github.com/lorenzh/pulk/blob/050-web-stack/docs/specs/050-web-stack/log.md)

## Checks so far

- Trial 1 (Bun 1.4.4 vs Vite 8.4.0 with TanStack Router): Bun's dev server fails with the current TanStack Router (an import cycle in router-core, also with code-based routes).
- Cold spec challenge (requested Fable 5.2, unavailable until 2026-12-01; effective Opus 5.5): not-ready at `3d587e0` (file-based routes vs ADR 0005, `hono/client`, ADR 0006 gaps). Resolved.
- Trial 2 (owner decision): Bun with React Router, `@tailwindcss/cli`, React Compiler via a small Bun plugin, own catalog: everything works.
- Focused recheck at `1345ecd` (Opus 5.5): reproduced trial 2; not-ready only because the accepted ADR 0005 still named TanStack Router. Fixed at `d139127`: ADR 0007 states that it replaces those words.
- Baseline at `a25b236`: check, typecheck and tests pass.
- Cross-family rule not met: every worker is an Anthropic model, in separate contexts.

## Execution decisions

None yet. Branch `050-web-stack` by the owner's decision of 2026-11-29 (one branch per change).

Note for the merge: changes 048 and 049 edit some of the same documents (`docs/tech-stack.md`, `docs/architecture.md`, `CLAUDE.md`). ADR numbers: 0005 is 048, 0006 and 0007 are this change.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
