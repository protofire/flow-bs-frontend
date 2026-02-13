# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Blockscout Frontend — a blockchain explorer UI built with Next.js 15 (Pages Router), React 19, Chakra UI 3, and TanStack React Query 5. TypeScript throughout. Package manager is Yarn 1.22. Node.js >=22.14.0.

## Common Commands

```bash
# Development
yarn dev                          # Start dev server (Turbopack) on port 3000
yarn dev:preset <preset_name>     # Start with predefined config from configs/envs/

# Build
yarn build                        # Next.js production build
yarn build:next                   # Full build (download assets, build sprite, generate envs, then next build)

# Linting & Type Checking
yarn lint:eslint                  # ESLint check
yarn lint:eslint:fix              # ESLint auto-fix
yarn lint:tsc                     # TypeScript compiler check

# Testing
yarn test:vitest                  # Run Vitest unit tests
yarn test:vitest --watch          # Watch mode
yarn test:pw:local                # Playwright component tests (local)
yarn test:pw:docker               # Playwright component tests (Docker — required for CI-matching screenshots)
yarn test:pw --project=mobile     # Run specific Playwright project (default|mobile|dark-color-mode)
```

## Architecture

### Directory Layout

- **`pages/`** — Next.js Pages Router. Each page has a default export.
- **`ui/`** — Feature-organized UI components (address, block, tx, home, marketplace, etc.). Each domain folder contains components, sub-components, hooks, and colocated tests.
- **`lib/`** — Core libraries: API layer (`lib/api/`), React contexts (`lib/contexts/`), custom hooks (`lib/hooks/`), domain-specific utilities, WebSocket integration (`lib/socket/`), feature flags (`lib/growthbook/`).
- **`toolkit/`** — Custom Chakra UI component library. Contains overridden/extended Chakra components in `toolkit/chakra/`, custom components in `toolkit/components/`, and theme customization in `toolkit/theme/`.
- **`configs/app/`** — Frozen app config object with sections: `app`, `chain`, `apis`, `UI`, `features`, `services`, `meta`. All env var access goes through this config — never use `process.env.NEXT_PUBLIC_*` directly in app code.
- **`configs/envs/`** — Predefined environment configurations (presets) for different networks.
- **`stubs/`** — Data type stubs for mock data.
- **`mocks/`** — Mock data for testing and development.
- **`icons/`** — SVG icon library (organized in folders, built into a sprite).
- **`nextjs/`** — Next.js middleware helpers, CSP policies, SSR utilities, headers/redirects/rewrites.

### API Layer

All API calls use the typed wrapper in `lib/api/`:
- **`useApiQuery`** — TanStack Query wrapper with typed resources. Takes a resource name and optional path/query params.
- **`useApiFetch`** — Core fetch logic with multichain context awareness.
- **`resources.ts`** — Central definition of all API endpoints with typed request/response shapes.
- **`getResourceKey()`** — Generates cache-safe query keys from resource + params + chainId.

### State Management

- **API data**: TanStack React Query (caching, refetching, mutations)
- **App-wide state**: React Context providers in `lib/contexts/`
- **Feature flags**: GrowthBook (`lib/growthbook/`)
- **User settings**: LocalStorage + Context

### Testing

- **Unit tests** (`.spec.ts`, `.spec.tsx`): Vitest + React Testing Library. Config env: `configs/envs/.env.vitest`. Import test utilities from `vitest/lib`, not directly from `@testing-library/react`.
- **Component/visual tests** (`.pw.tsx`): Playwright experimental component testing. Three projects: `default` (desktop Chrome 1200x750), `mobile` (iPhone 13 Pro, tag `+@mobile`), `dark-color-mode` (dark theme, tag `+@dark-mode`). Use `-@default` tag to skip default project. Use render fixture from `playwright/lib`, not TestApp directly.
- **Screenshots must be generated via Docker** (`yarn test:pw:docker <path> --update-snapshots`) to match CI. Never commit locally-generated screenshots.

## Critical Conventions

### Component Imports — Toolkit First

Always check `toolkit/chakra/` for a custom component before importing from `@chakra-ui/react`. Many Chakra components are overridden locally (Link, Button, Dialog, Menu, Skeleton, Tooltip, Tag, Select, Table, etc.). ESLint enforces this. Use `toolkit/chakra/link` instead of `next/link`.

### Restricted Imports (ESLint-enforced)

- **No direct `dayjs`** — use `lib/date/dayjs.ts`
- **No `@chakra-ui/icons`** — use SVG icons from `icons/`
- **No direct `@metamask/providers`** — lazy-load or use `useProvider` hook
- **No direct `process.env`** for `NEXT_PUBLIC_*` vars — use `configs/app/`
- **No `icons/*` pattern imports** — use the sprite system

### TypeScript Rules

- Prefer `interface` with `extends` over `type` with `&` (performance reason)
- Use top-level `import type` (not inline `import { type ... }`)
- No new enums — use `as const` objects instead
- Use `readonly` properties by default
- Declare return types on top-level functions (not on React components)
- Use discriminated unions over bags of optionals
- Avoid `any` except in generic function bodies

### Naming & Style

- **Files**: kebab-case
- **Variables/functions**: camelCase
- **Components/types/interfaces**: PascalCase
- **Constants**: UPPER_CASE
- **Type parameters**: T-prefixed (TKey, TValue)
- **Event handlers**: `handle*` prefix (handleClick, handleSubmit)
- **Boolean vars**: auxiliary verbs (isLoading, hasError)
- Indentation: 2 spaces. Semicolons required. Single quotes. Max line length: 160.
- Array types must use generic form `Array<T>` not `T[]`.
- Import order enforced: modules → types → nextjs → internal (configs, lib, ui, toolkit, etc.) → relative.

### Adding Environment Variables

New env vars require updates in multiple places: document in `docs/ENVS.md`, add to `configs/app/` config, add CSP entry if URL, update preset configs in `configs/envs/`, add validation schema in `deploy/tools/envs-validator/schema.ts`. See `docs/CONTRIBUTING.md` for the full checklist.
