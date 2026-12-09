-- KensLab portfolio: content schema
-- Everything on the public site is stored here and edited from /admin.
-- Public visitors can read published content. Only users listed in `admins` can write.

create extension if not exists "pgcrypto";

-- ───────────────────────── Admin access ─────────────────────────
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

alter table public.admins enable row level security;
create policy "admins can see admins" on public.admins for select using (public.is_admin());

-- updated_at helper
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ───────────────────────── Single-row tables ─────────────────────────
create table if not exists public.profile (
  id             int primary key default 1 check (id = 1),
  full_name      text not null default '',
  display_name   text not null default '',          -- "Ken" in "Hi, I'm Ken."
  brand          text not null default 'KensLab',
  role           text not null default '',          -- main title
  typed_roles    text[] not null default '{}',      -- rotating words in the hero
  intro          text not null default '',          -- the big "I build ..." sentence
  intro_highlights text[] not null default '{}',    -- phrases shown in bold inside intro
  bio            text not null default '',
  location       text not null default '',
  email          text not null default '',
  phone          text not null default '',
  availability   text not null default 'Available for work',
  is_available   boolean not null default true,
  avatar_url     text,
  cv_url         text,
  updated_at     timestamptz not null default now()
);

create table if not exists public.site_settings (
  id               int primary key default 1 check (id = 1),
  site_title       text not null default 'KensLab',
  site_description text not null default '',
  og_image_url     text,
  github_username  text not null default '',
  hourly_rate      text,
  contact_heading  text not null default 'Let''s work together',
  updated_at       timestamptz not null default now()
);

-- ───────────────────────── List tables ─────────────────────────
create table if not exists public.social_links (
  id         uuid primary key default gen_random_uuid(),
  label      text not null,
  url        text not null,
  icon       text not null default '',   -- e.g. github, linkedin, whatsapp, instagram, email
  sort       int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.stats (
  id         uuid primary key default gen_random_uuid(),
  label      text not null,
  value      numeric not null,
  suffix     text not null default '',
  sort       int not null default 0
);

create table if not exists public.skills (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  category   text not null default 'Other',
  icon       text not null default '',
  featured   boolean not null default false,   -- shown in the chip row under the intro
  sort       int not null default 0
);

create table if not exists public.experiences (
  id           uuid primary key default gen_random_uuid(),
  role         text not null,
  company      text not null,
  company_url  text,
  location     text not null default '',
  start_date   date not null,
  end_date     date,                           -- null = present
  summary      text not null default '',
  highlights   text[] not null default '{}',
  stack        text[] not null default '{}',
  images       text[] not null default '{}',
  published    boolean not null default true,
  sort         int not null default 0,
  updated_at   timestamptz not null default now()
);

create table if not exists public.projects (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  title         text not null,
  summary       text not null default '',      -- one-liner for cards
  description   text not null default '',      -- longer text on the detail page
  cover_url     text,
  gallery       text[] not null default '{}',
  tags          text[] not null default '{}',
  category      text not null default '',      -- used by filters on /projects
  live_url      text,
  repo_url      text,
  role          text not null default '',
  client        text not null default '',
  year          int,
  problem       text not null default '',
  solution      text not null default '',
  contributions text[] not null default '{}',
  results       text[] not null default '{}',
  metrics       jsonb not null default '[]',   -- [{ "value": "300", "label": "users" }]
  featured      boolean not null default false,
  published     boolean not null default true,
  sort          int not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.services (
  id         uuid primary key default gen_random_uuid(),
  title      text not null,
  subtitle   text not null default '',
  timeline   text not null default '',
  features   text[] not null default '{}',
  cta_label  text not null default 'Start a project',
  featured   boolean not null default false,
  sort       int not null default 0
);

create table if not exists public.testimonials (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  role       text not null default '',
  company    text not null default '',
  quote      text not null,
  avatar_url text,
  published  boolean not null default true,
  sort       int not null default 0
);

create table if not exists public.faqs (
  id       uuid primary key default gen_random_uuid(),
  question text not null,
  answer   text not null,
  sort     int not null default 0
);

create table if not exists public.posts (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null,
  excerpt      text not null default '',
  body_md      text not null default '',
  cover_url    text,
  tags         text[] not null default '{}',
  read_time    text not null default '',
  published    boolean not null default false,
  published_at date,
  updated_at   timestamptz not null default now()
);

create table if not exists public.messages (
  id           uuid primary key default gen_random_uuid(),
  name         text not null check (char_length(name) between 1 and 200),
  email        text not null check (char_length(email) between 3 and 320),
  project_type text not null default '',
  budget       text not null default '',
  message      text not null check (char_length(message) between 1 and 5000),
  is_read      boolean not null default false,
  created_at   timestamptz not null default now()
);

-- updated_at triggers
create trigger profile_touch      before update on public.profile       for each row execute function public.touch_updated_at();
create trigger settings_touch     before update on public.site_settings for each row execute function public.touch_updated_at();
create trigger experiences_touch  before update on public.experiences   for each row execute function public.touch_updated_at();
create trigger projects_touch     before update on public.projects      for each row execute function public.touch_updated_at();
create trigger posts_touch        before update on public.posts         for each row execute function public.touch_updated_at();

-- ───────────────────────── Row level security ─────────────────────────
do $$
declare t text;
begin
  foreach t in array array['profile','site_settings','social_links','stats','skills','faqs','services'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "public read" on public.%I for select using (true)', t);
    execute format('create policy "admin write" on public.%I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;

  foreach t in array array['experiences','projects','testimonials','posts'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "public read published" on public.%I for select using (published or public.is_admin())', t);
    execute format('create policy "admin write" on public.%I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Messages: anyone can send one, only the admin can read or manage them.
alter table public.messages enable row level security;
create policy "anyone can send" on public.messages for insert with check (is_read = false);
create policy "admin read"      on public.messages for select using (public.is_admin());
create policy "admin update"    on public.messages for update using (public.is_admin()) with check (public.is_admin());
create policy "admin delete"    on public.messages for delete using (public.is_admin());

-- ───────────────────────── Storage for images & CV ─────────────────────────
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "media public read"  on storage.objects for select using (bucket_id = 'media');
create policy "media admin insert" on storage.objects for insert with check (bucket_id = 'media' and public.is_admin());
create policy "media admin update" on storage.objects for update using (bucket_id = 'media' and public.is_admin());
create policy "media admin delete" on storage.objects for delete using (bucket_id = 'media' and public.is_admin());

-- Single rows exist from the start
insert into public.profile (id) values (1) on conflict do nothing;
insert into public.site_settings (id) values (1) on conflict do nothing;
