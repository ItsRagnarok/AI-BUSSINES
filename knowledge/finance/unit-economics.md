---
title: Unit economics – CAC, LTV, churn, NRR, break-even
specialist: finance
tags: [unit economics, CAC, LTV, LTV/CAC, payback, marjă de contribuție, ARPU, churn, NRR, GRR, break-even, SaaS, e-commerce, ROAS]
---

# Unit economics – CAC, LTV, churn, NRR, break-even

Unit economics răspunde la o singură întrebare: **câștig sau pierd bani cu fiecare client (sau comandă) în plus?** Dacă răspunsul e „pierd”, creșterea doar accelerează pierderea. Toate sumele de mai jos sunt **fără TVA**, cu excepția cazurilor menționate explicit. Benchmark-urile sunt **orientative** și variază pe industrie, segment și etapă.

## Definiții și formule de bază

| Indicator | Formulă | Ce îți spune |
|---|---|---|
| **ARPU** (venit mediu pe client) | Venit recurent lunar / Nr. clienți activi | Cât încasezi în medie de la un client |
| **Marja brută** | (Venit – Cost direct al livrării) / Venit | Ce rămâne după costurile de livrare |
| **Marja de contribuție** | Venit – Toate costurile variabile | Cât contribuie fiecare unitate la acoperirea costurilor fixe |
| **CAC** | Cheltuieli totale de vânzări și marketing / Clienți noi | Cât te costă un client nou |
| **Churn lunar (clienți)** | Clienți pierduți în lună / Clienți la începutul lunii | Ritmul de pierdere |
| **Durata medie de viață** | 1 / Churn lunar | Câte luni rămâne un client în medie |
| **LTV** | ARPU × Marja brută / Churn lunar | Profitul brut generat de un client pe toată durata relației |
| **LTV/CAC** | LTV / CAC | Randamentul investiției în achiziție |
| **CAC payback** | CAC / (ARPU × Marja brută) | În câte luni îți recuperezi costul de achiziție |

### Reguli de calcul corect
- **CAC complet („fully loaded”):** include salariile oamenilor de vânzări și marketing, comisioane, reclame, unelte (CRM, email), agenții, evenimente. CAC calculat doar din reclame este optimist.
- **Costul direct al livrării** (COGS) în SaaS: hosting, licențe terțe folosite per client, suport și onboarding, comisioane de procesare plăți. În e-commerce: costul produsului, ambalaj, transport suportat de tine, comisioane, retururi.
- **Aceeași perioadă:** CAC dintr-o lună raportat la clienții câștigați în aceeași perioadă; dacă ciclul de vânzare este lung, decalează cheltuielile cu durata ciclului.
- **Segmentează:** calculează pe canal și pe segment. O medie generală ascunde canalele care pierd bani.

## Churn: logo churn vs revenue churn

**Logo churn (pe clienți):** procentul de clienți care pleacă.
**Revenue churn (pe venit):** procentul din MRR pierdut prin anulări și downgrade-uri.

**Exemplu:** la începutul lunii ai 200 de clienți și 130.000 lei MRR. Pleacă 6 clienți mici, cu un MRR total de 2.400 lei.
- Logo churn = 6 / 200 = **3,0%**
- Revenue churn brut = 2.400 / 130.000 = **1,85%**

Diferența arată că pleacă mai ales clienții mici – vestea bună e că venitul e mai stabil decât numărul de clienți. Invers (revenue churn > logo churn) înseamnă că pierzi clienții mari: semnal de alarmă serios.

### Conversia churn lunar ↔ anual
Nu înmulți cu 12. Retenția anuală = (1 – churn lunar)^12.
- 2% lunar → (0,98)^12 ≈ 78,5% retenție → ~21,5% churn anual.
- 3% lunar → (0,97)^12 ≈ 69,4% retenție → ~30,6% churn anual.
- 5% lunar → (0,95)^12 ≈ 54% retenție → ~46% churn anual.

### Benchmark-uri orientative pentru churn lunar (SaaS)
- Microîntreprinderi și IMM-uri mici: 2–5%
- Mid-market: 1–2%
- Enterprise: sub 1%

### Cum reduci churn-ul
- Onboarding care duce clientul la primul rezultat în prima săptămână.
- Monitorizarea utilizării: un client care nu s-a logat de 14 zile e un risc.
- Planuri anuale (reduc churn-ul mecanic și îmbunătățesc cash-ul).
- Interviuri de ieșire la fiecare anulare; clasifică motivele (preț, produs, nu a folosit, a închis firma).

## NRR, GRR și expansiunea

