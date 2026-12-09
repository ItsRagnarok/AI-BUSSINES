---
title: Economia creșterii în SaaS — cohorte, NRR, eficiența creșterii și modelul de go-to-market
specialist: finance
domains: [finance, marketing, sales, strategy]
category: saas-growth-economics
layer: expert
tags: [saas, cohorte, retentie, nrr, grr, cac-payback, magic-number, burn-multiple, rule-of-40, plg, freemium, trial, expansiune, churn, saas-vertical, bootstrapping]
---

# Economia creșterii în SaaS

> **Când folosești modulul:** când utilizatorul are un SaaS (ex. abonament de 599 lei/lună pentru electricieni) și întreabă dacă afacerea e sănătoasă, cât să cheltuiască pe achiziție, cum să citească cohortele, ce benchmark-uri contează, dacă să vândă prin echipă de vânzări sau self-service și cum să reducă churn-ul.
> **Legătură cu fundamentele:** extinde „Unit economics – CAC, LTV, churn, NRR, break-even” (definițiile CAC, LTV, churn, NRR, GRR, payback și conversia churn lunar–anual sunt acolo). Aici mergem la nivelul următor: dinamica cohortelor, de ce formula LTV = contribuție / churn înșală, metrici de eficiență a creșterii, benchmark-uri cu sursa și nivelul lor de încredere, alegerea modelului de go-to-market și dovezile despre retenție.

## Analiza pe cohorte și curbele de retenție

**Ce spune dovada.** Fader și Hardie arată că ratele de retenție măsurate la nivel de cohortă tind să **crească** în timp, chiar dacă niciun client individual nu devine mai loial: clienții cu probabilitate mare de abandon pleacă primii, iar cei rămași sunt, în medie, mai „solizi”. Modelul lor (shifted-beta-geometric), implementabil într-o foaie de calcul, tratează probabilitatea de churn ca diferită între clienți și produce prognoze de retenție mult mai bune decât extrapolarea unei rate constante [@fader-hardie-2007]. **Dovadă (B):** model publicat și validat pe date reale, larg folosit în modelarea CLV.

**Mecanismul.** Formula din fundamente, LTV = contribuție lunară / churn lunar, presupune că toți clienții au aceeași probabilitate de plecare în fiecare lună. Când clientela e eterogenă (tipic la IMM-uri: unii clienți încearcă și renunță, alții integrează produsul în firmă), o singură rată medie ascunde două populații cu economii complet diferite.

**Exemplu ilustrativ (calcul ipotetic).** O cohortă de 40 de electricieni la 599 lei/lună, contribuție 489 lei/client/lună. Jumătate sunt „fragili” (churn 8%/lună), jumătate „solizi” (churn 1,5%/lună).

| Luna | Churn lunar observat al cohortei | Clienți rămași | Retenție cumulată |
|---|---|---|---|
| 1 | 4,75% | 38,1 | 95,3% |
| 6 | 4,20% | 30,4 | 76,0% |
| 12 | 3,58% | 24,0 | 60,1% |
| 24 | 2,62% | 16,6 | 41,5% |
| 60 | 1,61% | 8,2 | 20,5% |

Ce rezultă:
- Churn-ul observat scade de la 4,75% la 1,6% fără ca vreun client să se schimbe — doar compoziția cohortei.
- Dacă extrapolezi churn-ul din prima lună (4,75%) ca rată constantă, obții o durată medie de viață de ~21 de luni; durata reală medie (fără plafon) este ~40 de luni, dar aproape toată valoarea vine din segmentul solid.
- LTV pe segment: fragil 489 / 0,08 ≈ 6.100 lei; solid 489 / 0,015 ≈ 32.600 lei. **Media nu descrie niciun client real.** Decizia de marketing corectă este să afli ce canale și ce profiluri aduc clienți solizi.

**Când funcționează analiza.** Ai cel puțin 6–12 cohorte lunare și cel puțin câteva zeci de clienți pe cohortă (sau grupezi lunile în trimestre).

**Când eșuează.** Cohortele foarte mici produc curbe zgomotoase; schimbările de produs, de preț sau de canal fac cohortele vechi necomparabile cu cele noi; sezonalitatea (în construcții, iarna) poate imita churn.

**Aplicare.**
1. Construiește tabelul cohortelor: rânduri = luna achiziției, coloane = luna 0, 1, 2…; valori = % clienți activi și % MRR păstrat.
2. Urmărește dacă **curba se aplatizează** (asimptotă): un plafon de retenție de 50–60% după 12 luni la IMM-uri înseamnă că ai un nucleu solid; o curbă care coboară liniar spre zero înseamnă lipsă de potrivire produs–piață.
3. Segmentează cohortele după canal, mărimea firmei, pachet și activarea din primele 14 zile; caută variabilele care separă „fragilii” de „solizi”.
4. Pentru LTV folosește retenția pe segment și plafonează orizontul (ex. 36–60 de luni), cum recomandă și fundamentele.

