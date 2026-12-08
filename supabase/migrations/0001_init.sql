-- AI Business Advisor — schema inițială
-- Rulează în Supabase SQL Editor sau cu `supabase db push`.

create extension if not exists vector with schema extensions;
create extension if not exists unaccent with schema extensions;

-- unaccent nu e IMMUTABLE, deci nu poate fi folosit într-o coloană generată.
-- Wrapper-ul fixează dicționarul, ceea ce îl face sigur de marcat IMMUTABLE.
create or replace function public.f_unaccent(text)
returns text
language sql
immutable
parallel safe
strict
set search_path = ''
as $$ select extensions.unaccent('extensions.unaccent'::regdictionary, $1) $$;

-- ---------------------------------------------------------------------------
-- Knowledge base
-- ---------------------------------------------------------------------------

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  source text not null unique,          -- ex: "knowledge/sales/negociere.md" sau "upload:carte.pdf"
  specialist text not null default 'general',
  tags text[] not null default '{}',
  checksum text not null,
  char_count int not null default 0,
  chunk_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chunks (
  id bigint generated always as identity primary key,
  document_id uuid not null references public.documents(id) on delete cascade,
  chunk_index int not null,
  heading text,
  content text not null,
  specialist text not null default 'general',
  embedding extensions.vector(1024),     -- Voyage voyage-3.5 (opțional)
  fts tsvector generated always as (
    to_tsvector('romanian', public.f_unaccent(coalesce(heading, '') || ' ' || content))
  ) stored
);

create index if not exists chunks_document_idx on public.chunks (document_id);
create index if not exists chunks_specialist_idx on public.chunks (specialist);
create index if not exists chunks_fts_idx on public.chunks using gin (fts);
create index if not exists chunks_embedding_idx on public.chunks
  using hnsw (embedding extensions.vector_cosine_ops);


-- Postgres nu are listă de stopwords pentru română, iar pe Supabase nu putem
-- adăuga fișiere de dicționar. Construim interogarea full-text aici: stem
-- românesc, fără diacritice, fără cuvinte de umplutură și fără cuvinte foarte
-- scurte, cu OR între termeni (merge cu întrebări formulate natural).
create or replace function public.ro_terms(q text)
returns text[]
language sql
stable
set search_path = public, extensions
as $$
  with stop as (
    select tsvector_to_array(to_tsvector('romanian', f_unaccent(
      'cum care pentru este sunt ce din la cu pe si sau mai cat cand unde fi are am ai au un una unei unui ' ||
      'prea foarte spune spun vreau vrea face fac poate pot trebuie despre acest aceasta asta acesta ceva doar ' ||
      'daca dar nu da meu mea mei tau ta lui lor noi voi el ea eu tu ne va le se sa lor ori tot toate toti ' ||
      'cine catre fara prin dupa intre sub peste mult multa multe putin bine cel cea cei cele avem aveti'
    ))) as words
  )
  select coalesce(array_agg(distinct l), '{}')
  from unnest(tsvector_to_array(to_tsvector('romanian', f_unaccent(q)))) as l, stop
  where length(l) > 2 and l <> all (stop.words)
$$;

create or replace function public.ro_query(q text)
returns tsquery
language sql
stable
set search_path = public, extensions
as $$
  select nullif(string_agg(quote_literal(t), ' | '), '')::text::tsquery from unnest(ro_terms(q)) as t
$$;

