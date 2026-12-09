# ElectroMind v2: analiză, arhitectură și roadmap

Data: 9 decembrie 2026. Documentul răspunde la cerința „Next phase: Advanced AI Business Intelligence & Advisory System” și pornește de la **ce există deja în cod și în baza de date**, nu de la zero. Regula de bază: nu construim nimic ce nu putem demonstra, printr-un test, că îmbunătățește răspunsurile.

---

## 1. Ce există și funcționează (inspectat în cod și în Supabase)

| Zonă | Ce face acum | Unde |
|---|---|---|
| **Master Advisor** | Un singur apel Claude Opus 5.5 cu thinking adaptiv, care primește biblioteca, memoria și uneltele și răspunde ca „board” | `app/api/chat/route.ts`, `lib/prompts.ts` |
| **Rutare** | Un apel scurt cu output structurat (zod) alege specialiștii, interogările pentru bibliotecă, dacă e nevoie de web și complexitatea (care setează effort-ul) | `lib/router.ts` |
| **6 specialiști** | Vânzări, marketing, strategie, e-commerce, finanțe, psihologie/negociere. **Sunt lentile de prompt, nu agenți separați**, și e corect așa (vezi §3) | `lib/specialists.ts` |
| **Avocatul diavolului** | Al doilea apel, independent, care critică răspunsul: erori de raționament, alternativa ignorată, riscuri | `CRITIC_SYSTEM_PROMPT` |
| **Board meeting** | Mod în care toți specialiștii analizează și Master Advisor sintetizează | `BOARD_MEETING_INSTRUCTION` |
| **Protocol de analiză** | 7 pași: încadrare → verificarea premiselor → alternative (inclusiv „nu fac nimic”) → dovezi cu nivel A–D → cifre, risc, cost de oportunitate → suficiența informației → recomandare cu încredere și criterii de oprire | `lib/prompts.ts` |
| **Unelte deterministe** | Unit economics SaaS, break-even, comandă e-commerce, funnel invers, matrice de decizie (cu sensibilitate), valoare așteptată (cu risc de ruină), impact schimbare de preț, TAM/SAM/SOM bottom-up | `lib/tools.ts`, `lib/decision-tools.ts` |
| **Web** | Unealta web_search de la Anthropic, max 5 căutări pe răspuns | `WEB_SEARCH_TOOL` |
| **Bibliotecă (RAG)** | 18 documente fundamentale / 185 fragmente în Supabase. Căutare hibridă (full-text în română + vectori opțional, combinate prin RRF), filtrare pe specialist, citare per fragment | `match_chunks`, `lib/retrieval.ts` |
| **Strat expert** | Schemă pentru surse originale (`sources`: nivel de dovadă A–D, status, DOI/URL), citări `[@cheie]` per fragment, `layer`/`category`/`domains`. Migrarea 0002 e aplicată | `supabase/migrations/0002_expert_library.sql` |
| **15 module expert** | ~79.000 de cuvinte, 405 fragmente, 234 de surse, validator `npm run check:kb`. **Încă neîncărcate în Supabase**: 9 surse nu sunt verificate | `knowledge/expert/`, `knowledge/sources/` |
| **Memorie de business** | Tipurile profil / decizie / experiment / lecție / obiectiv / fapt, cu status deschis/închis, termen și jurnal de decizii (predicție + încredere + dată de revizuire; termenele depășite sunt marcate) | tabela `memories` |
| **UI** | Chat cu streaming, surse cu badge de nivel, dashboard, bibliotecă, memorie, login cu parolă | `app/` |
| **Securitate** | RLS fără politici: doar serverul (service_role) citește. Sesiune semnată. Cheile stau doar în Vercel | `proxy.ts`, migrări |

**Concluzie:** fundația pentru „advisor” e solidă. Lipsește partea de **intelligence**, adică cercetare profundă, date structurate despre piață, concurenți și lead-uri, și **măsurare**.

## 2. Ce lipsește, în ordinea impactului

