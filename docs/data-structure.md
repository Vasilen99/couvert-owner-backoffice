# db.json Data Structure Reference

This document describes the actual data structure in `db.json` for the Couvert Owner Back Office project.

## Overview

The db.json file contains 12 top-level collections:
- `bookings` - Reservation records
- `cities` - City information
- `diners` - Guest/customer information
- `floorSections` - Restaurant floor layout
- `invoices` - Billing information
- `marketBenchmarks` - Industry benchmarks
- `members` - Restaurant staff/team members
- `plans` - Subscription plans
- `promotions` - Promotional campaigns
- `restaurants` - Restaurant profiles
- `reviews` - Guest reviews and ratings
- `tables` - Table information

## Primary Focus: Restaurant rst_1 (Taberna Azul)

**Restaurant Details:**
```json
{
  "id": "rst_1",
  "name": "Taberna Azul",
  "slug": "taberna-azul",
  "cityId": "city_1",
  "planId": "plan_2",
  "cuisine": "Portuguese · Seafood",
  "priceBand": 3,
  "avgSpendPerCover": 38,
  "capacity": 64,
  "address": "Rua do Alecrim 47, 1200-016 Lisboa",
  "zone": "Chiado",
  "phone": "+351 21 340 1190",
  "website": "https://tabernaazul.pt",
  "latitude": 38.709,
  "longitude": -9.143,
  "photoUrl": "https://images.couvert.app/r/taberna-azul.jpg",
  "description": "A warm, blue-tiled tasca off Rua do Alecrim serving Atlantic seafood, daily catch and Portuguese classics.",
  "hours": { ... },
  "photoCount": 6,
  "menuUploaded": false,
  "status": "active",
  "joinedAt": "2025-07-20T09:00:00.000Z",
  "ratingCount": 514,
  "ratingOverall": 4.31,
  "ratingFood": 4.34,
  "ratingService": 4.15,
  "ratingAmbiance": 4.27,
  "ratingValue": 4.09,
  "isPromoted": true
}
```

## Bookings Structure

**Sample Booking:**
```json
{
  "id": "bk_1",
  "restaurantId": "rst_1",
  "dinerId": "dnr_1",
  "tableId": null,
  "reservedFor": "2025-07-20T21:15:00.000Z",
  "partySize": 4,
  "serviceShift": "dinner",
  "status": "cancelled",
  "channel": "restaurant_widget",
  "isNewGuest": true,
  "occasion": "casual",
  "promotionId": "promo_2",
  "promoCode": "LUNCH20",
  "discountPct": 20,
  "depositAmount": null,
  "billTotal": null,
  "specialRequest": null,
  "seatedAt": null,
  "leftAt": null,
  "cancelledAt": "2025-07-17T21:15:00.000Z",
  "createdAt": "2025-07-20T21:15:00.000Z"
}
```

**Key Fields:**
- `id` - Unique booking identifier
- `restaurantId` - Links to restaurant (use "rst_1")
- `dinerId` - Links to guest/diner
- `reservedFor` - Date and time of reservation (ISO 8601)
- `partySize` - Number of guests
- `status` - Booking status (see status values below)
- `serviceShift` - "lunch" or "dinner"
- `channel` - How booking was made
- `specialRequest` - Guest special requests (nullable)
- `seatedAt` - When guest was seated (nullable)
- `leftAt` - When guest left (nullable)
- `cancelledAt` - When booking was cancelled (nullable)
- `createdAt` - When booking was created

**Booking Status Values:**
- `pending` - Awaiting confirmation
- `confirmed` - Confirmed by restaurant
- `seated` - Guest has been seated
- `completed` - Service completed
- `cancelled` - Booking cancelled
- `no-show` - Guest did not show up

**Service Shifts:**
- `lunch`
- `dinner`

**Channels:**
- `restaurant_widget`
- `couvert_app`
- `phone`
- `walk-in`

## Reviews Structure

**Sample Review:**
```json
{
  "id": "rev_1",
  "bookingId": "bk_2",
  "restaurantId": "rst_1",
  "dinerId": "dnr_1",
  "overallRating": 4,
  "foodRating": 5,
  "serviceRating": 4,
  "ambianceRating": 4,
  "valueRating": 5,
  "tags": [
    "great-food",
    "lovely-ambiance",
    "great-value"
  ],
  "recommended": true,
  "source": "couvert",
  "comment": null,
  "reply": null,
  "repliedAt": null,
  "isReported": false,
  "createdAt": "2025-07-26T19:30:00.000Z"
}
```

**Key Fields:**
- `id` - Unique review identifier
- `bookingId` - Links to booking
- `restaurantId` - Links to restaurant (use "rst_1")
- `dinerId` - Links to guest/diner
- `overallRating` - Overall rating (1-5)
- `foodRating` - Food quality rating (1-5)
- `serviceRating` - Service quality rating (1-5)
- `ambianceRating` - Ambiance rating (1-5)
- `valueRating` - Value for money rating (1-5)
- `tags` - Array of review tags
- `recommended` - Would recommend? (boolean)
- `comment` - Review text (nullable)
- `reply` - Restaurant's reply (nullable)
- `repliedAt` - When restaurant replied (nullable)
- `isReported` - Review flagged as problematic (boolean)
- `createdAt` - When review was created

**Common Review Tags:**
- `great-food`
- `lovely-ambiance`
- `great-value`
- `attentive-service`
- `slow-service`
- `noisy`
- `romantic`
- `family-friendly`

