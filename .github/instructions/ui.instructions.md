# UI/UX Instructions

## Design Principles

1. **Clarity over cleverness** - Restaurant owners need to understand data quickly
2. **Action-oriented** - Make it easy to manage bookings and respond to reviews
3. **Business-focused** - Show metrics that matter to running a restaurant
4. **Responsive** - Work on desktop and tablet (mobile-friendly when possible)
5. **Professional** - Clean SaaS dashboard aesthetic

## Component System

This project uses **shadcn/ui** components built on Radix UI primitives.

### Installing shadcn/ui Components

When you need a component:

```bash
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add card
pnpm dlx shadcn@latest add badge
pnpm dlx shadcn@latest add dialog
pnpm dlx shadcn@latest add sheet
pnpm dlx shadcn@latest add input
pnpm dlx shadcn@latest add select
pnpm dlx shadcn@latest add skeleton
pnpm dlx shadcn@latest add table
```

Components will be added to `src/components/ui/` or `src/shared/components/ui/`.

### Do NOT Install Other Component Libraries

- ❌ Do not install Material-UI, Ant Design, Chakra UI, or other component libraries
- ✅ Use shadcn/ui for all UI components
- ✅ Use Tailwind CSS for layout and custom styling
- ✅ Extend shadcn/ui components if needed

## Visual Design

### Color Palette

Use a professional, trustworthy color scheme:

- **Primary**: Blue/Indigo for actions and emphasis
- **Success**: Green for positive metrics, confirmed statuses
- **Warning**: Amber/Yellow for pending states, alerts
- **Danger**: Red for cancellations, errors, critical actions
- **Neutral**: Gray scale for text and backgrounds

### Typography

- **Headings**: Clear hierarchy (h1, h2, h3)
- **Body text**: Readable size (16px base)
- **Labels**: Slightly smaller but still clear
- **Data/numbers**: Monospace or tabular numbers for alignment

### Spacing

- Use consistent spacing scale (4px, 8px, 16px, 24px, 32px, 48px)
- Give content room to breathe
- Group related information together

## Layout Patterns

### Dashboard Grid

```
┌─────────────────────────────────────────────┐
│ Restaurant Header                           │
├─────────────┬─────────────┬─────────────────┤
│   KPI Card  │   KPI Card  │    KPI Card     │
├─────────────┴─────────────┴─────────────────┤
│ Booking Filters                             │
├─────────────────────────────────────────────┤
│                                             │
│ Booking Table / List                        │
│                                             │
└─────────────────────────────────────────────┘
```

### Responsive Behavior

- **Desktop (>1024px)**: Full grid layout, table view
- **Tablet (768-1024px)**: Adjusted grid, card view
- **Mobile (<768px)**: Stacked layout, card view

## Component Guidelines

### KPI Cards

Use shadcn/ui Card component for metrics:

```tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface KPICardProps {
  label: string
  value: string | number
  trend?: 'up' | 'down' | 'neutral'
  subtitle?: string
  icon?: React.ReactNode
}

export function KPICard({ label, value, trend, subtitle, icon }: KPICardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{label}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {subtitle && (
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  )
}
```

**Best practices:**
- Use shadcn/ui Card component
- Keep labels short and clear
- Make values prominent
- Show trends when meaningful
- Use icons sparingly

### Status Badges

Use shadcn/ui Badge component for status indicators:

```tsx
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const statusVariants = {
  pending: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100',
  confirmed: 'bg-blue-100 text-blue-800 hover:bg-blue-100',
  seated: 'bg-purple-100 text-purple-800 hover:bg-purple-100',
  completed: 'bg-green-100 text-green-800 hover:bg-green-100',
  cancelled: 'bg-red-100 text-red-800 hover:bg-red-100',
  'no-show': 'bg-gray-100 text-gray-800 hover:bg-gray-100',
} as const

type BookingStatus = keyof typeof statusVariants

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <Badge className={cn(statusVariants[status] || statusVariants['pending'])}>
      {status}
    </Badge>
  )
}
```

**Status color mapping:**
- Pending: Yellow/Amber
- Confirmed: Blue
- Seated: Purple
- Completed: Green
- Cancelled: Red
- No-show: Gray