1. **Evaluare (cel mai important).** Nu există niciun test care să spună dacă un răspuns e bun. Fără el, orice agent nou e o presupunere. ChatGPT o cere la §8, iar eu o pun pe primul loc.
2. **Biblioteca expert nu e încă în producție.** Cele 15 module așteaptă verificarea ultimelor 9 surse. Căutarea semantică e oprită (lipsește `VOYAGE_API_KEY`), deci întrebările formulate altfel decât în text găsesc mai puțin.
3. **Vizibilitate pe cost.** Nu se salvează `usage` (tokeni) per mesaj, deci nu știm cât costă de fapt un răspuns.
4. **Cercetare profundă.** Acum avem maxim 5 căutări în același apel cu răspunsul. Nu există citirea paginilor (web_fetch), „registru de afirmații” (fapt / estimare / ipoteză + sursă) sau rulare în fundal pentru sarcini de câteva minute.
5. **Memorie structurată.** Memoria e o listă de notițe. Lipsesc entitățile (afacere, produs, segment de clienți, concurent), separarea dintre fapt, presupunere și ipoteză și legătura dintre decizie și rezultatul ei măsurat.
6. **Format de recomandare impus.** Cele 8 întrebări (ce, de ce, dovezi, ce poate merge prost, resurse, impact financiar, metrici, pașii următori) sunt doar cerute în prompt, nu verificate.
7. **Modelare financiară liberă.** Calculatoarele sunt fixe. Lipsesc scenariile pe 12–36 de luni, cash-flow-ul, cohortele și analiza unui CSV sau Excel încărcat.
8. **Lead-uri și pipeline.** Nu există nimic: nici surse de date despre firme, nici scoring, nici tabel de prospecți.
9. **Integrări cu afacerile tale reale.** Shopify, Google Analytics, CRM: datele reale bat orice benchmark din bibliotecă.

## 3. Arhitectura recomandată și de ce nu 8 agenți

### Principiu

Un sub-agent separat se justifică doar pentru (a) **izolarea contextului**, când citește 30 de pagini și întoarce 1 pagină de concluzii, sau (b) **paralelism**. „Expertiza” nu se obține din agenți separați. Ea vine din prompt, bibliotecă și unelte, pe care le avem deja. Mai mulți agenți înseamnă cost de 3–10 ori mai mare, latență, pierderi de informație între ei și erori greu de urmărit.

### Ce devine fiecare „agent” propus

| Propus de ChatGPT | Decizie | Implementare |
|---|---|---|
| Master Business Advisor | **Păstrat, extins** | Bucla actuală. Primește o unealtă nouă, `cercetare_aprofundata`, și formatul de recomandare impus |
| Research Agent | **Singurul sub-agent real** | Worker cu context propriu: web_search + web_fetch, 10–30 de căutări, întoarce un **registru de afirmații** (afirmație, tip: fapt / estimare / opinie, sursă, dată, încredere). Rulează în fundal |
| Market Intelligence | **Mod al Research Agent** | Șablon de cercetare: mărimea pieței bottom-up, segmente, cerere, tendințe, plus unealta `dimensiune_piata` existentă |
| Competitor Intelligence | **Mod al Research Agent + tabel** | Șablon: concurenți, prețuri, poziționare, recenzii, puncte slabe. Rezultatul se salvează în tabela `competitors` și se poate reîmprospăta |
| Lead Generation | **Unealtă + tabel, cu aprobare umană** | Căutarea de firme (date publice despre companii), un scoring cu criterii definite de tine și tabela `leads`. Fără trimitere automată de emailuri |
| Sales Intelligence | **Specialist existent** (vânzări + negociere) | Are deja biblioteca. Adăugăm acces la `leads` și la istoricul obiecțiilor din memorie |
| Financial Analyst | **Unelte deterministe + code execution** | Calculatoarele rămân. Pentru modele libere (scenarii, cohorte, CSV) folosim unealta de execuție de cod de la Anthropic: cifrele vin din cod, nu „din cap” |
| Growth Strategist | **Specialist existent** (marketing + strategie) | Plus un jurnal de experimente (ipoteză → metrică → rezultat) |
| Business Model Analyst | **Specialist existent** (strategie + finanțe) | Plus modulul expert 08 (inovarea modelului de business) |
| Critic / evaluator | **Păstrat separat** (independența e chiar rostul lui) | Devine „auditor de dovezi”: verifică afirmațiile față de surse, cele 8 întrebări și cifrele față de rezultatul uneltelor |

### Fluxul unei cereri

```
întrebare
  → Router (model mic, ieftin): specialiști, interogări, nevoie de web/cercetare, tip de sarcină
  → Context: bibliotecă (doar fragmentele peste un prag de relevanță) + memorie structurată + date proprii (leads/concurenți)
  → Master Advisor (Opus 5.5) cu unelte:
        calculatoare · code execution · căutare în bibliotecă · memorie
        web_search / web_fetch (rapid, ≤5)
        cercetare_aprofundata → job în fundal → Research Agent → registru de afirmații
  → Răspuns în formatul impus (cele 8 întrebări, pentru recomandări)
  → Auditor de dovezi (al doilea apel, independent)
  → Salvare: mesaj + usage/cost + afirmații + decizii propuse (confirmate de tine)
```