## Diners Structure

Diners represent the guests who make bookings.

**Key Fields:**
- `id` - Unique diner identifier
- `firstName` - Guest first name
- `lastName` - Guest last name
- `email` - Guest email
- `phone` - Guest phone number
- `allergies` - Food allergies (nullable)
- `dietaryPreferences` - Dietary preferences (nullable)
- `vipNotes` - VIP notes (nullable)
- `totalBookings` - Total number of bookings
- `totalNoShows` - Total no-shows
- `avgSpend` - Average spend per visit
- `lastVisit` - Last visit date

## API Endpoints

When json-server is running on port 4000:

**Basic Endpoints:**
- `GET /restaurants` - All restaurants
- `GET /restaurants/rst_1` - Specific restaurant
- `GET /bookings` - All bookings
- `GET /reviews` - All reviews
- `GET /diners` - All diners

**Filtered Queries:**
- `GET /bookings?restaurantId=rst_1` - Bookings for rst_1
- `GET /bookings?restaurantId=rst_1&status=confirmed` - Confirmed bookings
- `GET /reviews?restaurantId=rst_1` - Reviews for rst_1
- `GET /reviews?restaurantId=rst_1&reply=null` - Unanswered reviews

**Sorting:**
- `GET /bookings?_sort=reservedFor&_order=desc` - Sort by date descending

**Pagination:**
- `GET /bookings?_page=1&_limit=10` - First 10 bookings

**Relations:**
- `GET /bookings?_embed=diner` - Include diner data
- `GET /diners/dnr_1?_embed=bookings` - Diner with their bookings

## Important Notes for Schema Creation

### Nullable Fields

Many fields can be `null`:
- `booking.tableId`
- `booking.depositAmount`
- `booking.billTotal`
- `booking.specialRequest`
- `booking.seatedAt`
- `booking.leftAt`
- `booking.cancelledAt`
- `review.comment`
- `review.reply`
- `review.repliedAt`

**When creating Zod schemas, use `.nullable()` or `.optional()` for these fields.**

### Date Fields

All dates are ISO 8601 strings:
- `"2025-07-20T21:15:00.000Z"`

**Use Zod's `.datetime()` or `.string().datetime()` for validation.**

### Enum-like Fields

These fields have limited valid values:

**Booking Status:**
```typescript
z.enum(['pending', 'confirmed', 'seated', 'completed', 'cancelled', 'no-show'])
```

**Service Shift:**
```typescript
z.enum(['lunch', 'dinner'])
```

### Arrays

Review tags are arrays:
```typescript
z.array(z.string())
```

## Metrics You Can Calculate

Based on this data structure, you can calculate:

### Booking Metrics
- Total bookings count
- Total covers (sum of `partySize`)
- Upcoming bookings (where `reservedFor` > now and status not cancelled)
- Completed bookings (status === 'completed')
- Cancellation rate (cancelled / total)
- No-show rate (no-show / total)
- Average party size (sum of partySize / count)
- Bookings by channel
- Bookings by service shift
- Peak booking times/days

### Review Metrics
- Average overall rating
- Average food rating
- Average service rating
- Average ambiance rating
- Average value rating
- Recommendation rate (recommended === true / total)
- Unanswered review count (where `reply === null`)
- Reported review count (where `isReported === true`)
- Top review tags (most common tags)

### Guest Insights
- New vs returning guests (from `booking.isNewGuest`)
- VIP guests (from `diner.vipNotes`)
- Guests with dietary needs (from `diner.dietaryPreferences`, `diner.allergies`)

## Example Queries for Testing

```bash
# Get total bookings for rst_1
curl -s "http://localhost:4000/bookings?restaurantId=rst_1" | jq '. | length'

# Get confirmed bookings
curl -s "http://localhost:4000/bookings?restaurantId=rst_1&status=confirmed" | jq '. | length'

# Get reviews with no reply
curl -s "http://localhost:4000/reviews?restaurantId=rst_1&reply=null" | jq '. | length'

# Get average rating
curl -s "http://localhost:4000/reviews?restaurantId=rst_1" | jq '[.[].overallRating] | add / length'

# Get total covers (party sizes)
curl -s "http://localhost:4000/bookings?restaurantId=rst_1" | jq '[.[].partySize] | add'
```

## Next Steps for Implementation

1. **Create Zod Schemas** based on this structure:
   - `src/features/bookings/schemas/booking.schema.ts`
   - `src/features/reviews/schemas/review.schema.ts`
   - `src/entities/restaurant/schemas/restaurant.schema.ts`
   - `src/entities/diner/schemas/diner.schema.ts`

2. **Create TypeScript Types** from schemas:
   ```typescript
   export type Booking = z.infer<typeof BookingSchema>
   ```

3. **Create API Functions** in `src/shared/api/`:
   ```typescript
   export async function getBookings(restaurantId: string): Promise<Booking[]>
   export async function getReviews(restaurantId: string): Promise<Review[]>
   ```

4. **Create Selector Functions** in `src/features/*/lib/`:
   ```typescript
   export function getBookingsByStatus(bookings: Booking[], status: string)
   export function getUpcomingBookings(bookings: Booking[])
   export function getTotalCovers(bookings: Booking[])
   ```

5. **Build UI Components** using shadcn/ui and the data

This data structure is perfect for building a comprehensive owner dashboard! 🎉
