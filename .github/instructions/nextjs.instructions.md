# Next.js Specific Instructions

## App Router Architecture

This project uses Next.js App Router (not Pages Router). Follow these conventions:

### File-Based Routing

```
app/
  layout.tsx          # Root layout
  page.tsx            # Root page (/)
  owner/
    layout.tsx        # Owner section layout (optional)
    page.tsx          # Owner dashboard (/owner)
    loading.tsx       # Loading UI for /owner
    error.tsx         # Error UI for /owner
```

### Server Components (Default)

All components in the `app` directory are Server Components by default.

**Benefits:**
- Fetch data directly in the component
- No JavaScript sent to the client
- Direct access to backend resources
- Better performance for static content

**Example:**
```tsx
// app/owner/page.tsx
import { getRestaurant } from '@/shared/api/restaurants'

export default async function OwnerPage() {
  const restaurant = await getRestaurant('rst_1')
  
  return (
    <div>
      <h1>{restaurant.name}</h1>
    </div>
  )
}
```

### Client Components

Use Client Components only when you need:
- Event listeners (`onClick`, `onChange`, etc.)
- React hooks (`useState`, `useEffect`, etc.)
- Browser APIs (`window`, `localStorage`, etc.)
- Interactive components (forms, modals, dropdowns)

**Example:**
```tsx
// features/bookings/components/booking-status-selector.tsx
"use client"

import { useState } from 'react'

interface BookingStatusSelectorProps {
  currentStatus: string
  onStatusChange: (status: string) => void
}

export function BookingStatusSelector({ 
  currentStatus, 
  onStatusChange 
}: BookingStatusSelectorProps) {
  const [status, setStatus] = useState(currentStatus)
  
  const handleChange = (newStatus: string) => {
    setStatus(newStatus)
    onStatusChange(newStatus)
  }
  
  return (
    <select value={status} onChange={(e) => handleChange(e.target.value)}>
      {/* options */}
    </select>
  )
}
```

### Composition Pattern

Keep Server Components at the top level and pass Client Components as needed:

```tsx
// app/owner/page.tsx (Server Component)
import { getBookings } from '@/shared/api/bookings'
import { BookingList } from '@/features/bookings/components/booking-list'
import { BookingFilters } from '@/features/bookings/components/booking-filters'

export default async function OwnerPage() {
  const bookings = await getBookings()
  
  return (
    <div>
      {/* Client Component for interactivity */}
      <BookingFilters />
      
      {/* Server Component renders with data */}
      <BookingList bookings={bookings} />
    </div>
  )
}
```

## Loading and Error States

### Loading UI

Create `loading.tsx` for automatic loading states:

```tsx
// app/owner/loading.tsx
import { Skeleton } from '@/shared/components/skeleton'

export default function OwnerLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-32 w-full" />
      <div className="grid grid-cols-3 gap-4">
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
      </div>
    </div>
  )
}
```

### Error UI

Create `error.tsx` for error boundaries:

```tsx
// app/owner/error.tsx
"use client"

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function OwnerError({ error, reset }: ErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
      <p className="text-gray-600 mb-4">{error.message}</p>
      <button 
        onClick={reset}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Try again
      </button>
    </div>
  )
}
```

## Data Fetching Patterns

### Fetch in Server Components

```tsx
// Recommended: Fetch in Server Components
export default async function BookingsPage() {
  const bookings = await getBookings()
  return <BookingList bookings={bookings} />
}
```

### Parallel Data Fetching

```tsx
// Fetch multiple resources in parallel
export default async function DashboardPage() {
  const [restaurant, bookings, reviews] = await Promise.all([
    getRestaurant('rst_1'),
    getBookings(),
    getReviews()
  ])
  
  return (
    <div>
      <RestaurantHeader restaurant={restaurant} />
      <KPICards bookings={bookings} reviews={reviews} />
    </div>
  )
}
```

### Caching Strategy

Next.js automatically caches `fetch` requests. For json-server in development:

```tsx
// Disable caching for development
export async function getBookings() {
  const response = await fetch(`${API_URL}/bookings`, {
    cache: 'no-store' // or { next: { revalidate: 0 } }
  })
  return response.json()
}
```