**NRR (Net Revenue Retention)** măsoară cât venit păstrezi și crești de la o cohortă de clienți existenți, după 12 luni, ignorând clienții noi.

`NRR = (MRR început + Expansiune – Contracție – Churn) / MRR început`

**GRR (Gross Revenue Retention)** exclude expansiunea – arată doar cât pierzi:

`GRR = (MRR început – Contracție – Churn) / MRR început`

**Exemplu anual:** ARR de la clienții existenți la 1 ianuarie: 1.000.000 lei.
- Expansiune (upgrade, utilizatori suplimentari): +150.000 lei
- Contracție (downgrade): –30.000 lei
- Churn: –80.000 lei
- NRR = 1.040.000 / 1.000.000 = **104%**
- GRR = 890.000 / 1.000.000 = **89%**

**Interpretare orientativă:**
- NRR peste 100%: afacerea crește chiar fără clienți noi. Foarte valoros pentru evaluare.
- SMB: NRR 90–105% este tipic; mid-market/enterprise: 100–120%+.
- GRR sub ~80% în B2B indică o problemă de produs sau de segment.

**Cum crești expansiunea:** prețuri legate de o metrică de valoare (utilizatori, locații, lucrări), add-onuri, pachete superioare cu beneficii clare, servicii plătite (training, implementare).

## Exemplu complet: SaaS la 599 lei/lună

**Ipoteze** (pentru un SaaS B2B vertical, de exemplu „FieldPro”, o firmă fictivă):
- Preț: 599 lei/lună fără TVA, un singur plan pentru simplitate.
- Cost direct lunar per client: hosting și infrastructură 30 lei, licențe/API-uri terțe 18 lei, suport și onboarding amortizat 50 lei, procesare plăți ~12 lei → **110 lei**.
- Churn lunar: 3%.
- Cheltuieli lunare de vânzări și marketing: reclame și conținut 30.000 lei + cost total om de vânzări 12.000 lei = 42.000 lei.
- Clienți noi pe lună: 15.

**Calcule:**
- Profit brut lunar per client = 599 – 110 = **489 lei** → marja brută = 489 / 599 ≈ **81,6%**
- Durata medie de viață = 1 / 0,03 ≈ **33 de luni**
- LTV = 489 / 0,03 = **16.300 lei**
- CAC = 42.000 / 15 = **2.800 lei**
- LTV/CAC = 16.300 / 2.800 ≈ **5,8**
- CAC payback = 2.800 / 489 ≈ **5,7 luni**

**Interpretare:** foarte sănătos pe hârtie. Verificări obligatorii:
1. Churn-ul de 3% este măsurat pe cel puțin 6–12 luni de cohorte, nu estimat?
2. CAC include tot (salariul tău de fondator dacă tu vinzi, evenimente, demo-uri)?
3. Funcționează la buget dublu de marketing sau CAC-ul crește pe măsură ce epuizezi canalul?

**Sensibilitate:** dacă churn-ul crește la 5%, LTV = 489 / 0,05 = 9.780 lei și LTV/CAC = 3,5. Dacă și CAC urcă la 4.500 lei, LTV/CAC = 2,2 și payback = 9,2 luni – încă viabil, dar fără marjă de eroare.

**Efectul planului anual:** la o reducere de 17% (7.188 × 0,83 ≈ **5.966 lei/an** în loc de 7.188 lei), încasezi CAC-ul înapoi din prima zi și elimini churn-ul lunar pe 12 luni. Pentru un business cu cash limitat, este adesea cea mai ieftină sursă de finanțare.

## Exemplu complet: produs e-commerce

**Ipoteze:**
- Preț afișat consumatorului: 199 lei **cu TVA**. Presupunem cota standard de 21% (verifică cota în vigoare; s-a modificat în ultimii ani).
- Venit net = 199 / 1,21 ≈ **164,46 lei**.
- Costuri variabile per comandă: produs (inclusiv transport de la furnizor) 55 lei, ambalaj 4 lei, curierat suportat de tine 18 lei, procesare plată ~3,5 lei, provizion retururi și refuzuri ramburs 6 lei → **86,5 lei**.
- Cost de achiziție per comandă nouă din reclame (CPA): 45 lei.
- Comenzi medii per client în 24 de luni: 1,4.

**Calcule:**
- Marja de contribuție înainte de marketing = 164,46 – 86,5 ≈ **78 lei** (≈ 47% din venitul net)
- Contribuție la prima comandă, după marketing = 78 – 45 = **33 lei**
- LTV (contribuție pe 24 de luni) = 1,4 × 78 ≈ **109 lei**
- LTV/CAC = 109 / 45 ≈ **2,4**