## NRR și GRR: de ce domină evaluarea și creșterea

**Ce spune dovada.**
- Gupta, Lehmann și Stuart, valorizând firme prin valoarea clienților (5 companii), estimează că o îmbunătățire de 1% a retenției crește valoarea firmei cu aproximativ 5%, față de ~1% pentru o îmbunătățire de 1% a marjei și ~0,1% pentru costul de achiziție [@gupta-etal-2004]. **Dovadă (B):** model cu date reale, eșantion mic de companii; versiunea de lucru dădea un interval de 3–7%.
- Sondajul anual SaaS Capital (peste 1.000 de companii B2B SaaS private, 2025) raportează o retenție netă mediană (NRR) de 101% și o retenție brută mediană (GRR) de 91%; creșterea mediană a fost 24%, iar firmele cu NRR de cel puțin 110% au crescut peste mediană, cele cu NRR sub 100% sub mediană. Trecerea din intervalul NRR 100–110% în 110–120% a fost asociată cu +9 puncte procentuale de creștere; autorii consideră GRR de cel puțin 90% „miza minimă” pentru performanță la nivelul pieței [@saas-capital-2025]. **Dovadă (C):** sondaj declarativ, realizat de un finanțator de datorie pentru SaaS (posibil conflict de interes), excluzând firmele sub 1 milion de dolari ARR.

**Mecanismul — compunerea.** NRR se aplică an de an bazei existente. Venitul unei cohorte după 5 ani este NRR⁵:
- NRR 90% → 59% din venitul inițial;
- NRR 98% → 90%;
- NRR 104% → 122%;
- NRR 110% → 161%.
La NRR sub 100%, fiecare an trebuie să începi prin a „umple găleata” cu clienți noi înainte să crești; la NRR peste 100%, baza existentă crește singură, iar CAC-ul cheltuit azi produce venit crescător. De aici prima de evaluare.

**GRR vs NRR.** GRR arată cât de bine reții (nu poate depăși 100%); NRR include expansiunea. SaaS Capital găsește o legătură puternică între NRR și creștere și una slabă între GRR și creștere [@saas-capital-2025]: GRR e condiția de igienă, expansiunea e motorul. Un NRR bun obținut doar prin scumpiri repetate, cu GRR în scădere, e fragil.

**Când contează mai puțin.** La o firmă foarte tânără (sub 12 luni de cohorte), NRR anual nu e încă măsurabil; folosește retenția MRR lunară pe cohorte.

**Aplicare.** Raportează lunar NRR și GRR pe ultimele 12 luni, separat pe segmente (solo vs echipe). Fixează o țintă de GRR (orientativ ≥ 85–90% pentru IMM, conform benchmark-urilor din secțiunea dedicată) și un plan explicit de expansiune (metrica de valoare, add-onuri — vezi modulul de pricing strategic).

## CAC payback ajustat pentru churn

**Ce spune dovada.** Bessemer Venture Partners recomandă ținte de CAC payback sub 12 luni pentru companiile care vând către IMM-uri, sub 18 luni pentru mid-market și sub 24 de luni pentru enterprise [@bessemer-2021]. **Opinie practician / date de portofoliu (C):** portofoliul unui fond, nu un eșantion reprezentativ.

**Mecanismul.** Payback-ul simplu (CAC / contribuție lunară) din fundamente presupune că clientul rămâne până la recuperare. La IMM-uri, cu churn de câteva procente pe lună, o parte din clienți pleacă înainte. Payback-ul **așteptat** se calculează cumulând contribuția ponderată cu probabilitatea de supraviețuire: Σ contribuție × S(t) ≥ CAC.

**Exemplu ilustrativ (cohorta mixtă de mai sus, contribuție 489 lei):**

| CAC complet | Payback simplu | Payback așteptat (cu churn) | Doar segment fragil (8%/lună) |
|---|---|---|---|
| 2.800 lei | 5,7 luni | luna 7 | — |
| 4.500 lei | 9,2 luni | luna 12 | luna 16; contribuția maximă posibilă ≈ 6.100 lei, LTV/CAC ≈ 1,4 |

Lecția: un payback „de 9 luni” pe hârtie devine 12 luni cu churn realist, iar pentru clienții atrași de un canal care aduce preponderent profiluri fragile, achiziția abia își scoate banii.

**Când contează.** Mereu când finanțezi achiziția din cash propriu: payback-ul determină cât capital de lucru consumă creșterea (vezi modulul de inginerie financiară).

**Aplicare.**
1. Calculează CAC-ul complet pe canal (include timpul fondatorului la demo-uri).
2. Calculează payback-ul așteptat pe canal folosind curba de retenție a cohortelor din acel canal.
3. Crește bugetul doar pe canalele cu payback așteptat sub ținta ta (pentru IMM: sub 12 luni) și urmărește CAC-ul **marginal** (costul ultimilor clienți), nu media.
4. Planurile anuale plătite în avans scurtează payback-ul de cash la zero, dar verifică costul reducerii (calcul în modulul de inginerie financiară).

