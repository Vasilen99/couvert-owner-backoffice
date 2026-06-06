# Prompt: Implement Feature

Use this prompt when you need to implement a new feature in the Couvert Owner Back Office.

## Instructions for Copilot

I need you to implement the following feature:

**Feature Name:** [Describe the feature, e.g., "Booking Status Update Flow"]

**User Story:**
As a [role], I want to [action] so that [benefit].

**Acceptance Criteria:**
- [ ] [Criterion 1]
- [ ] [Criterion 2]
- [ ] [Criterion 3]

## Pre-Implementation Checklist

Before you start coding, complete these steps:

### 1. Inspect Data Structure

Look at the actual `db.json` file and identify:
- What fields exist in the relevant entities?
- What data types are they?
- Are there any nullable fields?
- What relationships exist?

**Output:** List the fields you found and their types.

### 2. Define Schema

Create or update Zod schemas based on the actual data structure:
- Location: `src/features/[feature]/schemas/`
- Validate all fields from the API
- Handle nullable and optional fields properly
- Export the schema for reuse

**Output:** Show me the schema you'll create.

### 3. Plan Components

List the components you'll need to create:
- Server Components (for data fetching and static content)
- Client Components (for interactivity)
- Where each component will live in the architecture

**Output:** Component hierarchy and file locations.

### 4. Identify Business Logic

List pure functions you'll need in `lib/`:
- Selectors (filtering, searching, sorting)
- Calculators (metrics, aggregations)
- Transformers (data formatting, mapping)

**Output:** Function names and their purposes.

## Implementation Guidelines

Follow these architectural patterns:

### File Organization

```
src/
  features/[feature-name]/
    components/
      [feature-component].tsx
      [sub-component].tsx
    actions/
      [action-name].ts
    lib/
      selectors.ts
      calculators.ts
    schemas/
      [entity].schema.ts
    types.ts
```

### Data Flow

1. **API Call** → `src/shared/api/[resource].ts`
   - Fetch from json-server
   - Validate with Zod schema
   - Return type-safe data

2. **Business Logic** → `src/features/[feature]/lib/`
   - Pure functions only
   - No side effects
   - Easy to test

3. **UI Rendering** → `src/features/[feature]/components/`
   - Server Components by default
   - Client Components for interactivity
   - Thin orchestration layer

### Code Quality Standards

- ✅ Use TypeScript strict mode
- ✅ No `any` types
- ✅ Explicit return types for functions
- ✅ Proper error handling
- ✅ Loading states
- ✅ Empty states
- ✅ Defensive null/undefined checks

### UI/UX Requirements

- ✅ Responsive design (mobile-first)
- ✅ Accessible (ARIA labels, keyboard navigation)
- ✅ Loading skeletons
- ✅ Empty states with helpful messages
- ✅ Error states with recovery options
- ✅ Restaurant owner-friendly copy

## Implementation Steps

### Step 1: Create Schemas and Types

1. Create Zod schema in `src/features/[feature]/schemas/`
2. Export type from schema in `src/features/[feature]/types.ts`
3. Add any additional types needed

### Step 2: Create API Functions

1. Add API function in `src/shared/api/`
2. Use Zod schema to validate response
3. Handle errors appropriately
4. Add proper TypeScript types

### Step 3: Implement Business Logic

1. Create selector functions in `src/features/[feature]/lib/selectors.ts`
2. Create calculator functions in `src/features/[feature]/lib/calculators.ts`
3. Keep functions pure (no side effects)
4. Add JSDoc comments for complex logic

### Step 4: Build UI Components

1. Start with Server Components for data fetching
2. Add Client Components only where interactivity is needed
3. Extract reusable components to `src/shared/components/` if truly generic
4. Use proper component composition

### Step 5: Handle Edge Cases

1. Loading states (`loading.tsx` or skeleton components)
2. Empty states (no data)
3. Error states (API failures)
4. Null/undefined data handling

### Step 6: Add Tests

1. Unit tests for pure functions (selectors, calculators)
2. Integration tests for critical components
3. Use test factories from `test/factories/`

## After Implementation

Verify the implementation:

```bash
# Type checking
pnpm typecheck

# Linting
pnpm lint

# Tests
pnpm test

# Build
pnpm build

# Manual testing
pnpm dev
```

**Note:** If any of these scripts don't exist in `package.json`, you'll need to add them first.

## Example Feature Request

**Feature Name:** Booking Status Update

**User Story:**
As a restaurant owner, I want to update the status of a booking so that I can mark it as confirmed, seated, or completed.

**Acceptance Criteria:**
- [ ] I can view the current status of a booking
- [ ] I can select a new status from a dropdown
- [ ] The status updates immediately in the UI
- [ ] I see a success message when the status is updated
- [ ] I see an error message if the update fails
- [ ] The booking list refreshes to show the new status

## Start Implementation

Now that you have the context and guidelines, please implement the feature following the steps above. Show me:

1. The data structure you found in `db.json`
2. The schemas and types you'll create
3. The components you'll build
4. The business logic functions you'll add

Then proceed with the implementation.
