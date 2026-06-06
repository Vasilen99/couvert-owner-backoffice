# Testing Instructions

## Testing Philosophy

- **Test behavior, not implementation** - Focus on what the user sees and does
- **Test business logic thoroughly** - Pure functions should have comprehensive tests
- **Test critical paths** - Focus on features that matter most
- **Keep tests maintainable** - Tests should be easy to read and update
- **Avoid over-testing** - Don't test framework code or third-party libraries

## Testing Layers

### 1. Unit Tests (Pure Functions)

**What to test:**
- Selector functions (`features/*/lib/selectors.ts`)
- Calculator functions (`features/insights/lib/metrics.ts`)
- Utility functions (`shared/lib/*.ts`)
- Data transformations
- Business logic

**What NOT to test:**
- React components (use integration tests instead)
- API calls (use mocks)
- Framework code

**Example:**

```tsx
// features/insights/lib/metrics.test.ts
import { describe, it, expect } from 'vitest'
import { 
  getTotalCovers, 
  getCancellationRate,
  getAverageRating 
} from './metrics'
import { createMockBooking, createMockReview } from '@/test/factories'

describe('getTotalCovers', () => {
  it('calculates total covers from bookings', () => {
    const bookings = [
      createMockBooking({ partySize: 2 }),
      createMockBooking({ partySize: 4 }),
      createMockBooking({ partySize: 3 })
    ]
    
    expect(getTotalCovers(bookings)).toBe(9)
  })
  
  it('handles empty array', () => {
    expect(getTotalCovers([])).toBe(0)
  })
  
  it('handles bookings with null party size', () => {
    const bookings = [
      createMockBooking({ partySize: 2 }),
      createMockBooking({ partySize: null }),
      createMockBooking({ partySize: 4 })
    ]
    
    expect(getTotalCovers(bookings)).toBe(6)
  })
})

describe('getCancellationRate', () => {
  it('calculates percentage of cancelled bookings', () => {
    const bookings = [
      createMockBooking({ status: 'confirmed' }),
      createMockBooking({ status: 'cancelled' }),
      createMockBooking({ status: 'confirmed' }),
      createMockBooking({ status: 'cancelled' })
    ]
    
    expect(getCancellationRate(bookings)).toBe(50)
  })
  
  it('returns 0 for empty array', () => {
    expect(getCancellationRate([])).toBe(0)
  })
  
  it('returns 0 when no cancellations', () => {
    const bookings = [
      createMockBooking({ status: 'confirmed' }),
      createMockBooking({ status: 'completed' })
    ]
    
    expect(getCancellationRate(bookings)).toBe(0)
  })
})
```

### 2. Integration Tests (Components)

**What to test:**
- Component rendering with props
- User interactions
- State changes
- Edge cases (empty states, error states)

**What NOT to test:**
- CSS classes
- Implementation details (useState, useEffect internals)
- Exact HTML structure

**Example:**

```tsx
// features/bookings/components/booking-list.test.tsx
import { render, screen, within } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { BookingList } from './booking-list'
import { createMockBooking } from '@/test/factories'

describe('BookingList', () => {
  it('renders empty state when no bookings', () => {
    render(<BookingList bookings={[]} />)
    
    expect(screen.getByText(/no bookings/i)).toBeInTheDocument()
  })
  
  it('renders all bookings', () => {
    const bookings = [
      createMockBooking({ id: '1', dinerName: 'John Doe' }),
      createMockBooking({ id: '2', dinerName: 'Jane Smith' }),
      createMockBooking({ id: '3', dinerName: 'Bob Johnson' })
    ]
    
    render(<BookingList bookings={bookings} />)
    
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
    expect(screen.getByText('Bob Johnson')).toBeInTheDocument()
  })
  
  it('displays booking details correctly', () => {
    const booking = createMockBooking({
      dinerName: 'John Doe',
      partySize: 4,
      status: 'confirmed',
      dateTime: '2024-06-15T19:00:00Z'
    })
    
    render(<BookingList bookings={[booking]} />)
    
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText(/4 guests/i)).toBeInTheDocument()
    expect(screen.getByText(/confirmed/i)).toBeInTheDocument()
  })
  
  it('shows status badge with correct styling', () => {
    const booking = createMockBooking({ status: 'confirmed' })
    
    render(<BookingList bookings={[booking]} />)
    
    const badge = screen.getByText(/confirmed/i)
    expect(badge).toHaveClass('bg-blue-100', 'text-blue-800')
  })
})
```

### 3. Integration Tests (User Flows)

**What to test:**
- Multi-step user interactions
- Form submissions
- Filter and search functionality
- State management across components

**Example:**

