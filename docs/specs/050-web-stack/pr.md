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

Delivered and marked ready after the local gates and the review (constitution K7). The contract was approved by Lorenz Hilpert on 2026-11-29 at `28b61ee`; ADRs 0006 and 0007 are accepted; Q3 and Q4 confirmed as option A. CI runs now; the job `ci` must be green before the merge.

- Contract: [docs/specs/050-web-stack/task.md](https://github.com/lorenzh/pulk/blob/050-web-stack/docs/specs/050-web-stack/task.md)
- ADR 0006: [docs/adr/0006-ui-texts-with-paraglide.md](https://github.com/lorenzh/pulk/blob/050-web-stack/docs/adr/0006-ui-texts-with-paraglide.md)
- ADR 0007: [docs/adr/0007-web-ui-with-bun-and-react-router.md](https://github.com/lorenzh/pulk/blob/050-web-stack/docs/adr/0007-web-ui-with-bun-and-react-router.md)
- Review: [docs/specs/050-web-stack/review.md](https://github.com/lorenzh/pulk/blob/050-web-stack/docs/specs/050-web-stack/review.md)
- Log: [docs/specs/050-web-stack/log.md](https://github.com/lorenzh/pulk/blob/050-web-stack/docs/specs/050-web-stack/log.md)

## What changes

- `docs/adr/0006-ui-texts-with-paraglide.md` and `docs/adr/0007-web-ui-with-bun-and-react-router.md` (accepted). ADR 0007 replaces the words "with TanStack Router" in ADR 0005.
- `docs/tech-stack.md`: Bun's bundler, React Router 8, TanStack Query, Zustand, TanStack Form, Paraglide, UI building blocks (shadcn/ui, typed variants, `tailwind-merge`), the own component catalog, UI unit tests; the founding decisions name React Router and Bun instead of TanStack Router and Vite.
- `docs/architecture.md`: the Paraglide sentence for `apps/web`; the UI-texts open point is settled.
- `CLAUDE.md`: the web UI is bundled by Bun.
- `docs/README.md`: index lines for ADRs 0006 and 0007 (E1).

## Tasks

Task 01: done in attempt 1 of 3 (commit `0615cde`), verified by a separate verifier. After `main` moved twice (changes 049 and 048), the main session merged `main` (`470e20a`, `57f5ef3`), keeping both sides' text; the branch review re-ran the criteria against the new base.

## Review

- Branch review cycle 1 (`8980a0e`): **fix first**, 1 should-fix: no index lines for ADRs 0006 and 0007 in `docs/README.md`; 1 can-fix: Paraglide's generated runtime would fail the 80 % coverage threshold once a test renders a message (follow-up #57).
- Branch review cycle 2 (`8f68901`): **approve with suggestions**; the "with suggestions" only marks that CI could not run on the draft.
- Head gates: `bun run check`, `bun run typecheck`, `bun test` (125 pass), `bunx lefthook run pre-push --force`, `bun audit`, all exit 0.
- P13 done: comments on #34 and #49 name the chosen libraries.
- Cross-family rule not met: every worker is Opus 5.5 (Fable 5.2 unavailable until 2026-12-01), in separate contexts.

## Execution decisions

1. Branch `050-web-stack` by the owner's decision of 2026-11-29 (one branch per change).
2. E1: `docs/README.md` joins the allowed files for the index lines of ADRs 0006 and 0007 (branch review cycle 1, finding 1).

The head CI tests is the delivery commit; no further commit follows.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01L5h8YgYrYnPWnh9i1Jbs4q