-- Căutare hibridă: full-text (stemmer românesc, fără diacritice) + vector,
-- combinate cu Reciprocal Rank Fusion. Fără embedding → doar full-text.
create or replace function public.match_chunks(
  query_text text,
  query_embedding extensions.vector(1024) default null,
  match_count int default 8,
  filter_specialists text[] default null
)
returns table (
  id bigint,
  document_id uuid,
  document_title text,
  heading text,
  content text,
  specialist text,
  score double precision
)
language sql
stable
set search_path = public, extensions
as $$
  with q as (
    select ro_query(query_text) as tsq
  ),
  scoped as (
    select c.*
    from chunks c
    where filter_specialists is null
       or c.specialist = any(filter_specialists)
       or c.specialist = 'general'
  ),
  -- Pondere IDF (ca BM25): un termen rar („scump”) contează mai mult decât unul
  -- frecvent („client”). Scor = suma IDF a termenilor găsiți + rangul clasic.
  terms as (
    select t,
           ln(1 + (select count(*) from chunks)::float
                / (1 + (select count(*) from chunks c where c.fts @@ quote_literal(t)::tsquery))) as idf
    from unnest(ro_terms(query_text)) as t
  ),
  fts_scored as (
    select s.id,
           (select coalesce(sum(terms.idf), 0) from terms where s.fts @@ quote_literal(terms.t)::tsquery)
             + ts_rank_cd(s.fts, q.tsq, 1) as sc
    from scoped s, q
    where q.tsq is not null and s.fts @@ q.tsq
  ),
  fts as (
    select id, row_number() over (order by sc desc) as rnk
    from fts_scored
    order by sc desc
    limit 40
  ),
  vec as (
    select s.id, row_number() over (order by s.embedding <=> query_embedding) as rnk
    from scoped s
    where query_embedding is not null and s.embedding is not null
    order by s.embedding <=> query_embedding
    limit 40
  ),
  fused as (
    select coalesce(f.id, v.id) as id,
           coalesce(1.0 / (50 + f.rnk), 0) + coalesce(1.0 / (50 + v.rnk), 0) as score
    from fts f
    full outer join vec v on f.id = v.id
  )
  select c.id, c.document_id, d.title, c.heading, c.content, c.specialist, fused.score
  from fused
  join chunks c on c.id = fused.id
  join documents d on d.id = c.document_id
  order by fused.score desc
  limit match_count;
$$;

-- ---------------------------------------------------------------------------
-- Memorie de business (profil, decizii, experimente, obiective)
-- ---------------------------------------------------------------------------

create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  -- profil: cine ești / ce afaceri ai · decizie: decizie luată · experiment: ce ai încercat și rezultatul
  -- lectie: lecții notate (cărți, interviuri, greșeli) · obiectiv: ținte · fapt: orice alt context
  kind text not null check (kind in ('profil', 'decizie', 'experiment', 'lectie', 'obiectiv', 'fapt')),
  title text not null,
  content text not null,
  -- 'deschis' = decizie/experiment în așteptare (de deblocat), 'inchis' = rezolvat
  status text not null default 'inchis' check (status in ('deschis', 'inchis')),
  due_date date,
  pinned boolean not null default false,
  source text not null default 'manual',  -- 'manual' sau 'ai'
  created_at timestamptz not null default now(),
  fts tsvector generated always as (
    to_tsvector('romanian', public.f_unaccent(title || ' ' || content))
  ) stored
);

create index if not exists memories_fts_idx on public.memories using gin (fts);

-- Caută în jurnalul de lecții / decizii / experimente (full-text, OR între termeni).
create or replace function public.match_memories(query_text text, match_count int default 6)
returns table (id uuid, kind text, title text, content text, status text, created_at timestamptz, score real)
language sql
stable
set search_path = public, extensions
as $$
  with q as (
    select ro_query(query_text) as tsq
  )
  select m.id, m.kind, m.title, m.content, m.status, m.created_at, ts_rank_cd(m.fts, q.tsq, 1) as score
  from memories m, q
  where q.tsq is not null and m.fts @@ q.tsq
  order by score desc
  limit match_count;
$$;

-- ---------------------------------------------------------------------------
-- Conversații
-- ---------------------------------------------------------------------------

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  title text not null default 'Conversație nouă',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists messages_conversation_idx on public.messages (conversation_id, id);

-- ---------------------------------------------------------------------------
-- Securitate: RLS activ, fără politici → doar service role (server) are acces.
-- Cheia anon/publishable nu poate citi nimic.
-- ---------------------------------------------------------------------------

alter table public.documents enable row level security;
alter table public.chunks enable row level security;
alter table public.memories enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;

revoke execute on function public.match_chunks(text, extensions.vector, int, text[]) from public, anon, authenticated;
revoke execute on function public.match_memories(text, int) from public, anon, authenticated;
grant execute on function public.match_chunks(text, extensions.vector, int, text[]) to service_role;
grant execute on function public.match_memories(text, int) to service_role;
revoke execute on function public.ro_query(text) from public, anon, authenticated;
revoke execute on function public.ro_terms(text) from public, anon, authenticated;
grant execute on function public.ro_query(text) to service_role;
grant execute on function public.ro_terms(text) to service_role;
