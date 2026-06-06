# AI Agent Setup for Couvert Owner Back Office

This repository uses GitHub Copilot with custom instructions to maintain consistency, enforce architecture patterns, and accelerate development.

## Files Overview

### Core Instructions

- **`.github/copilot-instructions.md`** - Main instructions loaded by GitHub Copilot for all coding sessions
- **`.github/instructions/`** - Specialized instruction sets for different aspects of the project
- **`.github/prompts/`** - Reusable prompt templates for common development tasks

### Documentation

- **`docs/ai-usage.md`** - Transparency documentation about AI usage in this project

## How to Use

### During Development

GitHub Copilot will automatically load `.github/copilot-instructions.md` when you work in this repository.

### Using Prompt Templates

When you need to perform specific tasks, reference the appropriate prompt file:

1. **Implementing a new feature:**
   ```
   @workspace Follow .github/prompts/implement-feature.prompt.md to build [feature name]
   ```

2. **Code review:**
   ```
   @workspace Follow .github/prompts/review-code.prompt.md for [file or feature]
   ```

3. **Refactoring:**
   ```
   @workspace Follow .github/prompts/refactor.prompt.md to refactor [component/module]
   ```

4. **Writing documentation:**
   ```
   @workspace Follow .github/prompts/write-approach-doc.prompt.md
   ```

### Best Practices

- Always inspect the actual `db.json` structure before creating schemas
- Run verification commands after significant changes
- Use the architecture instructions as the source of truth for file organization
- Keep AI-generated code under human review
- Update instructions if you discover better patterns

## Verification Commands

```bash
# Type checking
pnpm typecheck

# Linting
pnpm lint

# Tests
pnpm test

# Production build
pnpm build

# Development server
pnpm dev

# API server (separate terminal)
pnpm api
```

**Note:** Some scripts may need to be added to `package.json` if they don't exist yet. See the setup section in the main instructions.

## Architecture at a Glance

```
src/
  app/owner/           # Owner dashboard route
  features/            # Feature-based modules (bookings, reviews, insights)
  entities/            # Domain models (restaurant, diner)
  shared/              # Shared utilities (api, components, lib)
```

See `.github/instructions/architecture.instructions.md` for detailed architecture rules.

## Environment Setup

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_RESTAURANT_ID=rst_1
```

## UI Component System

This project uses **shadcn/ui** components. Install components as needed:

```bash
pnpm dlx shadcn@latest add button card badge dialog sheet input select table skeleton
```

**Do NOT install other component libraries.** Use only shadcn/ui and Tailwind CSS.

## Getting Started

1. Install dependencies: `pnpm install`
2. Download db.json: `curl -o db.json https://cdn.timeleft.com/frontend-tech-test/db.json`
3. Create `.env.local` with the environment variables above
4. Add missing scripts to `package.json` (see `docs/package-scripts.md`)
5. Initialize shadcn/ui: `pnpm dlx shadcn@latest init`
6. Start API server: `pnpm api`
7. Start dev server: `pnpm dev`
8. Ask Copilot to help you build features using the prompt templates

**Important:** See `docs/package-scripts.md` for the complete list of required scripts and dependencies.

## Notes

- These instructions are optimized for GitHub Copilot in VS Code
- The architecture follows feature-sliced design principles adapted for this project
- All instructions assume you have the actual `db.json` available for inspection
