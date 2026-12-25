-- Apple Watch data, sent by an iPhone Shortcut.
-- The shortcut's key can only fill in the "watch" part of the last week's days.
-- It cannot read anything, and cannot touch what was typed into the app.

create table public.watch_keys (
  user_id  uuid primary key references auth.users on delete cascade,
  key_hash text not null unique
);
alter table public.watch_keys enable row level security;
revoke all on public.watch_keys from anon, authenticated;

-- Makes a new key for the signed-in person and cancels their old one. It is shown once.
create function public.new_watch_key() returns text
language plpgsql security definer set search_path = '' as $$
declare k text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  insert into public.watch_keys values (auth.uid(), encode(sha256(k::bytea), 'hex'))
  on conflict (user_id) do update set key_hash = excluded.key_hash;
  return k;
end $$;

create function public.add_watch(key text, day date, steps numeric default null, weight numeric default null, workout_minutes numeric default null)
returns void language plpgsql security definer set search_path = '' as $$
declare
  who uuid;
  old jsonb;
  w   jsonb;
begin
  select user_id into who from public.watch_keys where key_hash = encode(sha256(add_watch.key::bytea), 'hex');
  if who is null then raise exception 'unknown key'; end if;
  if day is null or day < current_date - 7 or day > current_date + 1 then raise exception 'day out of range'; end if;
  if steps not between 0 and 100000 or weight not between 40 and 250 or workout_minutes not between 0 and 1440 then
    raise exception 'value out of range';
  end if;
  -- The shortcut can send part of a day, so a day's totals only ever go up.
  select data -> 'watch' into old from public.docs where user_id = who and path = 'days/' || to_char(day, 'YYYY-MM-DD');
  steps := greatest(round(steps), case when steps is not null then (old ->> 'steps')::numeric end);
  workout_minutes := greatest(round(workout_minutes), case when workout_minutes is not null then (old ->> 'minutes')::numeric end);
  w := jsonb_strip_nulls(jsonb_build_object('steps', steps, 'weight', round(weight, 2), 'minutes', workout_minutes));
  if w = '{}'::jsonb then return; end if;
  insert into public.docs as d (user_id, path, data)
  values (who, 'days/' || to_char(day, 'YYYY-MM-DD'), jsonb_build_object('date', to_char(day, 'YYYY-MM-DD'), 'watch', w))
  on conflict (user_id, path) do update
    set data = public.merge_json(d.data, excluded.data), updated_at = clock_timestamp()
    where not coalesce(d.data -> 'watch', '{}'::jsonb) @> w;
end $$;

revoke execute on function public.new_watch_key(), public.add_watch(text, date, numeric, numeric, numeric) from public, anon, authenticated;
grant execute on function public.new_watch_key() to authenticated;
grant execute on function public.add_watch(text, date, numeric, numeric, numeric) to anon;