## Magic number și burn multiple: eficiența creșterii

**Magic number.** Termenul a fost inventat în jurul anului 2005 de Rory O'Driscoll (Scale Venture Partners) la evaluarea companiei Omniture; Scale consideră un magic number de 0,7 drept un prag de eficiență „destul de sănătos” pentru majoritatea afacerilor SaaS [@chang-2020]. **Opinie practician (D).** Varianta de calcul cea mai răspândită: (venitul trimestrului curent − venitul trimestrului anterior) × 4 / cheltuielile de vânzări și marketing din trimestrul anterior. Interpretare: câți lei de venit anualizat nou aduce fiecare leu de S&M.

*Exemplu ilustrativ:* venit trimestrial 170.000 lei → 200.000 lei; S&M în trimestrul anterior 150.000 lei. Magic number = 30.000 × 4 / 150.000 = 0,8.

**Burn multiple.** David Sacks (Craft Ventures, aprilie 2020) a propus Burn Multiple = Net Burn / Net New ARR: câți bani arzi pentru fiecare leu de ARR net nou; în textul articolului, un multiplu de 2× e descris ca rezonabil pentru un startup în fază timpurie, 5× ca „teribil”, iar investiția extraordinară (3× sau mai mult) ca posibil semn de problemă de potrivire produs–piață [@sacks-2020]. **Opinie practician (D):** regulă de investitor de risc.

*Exemplu ilustrativ:* net burn anual 300.000 lei, ARR net nou 200.000 lei → burn multiple 1,5.

**Mecanismul.** Ambele metrici raportează creșterea la resursele consumate. Magic number privește doar S&M și venitul; burn multiple include toate cheltuielile și churn-ul (ARR net), deci penalizează și produsul, și echipa, și retenția slabă.

**Când funcționează.** La firme finanțate care ard cash pentru creștere și au volume suficiente ca variațiile trimestriale să nu fie zgomot.

**Când eșuează.**
- La un SaaS bootstrapped profitabil, net burn e negativ și burn multiple nu are sens; folosește în schimb payback-ul și raportul creștere / cash generat.
- La volume mici (zeci de clienți), un singur client mare sau o lună slabă schimbă magic number-ul radical — calculează pe 2–4 trimestre cumulate.
- Venitul recunoscut contabil poate întârzia față de ARR (plăți anuale); fii consecvent în definiție.

**Aplicare.** Pentru un SaaS mic, urmărește trimestrial: magic number pe ultimele 2 trimestre, CAC payback așteptat și, dacă ai finanțare externă, burn multiple. Regula de decizie (D): dacă magic number scade sub ~0,5 două trimestre la rând, nu crește S&M până nu identifici cauza (canal saturat, conversie slabă, churn).

## Rule of 40: origine, dovezi și limite

**Origine.** Brad Feld a popularizat în februarie 2015 regula „rata de creștere + marja de profit ar trebui să însumeze cel puțin 40%” pentru o companie SaaS sănătoasă, ca regulă empirică a investitorilor în faze avansate [@feld-2015]. **Opinie practician (D).**

**Ce spune dovada.** McKinsey (analiză pe peste 200 de companii de software, 2011–2021) găsește că firmele au depășit pragul Rule of 40 doar în 16% din cazuri și că doar aproximativ o treime dintre companiile de software îl ating, puține îl mențin; companiile la sau peste prag au multipli EV/venituri consistent mai mari, iar cele din cvartila de sus au multipli de aproape trei ori mai mari decât cele din cvartila de jos [@mckinsey-2021-rule-of-40]. **Dovadă (C):** analiză de consultanță pe companii mari, cu metodologie parțial publicată. Bessemer folosește o variantă, „efficiency score” = marja FCF (raportată la ARR) + creșterea anuală a ARR [@bessemer-2021].

**Mecanismul.** Regula exprimă un compromis: poți arde bani dacă crești foarte repede sau poți crește încet dacă ești foarte profitabil; investitorii plătesc pentru suma celor două. Relația cu evaluarea e o corelație între companii, nu o dovadă că urmărirea regulii crește valoarea.

**Când funcționează.** La companii mature, cu venituri mari și creștere stabilă, unde procentele nu sunt dominate de zgomot.

**Când eșuează.**
- La o firmă cu 50 de clienți, creșterea anuală poate fi 150% sau 10% de la un trimestru la altul; suma nu spune nimic stabil. **Ipoteză de lucru:** regula devine informativă abia când venitul e suficient de mare încât un singur client să nu schimbe procentele.
- Nu distinge calitatea creșterii (NRR, canale) de cantitate.
- Încurajează „optimizarea cosmetică” (tăierea investițiilor pe termen lung pentru a urca marja).

**Aplicare (ilustrativ).** Un SaaS cu 1,2 milioane lei ARR care crește 60% pe an și are marjă FCF −15% are scorul 45: peste prag. Același SaaS la creștere 20% și marjă −15% are 5: semnal că arde bani fără creștere suficientă. Pentru un bootstrapper, întrebarea practică nu e „ating 40?”, ci „fiecare leu de cash reinvestit produce suficient ARR nou, cu payback acceptabil?”.

