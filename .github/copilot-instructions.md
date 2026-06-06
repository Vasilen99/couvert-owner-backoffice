# GitHub Copilot Instructions for Couvert Owner Back Office

You are helping build the **Couvert Owner Command Center** - a back office for restaurant owners to manage bookings and understand how Couvert helps their business.

## Project Context

**What is Couvert?** A restaurant booking platform similar to ZenChef or SevenRooms.

**What are we building?** A focused dashboard for a single restaurant owner to:
1. Manage bookings (view, filter, update status, see details)
2. Understand business impact through insights (bookings, covers, reviews, ratings)

**What we are NOT building:**
- Generic admin panel
- Complex authentication
- Restaurant CRUD
- Payment processing
- Complex calendar UI
- Multi-restaurant management

## Tech Stack

- **Next.js** (App Router) - Primary framework
- **React** - UI library
- **TypeScript** - Strict typing throughout
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Component system (built on Radix UI)
- **json-server** - Local API (runs on port 4000)
- **Zod** - Runtime validation for external data
- **pnpm** - Package manager

## Data Source

The API serves data from `db.json` downloaded from:
```
https://cdn.timeleft.com/frontend-tech-test/db.json
```

Available endpoints:
- `http://localhost:4000/restaurants`
- `http://localhost:4000/bookings`
- `http://localhost:4000/reviews`

**Critical Rule:** Always inspect the actual shape of data in `db.json` before creating schemas or assuming fields exist.

## Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_RESTAURANT_ID=rst_1
```

## Required Scripts

The following scripts should be added to `package.json` if they don't exist:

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

**Before running verification commands, ensure these scripts exist in your `package.json`.**

## Architecture Guidelines

Follow the detailed instructions in:
- `.github/instructions/architecture.instructions.md` - File organization and data flow
- `.github/instructions/nextjs.instructions.md` - Next.js specific patterns
- `.github/instructions/ui.instructions.md` - UI/UX guidelines
- `.github/instructions/testing.instructions.md` - Testing approach

### Quick Architecture Reference

```
src/
  app/owner/              # Owner dashboard route with loading/error states
  features/               # Feature modules (bookings, reviews, insights)
    [feature]/
      components/         # Feature-specific UI components
      actions/            # Server actions (if needed)
      lib/                # Pure business logic (selectors, calculators)
      schemas/            # Zod validation schemas
      types.ts            # TypeScript types
  entities/               # Domain models (restaurant, diner)
  shared/
    api/                  # API client and fetch utilities
    components/           # Reusable UI components
    lib/                  # Shared utilities
```

## Core Principles

### 1. Server-First with Selective Interactivity
- Use Server Components by default for data fetching
- Use Client Components only when needed for interactivity
- Mark client components with `"use client"` directive

### 2. Centralized API Access
- Keep all API calls in `src/shared/api`
- Never call `fetch()` directly from random components
- Validate all external API responses with Zod schemas

### 3. Pure Business Logic
- Keep business logic in pure functions in `lib/` directories
- Extract calculations, transformations, and selectors
- Components should be thin orchestrators, not calculation engines

### 4. Defensive Data Handling
- Assume fields can be null or undefined
- Provide sensible defaults
- Use optional chaining and nullish coalescing
- Validate data shape at API boundaries with Zod

### 5. Clear Naming
- Use descriptive variable and function names
- Prefer `getBookingsByStatus` over `filterBookings`
- Prefer `calculateCancellationRate` over `calc`
- Make intent obvious from names alone

### 6. Avoid Premature Abstraction
- Don't create generic wrappers until you have 3+ similar use cases
- Prefer duplication over bad abstraction
- Keep it simple and readable

## Feature Implementation Guidelines

### Bookings Feature

Required capabilities:
- View all bookings for the selected restaurant
- Filter by date range, status, and search term
- Update booking status (if data model supports it)
- View booking details in a drawer/sheet/dialog
- Display status badges with visual distinction
- Handle loading, empty, and error states

Likely booking statuses (verify in `db.json`):
- `pending`, `confirmed`, `seated`, `completed`, `cancelled`, `no-show`

### Reviews Feature

Required capabilities:
- Display reviews for the restaurant
- Show business impact metrics (average rating, recommendation rate)
- Identify unanswered reviews (if `reply` field exists)
- Show reported reviews (if `isReported` field exists)
- Support replying to reviews (if data model supports it)
- Display review tags (if available)

### Insights Feature

Create pure selector functions to calculate:
- Total bookings count
- Total covers (sum of party sizes)
- Upcoming bookings count
- Completed bookings count
- Cancellation rate
- No-show rate
- Average rating
- Recommendation rate (if `recommended` field exists)
- Unanswered review count
- Top review tags
- Peak booking hours/days

**Important:** Only create metrics that the actual data supports. Check the data structure first.

## Code Quality Standards

### TypeScript
- Enable strict mode
- No `any` types (use `unknown` if truly dynamic)
- Define explicit return types for functions
- Use type inference for variables when obvious

### Component Structure
```tsx
// 1. Imports grouped: React, Next.js, third-party, local
import { ComponentProps } from 'react'
import Link from 'next/link'
import { format } from 'date-fns'
import { BookingCard } from './booking-card'

