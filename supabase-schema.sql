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

-- 2. Grant Schema & Table Privileges (Fixes [42501] permission denied errors)
grant usage on schema public to anon, authenticated;
grant select on public.portfolio_projects to anon;
grant select, insert, update, delete on public.portfolio_projects to authenticated;

-- 3. Enable Row Level Security (RLS)
alter table public.portfolio_projects enable row level security;

-- 4. Public Read Access (Anyone can view portfolio items)
drop policy if exists "Public portfolio view access" on public.portfolio_projects;
create policy "Public portfolio view access"
  on public.portfolio_projects for select
  using (true);

-- 5. Authenticated Admin Access (Only logged in admin can insert, update, delete)
drop policy if exists "Admin insert access" on public.portfolio_projects;
create policy "Admin insert access"
  on public.portfolio_projects for insert
  to authenticated
  with check (true);

drop policy if exists "Admin update access" on public.portfolio_projects;
create policy "Admin update access"
  on public.portfolio_projects for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin delete access" on public.portfolio_projects;
create policy "Admin delete access"
  on public.portfolio_projects for delete
  to authenticated
  using (true);

-- 6. Storage Bucket for Portfolio Images
insert into storage.buckets (id, name, public)
values ('portfolio-images', 'portfolio-images', true)
on conflict (id) do nothing;

drop policy if exists "Public image access" on storage.objects;
create policy "Public image access"
  on storage.objects for select
  using (bucket_id = 'portfolio-images');

drop policy if exists "Admin image upload access" on storage.objects;
create policy "Admin image upload access"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-images');

drop policy if exists "Admin image update access" on storage.objects;
create policy "Admin image update access"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio-images')
  with check (bucket_id = 'portfolio-images');

drop policy if exists "Admin image delete access" on storage.objects;
create policy "Admin image delete access"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-images');
