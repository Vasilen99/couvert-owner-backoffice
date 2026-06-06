# Architecture Instructions

## Overview

This project follows a **feature-sliced architecture** adapted for the Couvert Owner Back Office. The structure prioritizes feature isolation, clear boundaries, and maintainable code.

## Directory Structure

```
src/
  app/                      # Next.js App Router pages and layouts
    owner/
      page.tsx              # Owner dashboard page
      loading.tsx           # Loading state
      error.tsx             # Error boundary
      layout.tsx            # Owner-specific layout (optional)

  features/                 # Feature modules (vertical slices)
    bookings/
      components/           # Booking-specific UI components
        booking-list.tsx
        booking-card.tsx
        booking-filters.tsx
        booking-detail-drawer.tsx
        status-badge.tsx
      actions/              # Server actions (if using mutations)
        update-booking-status.ts
      lib/                  # Pure business logic
        selectors.ts        # Data selection and filtering functions
        calculators.ts      # Metric calculations
      schemas/              # Zod validation schemas
        booking.schema.ts
      types.ts              # TypeScript types and interfaces

    reviews/
      components/
        review-list.tsx
        review-card.tsx
        review-reply-form.tsx
        review-metrics.tsx
      actions/
        submit-review-reply.ts
      lib/
        selectors.ts
        calculators.ts
      schemas/
        review.schema.ts
      types.ts

    insights/
      components/
        kpi-card.tsx
        kpi-grid.tsx
        trend-chart.tsx
      lib/
        metrics.ts          # All KPI calculation functions
      types.ts

  entities/                 # Domain models (shared across features)
    restaurant/
      schemas/
        restaurant.schema.ts
      types.ts
    diner/
      schemas/
        diner.schema.ts
      types.ts

  shared/                   # Shared utilities (horizontal slices)
    api/
      client.ts             # Base fetch configuration
      restaurants.ts        # Restaurant API calls
      bookings.ts           # Booking API calls
      reviews.ts            # Review API calls
      diners.ts             # Diner API calls
    components/
      ui/                   # Generic UI components
        button.tsx
        card.tsx
        badge.tsx
        skeleton.tsx
        dialog.tsx
        drawer.tsx
        empty-state.tsx
        error-state.tsx
    lib/
      utils.ts              # Generic utilities (cn, formatters, etc.)
      date.ts               # Date utilities
      format.ts             # Formatting utilities
```

## Layer Rules

### 1. App Layer (`app/`)

**Purpose:** Define routes, layouts, and orchestrate features.

**Rules:**
- Contains only route files: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`
- Fetches data using Server Components
- Composes feature components
- Handles routing concerns
- No business logic here

**Example:**
```tsx
// app/owner/page.tsx
import { getRestaurant } from '@/shared/api/restaurants'
import { getBookings } from '@/shared/api/bookings'
import { getReviews } from '@/shared/api/reviews'
import { KPIGrid } from '@/features/insights/components/kpi-grid'
import { BookingList } from '@/features/bookings/components/booking-list'

export default async function OwnerDashboardPage() {
  const restaurantId = process.env.NEXT_PUBLIC_RESTAURANT_ID!
  
  const [restaurant, bookings, reviews] = await Promise.all([
    getRestaurant(restaurantId),
    getBookings(restaurantId),
    getReviews(restaurantId)
  ])
  
  return (
    <div className="space-y-6">
      <RestaurantHeader restaurant={restaurant} />
      <KPIGrid bookings={bookings} reviews={reviews} />
      <BookingList bookings={bookings} />
    </div>
  )
}
```

### 2. Features Layer (`features/`)

**Purpose:** Self-contained feature modules with their own components, logic, and types.

**Rules:**
- Each feature is independent
- Features can import from `entities` and `shared`
- Features should NOT import from other features
- Keep business logic in `lib/`, not in components
- Use Zod schemas for data validation

**Structure:**
- `components/` - UI components specific to this feature
- `actions/` - Server actions for mutations (optional)
- `lib/` - Pure functions (selectors, calculators, transformers)
- `schemas/` - Zod schemas for runtime validation
- `types.ts` - TypeScript interfaces and types

**Example:**
```tsx
// features/bookings/lib/selectors.ts
import { Booking } from '../types'

export function getBookingsByStatus(bookings: Booking[], status: string): Booking[] {
  return bookings.filter(b => b.status === status)
}

export function getUpcomingBookings(bookings: Booking[]): Booking[] {
  const now = new Date()
  return bookings.filter(b => new Date(b.dateTime) > now && b.status !== 'cancelled')
}

