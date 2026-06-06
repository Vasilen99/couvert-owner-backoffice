# Package.json Scripts Setup

This file documents the scripts that need to be added to `package.json` for the Couvert Owner Back Office project.

## Current Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  }
}
```

## Required Additional Scripts

Add these scripts to enable all verification commands and workflows:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    
    "typecheck": "tsc --noEmit",
    "api": "json-server db.json --port 4000",
    "dev:all": "concurrently \"pnpm api\" \"pnpm dev\"",
    
    "test": "vitest",
    "test:watch": "vitest --watch",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui"
  }
}
```

## Script Descriptions

| Script | Purpose | Dependencies |
|--------|---------|--------------|
| `typecheck` | Run TypeScript compiler without emitting files | TypeScript (already installed) |
| `api` | Start json-server on port 4000 | `json-server` (install as dev dependency) |
| `dev:all` | Run both API and dev server concurrently | `concurrently` (install as dev dependency) |
| `test` | Run unit and integration tests | `vitest` + testing libraries |
| `test:watch` | Run tests in watch mode | `vitest` |
| `test:coverage` | Run tests with coverage report | `vitest` + `@vitest/coverage-v8` |
| `test:e2e` | Run Playwright E2E tests | `@playwright/test` |
| `test:e2e:ui` | Run Playwright tests with UI | `@playwright/test` |

## Required Dependencies

### Essential (Install First)

```bash
# Core dependencies
pnpm add zod date-fns clsx tailwind-merge

# Development tools
pnpm add -D json-server concurrently
```

### Testing (Install When Ready to Add Tests)

```bash
# Unit/Integration testing
pnpm add -D vitest @vitest/ui @vitest/coverage-v8
pnpm add -D @testing-library/react @testing-library/user-event @testing-library/jest-dom
pnpm add -D jsdom happy-dom

# E2E testing
pnpm add -D @playwright/test

# API mocking (optional)
pnpm add -D msw
```

### shadcn/ui Components (Install As Needed)

```bash
# Initialize shadcn/ui (first time only)
pnpm dlx shadcn@latest init

# Install individual components
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add card
pnpm dlx shadcn@latest add badge
pnpm dlx shadcn@latest add dialog
pnpm dlx shadcn@latest add sheet
pnpm dlx shadcn@latest add input
pnpm dlx shadcn@latest add label
pnpm dlx shadcn@latest add select
pnpm dlx shadcn@latest add table
pnpm dlx shadcn@latest add skeleton
```

## Installation Order

1. **Before starting development:**
   ```bash
   pnpm add zod date-fns clsx tailwind-merge
   pnpm add -D json-server concurrently
   ```

2. **Add scripts to package.json:**
   - `typecheck`
   - `api`
   - `dev:all`

3. **Initialize shadcn/ui:**
   ```bash
   pnpm dlx shadcn@latest init
   ```

4. **When implementing features:**
   - Install shadcn/ui components as needed
   - Add test scripts when you start writing tests

5. **Before final submission:**
   - Ensure all verification scripts work
   - Add E2E testing if time permits

## Verification

After adding scripts, verify they work:

```bash
# Should show TypeScript errors/success
pnpm typecheck

# Should lint the codebase
pnpm lint

# Should start json-server on port 4000
pnpm api

# Should start both API and dev server
pnpm dev:all

# Should run tests (after setup)
pnpm test

# Should build for production
pnpm build
```

## Notes

- **`typecheck` is essential** - Add this immediately
- **`api` is essential** - You need this to run the local API
- **`dev:all` is recommended** - Starts everything in one command
- **Test scripts can wait** - Add them when you start writing tests
- **All AI instructions assume these scripts exist** - Add them early to avoid confusion
