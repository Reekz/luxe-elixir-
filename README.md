# Luxe Elixir Cosmetics

A luxury e-commerce webshop for Luxe Elixir Cosmetics, built with Next.js 15, Drizzle ORM, Supabase, and Stripe.

## Products
- **Garden Kisses** — £48.00 — Raspberry, Neroli, Amalfi Lemon / Jasmine, African Orange Flower, Gardenia / White Honey, Patchouli, Amber
- **Silk & Saffron** — £52.00 — Almond, Coffee, Bergamot, Lemon / Tuberose, Jasmine Sambac, Orange Blossom, Orris, Bulgarian Rose / Tonka Bean, Cacao, Vanilla, Praline, Sandalwood, Musk, Amber, Cashmere Wood, Cinnamon, Patchouli, Cedar

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** Supabase (PostgreSQL)
- **ORM:** Drizzle ORM
- **Auth:** Supabase Auth
- **Payments:** Stripe (test mode)
- **Deployment:** Coolify on VPS (production) / Vercel Hobby (preview)

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.local.example .env.local
# Fill in your Supabase and Stripe credentials
```

### 3. Set up Supabase
1. Create a free project at [supabase.com](https://supabase.com)
2. Copy the project URL and anon key into `.env.local`
3. Run the SQL in `supabase-setup.sql` to create tables and RLS policies

### 4. Run database migrations
```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

### 5. Seed the database
```bash
npx tsx seed.ts
```

### 6. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure
```
src/
  app/              # Next.js App Router pages
  components/       # React components (ui/ = shadcn, blocks/ = custom)
  lib/              # Utilities, database, currencies
  server/actions/   # Server Actions for mutations
```

## Multi-Currency
The shop supports GBP, USD, EUR, and ZAR. Base prices are stored in GBP. Display prices are converted using static rates in `src/lib/currencies.ts`. Stripe Checkout handles the actual payment currency conversion.

## Theme
Dark mode is the default. Users can toggle between dark, light, and system themes. The theme is managed by `next-themes`.

## Deployment
### Preview (Free)
```bash
vercel --prod=false
```

### Production (Coolify)
1. Set up a VPS (Hetzner/DigitalOcean)
2. Install Coolify
3. Point Coolify at this GitHub repo
4. Set environment variables in Coolify dashboard
5. Deploy

## License
Private — for Luxe Elixir Cosmetics
