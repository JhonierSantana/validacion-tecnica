# CLAUDE.md

Marketplace product module (technical test): register, list and search products.
`frontend/` is React + TypeScript + Vite + MUI + Redux Toolkit. `backend/` is Node + Express + TypeScript + Prisma (SQLite). Package manager: pnpm.

## Rules

- **No prop drilling.** Read state through store hooks or context, or compose with `children`. A component never receives a prop only to pass it down.
- **No duplicated code.** Search `shared/` and the feature's barrel before writing a helper or component.
- **Nothing deprecated.** Use the latest stable versions and their current APIs. Check the official docs when unsure.
- **Small files**, one responsibility each. No speculative abstractions.
- **UI copy in Spanish (Colombia).** Code identifiers in English.
- **Never `git commit`.** The user reviews and commits.

## Frontend

- Feature-based: `src/features/<domain>/{components,hooks,model,services,store}`, exported through `index.ts`. `src/pages/` are thin route wrappers.
- Import across folders with aliases (`@app`, `@shared`, `@features`, `@pages`, `@styles`). Aliases live in `vite.config.ts` and `tsconfig.json`: update both.
- API call flow: endpoint in `shared/api/endpoints.ts`, request in the feature's `services/`, thunk in `store/*Actions.ts` that rejects with `extractApiError`.
- Colors, radii and spacing come from `styles/theme`. No raw hex values in components. Read `frontend/DESIGN.md` before UI changes.
- States: use the global `EmptyState`, `ErrorState` and `CardGridSkeleton` from `shared/components/ui`. Every data view covers loading, empty and error.
- MUI: use `sx`, `slots`, `slotProps`. No legacy `*Props` or system props.

## Backend

- Modular layered: `src/modules/<domain>/` with `routes`, `controller`, `service`, `repository`, `schemas`.
- Only repositories import Prisma. Only controllers touch `req` / `res`.
- Validate every input with Zod at the edge. Errors go to the central error handler; no `try/catch` that only rethrows.

## Done means

`pnpm check` passes in the changed package (types, lint, tests), then the `qa-reviewer` agent reviews the changed paths.
