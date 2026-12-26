-- The budget app's table, separate from the tracker's docs. Run after schema.sql, which has merge_json.
-- Each person can only ever see and change their own rows.
create table public.budget_docs (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  path       text not null check (path ~ '^(months|manual|ticks|rules|refunds|debts|limits|settings|plan|tx/\d{4}-\d\d)$'),
  data       jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 524288),
  updated_at timestamptz not null default clock_timestamp(),
  primary key (user_id, path)
);
alter table public.budget_docs enable row level security;
revoke all on public.budget_docs from public, anon, authenticated;
grant select, insert, update on public.budget_docs to authenticated;
create policy "own rows" on public.budget_docs for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Runs as the signed-in person, so the policy above applies. A null value marks a removed entry.
create function public.save_budget(changes jsonb) returns void
language sql security invoker set search_path = '' as $$
  insert into public.budget_docs as d (path, data)
  select key, value from jsonb_each(changes) order by key
  on conflict (user_id, path) do update
    set data = public.merge_json(d.data, excluded.data), updated_at = clock_timestamp();
$$;
revoke all on function public.save_budget(jsonb) from public, anon;
grant execute on function public.save_budget(jsonb) to authenticated;
