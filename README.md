# Minimal Blog

A minimal, beautiful blog built with **Next.js 15 (App Router) + shadcn/ui**, powered by the public **Hacker News** API.

## Stack
- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- shadcn/ui (radix-based primitives)
- [Hacker News Firebase API](https://github.com/HackerNews/API) — public, no auth, no rate limit
- lucide-react icons
- next-themes for light/dark

## Routes
- `/` — hero, featured story, searchable grid of top 30 HN stories
- `/posts/[id]` — story detail with score, comment count, top comments preview, link to original source

## Run
```bash
npm install
npm run dev
# open http://localhost:3000
```

See [`plan.md`](./plan.md) for the full build plan.

## Stack
- Next.js 15 + TypeScript + Tailwind v4
- shadcn/ui (radix-based, Nova preset)
- JSONPlaceholder for live post data
- `next-themes` for light/dark mode

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Branches
- `main` — initial Next.js + shadcn/ui scaffold + `plan.md`
- `feat/sample-blog-app` — the implemented blog app (PR incoming)
