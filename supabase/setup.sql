-- LumieCreators, stage 1. Paste all of this into Supabase > SQL Editor and press Run, once.

create table public.brand_signups (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  status      text not null default 'new' check (status in ('new', 'contacted', 'matched', 'booked', 'not now')),
  name        text not null check (char_length(name) <= 100),
  business    text not null check (char_length(business) <= 150),
  email       text not null check (char_length(email) <= 200),
  phone       text check (char_length(phone) <= 40),
  suburb      text not null check (char_length(suburb) <= 100),
  category    text not null,
  budget      text not null,
  audience    text not null,
  goal        text not null,
  message     text check (char_length(message) <= 2000),
  team_notes  text
);

create table public.creator_signups (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  status      text not null default 'new' check (status in ('new', 'contacted', 'approved', 'matched', 'not now')),
  name        text not null check (char_length(name) <= 100),
  email       text not null check (char_length(email) <= 200),
  handle      text not null check (char_length(handle) <= 200),
  work_link   text check (char_length(work_link) <= 500),
  suburb      text not null check (char_length(suburb) <= 100),
  followers   integer check (followers >= 0),
  categories  text[] not null,
  styles      text[] not null default '{}',
  rate        text check (char_length(rate) <= 100),
  message     text check (char_length(message) <= 2000),
  is_adult    boolean not null check (is_adult),
  team_notes  text
);

create index on public.brand_signups (created_at desc);
create index on public.creator_signups (created_at desc);

-- Privacy: the public can't read or write these tables. Only the website's server can add to them,
-- and your team reads them by signing in to Supabase.
alter table public.brand_signups enable row level security;
alter table public.creator_signups enable row level security;
revoke all on public.brand_signups, public.creator_signups from anon, authenticated, service_role;
grant insert on public.brand_signups, public.creator_signups to service_role;
