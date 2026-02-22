# PeopleHub (Next.js 16 App Router)

Migrated from Vite + React + TypeScript + Tailwind to Next.js 16 with App Router.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 3
- ESLint
- Zustand (client-side state)
- Lucide React icons

## Run

```bash
npm install
npm run dev
```

App starts at `http://localhost:3000`.

Build for production:

```bash
npm run build
npm run start
```

## Environment Variables

No environment variables are required right now.

If you add client-side env vars, use the Next.js public prefix:

- `NEXT_PUBLIC_*`

Example:

```env
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
```

Use in code:

```ts
const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
```