## Benchmark-urile din industrie: cum le citești

**Ce spun sursele verificate.**
- **ACV-ul (valoarea anuală a contractului) e cea mai bună variabilă de segmentare.** SaaS Capital: companiile cu prețuri similare „au cel mai mult în comun” — se organizează, vând și oferă suport similar; firmele cu ACV peste 250.000 $ au GRR mediană de 95%, cele sub acest nivel ~91% [@saas-capital-2025]. În graficul pe categorii de ACV, cea mai mică categorie (sub 12.000 $) are NRR mediană sub 100% (în jur de 98%, valoare citită din grafic), iar cel puțin un sfert din companii, în aproape toate categoriile, au contracție netă [@saas-capital-2025]. **Dovadă (C).**
- **Durata contractului.** Contracte multianuale: NRR 103% / GRR 94%; anuale: 101% / 90%; lunare: 100% / 89% (mediane) [@saas-capital-2025]. **Dovadă (C)**, corelație: clienții care semnează pe termen lung sunt probabil deja mai angajați.
- **Retenția brută** e „relativ constantă la 85–90%” în portofoliul Bessemer pe intervale de ARR, iar segmentele IMM au NRR mai mică decât enterprise [@bessemer-2021]. **Dovadă (C).**
- **Conversia free-to-paid** (sondaj pe peste 1.000 de produse, 2023): pentru freemium self-serve, 3–5% e „bine” și 6–8% „foarte bine”; pentru trial gratuit, 8–12% „bine” și 15–25% „foarte bine” [@poyar-rachitsky-2023]. **Dovadă (C).**

**Cum le folosești corect.**
1. **Compară cu segmentul tău de ACV.** Un abonament de 599 lei/lună înseamnă un ACV de ~7.200 lei (~1.440 EUR la un curs ilustrativ de 5 lei/EUR) — sub cea mai mică categorie din SaaS Capital. Benchmark-urile „mediane” din rapoarte sunt dominate de firme cu ACV mult mai mare.
2. **Verifică eșantionul și sponsorul.** SaaS Capital e un creditor (are interes ca retenția să pară criteriul-cheie); Bessemer raportează propriul portofoliu (supraviețuitori de succes); sondajele de produs sunt declarative.
3. **Folosește benchmark-ul ca alarmă, nu ca țintă.** Diferența mare față de benchmark cere o explicație; potrivirea cu benchmark-ul nu dovedește sănătate.
4. **Pentru România**, nu am găsit benchmark-uri publice verificate pentru SaaS B2B local; tratează cifrele americane ca reper aproximativ.

**Ce lipsește intenționat.** Rapoarte des citate (KeyBanc/KBCM, OpenView SaaS Benchmarks, Bessemer State of the Cloud) conțin multe alte cifre; în acest modul sunt incluse doar valorile verificate direct în sursă.

## PLG, sales-led sau hibrid

**Definiții.** *Sales-led*: clientul cumpără prin interacțiune cu un vânzător (demo, ofertă). *Product-led growth (PLG)*: clientul descoperă, încearcă și cumpără singur produsul (trial sau freemium), iar vânzarea intervine rar. *Hibrid*: self-serve pentru segmentul mic, asistență umană pentru conturile mari sau pentru pasul de activare.

**Ce spune dovada.** Nu există studii controlate care să compare modelele. Reperele solide sunt indirecte:
- ACV-ul determină structura de go-to-market: firmele cu preț similar se organizează și vând similar [@saas-capital-2025] (C).
- Ținta de payback pentru IMM (sub 12 luni) [@bessemer-2021] (C) limitează CAC-ul suportabil: la 489 lei contribuție lunară, 12 luni înseamnă un CAC maxim de ~5.900 lei, iar cu churn realist (vezi secțiunea de payback) mai puțin.
- Conversiile tipice free-to-paid sunt de ordinul unităților de procente pentru freemium și ~10% pentru trial [@poyar-rachitsky-2023] (C).

**Mecanismul economic.** Un vânzător costă indiferent dacă închide sau nu. *Exemplu ilustrativ:* un agent de vânzări cu cost total 12.000 lei/lună care închide 8 clienți/lună adaugă 1.500 lei de CAC per client doar din salariu, înainte de marketing — acceptabil la 599 lei/lună, dar nu la 99 lei/lună. PLG reduce costul marginal per client, dar cere produs foarte simplu de activat și trafic mare (la 5% conversie, 100 de clienți noi cer ~2.000 de înscrieri).

**Când funcționează PLG.** Utilizatorul final poate obține valoare singur, în minute sau ore; decizia de cumpărare aparține utilizatorului; prețul e mic; există trafic organic sau viral.

**Când funcționează sales-led.** Decizie în grup, integrare și migrare de date, client care nu caută activ soluții, ACV suficient de mare.