**Pragurile de rentabilitate pentru reclame:**
- **CPA maxim** la prima comandă = contribuția înainte de marketing = 78 lei.
- **ROAS de break-even** (raportat la venit cu TVA, cum îl afișează platformele) = 199 / 78 ≈ **2,55**. Sub acest ROAS pierzi bani la prima comandă.
- Dacă te bazezi pe recumpărare, poți accepta temporar un ROAS mai mic – dar doar dacă rata de recumpărare este măsurată, nu sperată.

**Pârghii, în ordinea impactului tipic:**
1. Creșterea valorii medii a coșului (pachete, prag de transport gratuit, cross-sell) – diluează costurile fixe per comandă (curier, ambalaj).
2. Reducerea refuzurilor la ramburs (confirmare telefonică/SMS, plată online încurajată).
3. Recumpărare prin email/SMS (costul de achiziție e aproape zero).
4. Negocierea prețului de achiziție și a tarifelor de curierat la volum.

## Break-even și marja de contribuție

**Punctul de break-even** este volumul la care contribuția totală acoperă costurile fixe.

`Break-even (unități) = Costuri fixe lunare / Marja de contribuție per unitate`

**SaaS:** costuri fixe lunare 60.000 lei (echipă, birou, unelte, contabilitate, marketing de bază). Contribuție per client: 489 lei.
→ Break-even = 60.000 / 489 ≈ **123 de clienți**.

**E-commerce:** costuri fixe lunare 25.000 lei. Contribuție per comandă după marketing (mix de clienți noi și recurenți): să presupunem 45 lei.
→ Break-even = 25.000 / 45 ≈ **556 comenzi/lună**.

**Break-even în venit:** `Costuri fixe / Marja de contribuție %`. Ex.: 60.000 / 0,816 ≈ 73.500 lei MRR.

**Atenție:** break-even contabil nu înseamnă break-even de cash. Stocurile, termenele de încasare și investițiile pot face ca firma să aibă nevoie de bani chiar și când e pe profit (vezi „Cash flow și profitabilitate”).

## Benchmark-uri orientative și interpretare

| Indicator | Sub prag (problemă) | Acceptabil | Bun |
|---|---|---|---|
| LTV/CAC | sub 1,5 | 2–3 | peste 3 |
| CAC payback SaaS SMB | peste 18 luni | 12–18 luni | sub 12 luni (ideal sub 6–9) |
| Marja brută SaaS | sub 60% | 60–75% | peste 75% |
| Marja de contribuție e-commerce (înainte de marketing) | sub 25% | 25–40% | peste 40% |
| Churn lunar SaaS SMB | peste 6% | 3–5% | sub 2–3% |
| NRR SMB | sub 85% | 90–100% | peste 100% |

**Cuvânt de prudență:** un LTV/CAC foarte mare (ex. peste 8) poate însemna și că **investești prea puțin** în creștere. Dacă unit economics sunt solide, testează creșterea bugetului de achiziție.

## Capcane și „când NU se aplică”

- **LTV cu churn prea mic estimat.** La 1% churn, formula dă 100 de luni de viață – nerealist pentru un business tânăr. Plafonează LTV la 3–5 ani.
- **Business-uri foarte tinere:** cu sub 6 luni de date, LTV este o ghicitoare. Folosește payback-ul (mai robust) și retenția pe cohorte.
- **Venituri neliniare** (proiecte, agenții): LTV pe client e mai puțin relevant; urmărește marja pe proiect, rata de clienți recurenți și utilizarea echipei.
- **Marketplace-uri:** calculează unit economics separat pentru fiecare parte (cumpărători și vânzători) și pe tranzacție (take rate minus costuri variabile).
- **Ignorarea TVA:** în e-commerce B2C, prețul afișat include TVA; calculul marjei pe prețul cu TVA umflă artificial rezultatul cu cota de TVA.
- **CAC „blended”** (incluzând clienții organici) arată mai bine decât CAC-ul plătit. Decizia de a crește bugetul se ia pe CAC-ul plătit marginal, nu pe cel mediu.

### Checklist lunar
- [ ] ARPU, marja brută și marja de contribuție, pe produs/plan.
- [ ] CAC pe canal (complet și doar plătit).
- [ ] Logo churn și revenue churn; NRR pe ultimele 12 luni.
- [ ] LTV/CAC și payback, recalculate pe date reale.
- [ ] Cohortele lunare: se aplatizează retenția?
- [ ] Distanța față de break-even (clienți/comenzi lipsă).