```tsx
// features/bookings/components/booking-filters.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { BookingFilters } from './booking-filters'

describe('BookingFilters', () => {
  it('calls onFilterChange when status is selected', async () => {
    const onFilterChange = vi.fn()
    const user = userEvent.setup()
    
    render(<BookingFilters onFilterChange={onFilterChange} />)
    
    const statusSelect = screen.getByLabelText(/status/i)
    await user.selectOptions(statusSelect, 'confirmed')
    
    expect(onFilterChange).toHaveBeenCalledWith(
      expect.objectContaining({ status: 'confirmed' })
    )
  })
  
  it('calls onFilterChange when search input changes', async () => {
    const onFilterChange = vi.fn()
    const user = userEvent.setup()
    
    render(<BookingFilters onFilterChange={onFilterChange} />)
    
    const searchInput = screen.getByPlaceholderText(/search/i)
    await user.type(searchInput, 'John')
    
    await waitFor(() => {
      expect(onFilterChange).toHaveBeenCalledWith(
        expect.objectContaining({ searchQuery: 'John' })
      )
    })
  })
  
  it('clears all filters when clear button is clicked', async () => {
    const onFilterChange = vi.fn()
    const user = userEvent.setup()
    
    render(<BookingFilters onFilterChange={onFilterChange} />)
    
    // Apply some filters
    await user.selectOptions(screen.getByLabelText(/status/i), 'confirmed')
    await user.type(screen.getByPlaceholderText(/search/i), 'John')
    
    // Clear filters
    const clearButton = screen.getByRole('button', { name: /clear/i })
    await user.click(clearButton)
    
    expect(onFilterChange).toHaveBeenCalledWith({
      status: '',
      searchQuery: '',
      startDate: null,
      endDate: null
    })
  })
})
```

### 4. E2E Tests (Critical Flows)

**What to test:**
- Complete user journeys
- Real API interactions (with test database)
- Cross-page navigation
- Critical business flows

**Tools:** Playwright

**Example:**

```typescript
// e2e/owner-dashboard.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Owner Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/owner')
  })
  
  test('displays restaurant information', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Restaurant Name')
    await expect(page.getByText(/bookings today/i)).toBeVisible()
  })
  
  test('shows KPI cards with metrics', async ({ page }) => {
    // Wait for data to load
    await page.waitForSelector('[data-testid="kpi-card"]')
    
    const kpiCards = page.getByTestId('kpi-card')
    await expect(kpiCards).toHaveCount(3) // Or however many KPIs you have
    
    // Check specific KPIs exist
    await expect(page.getByText(/total bookings/i)).toBeVisible()
    await expect(page.getByText(/total covers/i)).toBeVisible()
    await expect(page.getByText(/average rating/i)).toBeVisible()
  })
  
  test('filters bookings by status', async ({ page }) => {
    // Select "Confirmed" status
    await page.getByLabel(/status/i).selectOption('confirmed')
    
    // Wait for filtered results
    await page.waitForTimeout(500)
    
    // Check that only confirmed bookings are shown
    const statusBadges = page.getByTestId('status-badge')
    const badgeTexts = await statusBadges.allTextContents()
    
    for (const text of badgeTexts) {
      expect(text.toLowerCase()).toContain('confirmed')
    }
  })
  
  test('opens booking detail drawer when booking is clicked', async ({ page }) => {
    // Click first booking
    const firstBooking = page.getByTestId('booking-card').first()
    await firstBooking.click()
    
    // Check drawer is open
    await expect(page.getByRole('dialog')).toBeVisible()
    await expect(page.getByText(/booking details/i)).toBeVisible()
    
    // Check guest information is displayed
    await expect(page.getByText(/guest information/i)).toBeVisible()
  })
  
  test('updates booking status', async ({ page }) => {
    // Open booking detail
    await page.getByTestId('booking-card').first().click()
    
    // Click update status button
    await page.getByRole('button', { name: /update status/i }).click()
    
    // Select new status
    await page.getByRole('button', { name: /confirmed/i }).click()
    
    // Wait for update
    await expect(page.getByText(/status updated/i)).toBeVisible()
    
    // Verify status badge changed
    await expect(page.getByTestId('status-badge').first()).toContainText('confirmed')
  })
})

test.describe('Review Management', () => {
  test('displays reviews with ratings', async ({ page }) => {
    await page.goto('/owner')
    
    // Scroll to reviews section
    await page.getByRole('heading', { name: /recent reviews/i }).scrollIntoViewIfNeeded()
    
    const reviewCards = page.getByTestId('review-card')
    await expect(reviewCards.first()).toBeVisible()
    
    // Check rating is displayed
    await expect(page.getByTestId('star-rating').first()).toBeVisible()
  })
  
  test('replies to a review', async ({ page }) => {
    await page.goto('/owner')
    
    // Find unanswered review
    const unansweredReview = page.getByTestId('review-card')
      .filter({ hasText: /no reply/i })
      .first()
    
    // Click reply button
    await unansweredReview.getByRole('button', { name: /reply/i }).click()
    
    // Type reply
    const replyInput = page.getByPlaceholder(/write your reply/i)
    await replyInput.fill('Thank you for your feedback!')
    
    // Submit reply
    await page.getByRole('button', { name: /send reply/i }).click()
    
    // Verify reply was submitted
    await expect(page.getByText(/reply sent/i)).toBeVisible()
  })
})
```

