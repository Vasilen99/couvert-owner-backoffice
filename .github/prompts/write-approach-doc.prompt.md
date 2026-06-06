# Prompt: Write Approach Documentation

Use this prompt when you need to write the technical approach documentation for the Couvert Owner Back Office project.

## Instructions for Copilot

I need you to help me write comprehensive documentation for this project that will be included with the interview submission.

The documentation should demonstrate:
- Clear technical thinking
- Product understanding
- Architecture decisions
- Trade-offs made
- Professional communication

## Documentation Files to Create

### 1. `docs/approach.md`

**Purpose:** Explain how you interpreted the brief and your product thinking.

**Structure:**

```markdown
# Approach Document

## Project Overview
- Brief summary of what was built
- Problem being solved
- Target user (restaurant owner)

## Requirements Interpretation
- How I understood the brief
- Key requirements identified
- Assumptions made
- Scope decisions

## Product Decisions

### Why "Owner Command Center"?
- Explain the focus on a single owner's needs
- Why this is better than a generic admin panel
- Business value proposition

### Feature Prioritization
- Why bookings management is core
- Why review insights matter
- Why these features together
- What was intentionally left out

### User Experience Choices
- Dashboard-first approach
- Information hierarchy
- Key workflows designed

## Data Model Understanding
- What I found in `db.json`
- Key entities (restaurants, bookings, reviews, diners)
- Relationships between entities
- Data quality assumptions

## Success Criteria
- What "done" looks like
- How success is measured
- User value delivered

## Future Roadmap
- What I would build next
- Why those features matter
- How the architecture supports them
```

### 2. `docs/architecture.md`

**Purpose:** Document the technical architecture and implementation.

**Structure:**

```markdown
# Architecture Documentation

## Technology Choices

### Core Stack
- **Next.js 14+ (App Router)** - Why chosen, benefits
- **TypeScript** - Strict type safety
- **json-server** - Local development API
- **Zod** - Runtime validation

### Additional Libraries
- List any UI libraries used (if any)
- Reasoning for each choice
- Alternatives considered

## Project Structure

### Directory Organization
```
src/
  app/          # Next.js routing
  features/     # Feature modules
  entities/     # Domain models
  shared/       # Shared utilities
```

Explain each layer and its purpose.

### Feature-Sliced Design
- Why this architecture pattern
- Benefits for this project
- How it scales

## Data Flow

### From API to UI
1. API call in `shared/api/`
2. Zod validation
3. Type-safe data
4. Business logic in `lib/`
5. Rendering in components

Include diagram if helpful.

### Server vs Client Components
- When each is used
- Data fetching strategy
- State management approach

## Key Implementation Patterns

### API Integration
- How json-server is consumed
- Error handling strategy
- Data validation approach

### Business Logic Separation
- Pure functions in `lib/` folders
- Selector pattern
- Calculator pattern

### Type Safety
- Zod schemas for runtime validation
- Type inference from schemas
- Defensive programming for nullable data

### UI Components
- Server Component default
- Client Components for interactivity
- Component composition

## Error Handling
- Route-level error boundaries
- API error handling
- User-facing error messages

## Testing Strategy
- Unit tests for business logic
- Integration tests for components
- E2E tests for critical flows
- Test coverage goals

## Performance Considerations
- Server-first rendering
- Minimal client JavaScript
- Data fetching optimization

## Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation

## Future Technical Improvements
- What would be improved with more time
- Technical debt identified
- Scalability considerations
```

### 3. `docs/ai-usage.md` (AI Transparency)

**Purpose:** Professional disclosure of AI usage.

**Structure:**

```markdown
# AI Usage Documentation

## Overview

This document transparently describes how AI tools were used in the development of this project.

## AI Tools Used

- **GitHub Copilot** - Primary coding assistant
- **Claude/GPT-4** - Architecture planning and code review (if used)

## How AI Was Used

### Planning Phase
- Helped structure project architecture
- Validated technical decisions
- Reviewed feature scope

### Development Phase
- Code generation for boilerplate
- Implementation assistance for features
- Refactoring suggestions
- Bug fixing help

### Testing Phase
- Test case generation
- Test data factory creation
- Edge case identification

### Documentation Phase
- Documentation structure
- Technical writing assistance
- Code comments

## What AI Did NOT Do

- **Product decisions**: Feature choices and UX design were human-driven
- **Final code review**: All code was reviewed and refined by the developer
- **Architecture design**: High-level architecture was designed by the developer
- **Business logic**: Core business rules were written and verified by the developer

## AI-Assisted vs Human-Written

### Primarily AI-Assisted
- Boilerplate code (component shells, types)
- Repetitive patterns (similar components)
- Test fixtures and factories
- Initial documentation drafts

### Primarily Human-Written
- Architecture design
- Business logic (selectors, calculators)
- Product decisions
- UX/UI design choices
- Code review and refinement

## Quality Assurance

All code, whether AI-assisted or not, went through:
1. Human code review
2. Type checking (`pnpm typecheck`)
3. Linting (`pnpm lint`)
4. Automated tests (`pnpm test`)
5. Manual testing in browser
6. Iterative refinement

## Transparency Statement

AI tools significantly accelerated development and helped maintain consistency, but the final product reflects human judgment, product thinking, and code quality standards. All architectural decisions, feature choices, and implementation details were reviewed and refined by the developer.

## Learning and Growth

Using AI tools for this project:
- Accelerated implementation of well-understood patterns
- Freed time for higher-level thinking and product design
- Helped maintain consistency across the codebase
- Did not replace fundamental understanding of the technologies
```