export function searchBookings(bookings: Booking[], query: string): Booking[] {
  const lowerQuery = query.toLowerCase()
  return bookings.filter(b => 
    b.dinerName?.toLowerCase().includes(lowerQuery) ||
    b.email?.toLowerCase().includes(lowerQuery) ||
    b.phone?.includes(query)
  )
}
```

### 3. Entities Layer (`entities/`)

**Purpose:** Domain models shared across multiple features.

**Rules:**
- Define core domain objects (Restaurant, Diner)
- Contains schemas and types only
- No business logic or components here
- Can be imported by features

**Example:**
```tsx
// entities/restaurant/schemas/restaurant.schema.ts
import { z } from 'zod'

export const RestaurantSchema = z.object({
  id: z.string(),
  name: z.string(),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  description: z.string().optional(),
  logoUrl: z.string().url().optional(),
  cuisineType: z.string().optional(),
})

// entities/restaurant/types.ts
import { z } from 'zod'
import { RestaurantSchema } from './schemas/restaurant.schema'

export type Restaurant = z.infer<typeof RestaurantSchema>
```

### 4. Shared Layer (`shared/`)

**Purpose:** Reusable utilities, components, and API client.

**Rules:**
- Contains truly generic code used across features
- No feature-specific logic
- Can be imported by any layer
- Keep it minimal - don't over-abstract

**Subfolders:**
- `api/` - All API communication
- `components/` - Generic UI components (buttons, cards, etc.)
- `lib/` - Generic utilities (formatting, date handling, etc.)

## Data Flow

### 1. API Layer → Validation → Features

```
[json-server API]
      ↓
[shared/api/bookings.ts] - Fetch and validate with Zod
      ↓
[features/bookings/types.ts] - Type-safe data
      ↓
[features/bookings/lib/selectors.ts] - Transform and filter
      ↓
[features/bookings/components/] - Render UI
```

### 2. Example End-to-End Flow

```tsx
// 1. API call with validation (shared/api/bookings.ts)
import { BookingSchema } from '@/features/bookings/schemas/booking.schema'

export async function getBookings(restaurantId: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/bookings?restaurantId=${restaurantId}`
  )
  if (!response.ok) throw new Error('Failed to fetch bookings')
  const data = await response.json()
  return z.array(BookingSchema).parse(data) // Validate!
}

// 2. Data fetching in app layer (app/owner/page.tsx)
const bookings = await getBookings('rst_1')

// 3. Business logic in feature lib (features/bookings/lib/selectors.ts)
const upcomingBookings = getUpcomingBookings(bookings)
const totalCovers = getTotalCovers(bookings)

// 4. Render in feature components (features/bookings/components/booking-list.tsx)
<BookingList bookings={upcomingBookings} />
```

## Import Rules

### Allowed Imports

```tsx
// ✅ Features can import from entities and shared
import { Restaurant } from '@/entities/restaurant/types'
import { formatDate } from '@/shared/lib/date'
import { Button } from '@/shared/components/ui/button'

// ✅ App can import from features, entities, and shared
import { BookingList } from '@/features/bookings/components/booking-list'
import { Restaurant } from '@/entities/restaurant/types'
import { getBookings } from '@/shared/api/bookings'

// ✅ Shared has no dependencies (only third-party)
import { clsx } from 'clsx'
import { format } from 'date-fns'
```

### Forbidden Imports

```tsx
// ❌ Features CANNOT import from other features
import { ReviewCard } from '@/features/reviews/components/review-card' // NO!

// ❌ Features CANNOT import from app
import { OwnerPage } from '@/app/owner/page' // NO!

// ❌ Entities CANNOT import from features
import { BookingCard } from '@/features/bookings/components/booking-card' // NO!

// ❌ Shared CANNOT import from features or entities
import { Booking } from '@/features/bookings/types' // NO!
```

## Component Patterns

### Server Components (Default)

Use for data fetching and static rendering:

```tsx
// features/bookings/components/booking-list.tsx
import { Booking } from '../types'
import { BookingCard } from './booking-card'

interface BookingListProps {
  bookings: Booking[]
}

export function BookingList({ bookings }: BookingListProps) {
  if (bookings.length === 0) {
    return <EmptyState message="No bookings found" />
  }

  return (
    <div className="space-y-4">
      {bookings.map(booking => (
        <BookingCard key={booking.id} booking={booking} />
      ))}
    </div>
  )
}
```

### Client Components (Interactive)

Use only when needed for interactivity:

```tsx
// features/bookings/components/booking-filters.tsx
"use client"

import { useState } from 'react'

interface BookingFiltersProps {
  onFilterChange: (filters: BookingFilters) => void
}

export function BookingFilters({ onFilterChange }: BookingFiltersProps) {
  const [status, setStatus] = useState<string>('')
  const [date, setDate] = useState<Date>()
  
  // Handle filter changes...
  
  return (
    <div>
      {/* Filter UI */}
    </div>
  )
}
```

## Business Logic Patterns

### Pure Selector Functions

Keep business logic pure and testable:

```tsx
// features/insights/lib/metrics.ts
import { Booking } from '@/features/bookings/types'

export function getTotalBookings(bookings: Booking[]): number {
  return bookings.length
}

export function getTotalCovers(bookings: Booking[]): number {
  return bookings.reduce((sum, booking) => sum + (booking.partySize ?? 0), 0)
}

export function getCancellationRate(bookings: Booking[]): number {
  if (bookings.length === 0) return 0
  const cancelled = bookings.filter(b => b.status === 'cancelled').length
  return (cancelled / bookings.length) * 100
}

export function getAveragePartySize(bookings: Booking[]): number {
  if (bookings.length === 0) return 0
  const totalCovers = getTotalCovers(bookings)
  return totalCovers / bookings.length
}
```

**Benefits:**
- Easy to test (no mocks needed)
- Reusable across components
- No side effects
- Clear input/output contracts

## Validation Strategy

### Runtime Validation with Zod

Always validate external data:

```tsx
// features/bookings/schemas/booking.schema.ts
import { z } from 'zod'

export const BookingSchema = z.object({
  id: z.string(),
  restaurantId: z.string(),
  dinerId: z.string().optional(),
  dinerName: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  partySize: z.number().int().positive(),
  dateTime: z.string().datetime(),
  status: z.enum(['pending', 'confirmed', 'seated', 'completed', 'cancelled', 'no-show']),
  specialRequests: z.string().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
})
```

### Type Inference

Derive TypeScript types from Zod schemas:

```tsx
// features/bookings/types.ts
import { z } from 'zod'
import { BookingSchema } from './schemas/booking.schema'

export type Booking = z.infer<typeof BookingSchema>

// Additional types not from schema
export interface BookingFilters {
  status?: string
  startDate?: Date
  endDate?: Date
  searchQuery?: string
}
```

## Error Handling

### API Errors

```tsx
// shared/api/bookings.ts
export async function getBookings(restaurantId: string): Promise<Booking[]> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/bookings?restaurantId=${restaurantId}`,
      { cache: 'no-store' }
    )
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Failed to fetch bookings`)
    }
    
    const data = await response.json()
    
    // Validate with Zod
    return z.array(BookingSchema).parse(data)
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Invalid booking data:', error.errors)
      throw new Error('Invalid data format received from API')
    }
    throw error
  }
}
```