**Contextul electricienilor (ipoteză de verificat).** Clienții sunt meseriași ocupați, adesea pe șantier, care nu sunt cumpărători obișnuiți de software; migrarea datelor și primele lucrări introduse sunt bariera principală. Asta sugerează un **hibrid**: înscriere și trial self-serve, plus un apel de onboarding de 20–30 de minute care duce clientul la prima ofertă/factură generată. Arborele complet de decizie e în instrumentul dedicat.

## Freemium și trial: ce arată dovezile

**Ce spune dovada.**
- Datta, Foubert și van Heerde, pe date de panel de la un serviciu de televiziune digitală, arată că clienții atrași prin trial gratuit au o valoare pe durata de viață cu ~59% mai mică decât clienții obișnuiți (comunicatul de presă al asociației editoare menționează și o durată de rămânere de aproximativ o treime), dar reacționează mai puternic la comunicarea de marketing și la utilizare — deci pot fi recuperați parțial prin acțiuni țintite [@datta-etal-2015]. **Dovadă (B).**
- Benchmark-urile de conversie de mai sus [@poyar-rachitsky-2023] (C).

**Mecanismul.** Gratuitatea atrage și clienți cu nevoie slabă (efect de selecție). Trial-ul cu durată limitată forțează o decizie; freemium-ul permite utilizare nelimitată fără plată, deci conversia depinde de limitele planului gratuit (garduri, vezi modulul de pricing).

**Când funcționează.** Trial-ul funcționează când valoarea se vede în perioada de probă (o ofertă generată și trimisă în prima săptămână). Freemium-ul funcționează când utilizatorii gratuiți au cost marginal mic și creează achiziție (recomandări, documente trimise beneficiarilor cu „generat cu…”).

**Când eșuează.** Clienții din trial nu ajung la momentul de valoare; freemium-ul cu plan gratuit prea generos; cost de suport pentru utilizatori gratuiți neplătitori; măsurarea conversiei pe toți înscrișii, inclusiv cei fără intenție.

**Aplicare.**
1. Definește evenimentul de activare (ex. prima ofertă trimisă unui client real) și măsoară conversia separat pentru cei activați vs neactivați.
2. Tratează clienții veniți din trial ca segment separat în cohorte; conform dovezilor, investește în comunicarea și utilizarea lor în primele luni, unde răspund cel mai bine [@datta-etal-2015].
3. Nu compara conversia ta cu benchmark-uri fără aceeași definiție (din înscriere vs din activare, în ce interval de timp).

## Expansiunea: cum o proiectezi

**Ce spune dovada.** Relația dintre NRR și creștere este puternică și crescătoare în datele SaaS Capital; firmele cu cea mai mare NRR au creștere mediană dublă față de mediana populației [@saas-capital-2025]. **Dovadă (C)**, corelație: firmele cu produs mai bun au și expansiune, și creștere.

**Mecanismul.** Expansiunea vine din patru surse: (1) **metrica de valoare** care crește cu clientul (tehnicieni, lucrări), (2) **upgrade** la pachet superior, (3) **add-onuri** (module, integrări, servicii plătite), (4) **ajustări de preț**. Primele trei sunt „expansiune sănătoasă” (clientul primește mai mult); a patra se epuizează și erodează încrederea dacă e singura sursă.

**Constrângerea SMB.** Clienții foarte mici au spațiu limitat de expansiune (un electrician singur nu va avea 10 utilizatori). Bessemer notează că segmentele IMM au NRR mai mică decât enterprise, dar arată și un exemplu de SaaS vertical (Mindbody) cu NRR de 109% la ACV de ~2.000 $ [@bessemer-2021]: expansiunea e posibilă și la prețuri mici, de regulă prin servicii adiacente (plăți, module) mai degrabă decât prin locuri.

**Aplicare pentru un SaaS pentru electricieni (ipoteze de testat):**
- Metrică: bază + tehnicieni suplimentari (vezi modulul de pricing strategic).
- Add-onuri cu valoare directă: rapoarte de verificare a instalațiilor, semnătură electronică pentru beneficiari, integrare contabilă, stoc de materiale.
- Servicii plătite: migrarea datelor, instruirea echipei.
- Măsoară separat MRR de expansiune pe sursă și urmărește ce % din clienți au cel puțin o expansiune în 12 luni.
- Regula de igienă: expansiunea nu compensează un GRR slab; dacă GRR scade sub ținta ta, prioritatea e retenția.

## Reducerea churn-ului: pârghii cu dovezi

