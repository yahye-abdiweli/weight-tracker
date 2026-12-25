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

-- Shortcuts sends a health total as text, one value a line, sometimes with a unit or a thousands comma.
create function public.watch_values(t text) returns numeric[]
language sql immutable set search_path = '' as $$
  select array_agg(m[1]::numeric) from (
    select regexp_match(replace(line, ',', ''), '(\d{1,9}(?:\.\d{1,9})?)') as m
    from regexp_split_to_table(left(t, 20000), '\n') as line) x
  where m is not null;
$$;

-- move: active calories. exercise: minutes. steps: a count. stand: minutes stood, one line for each hour of the day.
-- Answers with what it was sent, so the shortcut can show it. It never shows what is stored.
create function public.add_watch(key text, move text default null, exercise text default null, steps text default null,
  stand text default null, weight text default null, day date default null)
returns text language plpgsql security definer set search_path = '' as $$
declare
  who  uuid;
  old  jsonb;
  w    jsonb;
  v_move numeric := (select round(sum(x)) from unnest(public.watch_values(move)) x);
  v_ex   numeric := (select round(sum(x)) from unnest(public.watch_values(exercise)) x);
  v_step numeric := (select round(sum(x)) from unnest(public.watch_values(steps)) x);
  v_stand numeric := (select count(*) filter (where x >= 1) from unnest(public.watch_values(stand)) x having count(*) > 0);
  v_kg   numeric := round((public.watch_values(weight))[1], 2);
  d date := coalesce(day, (now() at time zone 'Europe/London')::date);
begin
  select user_id into who from public.watch_keys where key_hash = encode(sha256(add_watch.key::bytea), 'hex');
  if who is null then raise exception 'That key is not right. Make a new one in the app and paste it in again.'; end if;
  if d < current_date - 7 or d > current_date + 1 then raise exception 'That day is out of range.'; end if;
  if v_move > 10000 or v_ex > 1440 or v_step > 100000 or v_stand > 24 or v_kg not between 40 and 250 then
    raise exception 'A number looks wrong. Move %, Exercise %, Steps %, Stand %.', coalesce(v_move, 0), coalesce(v_ex, 0), coalesce(v_step, 0), coalesce(v_stand, 0);
  end if;
  w := jsonb_strip_nulls(jsonb_build_object('move', v_move, 'exercise', v_ex, 'steps', v_step, 'stand', v_stand));
  if w = '{}'::jsonb and v_kg is null then
    return 'Nothing arrived. Check that each field uses the Value of its Health Samples.';
  end if;
  -- An early run can hold part of a day, so a day's totals only ever go up.
  select data -> 'watch' into old from public.docs where user_id = who and path = 'days/' || to_char(d, 'YYYY-MM-DD');
  w := (select coalesce(jsonb_object_agg(k, greatest(v::numeric, (old ->> k)::numeric)), '{}'::jsonb) from jsonb_each_text(w) e(k, v));
  if v_kg is not null then w := w || jsonb_build_object('weight', v_kg); end if;
  insert into public.docs as t (user_id, path, data)
  values (who, 'days/' || to_char(d, 'YYYY-MM-DD'), jsonb_build_object('date', to_char(d, 'YYYY-MM-DD'), 'watch', w))
  on conflict (user_id, path) do update
    set data = public.merge_json(t.data, excluded.data), updated_at = clock_timestamp()
    where not coalesce(t.data -> 'watch', '{}'::jsonb) @> w;
  return 'Saved. ' || concat_ws(', ', 'Move ' || v_move, 'Exercise ' || v_ex, 'Stand ' || v_stand, 'Steps ' || v_step, 'Weight ' || v_kg) || '.';
end $$;

revoke execute on function public.new_watch_key(), public.watch_values(text), public.add_watch(text, text, text, text, text, text, date) from public, anon, authenticated;
grant execute on function public.new_watch_key() to authenticated;
grant execute on function public.add_watch(text, text, text, text, text, text, date) to anon;
