-- ============================================================
-- SmartRise Studio Portfolio - Supabase Database & Storage Setup
-- ============================================================
-- 1. Create Portfolio Projects Table
create table if not exists public.portfolio_projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  category text not null check (category in ('graphic-design', 'video-editing', 'web-development')),
  description text default '',
  image_url text not null,
  full_screenshot_url text default '',
  video_url text default '',
  live_demo_url text default '',
  tags text[] default array[]::text[],
  client text default '',
  featured boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Ensure existing tables also get the full_screenshot_url column safely
alter table public.portfolio_projects
  add column if not exists full_screenshot_url text default '';

-- 2. Enable Row Level Security (RLS)
alter table public.portfolio_projects enable row level security;

-- 3. Public Read Access (Anyone can view portfolio items)
create policy "Public portfolio view access"
  on public.portfolio_projects for select
  using (true);

-- 4. Authenticated Admin Access (Only logged in admin can insert, update, delete)
create policy "Admin insert access"
  on public.portfolio_projects for insert
  to authenticated
  with check (true);

create policy "Admin update access"
  on public.portfolio_projects for update
  to authenticated
  using (true);

create policy "Admin delete access"
  on public.portfolio_projects for delete
  to authenticated
  using (true);

-- 5. Storage Bucket for Portfolio Images
insert into storage.buckets (id, name, public)
values ('portfolio-images', 'portfolio-images', true)
on conflict (id) do nothing;

create policy "Public image access"
  on storage.objects for select
  using (bucket_id = 'portfolio-images');

create policy "Admin image upload access"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-images');

create policy "Admin image delete access"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-images');
