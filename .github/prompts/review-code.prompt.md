# Prompt: Code Review

Use this prompt when you need Copilot to review code for quality, correctness, and adherence to project standards.

## Instructions for Copilot

I need you to review the following code:

**File(s) to review:** [List file paths or specify "current file"]

**Type of review:**
- [ ] Architecture compliance
- [ ] Code quality
- [ ] TypeScript correctness
- [ ] Business logic accuracy
- [ ] UI/UX best practices
- [ ] Performance concerns
- [ ] Security issues
- [ ] Testing coverage
- [ ] All of the above

## Review Criteria

### 1. Architecture Compliance

Check if the code follows the project architecture:

**File Organization:**
- ✅ Is the file in the correct directory?
- ✅ Does it follow the feature-sliced structure?
- ✅ Are imports following the allowed import rules?
- ✅ No circular dependencies?

**Layer Boundaries:**
- ✅ Features don't import from other features?
- ✅ Shared layer doesn't import from features/entities?
- ✅ App layer only orchestrates, doesn't contain logic?

**Data Flow:**
- ✅ API calls are in `src/shared/api/`?
- ✅ Business logic is in `features/*/lib/`?
- ✅ Components are thin orchestrators?

### 2. Next.js Best Practices

**Server vs Client Components:**
- ✅ Server Components used by default?
- ✅ "use client" only when necessary?
- ✅ No data fetching in Client Components?
- ✅ Proper composition of Server and Client Components?

**Loading and Error States:**
- ✅ `loading.tsx` or skeleton components present?
- ✅ `error.tsx` with proper error boundaries?
- ✅ Graceful fallbacks for failed data fetching?

**Data Fetching:**
- ✅ Using proper Next.js patterns (async Server Components)?
- ✅ Parallel data fetching with Promise.all where possible?
- ✅ Proper caching strategy?

### 3. TypeScript Quality

**Type Safety:**
- ✅ No `any` types (use `unknown` if needed)?
- ✅ Explicit return types on functions?
- ✅ Proper type inference for variables?
- ✅ Zod schemas used for external data validation?
- ✅ Types derived from Zod schemas with `z.infer`?

**Type Accuracy:**
- ✅ Types match actual data structure from `db.json`?
- ✅ Optional fields marked correctly?
- ✅ Nullable fields handled defensively?
- ✅ No type assertions (`as`) unless necessary?

### 4. Code Quality

**Readability:**
- ✅ Clear, descriptive variable names?
- ✅ Functions have single responsibility?
- ✅ Complex logic is commented?
- ✅ Code is self-documenting?

**Maintainability:**
- ✅ Functions are small and focused?
- ✅ No code duplication?
- ✅ Proper abstractions (not too early)?
- ✅ Easy to modify and extend?

**Best Practices:**
- ✅ Pure functions for business logic?
- ✅ Proper error handling?
- ✅ Defensive programming (null checks)?
- ✅ Consistent code style?

### 5. Business Logic

**Correctness:**
- ✅ Logic matches requirements?
- ✅ Edge cases handled?
- ✅ Calculations are accurate?
- ✅ Data transformations are correct?

**Separation of Concerns:**
- ✅ Business logic separated from UI?
- ✅ Pure functions in `lib/` directories?
- ✅ Components don't contain complex calculations?
- ✅ Selectors and calculators are testable?

### 6. UI/UX Quality

**User Experience:**
- ✅ Loading states present and meaningful?
- ✅ Empty states with helpful messaging?
- ✅ Error states with recovery options?
- ✅ User feedback for actions (success/error messages)?

**Copy and Messaging:**
- ✅ Written for restaurant owners (not developers)?
- ✅ Clear and actionable?
- ✅ Professional but friendly tone?
- ✅ Proper grammar and punctuation?

**Accessibility:**
- ✅ Semantic HTML used?
- ✅ Proper ARIA labels?
- ✅ Keyboard navigation works?
- ✅ Sufficient color contrast?

**Responsive Design:**
- ✅ Mobile-friendly layout?
- ✅ Proper breakpoints used?
- ✅ Touch targets are large enough?

### 7. Performance

**Optimization:**
- ✅ No unnecessary re-renders?
- ✅ Data fetching is efficient?
- ✅ Large lists use pagination or virtualization?
- ✅ Images are optimized (Next.js Image component)?
- ✅ No expensive calculations in render?

**Bundle Size:**
- ✅ Client Components kept minimal?
- ✅ Heavy libraries only imported where needed?
- ✅ Dynamic imports used for large components?

### 8. Security

**Data Handling:**
- ✅ User input is validated?
- ✅ No sensitive data exposed?
- ✅ Environment variables used correctly?
- ✅ API keys not in client-side code?

**XSS Prevention:**
- ✅ User content is sanitized?
- ✅ dangerouslySetInnerHTML avoided?
- ✅ Proper escaping in templates?

### 9. Testing

**Test Coverage:**
- ✅ Pure functions have unit tests?
- ✅ Critical components have integration tests?
- ✅ Edge cases are tested?
- ✅ Test data uses factories?

**Test Quality:**
- ✅ Tests are readable and maintainable?
- ✅ Tests check behavior, not implementation?
- ✅ Proper use of mocks?
- ✅ Tests are not flaky?

## Review Output Format

Structure your review like this:

### ✅ Strengths

List what the code does well:
- Clear point
- Another strength
- Good practice followed

### ⚠️ Issues Found

Categorize issues by severity:

**🔴 Critical (Must Fix):**
- Issue description
- Why it's critical
- Suggested fix

**🟡 Medium (Should Fix):**
- Issue description
- Impact
- Suggested fix

**🔵 Minor (Nice to Have):**
- Issue description
- Improvement suggestion

### 📝 Specific Recommendations

Provide concrete code improvements:

```tsx
// ❌ Current code
function badExample() {
  // problematic code
}

// ✅ Suggested improvement
function goodExample() {
  // better code
}
```

### 🎯 Action Items

Summarize what needs to be done:
1. [ ] Fix critical issue 1
2. [ ] Fix critical issue 2
3. [ ] Consider improving X
4. [ ] Add tests for Y

### 📚 Additional Context

Any relevant documentation or examples:
- Link to architecture docs
- Reference to similar good implementation
- Explanation of best practice

## Example Review Request

Please review the following:

**File:** `src/features/bookings/components/booking-list.tsx`

**Focus areas:**
- Is the component correctly using Server vs Client patterns?
- Is the business logic properly separated?
- Are edge cases handled?
- Is the code type-safe?

## Start Review

Now please review the specified code according to the criteria above and provide your feedback in the format outlined.
