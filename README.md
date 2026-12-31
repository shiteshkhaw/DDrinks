# D'Drinks Café

**Sip Cold. Pull Cheese. Stay for Maggi.**

Interactive café storefront for **D'Drinks Café** (*Metro Heights, Mahavir Nagar, Link Rd · +91 98208 77442*), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Supabase PostgreSQL.

---

## Features & Sections

1. **Branded Preloader & Ticket Nav Bar** — Features the D'Drinks logo and hanging order tickets with a live cart count and total (`₹`).
2. **Signature Floats Hero** — Swipe between **Brown Cow**, **Kala Khatta**, **Blue Bombay**, and **Pista Desi** ice cream sodas (`300 ml`) with animated fizzing glasses.
3. **Build a Float** — Scroll or tap through 7 layers from chilled glass to frothy fizz crown (`0 ml` → `300 ml`).
4. **Menu Book** — Scroll-to-turn wooden table menu covering all 5 spreads: Classic & Fruity, Desi & Specials, Classic Soda (`₹59`), Sandwiches, and Fries & Maggi. Tap any item to stamp it `ADDED`.
5. **Full Menu Range** — Clean single-row pill tabs for **Ice Cream Sodas** (grouped into Specials, Desi & Fusion, Classic, and Fruity), **Classic Soda**, **Sandwiches**, **Fries & Munchies**, and **Maggi** (with Jain badges).
6. **Build a Tray** — Tap drinks and bites to drop them onto a café tray; 3+ items unlocks **10% off**.
7. **Molten Cheese Pull** — Switch between **Jumbo Melting**, **Veg Cheese Grilled**, and **Mexican Grilled** sandwiches and scroll or drag to stretch melted mozzarella ribbons.
8. **Tear-Off Specials** — Four swipeable café combo posters that tear down the middle to reveal the next offer.
9. **Order & Packing** — Dine-in / Takeaway / Delivery receipt slip with a **Preference** selector (`Regular`, `Jain`, `Less Ice`, `Extra Cheese`, `Sugarfree`, `Extra Spicy`), bag folding animation, sealed order sticker, and live **Supabase PostgreSQL** persistence.
10. **Footer Playground** — Draggable float glasses around the D'Drinks logo, café address, clickable phone number, and links.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React
- **Database:** Supabase (PostgreSQL with Row Level Security)
- **Deployment:** Vercel

---

## Local Setup

```bash
npm install
cp .env.example .env
# Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Supabase Setup

1. Run [`supabase/schema.sql`](supabase/schema.sql) in your Supabase **SQL Editor**.
   - Creates `public.orders` (including `preferences`, `note`, `order_mode`, `items`) and `public.order_items`
   - Enables RLS and grants `SELECT` / `INSERT` for the Data API
2. Copy [`.env.example`](.env.example) to `.env` and fill in your project URL and publishable key.

---

## Deploy on Vercel

1. Import this repository at [vercel.com/new](https://vercel.com/new) (Vite is pre-configured in [`vercel.json`](vercel.json)).
2. Under **Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Click **Deploy**.

---

## Visit Us

**D'Drinks Café**
Metro Heights, Mahavir Nagar, Link Rd
Phone: [+91 98208 77442](tel:9820877442)

Built by **Shitesh Khaw**.