## Test Data Factories

Create reusable test data builders:

```tsx
// test/factories/booking.factory.ts
import { Booking } from '@/features/bookings/types'

export function createMockBooking(overrides?: Partial<Booking>): Booking {
  return {
    id: 'bk_123',
    restaurantId: 'rst_1',
    dinerId: 'dnr_123',
    dinerName: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    partySize: 2,
    dateTime: '2024-06-15T19:00:00Z',
    status: 'confirmed',
    specialRequests: null,
    createdAt: '2024-06-01T10:00:00Z',
    updatedAt: '2024-06-01T10:00:00Z',
    ...overrides
  }
}

export function createMockBookings(count: number): Booking[] {
  return Array.from({ length: count }, (_, i) => 
    createMockBooking({ 
      id: `bk_${i + 1}`,
      dinerName: `Guest ${i + 1}` 
    })
  )
}

// test/factories/review.factory.ts
import { Review } from '@/features/reviews/types'

export function createMockReview(overrides?: Partial<Review>): Review {
  return {
    id: 'rev_123',
    restaurantId: 'rst_1',
    dinerId: 'dnr_123',
    bookingId: 'bk_123',
    rating: 5,
    comment: 'Great experience!',
    recommended: true,
    reply: null,
    repliedAt: null,
    isReported: false,
    tags: ['food', 'service'],
    createdAt: '2024-06-15T20:00:00Z',
    ...overrides
  }
}
```

## Mocking API Calls

Mock API calls for integration tests:

```tsx
// test/mocks/api.ts
import { http, HttpResponse } from 'msw'
import { createMockBooking, createMockReview } from '../factories'

export const handlers = [
  http.get('http://localhost:4000/bookings', () => {
    return HttpResponse.json([
      createMockBooking({ id: '1' }),
      createMockBooking({ id: '2' }),
      createMockBooking({ id: '3' })
    ])
  }),
  
  http.get('http://localhost:4000/reviews', () => {
    return HttpResponse.json([
      createMockReview({ id: '1' }),
      createMockReview({ id: '2' })
    ])
  }),
  
  http.patch('http://localhost:4000/bookings/:id', async ({ params, request }) => {
    const { id } = params
    const body = await request.json()
    
    return HttpResponse.json({
      id,
      ...body,
      updatedAt: new Date().toISOString()
    })
  })
]

// test/setup.ts
import { setupServer } from 'msw/node'
import { handlers } from './mocks/api'

export const server = setupServer(...handlers)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
```

## Test Configuration

### Vitest Config

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'test/',
        '**/*.config.*',
        '**/*.d.ts',
        '**/types.ts'
      ]
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})
```

### Playwright Config

```typescript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
})
```

## Testing Checklist

Before committing:

- [ ] Unit tests pass for all business logic
- [ ] Integration tests cover critical components
- [ ] At least one E2E test for main user flow
- [ ] Test data factories are used instead of inline data
- [ ] Mocks are used for external dependencies
- [ ] Tests are readable and maintainable
- [ ] Edge cases are covered (empty, null, error states)
- [ ] No flaky tests (consistent pass/fail)

## Commands

```bash
# Run unit and integration tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Run E2E tests
pnpm test:e2e

# Run E2E tests in UI mode
pnpm test:e2e:ui
```

**Note:** These scripts need to be added to `package.json` if they don't exist yet. See the testing setup section.

## Common Pitfalls

❌ **Testing implementation details**
```tsx
// Bad: Testing state variable name
expect(component.state.isLoading).toBe(true)

// Good: Testing user-visible behavior
expect(screen.getByText(/loading/i)).toBeInTheDocument()
```

❌ **Over-mocking**
```tsx
// Bad: Mocking everything
vi.mock('./utils')
vi.mock('./api')
vi.mock('./hooks')

// Good: Only mock external dependencies
vi.mock('./api')
```

❌ **Testing framework code**
```tsx
// Bad: Testing Next.js routing
expect(router.push).toHaveBeenCalledWith('/owner')

// Good: Testing business outcome
expect(screen.getByText(/dashboard/i)).toBeInTheDocument()
```

❌ **Fragile selectors**
```tsx
// Bad: Depends on exact HTML structure
const element = container.querySelector('div > div > span')

// Good: Use semantic queries
const element = screen.getByRole('button', { name: /submit/i })
```

## Summary

- Focus on testing business logic (pure functions)
- Test user-visible behavior in components
- Use E2E tests for critical user journeys
- Create reusable test data factories
- Mock external dependencies
- Keep tests maintainable and readable
- Avoid testing implementation details
- Run tests before committing