### Biblioteca în acest flux

- **Calitatea, nu volumul:** introducem un **prag de relevanță**, ca să nu umplem contextul cu 10 fragmente slabe. Măsurăm recall@5 pe un set de întrebări „de aur”, cu documentul corect cunoscut dinainte, înainte și după fiecare schimbare (embeddings, reranking).
- **Cunoaștere stabilită vs. descoperiri noi:** biblioteca (nivel A–D, verificată) e marcată separat de rezultatele web (datate, neverificate). Promptul cere deja ca cele două să fie distinse, iar auditorul o va verifica.
- **Citare:** fragmentele expert au deja sursa originală atașată. Pentru web citez URL-ul și data accesării.
- **Extindere:** module noi doar dacă evaluarea arată goluri (întrebări la care sistemul răspunde slab dintr-un domeniu), nu „ca să fie mai multe”.

### Memoria v2 (migrare aditivă, nu șterge nimic)

- `entities`: afacere, produs, segment, concurent, partener, cu legături între ele.
- `memories` primește coloanele `certainty` (fapt / estimare / ipoteză / opinie), `entity_id` și `valid_until`.
- `decisions` și `experiments`: ipoteză, metrică, prag de succes, rezultat real și lecție, legate între ele.
- Tot ce propune AI-ul ajunge **propus**, nu salvat direct; tu confirmi din UI. Asta previne și dublurile, cum e obiectivul care apare acum de două ori în „Acțiuni de deblocat”.

## 4. Unelte externe: ce merită și ce nu

| Nevoie | Recomandare | Cost / observații |
|---|---|---|
| Căutare web | web_search de la Anthropic (există) | ~10 $ / 1.000 de căutări + tokenii rezultatelor |
| Citirea paginilor | web_fetch de la Anthropic | doar tokenii citiți |
| Calcule și analiză de date | code execution de la Anthropic | în tokeni / timp de rulare; cifrele devin verificabile |
| Date despre firme din România | API-ul public ANAF (verificare după CUI, gratuit). Pentru cifre de afaceri și administratori, un furnizor plătit (de tip termene.ro / listafirme), **doar dacă lead-gen devine o prioritate dovedită** | abonament lunar; de ales după un test |
| SEO / concurență online | DataForSEO (pay-per-call, ieftin), opțional | de câțiva cenți pe interogare |
| Datele afacerilor tale | Shopify, Google Analytics | cel mai mare impact per efort, dacă afacerea e acolo |
| Email | **doar ciorne** (Gmail draft), trimiterea o faci tu | fără trimitere automată |
| Task tracking | intern (tabela de decizii și acțiuni) | fără Asana/Notion până nu e nevoie |

**Limite oneste:**
- Agentul nu poate accesa date private ale altor firme.
- Nu poate trimite nimic în numele tău fără integrare și aprobarea ta.
- Pentru lead-uri cu date personale (numele și emailul unui decident) se aplică GDPR, deci e nevoie de o bază legală (interes legitim documentat), de opt-out și de prudență la cold email.

## 5. Costuri estimate

Prețuri API actuale, per 1M de tokeni:

| Model | Input | Output | Citire din cache |
|---|---|---|---|
| Opus 5.5 | 4 $ | 20 $ | 0,20 $ |
| Sonnet 5.5 | 2 $ | 10 $ | — |
| Haiku 5.5 | 0,10 $ | 0,50 $ | — |

Căutare web: 10 $ / 1.000 de căutări. Tokenii din tabelul de mai jos sunt **estimări**: primul pas din roadmap e să-i măsurăm.

| Tip de cerere | Ce consumă (estimat) | Cost estimat |
|---|---|---|
| Întrebare simplă | router + ~15k input / ~3k output + critic | **0,15–0,30 $** |
| Strategie complexă / board + web | ~40k input / ~8k output + 3–5 căutări + critic | **0,50–1,20 $** |
| Cercetare aprofundată (piață / concurenți) | 15–30 de căutări, 10–20 de pagini citite, sinteză | **2–6 $ / raport** |
| Rulare completă a evaluării (30 de scenarii + judecător) | | **15–25 $ / rulare** |

