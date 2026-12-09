-- 0003: memorie fără duplicate + costul fiecărui mesaj.
-- Aditivă și idempotentă: nu șterge și nu rescrie date existente.

-- 1. Cheie normalizată de titlu: fără diacritice, fără punctuație, litere mici,
--    spații comprimate. Două memorii de același tip cu aceeași cheie = duplicat.
alter table public.memories
  add column if not exists title_key text
  generated always as (
    btrim(regexp_replace(lower(public.f_unaccent(title)), '[^a-z0-9]+', ' ', 'g'))
  ) stored;

-- Indexul unic se creează doar dacă nu există deja duplicate (altfel ar eșua);
-- verificarea se face înainte de aplicare.
create unique index if not exists memories_kind_title_key_uidx
  on public.memories (kind, title_key);

-- 2. Jurnal de cost: un rând pentru fiecare apel către model (router, răspuns,
--    critic), legat de mesajul asistentului. Prețurile se salvează odată cu
--    rândul, ca istoricul să rămână corect și dacă prețurile se schimbă.
create table if not exists public.usage_events (
  id bigint generated always as identity primary key,
  conversation_id uuid references public.conversations(id) on delete cascade,
  message_id bigint references public.messages(id) on delete cascade,
  stage text not null check (stage in ('router', 'answer', 'critic', 'other')),
  model text not null,
  iteration int not null default 0,
  input_tokens int not null default 0,
  output_tokens int not null default 0,
  cache_read_tokens int not null default 0,
  cache_write_tokens int not null default 0,
  web_searches int not null default 0,
  tools jsonb not null default '[]'::jsonb,   -- uneltele cerute în acest apel
  cost_usd numeric(12, 6) not null default 0,
  duration_ms int,
  meta jsonb not null default '{}'::jsonb,   -- specialiști, effort, board etc.
  created_at timestamptz not null default now()
);

create index if not exists usage_events_message_idx on public.usage_events (message_id);
create index if not exists usage_events_created_idx on public.usage_events (created_at);

alter table public.usage_events enable row level security;
revoke all on public.usage_events from anon, authenticated;