// 2. Types/Interfaces
interface BookingListProps {
  bookings: Booking[]
  onStatusChange?: (id: string, status: string) => void
}

// 3. Component (Server Component by default, add "use client" if needed)
export function BookingList({ bookings, onStatusChange }: BookingListProps) {
  // 4. Early returns for edge cases
  if (bookings.length === 0) {
    return <EmptyState />
  }

  // 5. Render logic
  return (
    <div>
      {bookings.map(booking => (
        <BookingCard key={booking.id} booking={booking} />
      ))}
    </div>
  )
}
```

### Error Handling
- Use error boundaries for component errors
- Use `error.tsx` for route-level errors
- Provide user-friendly error messages
- Include recovery actions when possible

### Loading States
- Use `loading.tsx` for route-level loading
- Use skeleton components for in-page loading
- Show loading states during mutations
- Avoid blocking the entire UI unnecessarily

## UI/UX Guidelines

- Clean SaaS dashboard aesthetic
- Prioritize readability and clarity
- Responsive design (mobile-first considerations)
- Use shadcn/ui components for all UI elements (buttons, cards, badges, dialogs, sheets, tables, inputs, selects, skeletons)
- Use Tailwind CSS for layout and custom styling
- Write copy for restaurant owners, not developers
- Show empty states with helpful guidance
- Show error states with recovery options

### Installing shadcn/ui Components

When you need a UI component, install it with:

```bash
pnpm dlx shadcn@latest add [component-name]
```

Examples:
```bash
pnpm dlx shadcn@latest add button card badge dialog sheet input select table skeleton
```

**Do NOT install other component libraries.** Use only shadcn/ui and Tailwind CSS.

## Testing Strategy

- Write unit tests for pure business logic functions (selectors, calculators)
- Write integration tests for critical user flows
- Use E2E tests (Playwright) for the main owner workflow
- Focus on behavior, not implementation details
- Create test data factories for reusable fixtures
- Keep tests readable and maintainable

## Development Workflow

1. **Before implementing a feature:**
   - Inspect the actual `db.json` structure
   - Create Zod schemas for data validation
   - Define TypeScript types
   - Plan component hierarchy

2. **During implementation:**
   - Start with Server Components
   - Add "use client" only when needed
   - Extract business logic to `lib/`
   - Keep components focused and small
   - Use shadcn/ui components for UI elements

3. **After implementation:**
   - Run `pnpm typecheck`
   - Run `pnpm lint`
   - Run `pnpm test` (if tests exist)
   - Test manually in the browser
   - Verify error and loading states

4. **Code review checklist:**
   - Is the business logic separated from UI?
   - Are API calls in the right place?
   - Are types strict and accurate?
   - Are edge cases handled?
   - Are loading/error states present?
   - Is the code readable and maintainable?

## Common Patterns

### Fetching data in Server Components
```tsx
// src/app/owner/page.tsx
import { getRestaurantById } from '@/shared/api/restaurants'
import { getBookingsByRestaurantId } from '@/shared/api/bookings'

export default async function OwnerDashboardPage() {
  const restaurant = await getRestaurantById(process.env.NEXT_PUBLIC_RESTAURANT_ID!)
  const bookings = await getBookingsByRestaurantId(restaurant.id)
  
  return (
    <div>
      <RestaurantHeader restaurant={restaurant} />
      <BookingList bookings={bookings} />
    </div>
  )
}
```

### Creating API functions
```tsx
// src/shared/api/bookings.ts
import { z } from 'zod'
import { BookingSchema } from '@/features/bookings/schemas'

const API_URL = process.env.NEXT_PUBLIC_API_URL

export async function getBookingsByRestaurantId(restaurantId: string) {
  const response = await fetch(`${API_URL}/bookings?restaurantId=${restaurantId}`)
  
  if (!response.ok) {
    throw new Error('Failed to fetch bookings')
  }
  
  const data = await response.json()
  
  // Validate with Zod
  return z.array(BookingSchema).parse(data)
}
```

### Creating selector functions
```tsx
// src/features/insights/lib/selectors.ts
import { Booking } from '@/features/bookings/types'

export function getTotalCovers(bookings: Booking[]): number {
  return bookings.reduce((sum, booking) => sum + (booking.partySize ?? 0), 0)
}

export function getCancellationRate(bookings: Booking[]): number {
  if (bookings.length === 0) return 0
  const cancelled = bookings.filter(b => b.status === 'cancelled').length
  return (cancelled / bookings.length) * 100
}
```

## References

For detailed guidelines, see:
- Architecture: `.github/instructions/architecture.instructions.md`
- Next.js patterns: `.github/instructions/nextjs.instructions.md`
- UI/UX: `.github/instructions/ui.instructions.md`
- Testing: `.github/instructions/testing.instructions.md`

For task-specific prompts, see:
- Implementing features: `.github/prompts/implement-feature.prompt.md`
- Code review: `.github/prompts/review-code.prompt.md`
- Refactoring: `.github/prompts/refactor.prompt.md`
- Documentation: `.github/prompts/write-approach-doc.prompt.md`
