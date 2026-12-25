-- One row per saved item: a day, a gym session, or the settings.
-- Each person can only ever see and change their own rows.

create table public.docs (
  user_id    uuid not null default auth.uid() references auth.users on delete cascade,
  path       text not null check (path ~ '^(days/\d{4}-\d\d-\d\d|sessions/\d{4}-\d\d-\d\d_[a-z]+|settings/main)$'),
  data       jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 65536),
  updated_at timestamptz not null default clock_timestamp(),
  primary key (user_id, path)
);
create index docs_updated on public.docs (user_id, updated_at);

alter table public.docs enable row level security;
create policy "own rows" on public.docs for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

revoke all on public.docs from anon, authenticated;
grant select, insert, update on public.docs to authenticated;

-- Merges b into a, field by field, so edits made on two devices are both kept.
create function public.merge_json(a jsonb, b jsonb) returns jsonb
language plpgsql immutable set search_path = '' as $$
begin
  if jsonb_typeof(a) is distinct from 'object' or jsonb_typeof(b) is distinct from 'object' then
    return b;
  end if;
  return a || coalesce(
    (select jsonb_object_agg(e.key, case when a ? e.key then public.merge_json(a -> e.key, e.value) else e.value end)
     from jsonb_each(b) e), '{}'::jsonb);
end $$;

-- Saves several changes at once: {"days/2027-01-31": {"steps": 9000}, ...}
create function public.save_docs(changes jsonb) returns void
language sql security invoker set search_path = '' as $$
  insert into public.docs as d (path, data)
  select key, value from jsonb_each(changes) order by key
  on conflict (user_id, path) do update
    set data = public.merge_json(d.data, excluded.data), updated_at = clock_timestamp();
$$;

revoke execute on function public.merge_json(jsonb, jsonb), public.save_docs(jsonb) from public, anon;
grant execute on function public.merge_json(jsonb, jsonb), public.save_docs(jsonb) to authenticated;
