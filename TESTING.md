# Testing Guide

## Overview

This project uses **Vitest** for unit testing business logic. Tests focus on critical functionality without over-testing implementation details.

## Test Structure

```
src/
  test/
    setup.ts              # Test configuration
    fixtures/
      bookings.ts         # Mock booking data
      reviews.ts          # Mock review data
  features/
    bookings/lib/
      booking-selectors.test.ts    # Booking business logic tests
    reviews/lib/
      review-selectors.test.ts     # Review business logic tests
    insights/lib/
      chart-data-selectors.test.ts # Analytics/chart data tests
```

## Running Tests

```bash
# Run all tests once
pnpm test

# Run tests in watch mode (re-runs on file changes)
pnpm test:watch

# Run tests with UI
pnpm test:ui
```

## What's Tested

### 1. Booking Selectors (`booking-selectors.test.ts`)
- **Total bookings count** - Ensures accurate booking counts
- **Total covers calculation** - Sums party sizes correctly
- **Status filtering** - Filters by pending, confirmed, completed, cancelled
- **Date filtering** - Today's bookings, upcoming bookings
- **Edge cases** - Empty arrays, null values

### 2. Review Selectors (`review-selectors.test.ts`)
- **Average rating calculation** - Correct rating averages
- **Recommendation rate** - Percentage of customers who recommend
- **Total reviews count** - Accurate review counts
- **Edge cases** - Empty reviews, single review, all positive/negative

### 3. Chart Data Selectors (`chart-data-selectors.test.ts`)
- **Status distribution** - Groups bookings by status with colors
- **Channel distribution** - Groups bookings by source, sorted
- **Party size distribution** - Groups by party size, sorted
- **Day of week distribution** - 7 days with booking counts
- **Average covers metrics** - Per booking, per day, per week calculations

## Test Philosophy

✅ **DO Test:**
- Pure business logic functions
- Data transformations and calculations
- Edge cases (empty, null, invalid data)
- Critical user workflows

❌ **DON'T Test:**
- UI components (unless critical user interaction)
- API calls (use fixtures/mocks)
- Third-party library behavior
- Implementation details

## Test Fixtures

Reusable mock data in `src/test/fixtures/`:

```typescript
import { mockBookings, mockPendingBooking } from '@/test/fixtures/bookings'
import { mockReviews, mockHighRatedReview } from '@/test/fixtures/reviews'
```

Fixtures include all required fields matching Zod schemas.

## Writing New Tests

1. **Create test file** next to the code being tested:
   ```
   my-selector.ts
   my-selector.test.ts
   ```

2. **Use descriptive test names:**
   ```typescript
   describe('MySelector', () => {
     it('should calculate total correctly', () => {
       // Test implementation
     })
   })
   ```

3. **Use fixtures** for consistent test data:
   ```typescript
   import { mockBookings } from '@/test/fixtures/bookings'
   
   it('should filter bookings', () => {
     const result = myFilter(mockBookings)
     expect(result).toHaveLength(2)
   })
   ```

4. **Test edge cases:**
   ```typescript
   it('should handle empty array', () => {
     expect(myFunction([])).toBe(0)
   })
   
   it('should handle null values', () => {
     const withNull = [{ ...mockBookings[0], value: null }]
     expect(myFunction(withNull)).toBeGreaterThanOrEqual(0)
   })
   ```

## Coverage

Run tests to see a summary. Focus on testing:
- **Business logic** in `lib/` directories
- **Selectors** and **calculators**
- **Data transformations**

Skip testing:
- React components (unless critical)
- Simple getters/setters
- Type definitions

## CI/CD Integration

Add to your CI pipeline:

```yaml
- name: Run tests
  run: pnpm test

- name: Type check
  run: pnpm typecheck

- name: Lint
  run: pnpm lint
```

## Debugging Tests

```bash
# Run specific test file
pnpm vitest src/features/bookings/lib/booking-selectors.test.ts

# Run tests matching pattern
pnpm vitest -t "should calculate total"

# Debug with console logs (they will show in output)
console.log('Debug:', myVariable)
```

## Current Test Results

```
✓ 32 tests passing
  ✓ 11 booking selector tests
  ✓  9 review selector tests
  ✓ 12 chart data selector tests
```

All critical business logic is covered!
