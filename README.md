# AI Business Advisor

Consultant personal de business construit peste Claude: un board de 6 experți (vânzări, marketing, strategie, e-commerce, finanțe, psihologie & negociere) care răspunde pe baza bibliotecii tale de cunoștințe (RAG) și a memoriei afacerilor tale, și care îți spune când o idee nu stă în picioare.

## Arhitectura

```
Next.js 16 (Vercel) ──► /api/chat ──► Claude API (claude-opus-5-5)
                            │
                            ▼
               Supabase (Postgres + pgvector)
               ├─ documents / chunks   → biblioteca (RAG)
               ├─ memories             → profil, decizii, experimente, lecții, obiective
               └─ conversations / messages
```

Fluxul unui răspuns (`app/api/chat/route.ts`):

1. **Router** (`lib/router.ts`): Claude alege 1–3 experți, rescrie întrebarea în interogări de căutare, decide dacă e nevoie de web.
2. **RAG** (`lib/retrieval.ts`): căutare hibridă în bibliotecă (full-text românesc cu pondere IDF + vectori Voyage, combinate cu Reciprocal Rank Fusion), plus memoria de business.
3. **Board-ul de experți**: Claude răspunde cu metodologia experților aleși și poate apela unelte:
   - calculatoare deterministe (`lib/tools.ts`): unit economics SaaS, break-even, profit pe comandă e-commerce / ROAS, funnel invers;
   - `salveaza_in_memorie`: salvează singur decizii, experimente, lecții;
   - `cauta_in_biblioteca`: caută context suplimentar;
   - căutare web (opțional sau automat).
4. **Avocatul diavolului** (`CRITIC_SYSTEM_PROMPT`): un pas separat care contestă ipotezele, riscurile și propune variante mai bune.
5. Totul se salvează în conversație.

Moduri din interfață: **Avocatul diavolului** (pornit/oprit), **Board meeting** (fiecare expert își dă poziția, apoi sinteza), **Web** (automat / mereu / oprit).

## Pornire

### 1. Supabase

