
🌐 **Live demo:** [renuja7.github.io/serendib-trails](https://renuja7.github.io/serendib-trails/)

> The live demo is a static version hosted on GitHub Pages. Favourites, saved trips and reviews are stored in your browser, and weather shows sample data.

# Serendib Trails

A photography-led Sri Lanka tourism web app: destination guides, interactive map, live weather,
a smart trip planner, favourites, reviews, user accounts and an admin dashboard.

**Full setup guide: see [`INSTRUCTIONS.txt`](./INSTRUCTIONS.txt).**

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

The app runs immediately in **demo mode** (built-in sample data, sample weather, favourites and trips
saved in the browser). Add Supabase and OpenWeather keys in `.env.local` to switch on accounts,
reviews, the admin dashboard and live weather.

## Stack

Next.js 14 (App Router) · React · TypeScript · Tailwind CSS · Framer Motion · Swiper ·
React Leaflet + OpenStreetMap · React Hook Form + Zod · Supabase (PostgreSQL + Auth) · OpenWeather

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` / `npm start` | Production build / run it |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | Lint |
| `npm run photos:status` | Show which images are still illustrated placeholders |
| `npm run db:seed` | Load sample destinations into Supabase (or paste `supabase/seed.sql` in the SQL Editor) |

## Notes

- Images: 76 original illustrated placeholders are included in `public/images`. Overwrite any file with your own or licensed photo of the same name (see `public/images/README.txt`).
- Sample hotel names, prices and ratings are placeholders - replace before launch.
