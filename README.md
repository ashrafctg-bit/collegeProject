# Evergreen International College (EIC) — Website & Dynamic CMS

Modern bilingual (English & Bengali) college website built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Lucide Icons**, and **Supabase** (Database, Auth, Row Level Security, and Storage).

## Key Features

- **Bilingual Support (English & বাংলা)**: Live language toggle across navigation, hero, promo cards, personalities, notices, news, achievements, galleries, and footer using `Poppins` & `Noto Sans Bengali`.
- **Full Homepage Architecture**:
  - Sticky Navigation Bar with dropdown menus, quick search modal, language switcher, and Admission CTA
  - Full-width Campus Hero Slider with inspirational quote, overlay, and smooth auto-transitions
  - 4 Quick Access Promotional Cards (`Admission`, `Calendar & Events`, `Student Clubs`, `Virtual Campus Tour`)
  - Distinguished Personalities gradient showcase (`Founder`, `Chairman`, `Principal`, `Vice Principal`) with clearly labeled placeholder profiles until authentic data is uploaded
  - Dynamic Notice Board with category filters, `IMPORTANT` badges, PDF download, and detail modal
  - News & Announcements cards + individual article pages
  - Achievements showcase organized into 5 levels (`International`, `National`, `Division`, `District`, `Other`) with certificate lightbox
  - Center-focused Photo Gallery carousel + Lightbox & Video Gallery (YouTube + uploaded MP4)
  - 4-column Dark Purple/Navy Footer with live Visitor Counter
- **Admin Dashboard (`/admin`)**:
  - Protected via Supabase Auth + `profiles` role authorization (`admin` / `editor`)
  - Manage College Settings, Logo, Hero Slides, Promo Cards, Personalities, Notices & PDF uploads, News, Achievements, Photo Gallery, Video Gallery, and Admission Inquiries.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your Supabase URL and Anon Key:
   ```bash
   cp .env.example .env.local
   ```
3. Run `supabase/schema.sql` inside your Supabase SQL Editor to create all tables, RLS policies, storage buckets (`college-media`, `notices-pdfs`), visitor counter RPC, and initial seed records.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Visit `http://localhost:3000/admin/login` to register the initial administrator account (the first registered user automatically receives the `admin` role).

## Vercel Deployment

1. Push this repository to GitHub/GitLab/Bitbucket and import it in Vercel.
2. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL` in Vercel Project Environment Variables.
3. Deploy — Next.js App Router builds cleanly with `npm run build`.
