# KensLab portfolio (v2)

Personal portfolio for Kenechukwu Obaji, with an admin panel at `/admin` for editing all content.

**Stack:** Next.js 16 (App Router, Cache Components) · Tailwind CSS v4 · Supabase (Postgres, Auth, Storage) · Motion + Lenis · Vercel

## One-time setup

1. **Create a Supabase project** at [supabase.com](https://supabase.com) (the free plan is fine).
2. **Create the tables:** in the Supabase dashboard, open *SQL Editor* and run
   `supabase/migrations/0001_schema.sql`, then `supabase/seed.sql`.
3. **Create your admin login:** go to *Authentication → Users → Add user*, enter your email and a strong password, and tick "Auto confirm".
   Then run this in the SQL Editor, using that email:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```
4. **Turn off public sign-ups:** *Authentication → Sign In / Providers → Allow new users to sign up* → off.
5. **Add the keys:** copy `.env.example` to `.env.local` and paste the Project URL and anon key from *Project Settings → API*.
   Add the same variables in Vercel → Project → Settings → Environment Variables.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000, admin at /admin
```

## How content updates work

Public pages read from Supabase through cached loaders in `src/lib/content.ts` (tagged `content`).
Every admin save calls `updateTag("content")`, so changes show on the live site immediately.

## Build stages

1. ✅ Setup: app, palette, database schema, starter content, admin login
2. Hero, nav and full-screen menu
3. Intro text reveal and tech stack
4. Experience slider
5. Selected projects, All projects page, project detail pages
6. GitHub contributions and contact footer
7. Admin editors for every section, image uploads, messages inbox
8. Load remaining content, mobile polish, deploy

## GitHub activity graph

The homepage graph reads your public GitHub contributions (username from Site settings, or your GitHub social link) and refreshes every hour. For exact counts that include private work, add `GITHUB_TOKEN` (a token with no scopes) to `.env.local` and Vercel.

## Admin panel

Go to `/admin`. Every editable section is described in `src/lib/admin/sections.ts`. The list pages, forms and save logic are all built from that file.

- Before Supabase is connected, `npm run dev` opens the admin in **preview mode**: you can see the built-in content, but saving is turned off. The live site always needs a real sign-in.
- Images and your CV upload straight to the Supabase `media` bucket. Uploads are limited to 10 MB each.
- Saving updates the live site right away (the `content` cache tag).
- Contact form messages show under **Messages**, where you can mark them read, delete them, or reply by email.
