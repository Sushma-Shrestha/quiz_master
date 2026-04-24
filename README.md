# Quiz Master

This app is built with Next.js (App Router) and Supabase.

## Stack

- Next.js 16 + React 19 (TypeScript)
- Supabase (`@supabase/supabase-js`, `@supabase/ssr`)
- Tailwind CSS

## Requirements

- Node.js >= 20.9
- npm

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment:

Set the required field in `.env`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Note: For the values, communicate with the developers to provide u the keys for testing.

## Run locally

```bash
npm run dev
```

Open http://localhost:3000

## Other scripts

```bash
npm run lint
npm run build
npm run start
```

## Testing

```bash
npm test
npm run test:coverage
```

## Docker Commands

This repo includes a production-ready Docker build (using Next.js `output: "standalone"`).

```bash
# Dev
docker compose up --build

# Prod-like
docker compose -f docker-compose.prod.yml up --build
```