## Server Actions (Optional)

Use Server Actions for mutations if needed:

```tsx
// features/bookings/actions/update-booking-status.ts
"use server"

import { revalidatePath } from 'next/cache'

export async function updateBookingStatus(bookingId: string, status: string) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings/${bookingId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  })
  
  if (!response.ok) {
    throw new Error('Failed to update booking status')
  }
  
  // Revalidate the page to show updated data
  revalidatePath('/owner')
  
  return response.json()
}
```

Use in Client Component:

```tsx
"use client"

import { updateBookingStatus } from '@/features/bookings/actions/update-booking-status'
import { useTransition } from 'react'

export function StatusButton({ bookingId }: { bookingId: string }) {
  const [isPending, startTransition] = useTransition()
  
  const handleClick = () => {
    startTransition(async () => {
      await updateBookingStatus(bookingId, 'confirmed')
    })
  }
  
  return (
    <button onClick={handleClick} disabled={isPending}>
      {isPending ? 'Updating...' : 'Confirm'}
    </button>
  )
}
```

## Metadata

Add metadata for SEO:

```tsx
// app/owner/page.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Owner Dashboard - Couvert',
  description: 'Manage your restaurant bookings and insights'
}

export default function OwnerPage() {
  // ...
}
```

## Environment Variables

Access environment variables correctly:

```tsx
// Server Components and Server Actions
const apiUrl = process.env.NEXT_PUBLIC_API_URL

// Client Components (must be prefixed with NEXT_PUBLIC_)
const apiUrl = process.env.NEXT_PUBLIC_API_URL
```

## Image Optimization

Use Next.js Image component for optimized images:

```tsx
import Image from 'next/image'

export function RestaurantHeader({ restaurant }) {
  return (
    <div>
      <Image
        src={restaurant.logoUrl}
        alt={restaurant.name}
        width={200}
        height={200}
        priority
      />
    </div>
  )
}
```

## Route Handlers (API Routes)

For this project, we use json-server, so avoid creating API routes unless needed for specific transformations:

```tsx
// app/api/bookings/route.ts (only if needed)
export async function GET(request: Request) {
  const bookings = await fetch('http://localhost:4000/bookings')
  return Response.json(await bookings.json())
}
```

**Prefer direct fetch from Server Components instead.**

## Common Pitfalls to Avoid

❌ **Don't use "use client" unnecessarily**
```tsx
// Bad: Marking Server Component as client
"use client"
export default async function Page() {
  const data = await fetch('/api/data')
  return <div>{data}</div>
}
```

✅ **Keep it as Server Component**
```tsx
// Good: Server Component for data fetching
export default async function Page() {
  const data = await fetch('/api/data')
  return <div>{data}</div>
}
```

❌ **Don't fetch in Client Components**
```tsx
// Bad: Fetching in Client Component
"use client"
export function BookingList() {
  const [data, setData] = useState([])
  useEffect(() => {
    fetch('/api/bookings').then(r => r.json()).then(setData)
  }, [])
  return <div>{data.map(...)}</div>
}
```

✅ **Fetch in Server Component, pass to Client Component**
```tsx
// Good: Fetch in Server Component
export default async function Page() {
  const bookings = await getBookings()
  return <BookingList bookings={bookings} />
}

// Client Component receives data as props
"use client"
export function BookingList({ bookings }) {
  return <div>{bookings.map(...)}</div>
}
```

❌ **Don't import Server Components in Client Components**
```tsx
// Bad
"use client"
import { ServerComponent } from './server-component'

export function ClientComponent() {
  return <ServerComponent /> // This won't work
}
```

✅ **Compose Server and Client Components properly**
```tsx
// Good: Pass Server Component as children
export default function ServerPage() {
  return (
    <ClientWrapper>
      <ServerComponent />
    </ClientWrapper>
  )
}

"use client"
export function ClientWrapper({ children }) {
  return <div>{children}</div>
}
```

## Summary

- Default to Server Components
- Add "use client" only when needed for interactivity
- Fetch data in Server Components
- Use loading.tsx and error.tsx for better UX
- Use Server Actions for mutations (optional)
- Keep Client Components focused on interactivity
- Compose Server and Client Components properly
