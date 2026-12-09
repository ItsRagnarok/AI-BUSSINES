-- Setări mici ale aplicației (de ex. soldul de credite Claude API introdus manual)
-- și totalurile de cost calculate în baza de date, nu în pagină.
-- API-ul Anthropic nu are un endpoint pentru soldul rămas: utilizatorul îl
-- copiază din Console, iar aplicația scade ce a cheltuit de atunci.

create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.app_settings enable row level security;
revoke all on public.app_settings from anon, authenticated;

create or replace function public.credit_spend(p_since timestamptz default null)
returns table (today numeric, month numeric, total numeric, since_balance numeric, requests bigint)
language sql
stable
set search_path = public
as $$
  select
    coalesce(sum(cost_usd) filter (where created_at >= (date_trunc('day', now() at time zone 'Europe/Bucharest') at time zone 'Europe/Bucharest')), 0),
    coalesce(sum(cost_usd) filter (where created_at >= (date_trunc('month', now() at time zone 'Europe/Bucharest') at time zone 'Europe/Bucharest')), 0),
    coalesce(sum(cost_usd), 0),
    coalesce(sum(cost_usd) filter (where p_since is not null and created_at >= p_since), 0),
    count(*) filter (where stage = 'router')  -- o rutare pe cerere
  from public.usage_events;
$$;

revoke execute on function public.credit_spend(timestamptz) from public, anon, authenticated;
grant execute on function public.credit_spend(timestamptz) to service_role;
