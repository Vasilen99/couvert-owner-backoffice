# Zod Schemas and API Implementation

## ✅ Completed

### Schemas Created

1. **Restaurant Schema** (`src/entities/restaurant/schemas/restaurant.schema.ts`)
   - Full validation for restaurant data
   - Includes hours, ratings, location data
   - Exported `Restaurant` type

2. **Booking Schema** (`src/features/bookings/schemas/booking.schema.ts`)
   - Booking status enum (pending, confirmed, seated, completed, cancelled, no_show)
   - Service shift enum (breakfast, lunch, dinner)
   - Channel enum (couvert_web, couvert_app, restaurant_widget, phone, walk_in)
   - Occasion enum (casual, birthday, anniversary, business, date, celebration)
   - Handles nullable fields for data quality issues
   - Exported types: `Booking`, `BookingStatus`, `ServiceShift`, `Channel`, `Occasion`

3. **Review Schema** (`src/features/reviews/schemas/review.schema.ts`)
   - Review source enum (couvert, google, tripadvisor)
   - Flexible tags (accepts any string)
   - Rating validations (1-5)
   - Exported types: `Review`, `ReviewSource`
   - Exported `KNOWN_REVIEW_TAGS` constant for UI

4. **Diner Schema** (`src/entities/diner/schemas/diner.schema.ts`)
   - Email validation
   - Dietary requirements and allergies arrays
   - Exported `Diner` type

### API Functions Created

1. **Restaurants API** (`src/shared/api/restaurants.ts`)
   - `getRestaurantById(restaurantId)` - Fetch single restaurant
   - `getAllRestaurants()` - Fetch all restaurants

2. **Bookings API** (`src/shared/api/bookings.ts`)
   - `getBookingsByRestaurantId(restaurantId)` - Fetch all bookings with filtering for bad data
   - `getBookingById(bookingId)` - Fetch single booking
   - `updateBookingStatus(bookingId, status)` - Update booking status
   - `getFilteredBookings(filters)` - Advanced filtering with search
   - Filters include: restaurantId, status, dateFrom, dateTo, search

3. **Reviews API** (`src/shared/api/reviews.ts`)
   - `getReviewsByRestaurantId(restaurantId)` - Fetch all reviews
   - `getReviewById(reviewId)` - Fetch single review
   - `replyToReview(reviewId, reply)` - Reply to a review
   - `reportReview(reviewId)` - Report a review
   - `getUnansweredReviews(restaurantId)` - Get reviews without replies
   - `getReportedReviews(restaurantId)` - Get reported reviews

4. **Diners API** (`src/shared/api/diners.ts`)
   - `getDinerById(dinerId)` - Fetch single diner
   - `getDinersByIds(dinerIds)` - Batch fetch diners

5. **Index Export** (`src/shared/api/index.ts`)
   - Central export point for all API functions

### Type Exports

Created convenience type export files:
- `src/entities/restaurant/types.ts`
- `src/entities/diner/types.ts`
- `src/features/bookings/types.ts`
- `src/features/reviews/types.ts`

### Dashboard Integration

Updated `src/app/owner/page.tsx` to:
- Fetch real data from all three APIs
- Display actual stats (booking count, covers, rating)
- Show restaurant name and details
- All with proper TypeScript types

## Data Quality Handling

The implementation handles real-world data quality issues:

1. **Nullable Fields**: Many booking fields can be null in the actual data
2. **Invalid Status Values**: Some bookings have statuses not in our enum
3. **Malformed Dates**: Some datetime strings don't match ISO format
4. **Missing Data**: Some bookings have null partySize or reservedFor
5. **Unexpected Tags**: Reviews contain tag values not in our predefined list

### Solutions Applied

- Made enums nullable where needed
- Removed strict datetime validation (handle in components)
- Filter out invalid bookings with missing critical data
- Use string array for tags instead of strict enum
- Export known tag values separately for UI purposes

## TypeScript Validation

✅ All code passes `npx tsc --noEmit`
✅ Full type safety from API to components
✅ Zod runtime validation protects against bad data

## Usage Examples

```typescript
// Import from central location
import { getRestaurantById, getBookingsByRestaurantId } from '@/shared/api'

// Or import specific function
import { getRestaurantById } from '@/shared/api/restaurants'

// Fetch data (automatically validated by Zod)
const restaurant = await getRestaurantById('rst_1')
const bookings = await getBookingsByRestaurantId('rst_1')

// Types are inferred
restaurant.name // string
bookings[0].partySize // number | null
bookings[0].status // "pending" | "confirmed" | ... | null
```

## Next Steps

With schemas and API complete, you can now:

1. **Build booking components** - Use the types and API functions
2. **Implement filters** - Use `getFilteredBookings()` with UI filters
3. **Create review management** - Use reply and report functions
4. **Add KPI visualizations** - Data is already flowing to dashboard
5. **Build booking detail views** - Fetch additional diner data as needed

All the foundation is in place for type-safe, validated data flow throughout the application!
