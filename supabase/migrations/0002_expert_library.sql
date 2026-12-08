-- Biblioteca expert: surse originale, niveluri de încredere, categorii și
-- domenii multiple. Doar adăugări: documentele și fragmentele existente
-- (stratul „fundamente”) rămân neschimbate; coloanele noi au valori implicite
-- goale, iar un `layer` NULL înseamnă document din stratul de fundamente.

-- ---------------------------------------------------------------------------
-- Surse originale (cărți, studii, rapoarte), citate în text cu [@cheie]
-- ---------------------------------------------------------------------------

create table if not exists public.sources (
  key text primary key check (key ~ '^[a-z0-9][a-z0-9-]*$'),
  authors text not null,
  year int,
  title text not null,
  venue text,
  kind text not null check (kind in (
    'meta-analysis', 'experiment', 'field-experiment', 'observational', 'academic-theory',
    'book-research', 'industry-report', 'practitioner', 'case-study', 'dataset'
  )),
  -- A: dovadă solidă · B: un studiu peer-reviewed · C: cercetare din industrie · D: experiență/opinie
  evidence text not null check (evidence in ('A', 'B', 'C', 'D')),
  status text not null default 'ok' check (status in ('ok', 'contestat', 'retras')),
  url text,
  doi text,
  finding text,
  caveats text,
  verification_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.sources enable row level security;
revoke all on table public.sources from anon, authenticated;

-- ---------------------------------------------------------------------------
-- Metadate noi pe documente și fragmente
-- ---------------------------------------------------------------------------

-- category: modulul (ex. "negotiation-science"); layer: 'expert' | 'upload' | NULL (= fundamente)
alter table public.documents add column if not exists category text;
alter table public.documents add column if not exists layer text;
-- Domeniile tuturor experților care folosesc documentul (pe lângă `specialist`, domeniul principal).
alter table public.documents add column if not exists domains text[] not null default '{}';

alter table public.chunks add column if not exists domains text[] not null default '{}';
-- Cheile surselor citate în fragment (proveniența fiecărui fragment).
alter table public.chunks add column if not exists source_keys text[] not null default '{}';

create index if not exists chunks_domains_idx on public.chunks using gin (domains);
create index if not exists documents_category_idx on public.documents (category);

-- ---------------------------------------------------------------------------
-- Căutarea hibridă, acum și pe domenii secundare, cu proveniența fragmentului
-- (tipul rezultatului se schimbă, deci funcția se recreează)
-- ---------------------------------------------------------------------------

drop function if exists public.match_chunks(text, extensions.vector, int, text[]);

create function public.match_chunks(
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
  score double precision,
  category text,
  layer text,
  source_keys text[]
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
       or c.domains && filter_specialists
  ),
  -- Pondere IDF (ca BM25): un termen rar contează mai mult decât unul frecvent.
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
  select c.id, c.document_id, d.title, c.heading, c.content, c.specialist, fused.score,
         d.category, d.layer, c.source_keys
  from fused
  join chunks c on c.id = fused.id
  join documents d on d.id = c.document_id
  order by fused.score desc
  limit match_count;
$$;

revoke execute on function public.match_chunks(text, extensions.vector, int, text[]) from public, anon, authenticated;
grant execute on function public.match_chunks(text, extensions.vector, int, text[]) to service_role;
