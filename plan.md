# Minimal Blog — Plan

A minimal, beautiful blog built with **Next.js (App Router) + shadcn/ui**, powered by a free public API.

## Stack
- Next.js 15 (App Router, TypeScript)
- Tailwind CSS v4 (auto-configured by shadcn)
- shadcn/ui (radix-based primitives)
- JSONPlaceholder (`https://jsonplaceholder.typicode.com/posts`) — 100 free public "blog post" samples
- lucide-react icons (comes with shadcn)

## Free API choice
**Hacker News Firebase API** (`https://hacker-news.firebaseio.com/v0`) — public, no auth, no rate limit, full CORS. We fetch the `/topstories` id list and hydrate the first 30 with `Promise.all`, plus the top 8 comments for each detail page.

## Routes (App Router)
- `/` — index: featured post + responsive 2-col grid of all posts, client-side search bar (shadcn `Input`)
- `/posts/[id]` — post detail with body, author card, back link
- `loading.tsx` + `not-found.tsx` for polish

## UI / shadcn components used
- `Button` (back link, optional CTA)
- `Card` / `CardHeader` / `CardContent` / `CardFooter` (post cards)
- `Input` (search field)
- `Badge` (author chip)
- `Separator` (post header/footer dividers)

## Design language
- Light/dark via `next-themes` toggle in header (shadcn preset)
- `font-mono` headings via Geist Mono default
- Generous whitespace, subtle hover lift on cards, animated ellipsis loading skeleton
- Fully responsive grid: 1col mobile → 2col md → 3col lg

## Files to add (feature branch)
- `lib/api.ts` — typed fetch helper (cache: `no-store` to match the spirit of a live API demo)
- `components/post-card.tsx`
- `components/site-header.tsx`
- `components/search.tsx` (client component)
- `components/theme-toggle.tsx`
- `app/page.tsx`, `app/posts/[id]/page.tsx`, `app/loading.tsx`, `app/not-found.tsx`

## Out of scope (keeps it minimal ✂️)
- Auth, DB, write actions
- Markdown rendering (JSONPlaceholder bodies are plain text — we'll add line breaks)
- Comments, pagination deep-linking, RSS

## How to run
```bash
npm install
npm run dev
# open http://localhost:3000
```
