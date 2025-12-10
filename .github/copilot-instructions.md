# Copilot / AI Agent Instructions

Note: This repository was created from a template but is a real project (not a reusable template). The initial files may look like boilerplate, but treat them as part of an active codebase — prefer small, reversible edits for low-risk changes and confirm behavior with the build and lint commands before making structural changes.

This project is a minimal React + TypeScript app bootstrapped for Vite. The goal of these instructions is to help an AI coding agent become productive quickly and make correct, repository-specific changes.

## Big picture
- Single-page front-end app using Vite + React + TypeScript. No backend code in this repo.
- Source files live under `src/` (TSX components, CSS, assets). Static root assets are in `public/` and can be referenced with absolute imports like `/vite.svg`.
- Build uses TypeScript composite builds followed by Vite: see `package.json` `build` script.

## Key files to read first
- `package.json` — scripts and dependency list. Important scripts: `dev`, `build`, `preview`, `lint`.
- `vite.config.ts` — Vite plugins and dev server behavior. This project uses `@vitejs/plugin-react`.
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` — TypeScript project references; `build` runs `tsc -b`.
- `eslint.config.js` — repository lint rules (follow existing patterns when changing/adding rules).
- `src/App.tsx` — canonical component style (functional components with hooks, CSS imports, asset imports).

## Common workflows & commands
- Start dev server with HMR:

  npm run dev

- Build (type-check + production build):

  npm run build

- Preview production build locally:

  npm run preview

- Run linter across the repo:

  npm run lint

Notes: `build` runs `tsc -b` first, so any structural TypeScript changes may require updating `tsconfig.*.json` references.

## Project-specific conventions and patterns
- Component style: use React functional components and hooks (see `src/App.tsx`).
- CSS: components import local CSS files (e.g., `./App.css`) rather than global frameworks.
- Assets:
  - Files in `src/assets` are imported as modules (example: `import reactLogo from './assets/react.svg'`).
  - Files referenced with a leading slash (e.g., `/vite.svg`) are served from `public/`.
- TypeScript: the repo uses project references. When adding new packages that include types, update `package.json` and ensure `tsconfig.app.json` covers compiled sources if necessary.

## What to change and where (practical examples)
- Add a new page/component: create a file under `src/` (e.g., `src/components/MyWidget.tsx`) and import its CSS alongside it.
- Add a static image used at runtime: put it in `public/` and reference as `/my-image.png`, or put it in `src/assets` and import it.
- Add dev-only tooling: put configs at repo root (e.g., `eslint.config.js`) and add scripts to `package.json`.

## Linting, types, and builds
- Follow the existing ESLint config in `eslint.config.js`. If you add new rules, ensure CI (if added later) will run `npm run lint`.
- For any code that changes types or module boundaries, run `npm run build` (or `tsc -b`) locally to catch TypeScript project-reference issues.

## Integration points & external dependencies
- Vite dev server and build: configured in `vite.config.ts` using `@vitejs/plugin-react` for React fast refresh.
- No external APIs or backend services are present in the repo; integration points are local assets and browser APIs.

## What not to do
- Do not add server-side code or backend assumptions into this repo — it is a frontend Vite app.
- Do not change the TypeScript project references without updating `tsconfig.*.json` — `tsc -b` may fail.

## If you need more context
- Inspect `src/` for patterns (component shape, imports).
- Run `npm run dev` to observe runtime behavior and HMR.
- Ask the repository owner for intended app goals if making UI/feature-level changes.

---
If anything here is unclear or you need more repository-specific guidance (tests, CI, or preferred branch/PR workflows), tell me what to clarify and I will update this file.

## Agent integrations
- Claude Haiku 4.5: Enabled for all clients (documentation only).

  - What this means: this repository documents that teams/clients may use "Claude Haiku 4.5" in their agent workflows. This change is a repository-level declaration and does not itself configure external services.
  - If you need programmatic enabling (service account, API key, or CI integration), add secure configuration outside the repo (secrets management) and document the required environment variables in a private onboarding doc.
