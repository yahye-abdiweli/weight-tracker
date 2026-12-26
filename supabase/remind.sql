-- Phone reminders. Off for everyone until they switch them on in the app.
-- Deploy supabase/functions/remind first, with JWT checks off (it checks who is calling itself).
-- Replace YOUR-PROJECT below with your project's address.

create extension if not exists pg_net with schema extensions;
create extension if not exists pg_cron;

-- One row: the push signing keys (made by the function on first use) and the password the timer uses.
create table public.push_keys (
  id    boolean primary key default true check (id),
  vapid jsonb,
  tick  text not null default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '')
);
insert into public.push_keys default values;

-- One row per phone or computer with reminders on.
create table public.push_subs (
  endpoint text primary key,
  user_id  uuid not null references auth.users on delete cascade,
  sub      jsonb not null,
  times    jsonb not null default '{}',
  sent     jsonb not null default '{}',
  made     timestamptz not null default now()
);
create index push_subs_user on public.push_subs (user_id);

-- Only the function can reach either table.
alter table public.push_keys enable row level security;
alter table public.push_subs enable row level security;
revoke all on public.push_keys, public.push_subs from anon, authenticated;
grant select, update on public.push_keys to service_role;
grant select, insert, update, delete on public.push_subs to service_role;
grant select on public.docs to service_role;

-- Every 15 minutes, and only when somebody has reminders on.
select cron.schedule('reminders', '*/15 * * * *', $$
  select net.http_post(
    url := 'https://YOUR-PROJECT.supabase.co/functions/v1/remind',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-tick', (select tick from public.push_keys)),
    body := '{"do":"tick"}'::jsonb,
    timeout_milliseconds := 30000)
  where exists (select 1 from public.push_subs);
$$);