### 4. Update `README.md`

Add comprehensive setup and usage instructions:

```markdown
# Couvert Owner Back Office

A focused command center for restaurant owners to manage bookings and understand business performance.

## Overview

This application provides a single restaurant owner with:
- Booking management (view, filter, update status)
- Business insights (bookings, covers, reviews, ratings)
- Review management and guest feedback

## Tech Stack

- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type-safe development
- **json-server** - Local API server
- **Zod** - Runtime data validation
- [Any other libraries used]

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Download the data:
   ```bash
   curl -o db.json https://cdn.timeleft.com/frontend-tech-test/db.json
   ```

4. Create `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:4000
   NEXT_PUBLIC_RESTAURANT_ID=rst_1
   ```

5. Start the API server (in one terminal):
   ```bash
   npx json-server db.json --port 4000
   ```

6. Start the dev server (in another terminal):
   ```bash
   pnpm dev
   ```

7. Open http://localhost:3000

## Project Structure

```
src/
  app/owner/          # Owner dashboard route
  features/           # Feature modules (bookings, reviews, insights)
  entities/           # Domain models
  shared/             # Shared utilities
```

See [Architecture Documentation](./docs/architecture.md) for details.

## Development

### Available Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm typecheck    # Run TypeScript compiler
pnpm lint         # Run ESLint
pnpm test         # Run tests
pnpm test:watch   # Run tests in watch mode
pnpm test:e2e     # Run E2E tests
pnpm api          # Start json-server API
```

### Testing

- Unit tests for business logic in `features/*/lib/`
- Integration tests for components
- E2E tests for critical flows

Run tests with: `pnpm test`

## Features

### Booking Management
- View all bookings for your restaurant
- Filter by status, date, and guest name
- Update booking status
- View detailed booking information

### Business Insights
- Total bookings and covers
- Upcoming reservations
- Cancellation and no-show rates
- Average party size

### Review Management
- View guest reviews and ratings
- Average rating and recommendation rate
- Identify unanswered reviews
- Reply to guest feedback (if supported by data)

## Documentation

- [Approach](./docs/approach.md) - Product thinking and decisions
- [Architecture](./docs/architecture.md) - Technical implementation
- [AI Usage](./docs/ai-usage.md) - Transparency about AI tools

## Trade-offs and Future Work

See [Approach Documentation](./docs/approach.md) for:
- Decisions made and why
- What was left out and why
- What would be built next

## Interview Context

This project was built as part of a technical interview for Couvert. The brief was to create a back office for restaurant owners to manage bookings and understand business value.

Key constraints:
- Time-boxed development
- Focus on product thinking and code quality
- Single restaurant owner use case
- Local development with json-server

The implementation demonstrates:
- Product-focused development
- Clean architecture
- TypeScript best practices
- Modern React/Next.js patterns
- Professional code quality
```

## Writing Guidelines

### Tone and Style

- **Professional but approachable**: Write clearly, avoid jargon
- **Honest about trade-offs**: Explain decisions and constraints
- **Demonstrate thinking**: Show how you analyzed the problem
- **Technical but readable**: Balance detail with clarity

### What to Emphasize

1. **Product Thinking**
   - User-focused decisions
   - Business value prioritization
   - Clear scope boundaries

2. **Technical Competence**
   - Clean architecture
   - TypeScript best practices
   - Testing strategy
   - Modern patterns

3. **Self-Awareness**
   - Known limitations
   - Future improvements
   - Trade-offs made

### What to Avoid

- ❌ Over-explaining obvious things
- ❌ Defensive or apologetic tone
- ❌ Listing technologies without context
- ❌ Hiding AI usage (be transparent)
- ❌ Making excuses for incomplete features

## Documentation Checklist

- [ ] `docs/approach.md` explains product thinking
- [ ] `docs/architecture.md` documents technical implementation
- [ ] `docs/ai-usage.md` transparently describes AI usage
- [ ] `README.md` has complete setup instructions
- [ ] All docs are well-formatted Markdown
- [ ] Code examples are accurate
- [ ] Links between docs work
- [ ] Grammar and spelling checked

## Start Writing

Now please help me write the documentation files listed above. 

For each document:
1. Review the actual code in the project
2. Identify the key decisions made
3. Write clear, professional documentation
4. Include concrete examples
5. Be honest about trade-offs

Start with `docs/approach.md` and work through each file.
