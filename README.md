# MAHIMA HOLIDAYZ — Travel Agency Website

A modern, responsive Next.js + TypeScript + Tailwind CSS website for **MAHIMA HOLIDAYZ** (Tirunelveli, Tamil Nadu, India), featuring Supabase database & storage integration, WhatsApp enquiry integration, and an interactive photo gallery lightbox.

## Business Details
- **Business Name:** MAHIMA HOLIDAYZ
- **Founder:** V. Balaji Venkatraman
- **Phone / WhatsApp:** 7010988165
- **Email:** mahimaholidayz@gmail.com
- **Address:** L.121 Police Colony, Shanthi Nagar, Palayamkottai, Tirunelveli, Tamil Nadu.

## Tech Stack
- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (Deep Navy Blue `#0b1f44` & Crisp White palette)
- **Database & Storage:** Supabase Postgres + Storage (with automatic local `.data/db.json` fallback when Supabase env vars are not yet configured)
- **Deployment:** Vercel

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment template:
   ```bash
   cp .env.example .env.local
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Visit `http://localhost:3000`.

## Connecting Supabase (Optional Production Database)

1. Create a new Supabase project.
2. Open the **SQL Editor** in Supabase and run `supabase/schema.sql`.
3. Add the following to `.env.local` (and Vercel Environment Variables):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   SUPABASE_STORAGE_BUCKET=mahima-media
   ```

## Included Tour Packages
- **Shimla – Manali Honeymoon** (`6 Nights / 7 Days` — ₹25,999 for 2 Adults)
- **Dubai Shopping Festival** (`4 Nights / 5 Days` — ₹1,25,000 per person)
- **Delhi – Agra – Kashmir Group Tour** (`10 Nights / 11 Days` — ₹19,000 per person)
- **Malaysia Tour** (`4 Nights / 5 Days` — Price on Enquiry)
- **Europe Group Holiday 2026–27** (`13 Days` — ₹3,25,000 per person on double/twin sharing)
