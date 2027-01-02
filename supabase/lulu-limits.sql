-- LumieCreators, stage 3: daily message limits for Ask Lulu.
-- Paste all of this into Supabase > SQL Editor and press Run, once.

create table public.lulu_use (
  day   date not null,
  who   text not null check (char_length(who) <= 220),
  used  integer not null,
  primary key (day, who)
);
comment on table public.lulu_use is 'How many messages each person has sent Lulu today. Old days are cleared automatically.';

-- Counts one message. Returns true if it is allowed, false once the day's limit is reached.
create function public.count_lulu(p_who text, p_most integer) returns boolean
language plpgsql security definer set search_path = '' as $$
declare today date := (now() at time zone 'Australia/Melbourne')::date;
begin
  delete from public.lulu_use where day < today - 1;
  insert into public.lulu_use as u (day, who, used) values (today, p_who, 1)
  on conflict (day, who) do update set used = u.used + 1 where u.used < p_most;
  return found;
end $$;

-- Privacy: only the website's server can count, and nobody can read the table through the website.
alter table public.lulu_use enable row level security;
revoke all on public.lulu_use from anon, authenticated, service_role;
revoke all on function public.count_lulu(text, integer) from public, anon, authenticated;
grant execute on function public.count_lulu(text, integer) to service_role;