### Component Errors

Use error boundaries at the route level:

```tsx
// app/owner/error.tsx
"use client"

export default function OwnerError({ error, reset }: ErrorProps) {
  return (
    <div>
      <h2>Something went wrong</h2>
      <button onClick={reset}>Try again</button>
    </div>
  )
}
```

## Testing Strategy

### Unit Tests for Pure Functions

```tsx
// features/insights/lib/metrics.test.ts
import { describe, it, expect } from 'vitest'
import { getTotalCovers, getCancellationRate } from './metrics'

describe('getTotalCovers', () => {
  it('sums party sizes correctly', () => {
    const bookings = [
      { partySize: 2, ... },
      { partySize: 4, ... },
      { partySize: 3, ... }
    ]
    expect(getTotalCovers(bookings)).toBe(9)
  })
  
  it('handles empty array', () => {
    expect(getTotalCovers([])).toBe(0)
  })
})
```

**Note:** Before running tests, ensure you have added the test scripts to `package.json`:
```json
{
  "scripts": {
    "test": "vitest",
    "test:watch": "vitest --watch",
    "test:coverage": "vitest --coverage"
  }
}
```

### Integration Tests for Components

Focus on behavior, not implementation:

```tsx
// features/bookings/components/booking-list.test.tsx
import { render, screen } from '@testing-library/react'
import { BookingList } from './booking-list'

describe('BookingList', () => {
  it('renders empty state when no bookings', () => {
    render(<BookingList bookings={[]} />)
    expect(screen.getByText(/no bookings/i)).toBeInTheDocument()
  })
  
  it('renders all bookings', () => {
    const bookings = [/* test data */]
    render(<BookingList bookings={bookings} />)
    expect(screen.getAllByTestId('booking-card')).toHaveLength(bookings.length)
  })
})
```

## Summary

- **App layer**: Routes and composition only
- **Features layer**: Self-contained feature modules
- **Entities layer**: Shared domain models
- **Shared layer**: Generic utilities
- **No circular dependencies**: Features don't import from each other
- **Pure business logic**: Keep calculations in `lib/` folders
- **Validate at boundaries**: Use Zod for external data
- **Server first**: Use Server Components by default
- **Test pure functions**: Focus on business logic testing