**Scenariu lunar** (20 de întrebări/zi + 4 rapoarte de cercetare/săptămână): **~200–350 $/lună în API**. Reduceri realiste:
- **Router pe Haiku 5.5:** costul rutării devine practic zero.
- **Prompt caching pe promptul de sistem și pe unelte:** partea fixă se plătește cu 0,20 $/M în loc de 4 $/M.
- **Effort scăzut pentru întrebările simple.**

Cu acestea, ținta e **~100–200 $/lună**, de verificat după măsurare.

Infrastructură:

| Serviciu | Plan gratuit | Recomandare |
|---|---|---|
| Vercel | Hobby: gratuit, dar e pentru uz necomercial și are limită de durată a funcțiilor | **Pro, ~20 $/lună**, când adaugăm joburile de cercetare de câteva minute |
| Supabase | Free: 500 MB, dar proiectul se pune pe pauză după o săptămână fără activitate | **Pro, ~25 $/lună**, pentru backup-uri și fără pauză |
| Voyage embeddings | — | câțiva cenți pentru toată biblioteca |

## 6. Roadmap prioritizat

Fiecare fază are o **poartă**: trece mai departe doar dacă scorul la evaluare crește sau nu scade. Altfel o simplificăm sau o scoatem.

| Fază | Ce | De ce acum | Efort |
|---|---|---|---|
| **0. Stabilizare** | Salvare usage/cost per mesaj · router pe Haiku 5.5 · prompt caching · finalizarea verificării celor 9 surse și încărcarea celor 15 module · `VOYAGE_API_KEY` | Fără cost măsurat și fără biblioteca completă, orice comparație e falsă | 1–2 zile |
| **1. Evaluare + baseline** | 30 de scenarii pe 7 categorii, inclusiv capcane: premisă greșită, informație insuficientă, „statistică” inventată cerută. Judecător cu rubrică (exactitate, surse, raționament, completitudine, utilitate, cele 8 întrebări) + verificări automate (cifre = rezultatul uneltelor, citări existente). Pagină de rezultate în app | Stabilește nivelul de azi și devine arbitrul tuturor fazelor | 2–3 zile |
| **2. Recomandare impusă + memorie v2** | Cardul de recomandare cu cele 8 întrebări (output structurat pentru decizii) · entități · certitudine · decizii legate de rezultate · confirmare înainte de salvare | Cea mai mare creștere de calitate per efort, deci prima după baseline | 3–4 zile |
| **3. Research Agent** | Joburi în fundal (tabela `jobs` + rulare pas cu pas) · web_fetch · registru de afirmații · șabloane pentru piață și concurenți · tabela `competitors` · rapoarte salvate | Prima capacitate cu adevărat nouă: cercetare la zi, cu dovezi | 4–6 zile |
| **4. Analist financiar** | Code execution · modele de scenarii și cash-flow · încărcare CSV/Excel · grafice | Cifrele tale reale în loc de ipoteze | 3–4 zile |
| **5. Lead-uri și pipeline** | Surse publice (ANAF) + scoring definit de tine · tabela `leads` · ciorne de outreach cu aprobare · GDPR | Doar după ce știi exact pe cine vrei să vânezi (faza 2–3 o clarifică) | 4–5 zile |
| **6. Integrări proprii** | Shopify / GA / CRM, în funcție de unde ai afacerile | Datele reale ale afacerii închid bucla decizie → rezultat | per integrare |

**Ce NU recomand acum:**
- 8 agenți autonomi;
- orchestrare multi-agent permanentă;
- un vector DB separat (Supabase pgvector ajunge);
- fine-tuning;
- trimitere automată de emailuri;
- scraping de LinkedIn (încalcă termenii platformei și creează risc GDPR).

## 7. Riscuri

- **Halucinații în cercetare:** registrul de afirmații plus auditorul reduc riscul, dar nu-l elimină. Recomandările mari se bazează doar pe afirmații cu sursă.
- **Cost care scapă de sub control:** fiecare job de cercetare primește un buget (task budget + plafon de căutări), iar costul e afișat per mesaj.
- **Încredere excesivă în AI:** formatul impus cere explicit ce informație lipsește și condițiile în care recomandarea ar eșua.
- **Dependență de Vercel/Supabase:** schema e SQL standard, iar logica e în cod propriu, deci se poate muta.
- **GDPR la lead-uri:** se lucrează doar cu date de firmă publice și cu un proces documentat pentru persoane.
