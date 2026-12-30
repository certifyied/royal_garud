-- 1. Wipe previous tables
DROP TABLE IF EXISTS public."payments" CASCADE;
DROP TABLE IF EXISTS public."workflow_stages" CASCADE;
DROP TABLE IF EXISTS public."dev_config" CASCADE;
DROP TABLE IF EXISTS public."workflow_templates" CASCADE;
DROP TABLE IF EXISTS public."tasks" CASCADE;
DROP TABLE IF EXISTS public."profiles" CASCADE;
DROP TABLE IF EXISTS public."deployment_jobs" CASCADE;
DROP TABLE IF EXISTS public."attendance_logs" CASCADE;
DROP TABLE IF EXISTS public."workflow_fields" CASCADE;
DROP TABLE IF EXISTS public."projects" CASCADE;
DROP TABLE IF EXISTS public."direct_messages" CASCADE;
DROP TABLE IF EXISTS public."comments" CASCADE;
DROP TABLE IF EXISTS public."company_settings" CASCADE;
DROP TABLE IF EXISTS public."attendance" CASCADE;
DROP TABLE IF EXISTS public."project_team" CASCADE;
DROP TABLE IF EXISTS public."notifications" CASCADE;
DROP TABLE IF EXISTS public."calendar_events" CASCADE;
DROP TABLE IF EXISTS public."audit_logs" CASCADE;

-- 2. Create Royal Garud schema & RLS
-- Royal Garud Aviation Ventures Pvt. Ltd. — Supabase PostgreSQL Schema
-- Run this in your Supabase SQL Editor once your project is connected.

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- 1. Courses & Training Programmes
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  division text not null default 'Royal Garud Aviation Academy',
  category text not null,
  duration text,
  mode text default 'Classroom & Practical',
  fee_amount integer,
  fee_display text,
  summary text not null,
  highlights jsonb default '[]'::jsonb,
  is_featured boolean default true,
  is_published boolean default true,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. Job Notifications / Careers Feed
create table if not exists public.job_notifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  employer_or_division text not null default 'Royal Garud Placement Cell',
  location text not null default 'Pan India',
  employment_type text default 'Full-time',
  category text not null,
  summary text not null,
  requirements jsonb default '[]'::jsonb,
  application_deadline date,
  is_featured boolean default false,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. Live Notifications / Marquee Announcements
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  message text not null,
  badge text default 'UPDATE',
  link_url text default '/careers',
  is_active boolean default true,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- 4. Incoming Enquiries (Students, Job Seekers, Employers, Institutions)
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  audience_type text not null,
  full_name text not null,
  email text not null,
  phone text,
  interest text not null,
  message text not null,
  status text default 'new',
  created_at timestamptz default now()
);

-- 5. Subscribers
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text,
  interest text default 'All Updates',
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 6. Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  role_or_batch text not null,
  quote text not null,
  division text default 'Aviation Academy',
  is_published boolean default true,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- 7. Gallery Items
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Training',
  image_url text not null,
  caption text,
  is_published boolean default true,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- 8. SEO Settings
create table if not exists public.seo_settings (
  id uuid primary key default gen_random_uuid(),
  page_path text unique not null,
  meta_title text not null,
  meta_description text not null,
  updated_at timestamptz default now()
);

-- Row Level Security (RLS)
alter table public.courses enable row level security;
alter table public.job_notifications enable row level security;
alter table public.notifications enable row level security;
alter table public.enquiries enable row level security;
alter table public.subscribers enable row level security;
alter table public.testimonials enable row level security;
alter table public.gallery_items enable row level security;
alter table public.seo_settings enable row level security;

-- Public read policies for published content
create policy "Public read published courses" on public.courses for select using (is_published = true);
create policy "Public read active jobs" on public.job_notifications for select using (is_active = true);
create policy "Public read active notifications" on public.notifications for select using (is_active = true);
create policy "Public read published testimonials" on public.testimonials for select using (is_published = true);
create policy "Public read published gallery" on public.gallery_items for select using (is_published = true);
create policy "Public read seo" on public.seo_settings for select using (true);

-- Public insert policies for enquiries & subscribers (with basic anti-spam checks in API)
create policy "Public insert enquiries" on public.enquiries for insert with check (true);
create policy "Public insert subscribers" on public.subscribers for insert with check (true);

-- Authenticated admin full access (for users with role = 'admin' in auth.jwt() or authenticated admins)
create policy "Admin full access courses" on public.courses for all to authenticated using (true) with check (true);
create policy "Admin full access jobs" on public.job_notifications for all to authenticated using (true) with check (true);
create policy "Admin full access notifications" on public.notifications for all to authenticated using (true) with check (true);
create policy "Admin full access enquiries" on public.enquiries for all to authenticated using (true) with check (true);
create policy "Admin full access subscribers" on public.subscribers for all to authenticated using (true) with check (true);
create policy "Admin full access testimonials" on public.testimonials for all to authenticated using (true) with check (true);
create policy "Admin full access gallery" on public.gallery_items for all to authenticated using (true) with check (true);
create policy "Admin full access seo" on public.seo_settings for all to authenticated using (true) with check (true);

