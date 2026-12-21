# web

The Uchkun site (`/[locale]`) and its admin (`/admin`): Next.js App Router, TypeScript, Tailwind v4,
next-intl, Supabase. What the project is and how to run it are in the [root README](../README.md).

```bash
cp .env.example .env.local   # then fill in the values `supabase start` prints
npm install
npm run dev                  # http://localhost:3000
npm run check                # typecheck + lint + unit tests
npm run e2e                  # Playwright: production build + local Supabase + installed Chrome
```
