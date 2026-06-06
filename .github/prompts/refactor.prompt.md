# Prompt: Refactor Code

Use this prompt when you need to refactor existing code to improve quality, maintainability, or performance.

## Instructions for Copilot

I need you to refactor the following code:

**File(s) to refactor:** [List file paths or specify "current file"]

**Refactoring goal:**
- [ ] Improve readability
- [ ] Extract business logic from components
- [ ] Separate Server and Client Components properly
- [ ] Improve type safety
- [ ] Reduce code duplication
- [ ] Improve performance
- [ ] Simplify complex logic
- [ ] Better error handling
- [ ] Align with project architecture
- [ ] Other: [specify]

## Refactoring Principles

### 1. Understand Before Refactoring

Before making changes:
- ✅ Read and understand the current code
- ✅ Identify what the code does
- ✅ Understand the business requirements
- ✅ Check if there are tests (don't break them)
- ✅ Identify dependencies

### 2. Make Small, Incremental Changes

- ✅ Refactor in small steps
- ✅ Test after each step
- ✅ Commit working changes
- ✅ Don't change behavior and structure at the same time

### 3. Follow Project Architecture

Apply these patterns:

**Business Logic Extraction:**
```tsx
// ❌ Before: Logic in component
"use client"
export function BookingList({ bookings }) {
  const confirmed = bookings.filter(b => b.status === 'confirmed')
  const totalCovers = confirmed.reduce((sum, b) => sum + b.partySize, 0)
  const avgSize = totalCovers / confirmed.length
  
  return <div>{/* render */}</div>
}

// ✅ After: Logic in lib/, component stays thin
// features/bookings/lib/selectors.ts
export function getConfirmedBookings(bookings: Booking[]) {
  return bookings.filter(b => b.status === 'confirmed')
}

// features/bookings/lib/calculators.ts
export function getTotalCovers(bookings: Booking[]) {
  return bookings.reduce((sum, b) => sum + (b.partySize ?? 0), 0)
}

export function getAveragePartySize(bookings: Booking[]) {
  if (bookings.length === 0) return 0
  return getTotalCovers(bookings) / bookings.length
}

// Component becomes thin
export function BookingList({ bookings }) {
  const confirmed = getConfirmedBookings(bookings)
  const totalCovers = getTotalCovers(confirmed)
  const avgSize = getAveragePartySize(confirmed)
  
  return <div>{/* render */}</div>
}
```

**Server/Client Component Separation:**
```tsx
// ❌ Before: Everything is a Client Component
"use client"
export function DashboardPage() {
  const [bookings, setBookings] = useState([])
  
  useEffect(() => {
    fetch('/api/bookings').then(r => r.json()).then(setBookings)
  }, [])
  
  return (
    <div>
      <BookingList bookings={bookings} />
      <BookingFilters onFilter={handleFilter} />
    </div>
  )
}

// ✅ After: Server Component for data, Client for interactivity
// app/owner/page.tsx (Server Component)
import { getBookings } from '@/shared/api/bookings'
import { BookingList } from '@/features/bookings/components/booking-list'
import { BookingFilters } from '@/features/bookings/components/booking-filters'

export default async function DashboardPage() {
  const bookings = await getBookings()
  
  return (
    <div>
      <BookingFilters /> {/* Client Component */}
      <BookingList bookings={bookings} /> {/* Server Component */}
    </div>
  )
}
```

**Type Safety Improvement:**
```tsx
// ❌ Before: Weak typing
function processBooking(booking: any) {
  return {
    guest: booking.name,
    size: booking.size,
    time: booking.time
  }
}

// ✅ After: Strong typing with Zod validation
import { z } from 'zod'
import { BookingSchema } from './schemas/booking.schema'

type Booking = z.infer<typeof BookingSchema>

interface ProcessedBooking {
  guest: string
  size: number
  time: string
}

function processBooking(booking: Booking): ProcessedBooking {
  return {
    guest: booking.dinerName ?? 'Unknown',
    size: booking.partySize,
    time: booking.dateTime
  }
}
```

## Common Refactoring Patterns

### Pattern 1: Extract Function

When a function is doing too much:

```tsx
// ❌ Before: Too much in one function
function BookingCard({ booking }) {
  const date = new Date(booking.dateTime)
  const formattedDate = `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`
  const formattedTime = `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`
  const statusColor = booking.status === 'confirmed' ? 'blue' : booking.status === 'cancelled' ? 'red' : 'gray'
  
  return (
    <div className={`border-${statusColor}-500`}>
      {formattedDate} at {formattedTime}
    </div>
  )
}

// ✅ After: Extracted to utility functions
import { formatBookingDate, formatBookingTime } from '@/shared/lib/date'
import { getStatusColor } from '@/features/bookings/lib/ui-utils'

function BookingCard({ booking }) {
  return (
    <div className={`border-${getStatusColor(booking.status)}-500`}>
      {formatBookingDate(booking.dateTime)} at {formatBookingTime(booking.dateTime)}
    </div>
  )
}
```

### Pattern 2: Replace Magic Values

```tsx
// ❌ Before: Magic numbers and strings
if (booking.status === 'confirmed' || booking.status === 'seated') {
  // ...
}

const rate = (cancelled / total) * 100

// ✅ After: Named constants
const ACTIVE_STATUSES = ['confirmed', 'seated'] as const
const PERCENTAGE_MULTIPLIER = 100

if (ACTIVE_STATUSES.includes(booking.status)) {
  // ...
}

const rate = (cancelled / total) * PERCENTAGE_MULTIPLIER
```

### Pattern 3: Simplify Conditionals

```tsx
// ❌ Before: Complex nested conditionals
function getBookingMessage(booking) {
  if (booking.status === 'confirmed') {
    if (booking.partySize > 6) {
      return 'Large party confirmed'
    } else {
      return 'Booking confirmed'
    }
  } else if (booking.status === 'pending') {
    return 'Awaiting confirmation'
  } else if (booking.status === 'cancelled') {
    return 'Booking cancelled'
  } else {
    return 'Unknown status'
  }
}

// ✅ After: Early returns and guard clauses
function getBookingMessage(booking: Booking): string {
  if (booking.status === 'cancelled') {
    return 'Booking cancelled'
  }
  
  if (booking.status === 'pending') {
    return 'Awaiting confirmation'
  }
  
  if (booking.status === 'confirmed') {
    return booking.partySize > 6 ? 'Large party confirmed' : 'Booking confirmed'
  }
  
  return 'Unknown status'
}
```

### Pattern 4: Remove Duplication

```tsx
// ❌ Before: Duplicated code
function getConfirmedBookings(bookings) {
  return bookings.filter(b => b.status === 'confirmed')
}

function getPendingBookings(bookings) {
  return bookings.filter(b => b.status === 'pending')
}

function getCancelledBookings(bookings) {
  return bookings.filter(b => b.status === 'cancelled')
}

// ✅ After: Generic function
function getBookingsByStatus(bookings: Booking[], status: BookingStatus): Booking[] {
  return bookings.filter(b => b.status === status)
}

// Or use partial application
const getConfirmedBookings = (bookings: Booking[]) => 
  getBookingsByStatus(bookings, 'confirmed')
```

### Pattern 5: Improve Error Handling

```tsx
// ❌ Before: Silent failures
async function getBookings() {
  try {
    const response = await fetch('/api/bookings')
    return response.json()
  } catch (error) {
    return []
  }
}

// ✅ After: Proper error handling
async function getBookings(): Promise<Booking[]> {
  try {
    const response = await fetch(`${API_URL}/bookings`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Failed to fetch bookings`)
    }
    
    const data = await response.json()
    return z.array(BookingSchema).parse(data)
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Invalid booking data:', error.errors)
      throw new Error('Invalid data format received from API')
    }
    
    console.error('Failed to fetch bookings:', error)
    throw error
  }
}
```

### Pattern 6: Component Decomposition

```tsx
// ❌ Before: One large component
function BookingCard({ booking }) {
  return (
    <div className="card">
      <div className="header">
        <h3>{booking.dinerName}</h3>
        <span className={`badge badge-${booking.status}`}>{booking.status}</span>
      </div>
      <div className="details">
        <div className="date">{formatDate(booking.dateTime)}</div>
        <div className="time">{formatTime(booking.dateTime)}</div>
        <div className="party">Party of {booking.partySize}</div>
      </div>
      {booking.specialRequests && (
        <div className="requests">{booking.specialRequests}</div>
      )}
      <div className="actions">
        <button onClick={handleConfirm}>Confirm</button>
        <button onClick={handleCancel}>Cancel</button>
      </div>
    </div>
  )
}

