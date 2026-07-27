# Luxe Elixir Cosmetics — Project Spec

## Overview
Build a luxury e-commerce webshop for Luxe Elixir Cosmetics, a beauty brand selling two handcrafted perfume oils: Garden Kisses and Silk & Saffron (35ml amber glass bottles).

## Products
1. **Garden Kisses Perfume Oil** — £48.00
   - Top: Raspberry, Neroli, Amalfi Lemon
   - Middle: Jasmine, African Orange Flower, Gardenia
   - Base: White Honey, Patchouli, Amber

2. **Silk & Saffron Perfume Oil** — £52.00
   - Top: Almond, Coffee, Bergamot, Lemon
   - Middle: Tuberose, Jasmine Sambac, Orange Blossom, Orris, Bulgarian Rose
   - Base: Tonka Bean, Cacao, Vanilla, Praline, Sandalwood, Musk, Amber, Cashmere Wood, Cinnamon, Patchouli, Cedar

## Pages Required
1. **Homepage** — Full-bleed hero with product imagery, brand tagline "Power in Every Drop", featured products grid, brand story section.
2. **Shop Page** — Product grid (2 items), minimal cards with scent preview.
3. **Product Detail** — Image gallery, product info, visual scent pyramid, ingredients story, add to cart.
4. **Cart** — Slide-out drawer showing items, quantity controls, subtotal, checkout CTA.
5. **Checkout** — Stripe Checkout redirect (hosted page for PCI compliance).
6. **Admin Dashboard** — Orders table, inventory status, revenue cards.

## Features
- Dark mode default, light mode toggle (next-themes)
- Multi-currency selector: ZAR, USD, EUR, GBP
- Visual scent pyramid on product detail (3-tier: top/middle/base)
- Cart persisted in cookie for guests
- Stripe test mode checkout
- Admin protected by Supabase Auth role check
- Responsive: mobile-first, elegant on all sizes

## Database Schema
See `src/lib/db/schema.ts` for full Drizzle schema.
Key tables: products, productImages, scentNotes, categories, orders, orderItems, customers.

## Design System
- Colors: Obsidian (#0a0a0a), Liquid Gold (#C9A227), Amber Glass (#7A3B1A), Champagne Silk (#F5E6C8), Dahlia Wine (#5C1A24)
- Fonts: Playfair Display (headings), Inter (body), Cormorant Garamond Italic (accent)
- Border radius: 12px for cards, 8px for buttons, full for avatars
- Shadows: Soft warm shadows with gold tint
- Transitions: 300ms ease for all interactive elements

## Tech Constraints
- Next.js 15 App Router
- React Server Components by default
- Server Actions for all mutations
- Drizzle ORM (no raw SQL in components)
- shadcn/ui components (unmodified in `components/ui/`)
- Supabase free tier for dev
- Stripe test mode for payments