**Ce spune dovada.**
- **Intervențiile proactive pot crește churn-ul.** Într-un experiment de teren cu ~65.000 de clienți ai unui operator de telefonie mobilă, recomandarea proactivă a unui plan mai avantajos a **crescut** churn-ul în următoarele trei luni la ~10%, față de ~6% în grupul de control; explicațiile autorilor: campania a redus inerția clienților și a făcut mai vizibil tiparul lor de consum anterior [@ascarza-etal-2016]. **Dovadă (B).**
- **Țintește după reacție, nu după risc.** Ascarza, combinând două experimente de teren cu machine learning, arată că clienții cu cel mai mare risc de plecare nu sunt neapărat cei mai buni de țintit cu campanii de retenție; mai eficient e să ținești clienții cei mai sensibili la intervenție (uplift) [@ascarza-2018]. **Dovadă (B).**
- **Durata contractului** se asociază cu retenție mai bună (vezi benchmark-urile) [@saas-capital-2025]. **Dovadă (C)**, corelație cu efect de selecție.

**Mecanismul.** Multe plecări vin din inerție inversă: clientul nu se gândește la abonament până nu e provocat. Un mesaj prost țintit („văd că nu folosiți produsul…”) poate declanșa exact reevaluarea pe care o eviți. Clienții cu risc mare pot fi deja decisi să plece; banii de retenție se pierd pe ei.

**Pârghii, în ordinea robusteții dovezilor (sinteză, ipoteze marcate):**
1. **Selecția clienților la achiziție** — canalele și profilurile care aduc clienți „solizi” (analiza de cohorte). Cea mai puternică pârghie, pentru că churn-ul se decide adesea înainte de vânzare. **Ipoteză** fundamentată pe logica cohortelor eterogene [@fader-hardie-2007].
2. **Activarea în primele zile** (primul rezultat real). **Opinie practician (D)**; măsoar-o pe datele tale.
3. **Contracte anuale** cu plată în avans. Corelație pozitivă (C); verifică costul reducerii.
4. **Campanii de retenție testate cu grup de control**, țintite după uplift, nu după scorul de risc [@ascarza-2018].
5. **Interviuri de ieșire și clasificarea motivelor** (fundamente) — separă churn-ul controlabil (produs, onboarding) de cel necontrolabil (firma clientului se închide).

**Aplicare.** Orice campanie de retenție se lansează **cu un grup de control aleator** (ex. 20% din clienții eligibili nu primesc mesajul). Fără grup de control nu știi dacă ai redus sau ai crescut churn-ul — iar dovezile arată că ambele sunt posibile.

## Economia SaaS-ului vertical pentru IMM-uri și a SaaS-ului bootstrapped

**Ce spune dovada despre SMB.**
- Bessemer: HubSpot, adresând segmentul IMM, avea 70–80% retenție brută în cei trei ani dinaintea listării; ținta de payback pentru IMM este sub 12 luni, mai scurtă decât pentru enterprise, din cauza ACV mai mic și churn-ului mai mare [@bessemer-2021]. **Dovadă (C).**
- SaaS Capital: diferențele de retenție dintre produse verticale și orizontale sunt doar minore; ACV-ul explică mai mult [@saas-capital-2025]. **Dovadă (C).**

**Ce spune dovada despre bootstrapping.** În sondajul SaaS Capital 2025, companiile bootstrapped raportează NRR 104% și GRR 92%, iar cele finanțate cu equity 101% și 90%; autorii notează că istoric relația era inversă [@saas-capital-2025]. **Dovadă (C):** sondaj declarativ, firme peste 1 milion de dolari ARR (supraviețuitori).

**Mecanismul specific SMB vertical.**
- **Churn structural:** o parte din clienți pleacă pentru că firma lor se închide sau se micșorează — churn pe care produsul nu-l poate preveni. Ratele de supraviețuire ale firmelor noi (vezi modulul de inginerie financiară) sunt un plafon natural pentru retenția clienților foarte mici.
- **ACV mic → CAC mic obligatoriu:** canalele trebuie să fie ieftine (comunitate profesională, recomandări, distribuitori de materiale electrice, asociații, conținut), nu vânzare de teren.
- **Avantajul vertical:** mesaj precis, canale concentrate, funcții specifice (normative, documente tipice) care cresc costul de schimbare. Acesta e un argument de achiziție și diferențiere mai mult decât de retenție, conform datelor SaaS Capital.
- **Plafonul de piață:** un SaaS vertical național are o piață totală finită; la un moment dat creșterea vine din expansiune și produse adiacente, nu din clienți noi.

**Mecanismul specific bootstrapped.** Creșterea e limitată de cash-ul generat. De aceea contează mai mult **payback-ul de cash** decât LTV/CAC: un canal cu LTV/CAC de 5 dar payback de 18 luni poate bloca firma, unul cu LTV/CAC de 3 și payback de 4 luni o poate finanța. Plata anuală în avans, prețul corect de la început și disciplina reducerilor sunt sursele principale de finanțare.

**Aplicare.** Pentru un SaaS vertical bootstrapped la 599 lei/lună:
1. Țintește un payback așteptat (cu churn) sub ~6–9 luni pe canalele principale. **Opinie practician (D)**, mai strict decât ținta Bessemer de 12 luni, pentru că nu ai capital extern care să acopere decalajul.
2. Separă churn-ul „firmă închisă” de churn-ul controlabil.
3. Construiește expansiunea prin module adiacente, nu doar prin locuri.
4. Nu folosi Rule of 40 și burn multiple ca indicatori principali; folosește cash generat, payback, GRR și NRR.