// ✅ After: Decomposed into smaller components
function BookingCard({ booking }) {
  return (
    <Card>
      <BookingCardHeader booking={booking} />
      <BookingCardDetails booking={booking} />
      {booking.specialRequests && (
        <BookingCardRequests requests={booking.specialRequests} />
      )}
      <BookingCardActions booking={booking} />
    </Card>
  )
}

function BookingCardHeader({ booking }: { booking: Booking }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="font-semibold">{booking.dinerName}</h3>
      <StatusBadge status={booking.status} />
    </div>
  )
}
```

## Refactoring Checklist

Before refactoring:
- [ ] Read and understand the current code
- [ ] Identify the goal of refactoring
- [ ] Check if tests exist
- [ ] Create tests if missing

During refactoring:
- [ ] Make small, incremental changes
- [ ] Test after each change
- [ ] Keep git commits small and focused
- [ ] Don't change behavior

After refactoring:
- [ ] Run `pnpm typecheck`
- [ ] Run `pnpm lint`
- [ ] Run `pnpm test`
- [ ] Manual testing in browser
- [ ] Code review (use review-code.prompt.md)

## Refactoring Request Format

**What to refactor:**
```tsx
// Paste code or specify file path
```

**Why it needs refactoring:**
- Current issues
- What you want to improve

**Constraints:**
- Don't change behavior
- Keep backward compatibility
- Must pass existing tests

## Example Refactoring Request

I need to refactor `src/features/bookings/components/booking-list.tsx`:

**Issues:**
1. Business logic mixed with UI code
2. Component is doing too much
3. Hard to test
4. Type safety could be improved

**Goals:**
1. Extract business logic to `lib/selectors.ts`
2. Break down into smaller components
3. Add proper TypeScript types
4. Make testable

Please refactor following the patterns above.

## Start Refactoring

Now please refactor the specified code according to the patterns and principles above. Show me:

1. What issues you identified
2. What refactoring patterns you'll apply
3. The step-by-step refactoring plan
4. The refactored code

Then verify that:
- Types are correct
- Tests still pass
- Behavior is unchanged
- Code is more maintainable
