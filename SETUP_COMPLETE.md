# Setup Complete! ✅

Your Couvert Owner Back Office is now ready for development.

## What Was Set Up

### 1. ✅ Scripts Added to package.json
- `pnpm typecheck` - Type checking without compilation
- `pnpm api` - Start json-server on port 4000
- `pnpm dev:all` - Run both API and dev server together

### 2. ✅ Dependencies Installed

**Runtime Dependencies:**
- `zod` - Runtime validation for API responses
- `date-fns` - Date formatting utilities
- `clsx` - Class name utilities
- `tailwind-merge` - Merge Tailwind classes

**Dev Dependencies:**
- `json-server` - Local REST API server
- `concurrently` - Run multiple commands simultaneously

### 3. ✅ Data Downloaded
- `db.json` (59,256 lines) - Downloaded from Couvert CDN
- Contains: restaurants, bookings, reviews, diners, and more

### 4. ✅ Environment Variables Created
- `.env.local` with API URL and restaurant ID

## Available Commands

```bash
# Development
pnpm dev              # Start Next.js dev server (port 3000)
pnpm api              # Start json-server API (port 4000)
pnpm dev:all          # Start both servers concurrently

# Verification
pnpm typecheck        # Check TypeScript types
pnpm lint             # Run ESLint
pnpm build            # Build for production

# Production
pnpm start            # Start production server
```

## Next Steps

### 1. Initialize shadcn/ui (Required)

```bash
pnpm dlx shadcn@latest init
```

When prompted:
- Style: **Default**
- Base color: **Slate** (or your preference)
- CSS variables: **Yes**

### 2. Install Your First Components

```bash
pnpm dlx shadcn@latest add button card badge
```

### 3. Start Development

**Option A: Run separately (recommended for debugging)**
```bash
# Terminal 1
pnpm api

# Terminal 2
pnpm dev
```

**Option B: Run together**
```bash
pnpm dev:all
```

### 4. Verify Everything Works

1. API is running: http://localhost:4000
2. Next.js is running: http://localhost:3000
3. Check available endpoints:
   - http://localhost:4000/restaurants
   - http://localhost:4000/bookings
   - http://localhost:4000/reviews
   - http://localhost:4000/diners

### 5. Inspect the Data Structure

**Important:** Before implementing features, inspect `db.json` to understand the actual data structure.

Key entities to examine:
- `restaurants` - Restaurant information (use `rst_1` for this project)
- `bookings` - Booking records with status, party size, date/time
- `reviews` - Guest reviews with ratings and comments
- `diners` - Guest information

**Example: Check restaurant rst_1**
```bash
curl -s http://localhost:4000/restaurants/rst_1 | jq
```

**Example: Check bookings for rst_1**
```bash
curl -s "http://localhost:4000/bookings?restaurantId=rst_1" | jq '. | length'
```

## Project Structure to Create

When you start implementing, follow this structure:

```
src/
  app/
    owner/
      page.tsx
      loading.tsx
      error.tsx
  
  features/
    bookings/
      components/
      schemas/
      types.ts
    
    reviews/
      components/
      schemas/
      types.ts
    
    insights/
      components/
      lib/
  
  entities/
    restaurant/
      schemas/
      types.ts
  
  shared/
    api/
      client.ts
      restaurants.ts
      bookings.ts
      reviews.ts
    components/
      ui/        # shadcn/ui components go here
    lib/
      utils.ts
```

## Using GitHub Copilot

Now that setup is complete, use the AI prompts:

**To implement a feature:**
```
@workspace Follow .github/prompts/implement-feature.prompt.md to build the owner dashboard with KPI cards
```

**To review code:**
```
@workspace Follow .github/prompts/review-code.prompt.md for src/features/bookings/components/booking-list.tsx
```

## Quick Data Overview

From the db.json file:
- **Restaurants**: Multiple restaurants, you'll focus on `rst_1` (Taberna Azul)
- **Bookings**: Reservations with status (pending, confirmed, seated, completed, cancelled, no-show)
- **Reviews**: Guest reviews with ratings (overall, food, service, ambiance, value)
- **Diners**: Guest information linked to bookings

## Environment Variables

Already configured in `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_RESTAURANT_ID=rst_1
```

## Testing Setup (Optional - Add Later)

When ready to add tests:
```bash
pnpm add -D vitest @vitest/ui @testing-library/react @testing-library/user-event jsdom
```

Then add to package.json:
```json
{
  "scripts": {
    "test": "vitest",
    "test:watch": "vitest --watch"
  }
}
```

## Verification Checklist

- [x] db.json downloaded (59,256 lines)
- [x] Dependencies installed
- [x] Scripts added to package.json
- [x] .env.local created
- [x] pnpm typecheck works
- [x] pnpm api works (json-server starts)
- [ ] shadcn/ui initialized (do this next!)
- [ ] First components installed
- [ ] pnpm dev works

## Ready to Build! 🚀

You're all set to start building the Couvert Owner Back Office. The AI instructions are configured and all dependencies are installed.

**Recommended first task:**
1. Initialize shadcn/ui
2. Create the basic app structure (`src/app/owner/page.tsx`)
3. Implement the restaurant header component
4. Add KPI cards showing bookings and covers

Use the prompt templates in `.github/prompts/` to guide development with Copilot!