## Instrument: diagnosticul de sănătate SaaS

Pragurile sunt **orientative**, marcate cu sursa; adaptează-le la ACV și la etapa firmei. Pentru pragurile de bază (LTV/CAC, marja brută, churn lunar) vezi tabelul din „Unit economics”.

| Metrică | Cum o calculezi | Prag de alarmă | Ce faci |
|---|---|---|---|
| Curba de retenție a cohortelor | % clienți activi pe luni de la achiziție | nu se aplatizează după 6–9 luni | problemă de potrivire produs–segment; oprește scalarea achiziției, analizează cohortele pe segment |
| GRR anual | (MRR început − contracție − churn) / MRR început | sub ~85–90% (SaaS Capital: ≥90% „miza minimă”; Bessemer: 85–90% tipic) | prioritate retenție: activare, segmentul țintă, motive de ieșire |
| NRR anual | include expansiunea | sub 100% la ACV mic e frecvent (C); sub 95% e semnal | proiectează expansiunea: metrică, add-onuri |
| CAC payback așteptat (cu churn) | Σ contribuție × supraviețuire ≥ CAC | peste 12 luni (IMM, Bessemer); peste ~9 luni dacă ești bootstrapped (D) | taie canalele scumpe; crește conversia; plată anuală |
| Magic number (2 trimestre cumulate) | Δ venit trimestrial × 4 / S&M trimestrul anterior | sub ~0,5 (D); Scale: 0,7 „sănătos” | nu crește S&M; diagnostichează canalul |
| Burn multiple (dacă ești finanțat) | net burn / ARR net nou | peste ~2–3× (Sacks) | reduce arderea sau găsește cauza (PMF, churn) |
| Rule of 40 (firme mature) | creștere % + marjă FCF % | sub 40 la scară (Feld; McKinsey) | alege explicit: creștere sau profitabilitate |
| Conversie trial → plătit | clienți plătitori / trial-uri, în aceeași fereastră | sub 8% (Poyar & Rachitsky: 8–12% „bine”) | onboarding asistat; definește activarea |
| Concentrare | MRR al celui mai mare client / MRR total | peste 10–15% la un SaaS IMM (D) | diversifică |

**Cum îl folosești:** o dată pe trimestru, completezi coloana „valoare actuală”, marchezi roșu/galben/verde și alegi **o singură** problemă prioritară — de regulă cea mai de sus din tabel care e roșie (retenția precede achiziția).

## Instrument: logica modelului de cohorte și MRR (exemplu la 599 lei/lună)

**1. Puntea MRR (MRR bridge) lunară.** MRR final = MRR inițial + nou + expansiune + reactivări − contracție − churn.

*Exemplu ilustrativ:* 100 de clienți × 599 = 59.900 lei MRR. În lună: 12 clienți noi (+7.188), 3 upgrade-uri la 899 lei (+900), 1 downgrade la 399 lei (−200), 4 plecări (−2.396). MRR final = 65.392 lei.
- NRR lunar = (59.900 + 900 − 200 − 2.396) / 59.900 = 97,17%; GRR lunar = 95,67%.
- Anualizat (compus): NRR ≈ 70,8%, GRR ≈ 58,8% — semnal că 4 plecări/lună la 100 de clienți e un churn foarte mare, pe care creșterea din clienți noi îl maschează.

**2. Modelul de cohorte (logica de calcul).**
- Pentru fiecare cohortă *c* (luna de achiziție), clienți activi în luna *t*: N_c × S_seg(t − c), unde S_seg este curba de supraviețuire a segmentului (estimată din date, nu presupusă constantă).
- MRR(t) = Σ cohorte × ARPU × (1 + expansiune cumulată pe cohortă).
- Cash(t) = contribuție(t) − costuri fixe − CAC × clienți noi(t) ± efectul plăților anuale.
- Segmentele (ex. fragil/solid, solo/echipă) se modelează separat și se adună.

**3. Exemplu numeric (ipotetic).** Cohorta de 40 de clienți din secțiunea despre cohorte: după 12 luni rămân ~24; contribuția cumulată pe 60 de luni este ~489 × 26,1 luni-client medii ≈ 12.750 lei per client achiziționat, față de ~9.740 lei dacă extrapolezi constant churn-ul din prima lună. Diferența nu e o „eroare mică”: ea schimbă cât îți permiți să plătești pentru achiziție.

**4. Verificări obligatorii ale modelului:**
- Retenția pe segment vine din date (minimum 6 cohorte); altfel modelează explicit un scenariu pesimist.
- CAC-ul folosit e marginal, pe canal.
- Expansiunea nu depășește ce ai observat deja.
- Ai un scenariu în care churn-ul primelor 3 luni e cu 50% mai mare.

## Instrument: arbore de decizie sales-led vs PLG vs hibrid

