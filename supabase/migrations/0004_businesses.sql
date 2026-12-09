-- Afaceri: memoria și conversațiile pot aparține unei afaceri anume
-- (ARTERA, Iusarymi, ALPORA, Muzicalist...). business_id null = general,
-- adică despre utilizator, valabil pentru toate afacerile.
-- Nu șterge și nu recreează nimic: doar adaugă o tabelă și două coloane.

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  url text,
  role text,                       -- ce face utilizatorul în afacerea asta
  created_at timestamptz not null default now()
);

alter table public.businesses enable row level security;
revoke all on public.businesses from anon, authenticated;

alter table public.memories add column if not exists business_id uuid references public.businesses(id) on delete set null;
alter table public.conversations add column if not exists business_id uuid references public.businesses(id) on delete set null;
create index if not exists memories_business_idx on public.memories (business_id);
create index if not exists conversations_business_idx on public.conversations (business_id, updated_at desc);

-- Unicitatea titlurilor devine pe afacere: „Obiectiv venit” poate exista
-- separat la ARTERA și la ALPORA.
drop index if exists public.memories_kind_title_key_uidx;
create unique index if not exists memories_kind_title_key_uidx
  on public.memories (kind, title_key, coalesce(business_id, '00000000-0000-0000-0000-000000000000'::uuid));

-- Căutarea în memorie primește filtrul de afacere: memoriile generale
-- plus cele ale afacerii alese. Fără filtru = toate.
drop function if exists public.match_memories(text, int);
create or replace function public.match_memories(query_text text, match_count int default 6, filter_business uuid default null)
returns table (id uuid, kind text, title text, content text, status text, created_at timestamptz, business_id uuid, score real)
language sql
stable
set search_path = public, extensions
as $$
  with q as (
    select ro_query(query_text) as tsq
  )
  select m.id, m.kind, m.title, m.content, m.status, m.created_at, m.business_id, ts_rank_cd(m.fts, q.tsq, 1) as score
  from memories m, q
  where q.tsq is not null and m.fts @@ q.tsq
    and (filter_business is null or m.business_id is null or m.business_id = filter_business)
  order by score desc
  limit match_count;
$$;

revoke execute on function public.match_memories(text, int, uuid) from public, anon, authenticated;
grant execute on function public.match_memories(text, int, uuid) to service_role;
