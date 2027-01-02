-- LumieCreators, stage 2: creator profiles and brand approval.
-- Paste all of this into Supabase > SQL Editor and press Run, once.

-- One row per creator. They only appear on the website when "show" is ticked.
create table public.creators (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  show        boolean not null default false,
  featured    boolean not null default false,
  name        text not null check (char_length(name) between 1 and 100),
  suburb      text not null check (char_length(suburb) between 1 and 100),
  short       text not null check (char_length(short) between 1 and 80),
  about       text not null check (char_length(about) between 1 and 600),
  covers      text not null,
  styles      text,
  instagram   text check (char_length(instagram) <= 60),
  followers   integer check (followers >= 0),
  videos      text,
  brands      text,
  photo       text
);
comment on column public.creators.show is 'Tick only after the creator has said yes to a public profile.';
comment on column public.creators.featured is 'Shown to everyone, before they log in.';
comment on column public.creators.covers is 'Separate with commas: Food and drink, Shopping and fashion, Travel and stays, Events';
comment on column public.creators.styles is 'Separate with commas: Cinematic, Honest reviews, Funny, Storytelling, Polished photos, Fast guides';
comment on column public.creators.videos is 'Links that start with https://, separated by commas';
comment on column public.creators.photo is 'File name in Storage > creator-photos, such as mia.jpg';

-- Brands waiting to see every creator. Tick "approved" to let one in, untick it to shut them out.
create table public.brand_access (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  approved    boolean not null default false,
  email       text not null unique check (email = lower(email) and char_length(email) <= 200),
  business    text not null check (char_length(business) between 1 and 150),
  link        text not null check (char_length(link) between 1 and 300)
);

-- Privacy: the public can't read these. The website's server can read them and add a request,
-- but it can't approve anyone.
alter table public.creators enable row level security;
alter table public.brand_access enable row level security;
revoke all on public.creators, public.brand_access from anon, authenticated, service_role;
grant select on public.creators, public.brand_access to service_role;
grant insert (email, business, link) on public.brand_access to service_role;

-- A private place for creator photos.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('creator-photos', 'creator-photos', false, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;
