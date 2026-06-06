# Couvert Owner Back Office

A restaurant owner back-office dashboard for **Couvert**.
The application helps restaurant owners monitor bookings, covers, reviews, ratings, booking sources, and business performance insights from one simple dashboard.

## Overview

Couvert Owner Back Office is built with **Next.js**, **React**, and **TypeScript**.
It includes a mock API powered by `json-server`, making it easy to run the project locally without a real backend.

The main dashboard is available at:

```bash
/owner
```

The root page redirects automatically to the owner dashboard.

## Features

* Owner dashboard with restaurant overview
* Key booking metrics
* Total bookings and covers
* Upcoming, completed, cancelled, and today’s bookings
* Average review rating
* Attention-needed insights
* Interactive bookings table
* Search, filter, sort, and pagination for bookings
* Business insights page with charts
* Booking trends
* Booking status distribution
* Booking source distribution
* Party size distribution
* Peak booking hours
* Day-of-week performance
* Review analytics
* Local mock API using `json-server`
* Type-safe codebase with TypeScript
* Unit testing with Vitest

## Tech Stack

* **Next.js**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **shadcn/ui-style components**
* **Base UI**
* **Recharts**
* **Lucide React**
* **date-fns**
* **Zod**
* **Vitest**
* **Testing Library**
* **json-server**

## Project Structure

```bash
couvert-owner-backoffice/
├── db.json
├── src/
│   ├── app/
│   │   ├── owner/
│   │   │   ├── insights/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── features/
│   │   ├── bookings/
│   │   ├── insights/
│   │   ├── owner/
│   │   └── reviews/
│   ├── shared/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── lib/
│   └── test/
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Vasilen99/couvert-owner-backoffice.git
cd couvert-owner-backoffice
```

### 2. Install dependencies

```bash
pnpm install
```

You can also use `npm install`, but `pnpm` is recommended if that is what you used when building the project.

### 3. Create environment variables

Create a `.env.local` file in the root of the project:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_RESTAURANT_ID=rst_1
```

### 4. Run the mock API

```bash
pnpm api
```

The mock API will run on:

```bash
http://localhost:4000
```

### 5. Run the development server

In another terminal, run:

```bash
pnpm dev
```

The app will run on:

```bash
http://localhost:3000
```

### 6. Run both frontend and mock API together

You can also start both services with one command:

```bash
pnpm dev:all
```

## Available Scripts

```bash
pnpm dev
```

Starts the Next.js development server.

```bash
pnpm build
```

Creates a production build.

```bash
pnpm start
```

Starts the production server after building the project.

```bash
pnpm lint
```

Runs ESLint.

```bash
pnpm typecheck
```

Runs TypeScript type checking without emitting files.

```bash
pnpm api
```

Starts the local `json-server` mock API using `db.json`.

```bash
pnpm dev:all
```

Runs the mock API and Next.js development server at the same time.

```bash
pnpm test
```

Runs the test suite once.

```bash
pnpm test:watch
```

Runs tests in watch mode.

```bash
pnpm test:ui
```

Runs Vitest with the UI.

## Environment Variables

| Variable                    | Description                                    | Default                 |
| --------------------------- | ---------------------------------------------- | ----------------------- |
| `NEXT_PUBLIC_API_URL`       | Base URL for the API                           | `http://localhost:4000` |
| `NEXT_PUBLIC_RESTAURANT_ID` | Restaurant ID used for fetching dashboard data | `rst_1`                 |

## Main Pages

### Owner Dashboard

```bash
/owner
```

Displays the main owner dashboard with:

* Restaurant header
* Key metrics
* Booking statistics
* Review rating
* Attention-needed insights
* Interactive bookings table

### Business Insights

```bash
/owner/insights
```

Displays analytics and charts for:

* Booking trends
* Total covers
* Average covers per booking
* Average covers per day
* Average covers per week
* Status distribution
* Channel distribution
* Party size distribution
* Peak booking hours
* Day-of-week performance
* Review analytics

## Mock API

The project uses `json-server` with the `db.json` file.

Start the mock API with:

```bash
pnpm api
```

Example API URL:

```bash
http://localhost:4000
```

The frontend reads data from the API URL defined in `.env.local`.

## Testing

Run all tests:

```bash
pnpm test
```

Run tests in watch mode:

```bash
pnpm test:watch
```

Open the Vitest UI:

```bash
pnpm test:ui
```

## Code Quality

Run linting:

```bash
pnpm lint
```

Run TypeScript checks:

```bash
pnpm typecheck
```

## Deployment

The project can be deployed to platforms that support Next.js, such as Vercel.

Before deploying, make sure to set the required environment variables:

```bash
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_RESTAURANT_ID=
```

For production, replace the local mock API URL with the real backend API URL.

## Notes

This project currently uses a mock API for local development.
When connecting to a production backend, update the API URL and make sure the data shape matches the frontend types.