Răspunde în ordine; prima ramură care se aplică dă recomandarea de pornire. Este un **cadru de judecată (D)**, sprijinit pe logica ACV–CAC–payback din secțiunile de mai sus, nu un rezultat empiric.

1. **Poate un utilizator obține singur o valoare clară în prima sesiune (sub ~30 de minute), fără migrare de date?**
   - Nu → mergi la 2.
   - Da → mergi la 3.
2. **ACV ≥ ~10× costul unei ore de vânzare + onboarding?** (pentru a acoperi demo, ofertă, instalare cu payback < 12 luni)
   - Da → **sales-led** (sau inside sales la telefon) cu onboarding asistat.
   - Nu → **hibrid asistat**: înscriere self-serve, dar un apel scurt de onboarding standardizat; investește în simplificarea activării ca să poți trece spre PLG.
3. **Decizia de cumpărare aparține utilizatorului (nu unui comitet) și prețul e sub pragul de aprobare internă?**
   - Nu → **hibrid**: produsul generează lead-uri calificate (utilizatori activi), vânzarea închide contul.
   - Da → mergi la 4.
4. **Ai trafic sau mecanism viral suficient?** (la ~5% conversie, ~20 de înscrieri per client plătitor)
   - Da → **PLG** (trial sau freemium; trial dacă valoarea se vede rapid, freemium dacă utilizatorii gratuiți aduc alți utilizatori).
   - Nu → **hibrid**: PLG pentru conversie, plus achiziție directă (comunități, parteneri) pentru trafic.

**Aplicare pe cazul electricienilor (ilustrativ):** valoarea cere introducerea primelor lucrări și a clienților (ramura 1: „nu”); ACV ~7.200 lei nu susține demo-uri pe teren pentru fiecare client (ramura 2: „nu”) → **hibrid asistat**: trial self-serve de 14 zile, apel de onboarding de 20–30 de minute care duce clientul la prima ofertă trimisă, parteneriate cu distribuitori de materiale electrice pentru trafic. Indicatorul de verificat după 3 luni: conversia trial → plătit separat pentru cei cu și fără apel de onboarding (cu alocare aleatoare a apelului, dacă volumul permite).

## Întrebări de contestare

1. Curba de retenție a cohortelor tale se aplatizează? Pe ce segmente? Câte cohorte ai efectiv?
2. Folosești un churn mediu într-o formulă LTV? Ce se întâmplă dacă îl calculezi pe segmente (solo vs echipă, canal)?
3. Cât din NRR vine din expansiune reală (mai mulți utilizatori, module) și cât din scumpiri?
4. Care e payback-ul **așteptat** (cu churn) pe fiecare canal, nu cel simplu?
5. Compari benchmark-uri pentru firme cu ACV de 10–100 de ori mai mare decât al tău? Cine a publicat benchmark-ul și ce interes are?
6. Clienții tăi pot obține singuri valoare în prima sesiune? Dacă nu, de ce PLG?
7. Campaniile de retenție au grup de control? Știi că nu au crescut churn-ul?
8. Ce parte din churn vine din firme care se închid (necontrolabil)?
9. Dacă ești bootstrapped, cât cash consumă fiecare client nou până la payback și câți clienți noi îți permiți lunar fără să scazi sub pragul de siguranță?
10. Folosești Rule of 40 sau burn multiple la o scară la care un singur client schimbă procentele?

## Limitele dovezilor

- **Benchmark-urile SaaS** sunt aproape exclusiv sondaje sau date de portofoliu din SUA, publicate de finanțatori și fonduri [@saas-capital-2025] [@bessemer-2021] [@poyar-rachitsky-2023]; metodologia e parțial opacă, eșantioanele sunt supraviețuitori, iar ACV-urile sunt mult mai mari decât la un SaaS românesc pentru meseriași.
- **Rule of 40, magic number și burn multiple** sunt reguli empirice de investitori [@feld-2015] [@chang-2020] [@sacks-2020]; legătura cu evaluarea este o corelație raportată de consultanți [@mckinsey-2021-rule-of-40], nu o dovadă cauzală, și pragurile diferă între surse.
- **Efectul retenției asupra valorii** [@gupta-etal-2004] provine dintr-un eșantion de cinci companii, cu ipoteze de model.
- **Dovezile cauzale despre churn** (experimente de teren) vin din telecom și servicii de consum [@ascarza-etal-2016] [@ascarza-2018] [@datta-etal-2015]; nu am găsit experimente comparabile pe SaaS B2B pentru IMM-uri. Direcția efectelor (intervenția poate crește churn-ul; clienții din trial sunt mai puțin valoroși) e plauzibil transferabilă, mărimea lor nu.
- **PLG vs sales-led:** nu există studii controlate; recomandările sunt judecăți bazate pe aritmetica CAC–ACV.
- **Context România:** nu există benchmark-uri publice verificate pentru SaaS B2B local; curbele de supraviețuire ale firmelor-client (micro-întreprinderi din construcții și instalații) pot impune un churn structural mai mare decât în SUA.