1. Creează un proiect pe [supabase.com](https://supabase.com).
2. În **SQL Editor**, rulează în ordine `supabase/migrations/0001_init.sql` și `0002_expert_library.sql`.
3. Din **Project Settings → API** iei `URL` și cheia `service_role`.

### 2. Variabile de mediu

Copiază `.env.example` în `.env.local` și completează:

| Variabilă | Obligatoriu | Ce e |
|---|---|---|
| `ANTHROPIC_API_KEY` | da | cheie de pe [console.anthropic.com](https://console.anthropic.com) |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | da | din Supabase. Cheia service_role stă doar pe server. |
| `APP_PASSWORD`, `SESSION_SECRET` | da în producție | parola de acces și un șir aleator (`openssl rand -hex 32`) |
| `VOYAGE_API_KEY` | recomandat | embeddings pentru căutare semantică ([voyageai.com](https://www.voyageai.com)). Fără ea, căutarea e doar full-text. |
| `ROUTER_MODEL`, `CRITIC_MODEL`, `CLAUDE_MODEL` | nu | implicit `claude-opus-5-5`. Pentru cost mai mic la rutare: `ROUTER_MODEL=claude-haiku-5-5`. |

### 3. Rulare locală și biblioteca de bază

```bash
npm install
npm run ingest   # indexează knowledge/ în Supabase (idempotent, re-rulează după modificări)
npm run dev
```

### 4. Deploy pe Vercel

Importă repo-ul în Vercel, adaugă aceleași variabile de mediu și dă deploy. `/api/chat` are `maxDuration = 300` de secunde.

## Biblioteca de cunoștințe

`knowledge/<expert>/*.md`: 18 documente de bază scrise original (sinteze, playbook-uri, cadre de lucru), câte 3 pentru fiecare expert. Fiecare fișier are frontmatter:

```yaml
---
title: Titlu
specialist: sales   # sales | marketing | strategy | ecommerce | finance | psychology | general
tags: [a, b]
---
```

### Biblioteca expert (nivelul 2)

`knowledge/expert/*.md`: module aprofundate pe 15 domenii (psihologia vânzărilor, negociere, pricing, decizii, SaaS etc.), construite din cercetare: studii academice, HBR / MIT SMR, rapoarte de consultanță și studii de caz. Regulile sunt în [`docs/standard-biblioteca-expert.md`](docs/standard-biblioteca-expert.md):

- fiecare afirmație importantă are sursa originală, citată cu `[@cheie]`, și un nivel de încredere: **A** (dovadă solidă), **B** (un studiu peer-reviewed), **C** (cercetare din industrie), **D** (experiență practică / opinie);
- sursele sunt în `knowledge/sources/*.json`, verificate (autori, an, publicație, rezultat), cu rezervele și replicările eșuate notate;
- fiecare fragment își păstrează cheile surselor (`chunks.source_keys`), deci răspunsul poate cita studiul original și nivelul lui;
- documentele au `category` (modulul) și `domains` (toți experții care îl folosesc).

```bash
npm run check:kb                       # validează: citări fără sursă, surse neverificate, duplicări
npm run ingest                         # importă sursele și modulele (fundamentele rămân neschimbate)
npx tsx scripts/gen-seed-sql.ts out/   # alternativ: SQL pentru Supabase SQL Editor
```

Poți adăuga documente:
- ca fișiere `.md` în `knowledge/`, urmate de `npm run ingest`;
- din aplicație (**Bibliotecă**): PDF, `.md`, `.txt` sau text lipit. PDF-urile sunt citite în browser, iar pe server ajunge doar textul.

> Pragurile fiscale și legale din documente (TVA, e-Factura, regimuri de impozitare, comisioane eMAG) sunt orientative și se schimbă. Verifică-le cu un contabil înainte să iei decizii pe baza lor.

## Memoria de business

Pagina **Memorie**: profilul afacerilor, obiective, decizii, experimente (cu rezultate), lecții (din cărți, interviuri, greșeli). Profilul, obiectivele, ce e fixat și tot ce e **în așteptare** intră în fiecare răspuns. Restul e căutat după relevanță. Advisorul semnalează deciziile în așteptare legate de subiect și propune cum să le deblochezi.

**Jurnal de decizii:** la deciziile și experimentele importante, advisorul salvează și predicția măsurabilă, încrederea (%) și data de revizuire. La termen, întreabă ce s-a întâmplat și notează lecția.

## Motorul de decizie

Pe lângă calculatoarele financiare, advisorul are unelte deterministe pentru decizii: `matrice_decizie` (alternative × criterii ponderate, cu test de robustețe: ce schimbare de pondere răstoarnă decizia), `valoare_asteptata` (scenarii, probabilitate de pierdere, risc de ruină), `impact_schimbare_pret` (volumul necesar la reduceri/scumpiri) și `dimensiune_piata` (TAM/SAM/SOM de jos în sus). Promptul îl obligă să compare alternative, să-și arate dovezile și să spună când informația nu ajunge pentru o concluzie.

## Securitate

- Toate tabelele au RLS activ fără politici: doar serverul (service role) le poate accesa, iar cheia publică nu vede nimic.
- Acces prin parolă unică, cu sesiune într-un cookie HttpOnly semnat HMAC (`proxy.ts`, `lib/auth.ts`).
- Fragmentele din bibliotecă și memoria sunt trimise lui Claude ca date, nu ca instrucțiuni.

## Ce urmează (faza 2)

- **Deblocare decizii proactivă**: notificări (email / WhatsApp / push) când o decizie e în așteptare de prea mult timp.
- **Research Mode extins**: analiză de concurență programată (ex. săptămânal).
- **Import automat de notițe**: lecții din podcasturi și interviuri (transcriere → lecții în memorie).
- **Autentificare multi-utilizator** (Supabase Auth), dacă aplicația devine produs.