### Data Tables

Use shadcn/ui Table component for desktop view of bookings:

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export function BookingTable({ bookings }: { bookings: Booking[] }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Guest</TableHead>
            <TableHead>Date & Time</TableHead>
            <TableHead>Party Size</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map(booking => (
            <BookingTableRow key={booking.id} booking={booking} />
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
```

**Best practices:**
- Use sticky headers for long lists
- Make rows clickable for details
- Show most important columns first
- Use proper text alignment (left for text, right for numbers)
- Add hover states for interactivity

### Card View

Use shadcn/ui Card component for mobile/tablet or alternative view:

```tsx
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function BookingCard({ booking }: { booking: Booking }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="font-semibold">{booking.dinerName}</div>
            <div className="text-sm text-muted-foreground mt-1">
              {formatDateTime(booking.dateTime)}
            </div>
            <div className="text-sm text-muted-foreground">
              {booking.partySize} {booking.partySize === 1 ? 'guest' : 'guests'}
            </div>
          </div>
          <StatusBadge status={booking.status} />
        </div>
        {booking.specialRequests && (
          <div className="mt-3 text-sm bg-muted rounded-md p-2">
            {booking.specialRequests}
          </div>
        )}
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm" variant="outline">View Details</Button>
        <Button size="sm" variant="outline">Update Status</Button>
      </CardFooter>
    </Card>
  )
}
```

**Best practices:**
- Show essential info at a glance
- Make cards tappable on mobile
- Use subtle shadows for depth
- Group related actions together

### Filters

Use shadcn/ui Input and Select components for filtering:

```tsx
"use client"

import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'

export function BookingFilters({ onFilterChange }: BookingFiltersProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="space-y-2">
        <Label htmlFor="search">Search</Label>
        <Input
          id="search"
          type="text"
          placeholder="Guest name, email..."
          onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select onValueChange={(value) => onFilterChange({ status: value })}>
          <SelectTrigger id="status">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="date-from">Date From</Label>
        <Input id="date-from" type="date" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="date-to">Date To</Label>
        <Input id="date-to" type="date" />
      </div>
    </div>
  )
}
```

**Best practices:**
- Make filters easy to see and use
- Show active filter count
- Provide "Clear all" option
- Keep most common filters visible

### Drawers/Sheets

Use shadcn/ui Sheet component for booking details:

```tsx
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'

export function BookingDetailDrawer({ 
  booking, 
  open, 
  onClose 
}: BookingDetailDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Booking Details</SheetTitle>
        </SheetHeader>
        
        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-semibold mb-3">Guest Information</h3>
            <dl className="space-y-2">
              <div>
                <dt className="text-sm text-muted-foreground">Name</dt>
                <dd className="text-sm font-medium">{booking.dinerName}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Email</dt>
                <dd className="text-sm font-medium">{booking.email}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Phone</dt>
                <dd className="text-sm font-medium">{booking.phone}</dd>
              </div>
            </dl>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3">Booking Details</h3>
            <dl className="space-y-2">
              <div>
                <dt className="text-sm text-muted-foreground">Date & Time</dt>
                <dd className="text-sm font-medium">{formatDateTime(booking.dateTime)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Party Size</dt>
                <dd className="text-sm font-medium">{booking.partySize} guests</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Status</dt>
                <dd><StatusBadge status={booking.status} /></dd>
              </div>
            </dl>
          </div>
          
          {booking.specialRequests && (
            <div>
              <h3 className="font-semibold mb-3">Special Requests</h3>
              <p className="text-sm">{booking.specialRequests}</p>
            </div>
          )}
          
          <div className="flex gap-3">
            <Button className="flex-1">Update Status</Button>
            <Button variant="outline">Contact Guest</Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
```

### Loading States

Use shadcn/ui Skeleton component for loading placeholders:

```tsx
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

export function BookingListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Card key={i}>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-4 w-24" />
              </div>
              <Skeleton className="h-6 w-20" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
```

**Best practices:**
- Match skeleton shape to actual content
- Use subtle animation
- Show skeleton during initial load
- Show spinner for user-triggered actions

### Empty States

Use shadcn/ui components for helpful, actionable empty states:

```tsx
import { Button } from '@/components/ui/button'

export function EmptyState({ 
  icon, 
  title, 
  description, 
  action 
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      {icon && (
        <div className="text-muted-foreground mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold mb-2">
        {title}
      </h3>
      <p className="text-muted-foreground max-w-md mb-6">
        {description}
      </p>
      {action && action}
    </div>
  )
}

// Usage
<EmptyState
  icon={<CalendarIcon className="w-12 h-12" />}
  title="No bookings yet"
  description="Bookings will appear here once guests start making reservations through Couvert."
  action={<Button variant="outline">View All Bookings</Button>}
/>
```

### Error States

Use shadcn/ui components for clear error messaging with recovery options:

```tsx
import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'

export function ErrorState({ 
  title = "Something went wrong",
  message,
  onRetry 
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <AlertTriangle className="w-12 h-12 text-destructive mb-4" />
      <h3 className="text-lg font-semibold mb-2">
        {title}
      </h3>
      <p className="text-muted-foreground max-w-md mb-6">
        {message || "We couldn't load the data. Please try again."}
      </p>
      <div className="flex gap-3">
        {onRetry && (
          <Button onClick={onRetry}>
            Try Again
          </Button>
        )}
        <Button variant="outline" onClick={() => window.location.reload()}>
          Refresh Page
        </Button>
      </div>
    </div>
  )
}
```

## Copy Guidelines

Write for restaurant owners, not developers:

### ✅ Good Examples

- "You have 3 bookings tonight"
- "Guest feedback helps you improve"
- "Average party size: 3.2 guests"
- "12 confirmed reservations this week"
- "No reviews need your response"

### ❌ Avoid

- "Query returned 3 results"
- "UGC data aggregation"
- "Mean party size: 3.2"
- "12 records with status=confirmed"
- "0 pending review replies"

### Tone

- **Professional but friendly**: "Welcome back, let's check your bookings"
- **Action-oriented**: "Confirm booking" not "Change status to confirmed"
- **Helpful**: "This guest has dined here 3 times" (context for decisions)
- **Clear**: "Cancelled by guest" not just "Cancelled"

## Accessibility

- Use semantic HTML (`<button>`, `<nav>`, etc.)
- Provide proper labels for form inputs
- Use sufficient color contrast (WCAG AA minimum)
- Make interactive elements keyboard accessible
- Add ARIA labels where needed
- Test with keyboard navigation

## Animation and Transitions

Use subtle animations to enhance UX:

```tsx
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'

// Loading spinner for actions
<Button disabled={isPending}>
  {isPending ? (
    <>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Updating...
    </>
  ) : (
    'Confirm Booking'
  )}
</Button>

// Smooth transitions with Tailwind
className="transition-all duration-200 hover:shadow-md"
```

**Guidelines:**
- Keep animations under 300ms
- Use easing functions (ease-in-out)
- Don't animate everything
- Respect `prefers-reduced-motion`
- shadcn/ui components include appropriate transitions

## Component Library Summary

**Use shadcn/ui for:**
- `Button` - Primary actions, secondary actions, danger actions
- `Card` - Container for grouped content (KPIs, bookings)
- `Badge` - Status indicators
- `Dialog` - Modal dialogs
- `Sheet` - Side drawers for details
- `Select` - Dropdowns for filters
- `Input` - Text inputs for search and forms
- `Label` - Form labels
- `Table` - Structured data display
- `Skeleton` - Loading placeholders
- `Alert` - Important messages (if needed)

**Install components as needed:**
```bash
pnpm dlx shadcn@latest add [component-name]
```

**Do NOT install:**
- Material-UI, Ant Design, Chakra UI, or other component libraries
- Custom component libraries
- Duplicate UI systems

## Summary

- Clean, professional SaaS aesthetic
- Prioritize clarity and scannability
- Use proper status colors consistently
- Provide helpful loading and empty states
- Write copy for restaurant owners
- Make it responsive and accessible
- Keep animations subtle
- Test on real devices
