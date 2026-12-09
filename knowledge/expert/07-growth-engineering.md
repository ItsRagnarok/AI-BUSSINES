---
title: Ingineria creșterii — modele de creștere, retenție și știința experimentelor
specialist: marketing
domains: [marketing, ecommerce, strategy, sales]
category: growth-engineering
layer: expert
tags: [growth, model-de-crestere, north-star, metrici-de-intrare, bucle-de-crestere, retentie, cohorte, product-market-fit, activare, ab-testing, putere-statistica, mde, peeking, twyman, trafic-mic, viralitate, k-factor, recomandari, growth-accounting, quick-ratio, ice]
---

# Ingineria creșterii

> **Când folosești modulul:** când utilizatorul vrea să „crească mai repede”, să aleagă între experimente, să interpreteze un test A/B, să decidă dacă are product-market fit sau să construiască un model al creșterii (SaaS B2B, de exemplu un abonament de 599 lei/lună pentru electricieni, sau magazin online). Modulul explică ce mișcă efectiv creșterea, cum se măsoară corect și ce poți concluziona cu trafic mic.
> **Legătură cu fundamentele:** extinde „Funnel-uri și achiziție de clienți” (AARRR, canale, bugetarea testelor), „CRO și conversii pentru magazine online” (metodologia de bază a testării A/B) și „Unit economics” (churn, NRR, LTV). Nu repetă formulele de acolo; adaugă modelul cauzal, statistica experimentelor și deciziile în condiții de date puține.

## Modelul de creștere: ecuația afacerii și metricile de intrare

**Ce spune dovada.** Un model de creștere este descompunerea metricii de rezultat (venit recurent, comenzi) în factori pe care echipa îi poate influența direct. Practica „North Star Metric” — o metrică unică ce leagă valoarea pentru client de venit, susținută de câteva metrici de intrare — este un cadru de practicieni, nu un rezultat de cercetare. **Opinie practician (D).** Cercetarea despre obiective arată însă și riscurile: obiectivele specifice și ambițioase cresc performanța, dar pot îngusta atenția pe ce nu e măsurat, pot distorsiona preferința pentru risc și pot încuraja comportament neetic [@ordonez-etal-2009]. **Opinie argumentată (D),** un eseu critic care sintetizează studii. Harris și Tayler descriu fenomenul de *surrogation*: angajații ajung să trateze metrica drept strategia însăși, uitând ce trebuia ea să măsoare [@harris-tayler-2019]. **Opinie practician (D).**

**Mecanismul.** Metrica de rezultat (MRR, profit) se mișcă târziu și din prea multe cauze; nu poți învăța din ea săptămânal. Metricile de intrare sunt cauze apropiate, măsurabile repede. Dar orice metrică devine țintă și poate fi „umflată” fără valoare reală: număr de conturi create fără utilizare, comenzi cu reduceri care distrug marja.

**Ecuația, pe un SaaS B2B (exemplu ilustrativ):**
`MRR nou lunar = vizitatori calificați × rata de înscriere la trial × rata de activare × rata de conversie la plată × ARPU`

Cu 1.500 de vizitatori, 6% înscriere, 50% activare și 35% conversie: 90 de trialuri → 45 activați → ~16 clienți noi/lună (≈ 9.400 lei MRR nou la 599 lei). O creștere relativă de 20% a activării (50% → 60%) dă ~19 clienți — exact cât ar da +20% trafic. Diferența e de cost: traficul suplimentar se cumpără lunar, activarea îmbunătățită rămâne. Și, cel mai important, MRR-ul total depinde de cât rămân clienții: vezi secțiunea despre retenție.

**Când funcționează.** Când factorii sunt aproximativ independenți și măsurați pe aceeași cohortă. Pentru magazin: `venit = sesiuni × conversie × valoarea medie a comenzii`, plus recumpărarea pe cohortă.

**Când eșuează.** Când factorii se influențează: trafic mai larg și mai ieftin scade aproape întotdeauna activarea și conversia; reducerile cresc conversia și scad marja și calitatea clienților. Optimizarea fiecărui factor separat poate strica produsul.

**Aplicare — reguli pentru metrici:**
1. Alege o metrică de rezultat care include valoarea primită de client (ex.: „clienți care au emis cel puțin 4 devize în ultimele 30 de zile”, nu „conturi create”).
2. Maximum 3–4 metrici de intrare, fiecare cu un proprietar și o „contra-metrică” care prinde umflarea artificială (conversie la plată + rata de rambursări/anulări în primele 30 de zile; comenzi + marja pe comandă).
3. Revizuiește trimestrial dacă metrica mai reprezintă valoarea; dacă echipa o poate crește fără ca viața clientului să se schimbe, metrica e greșită.

## Bucle și funnel-uri: de unde vine creșterea compusă

**Ce spune dovada.** Balfour, Winters, Kwok și Chen au argumentat că funnel-ul AARRR creează silozuri (fiecare echipă își optimizează etapa, chiar în dauna celorlalte) și e unidirecțional: nu are pas de reinvestire, deci creșterea rămâne liniară. Alternativa propusă este bucla: un sistem închis în care rezultatul unui ciclu devine intrare pentru următorul (de exemplu, conținutul salvat de utilizatori ajunge în căutări și aduce utilizatori noi, care produc la rândul lor conținut) [@balfour-etal-2018]. **Opinie practician (D).**

**Mecanismul.** O buclă transformă o parte din rezultat în nouă achiziție fără cost proporțional: recomandări, conținut generat de utilizatori, documente trimise de client către terți (o ofertă sau un deviz cu numele produsului ajunge la clientul final), integrări care expun produsul altor utilizatori. Funnel-ul rămâne util pentru diagnostic (unde se pierd oamenii); bucla e utilă pentru strategie (ce reinvestește creșterea).

**Când funcționează pentru un business mic.** Când produsul are o ieșire vizibilă pentru alții. Exemplu ilustrativ: un electrician trimite clientului final devize generate din aplicație; dacă devizul arată profesionist și conține discret numele produsului, unii destinatari sunt alți meseriași sau firme care cer același instrument. Pentru un magazin, bucla tipică e recenzie cu poză → încredere → conversie → client nou → recenzie.

**Când eșuează.** Majoritatea produselor B2B de nișă nu au o buclă virală puternică; a forța una (invitații obligatorii, mesaje spam) strică încrederea. Bucla plătită (venitul finanțează reclame) e și ea o buclă, dar limitată de CAC și de saturarea canalului.

**Aplicare.** Desenează o singură dată fluxul complet: de unde vine un client nou → ce face → ce produce → cine vede ce produce → cum devine acela client. Dacă nu există niciun pas în care clientul aduce pe altcineva, creșterea va fi liniară cu bugetul și cu efortul de vânzări — ceea ce e perfect acceptabil, dar trebuie planificat ca atare.

## Retenția ca fundație: curbele care se aplatizează

**Ce spune dovada.** Pe date Quettra de la peste 125 de milioane de dispozitive Android (2015), aplicația medie păstra circa 29% din utilizatori în ziua 1, 17% în ziua 7, 10% în ziua 30 și 4% în ziua 90; primele 10 aplicații păstrau circa 51% în ziua 90. Chen observă că avantajul aplicațiilor de top vine mai ales din primele zile (activare), nu dintr-un declin ulterior mai lent [@chen-2015]. **Dovadă (C):** date de industrie, aplicații de consum mobile — nu se transpun direct la SaaS B2B. Fondul de investiții Tribe Capital descrie analiza de cohorte ca întrebare centrală despre product-market fit: curba de retenție a clienților ajunge sau nu la un palier (asimptotă) pe durate lungi? [@tribecapital-2019] **Opinie practician (D).**

**Mecanismul.** Dacă fiecare cohortă scade spre zero, achiziția doar umple o găleată spartă: venitul se oprește când se oprește bugetul. Dacă curba se aplatizează la un nivel (de exemplu, 60% din clienții unei cohorte rămân după 6 luni și apoi aproape nu mai pleacă), fiecare cohortă nouă se adaugă peste cele vechi și creșterea devine cumulativă. Pentru LTV, unde se aplatizează curba contează mai mult decât panta din prima lună.

**Când funcționează analiza.** Cu cohorte lunare (clienți câștigați în aceeași lună) și cel puțin 6 luni de istoric. Pentru SaaS se urmăresc atât clienții (logo), cât și venitul (care include upgrade-uri); pentru magazin, proporția clienților cu a doua și a treia comandă pe cohortă.

**Când eșuează.** Cu cohorte foarte mici (10–15 clienți), o singură plecare schimbă curba cu 7–10 puncte; folosește intervale, nu un singur procent, și agregă trimestrial. Atenție și la cohortele „cumpărate” cu reduceri: retenția lor e de obicei alta decât a clienților care plătesc prețul întreg.

**Legătura cu recomandările.** Într-un studiu pe circa 10.000 de clienți ai unei bănci germane urmăriți aproape trei ani, clienții aduși prin program de recomandare au avut retenție mai mare (diferență persistentă), marjă inițial mai mare (diferență care s-a erodat) și o valoare cu cel puțin 16% mai mare decât clienții similari neadusi prin recomandare [@schmitt-skiera-vandenbulte-2011]. **Dovadă (B).**

**Aplicare.** Înainte de orice plan de creștere a achiziției, consilierul cere tabelul de cohorte. Regula de decizie: dacă cohortele recente nu se aplatizează, prioritatea este activarea și produsul, nu bugetul de achiziție (vezi și „Scalare, prioritizare și luarea deciziilor” pentru semnalele de PMF).

## Product-market fit și activarea: ce măsori înainte de scalare

**Ce spune dovada.** Testul lui Sean Ellis întreabă utilizatorii activi: „Cum te-ai simți dacă n-ai mai putea folosi produsul?” (foarte dezamăgit / oarecum dezamăgit / deloc dezamăgit). Pragul de 40% „foarte dezamăgit” provine din comparația lui Ellis pe aproximativ 100 de startup-uri: cele care se chinuiau să crească erau aproape întotdeauna sub 40% [@firstround-2024-pmf]. **Opinie practician (D):** benchmark empiric informal, fără metodologie publicată. Rahul Vohra (Superhuman) a pornit de la 22% „foarte dezamăgit”, a segmentat răspunsurile pe tipul de utilizator care iubea produsul (scor de ~33% pe acel segment) și, după trei trimestre în care jumătate din roadmap a întărit ce iubeau acești utilizatori și jumătate a eliminat ce îi oprea pe cei „oarecum dezamăgiți”, a ajuns la 58%. El sugerează că rezultatele devin orientativ corecte de la circa 40 de răspunsuri și a chestionat utilizatori care au folosit produsul de cel puțin două ori în ultimele două săptămâni [@vohra-2018]. **Studiu de caz (D),** relatat de fondator.

**Mecanismul.** Întrebarea măsoară dependența, nu satisfacția: un produs „plăcut” dar înlocuibil primește „oarecum dezamăgit”. Segmentarea arată pentru cine produsul e deja indispensabil — iar acolo e piața inițială.

**Activarea** este momentul în care clientul primește prima dată valoarea promisă (de exemplu, primul deviz trimis unui client real, prima factură emisă, a doua comandă). Datele lui Chen sugerează că diferențele mari de retenție se formează în primele zile [@chen-2015], deci activarea e de obicei pârghia cea mai ieftină. Definirea ei se face pe date proprii: comparați clienții care au rămas 6 luni cu cei care au plecat și căutați acțiunea din primele 7–14 zile care îi separă cel mai bine. Este o corelație, nu o cauză — confirmarea vine doar dacă împingerea clienților spre acea acțiune le crește retenția.

**Când funcționează.** Testul Ellis cere utilizatori care au experimentat nucleul produsului; pentru un B2B cu 40–80 de clienți, chiar întreaga bază poate da răspunsuri utile, dacă rata de răspuns e bună.

**Când eșuează.** Cu respondenți auto-selectați (răspund doar fanii), cu utilizatori care n-au ajuns la valoare sau când 40% e tratat ca prag magic. Ellis însuși îl descrie ca reper general, nu ca număr exact.

**Aplicare.** Trimestrial: sondajul Ellis cu cele 4 întrebări folosite de Superhuman (cât de dezamăgit; ce tip de om beneficiază cel mai mult; principalul beneficiu; ce ar trebui îmbunătățit), segmentat pe tip de client (electrician individual vs firmă cu echipă; client nou vs vechi). Scorul se raportează împreună cu numărul de răspunsuri și rata de răspuns.

## Știința experimentelor controlate: cât de des câștigă o idee

**Ce spune dovada.** Kohavi și Thomke relatează că la Google și Bing doar circa 10–20% dintre experimente au rezultate pozitive, iar la Microsoft în ansamblu aproximativ o treime sunt eficiente, o treime neutre și o treime negative. Cel mai profitabil test din istoria Bing — o schimbare minoră a modului de afișare a titlurilor reclamelor — a stat amânat peste șase luni ca prioritate mică și, testat, a crescut veniturile cu 12% (peste 100 de milioane de dolari anual doar în SUA). Același articol formulează „legea lui Twyman”: orice cifră care pare interesantă sau diferită este de obicei greșită — rezultatele surprinzătoare trebuie verificate și replicate [@kohavi-thomke-2017]. **Dovadă (C):** date interne ale companiilor, relatate de practicieni-cercetători.

Kohavi, Tang și Xu recomandă cel puțin mii de unități experimentale (de exemplu, utilizatori) pentru ca experimentele controlate să fie utile; startup-urile mici pot începe căutând efecte mari, iar sensibilitatea crește odată cu baza de utilizatori [@kohavi-tang-xu-2020]. **Dovadă (B):** carte bazată pe experiența de la Microsoft, Google și LinkedIn. Tot ei insistă pe un criteriu general de evaluare (OEC) stabilit înainte de test, măsurabil pe durata experimentului și crezut a cauza obiectivele pe termen lung.

**Mecanismul.** Intuiția despre ce va funcționa e slabă chiar la experți, iar majoritatea ideilor au efect nul sau mic. Studiile observaționale înainte/după confundă efectul cu tot ce s-a mai schimbat în perioadă: Kohavi și Thomke citează un caz în care un studiu observațional a estimat creșteri de 871%–1.198% ale căutărilor datorate unor reclame, iar experimentul controlat a arătat 5,4% [@kohavi-thomke-2017].

**Când funcționează.** Când există unități suficiente, randomizare corectă, o metrică stabilită dinainte și schimbări ușor de implementat.

**Când eșuează.** La volum mic, la decizii care nu pot avea grup de control (o fuziune, o rebranduire completă) și când rata de bază a succesului e ignorată: dacă știi că doar 10–30% dintre idei câștigă, un „câștig” obținut cu date puține e mai probabil zgomot decât efect real.

**Aplicare.** Consilierul tratează orice idee de creștere ca ipoteză cu probabilitate de reușită modestă și cere: metrica principală stabilită dinainte, o contra-metrică și, pentru rezultate spectaculoase, o verificare a datelor (tracking, alocarea pe variante, perioade speciale) înainte de celebrare.

## Puterea statistică și efectul minim detectabil

**Ce spune dovada.** Dimensiunea eșantionului necesară crește cu pătratul inversului efectului: dacă vrei să detectezi un efect de patru ori mai mic, ai nevoie de aproximativ 16 ori mai mulți utilizatori. Kohavi, Henne și Sommerfield dau un exemplu: pentru un magazin cu 5% conversie, detectarea unei schimbări relative de 5% a conversiei cere sub 500.000 de utilizatori (la 95% încredere și 90% putere), iar relaxarea țintei la o schimbare de 20% reduce necesarul de 16 ori, la circa 30.400. Tot ei recomandă analiza doar a utilizatorilor care au putut vedea schimbarea (de exemplu, doar cei care au început checkout-ul), ceea ce reduce zgomotul [@kohavi-henne-sommerfield-2007]. **Dovadă (B).**

**Formula de lucru** pentru o proporție (conversie), două variante egale, test bilateral:
`n pe variantă = (z₁₋α/₂ + z₁₋β)² × [p₁(1−p₁) + p₂(1−p₂)] / (p₂ − p₁)²`
La 95% încredere (z = 1,96) și 80% putere (z = 0,84), factorul (1,96 + 0,84)² ≈ 7,85. Regula rapidă echivalentă: `n ≈ 16 × p(1−p) / Δ²` pe variantă (16 ≈ 2 × 7,85), unde Δ e diferența absolută.

**Exemple lucrate (calcule ilustrative, verificate numeric):**

| Situație | Bază → țintă | n pe variantă | Timp necesar |
|---|---|---|---|
| SaaS, 300 de trialuri/lună, conversie trial → plată | 10% → 12% (+20% relativ) | ≈ 3.839 | ≈ 25,6 luni |
| idem | 10% → 15% (+50%) | ≈ 683 | ≈ 4,6 luni |
| idem | 10% → 20% (dublare) | ≈ 197 | ≈ 1,3 luni |
| Magazin, 30.000 de sesiuni/lună | 2,0% → 2,2% (+10%) | ≈ 80.679 | ≈ 5,4 luni |
| idem | 2,0% → 2,4% (+20%) | ≈ 21.106 | ≈ 1,4 luni |
| idem | 2,0% → 3,0% (+50%) | ≈ 3.823 | < 1 lună (dar rulează minimum 2 săptămâni întregi) |

**Efectul minim detectabil (MDE).** Întoarce întrebarea: cu ce ai, ce efect poți vedea? Un SaaS cu 900 de trialuri pe variantă (6 luni de trafic împărțit în două) poate detecta în mod fiabil doar o creștere relativă de ~43% a conversiei de la 10%. Un magazin cu 45.000 de sesiuni pe variantă (3 luni) poate detecta ~13,5% relativ de la 2%. Dacă ideea ta realistă aduce +5%, testul A/B nu o va „vedea” — rezultatul neconcludent nu înseamnă „nu funcționează”.

**Când funcționează calculul.** Când baza e stabilă și unitățile sunt independente (un utilizator = o unitate). Pentru metrici de venit, varianța e mult mai mare decât la conversie, deci eșantioanele necesare cresc mult.

**Când eșuează.** Când unitatea de randomizare (utilizator) diferă de unitatea de analiză (sesiune sau pagină) — varianța reală e subestimată; când traficul e sezonier; când se rulează multe metrici fără corecție.

**Aplicare.** Niciun test nu pornește fără: baza actuală, MDE dorit, n calculat, durata rezultată. Dacă durata depășește 6–8 săptămâni, testul se reproiectează (schimbare mai mare, metrică mai sus în funnel, alt tip de dovadă) sau nu se face.

## Capcanele: oprirea la vedere, p-hacking, efecte de noutate

**Ce spune dovada — oprirea la vedere (peeking).** Platformele clasice raportează valori p valide doar dacă te uiți la rezultat o singură dată, la final. Johari și colegii au arătat că utilizatorii monitorizează continuu testele și opresc la primul rezultat „semnificativ”, ceea ce face inferența nesigură; soluția lor sunt valori p „mereu valide” (inferență secvențială), implementate pe o platformă comercială [@johari-etal-2017]. **Dovadă (B).** Pe 2.101 experimente de pe platforma Optimizely (2014), Berman și colegii au găsit semne de oprire oportunistă și au estimat că circa 75% din efectele testate sunt de fapt nule; oprirea improprie a crescut rata descoperirilor false de la 33% la 40% printre experimentele afectate [@berman-etal-2018]. **Dovadă (B):** working paper pe date mari, platformă de e-commerce și marketing.

**Simulare ilustrativă (calcul propriu, nu dintr-o sursă).** Un test A/A (două variante identice, conversie 5%, 1.000 de vizitatori pe variantă pe zi) verificat zilnic și oprit la primul p < 0,05 declară un „câștigător” fals în aproximativ 23% din cazuri la 14 verificări și 28% la 30 de verificări — față de ~5% dacă te uiți o singură dată, la final.

**Efecte de noutate și de obișnuință.** O schimbare de navigare îi încurcă inițial pe utilizatorii vechi (avantaj artificial pentru control), iar o funcție nouă atrage clicuri din curiozitate (avantaj artificial pentru variantă); ambele cer rularea testelor mai multe săptămâni, iar o analiză utilă e compararea doar pe utilizatorii noi [@kohavi-henne-sommerfield-2007]. Aceiași autori recomandă rularea testelor cel puțin una–două săptămâni întregi, apoi în multipli de săptămână, din cauza diferențelor între zilele săptămânii, și teste A/A periodice care trebuie să iasă nesemnificative în ~95% din cazuri.

**Mecanismul comun.** Fiecare privire suplimentară, metrică suplimentară sau segment suplimentar e încă o șansă ca zgomotul să treacă pragul. Cu rata de bază mică a ideilor câștigătoare, multe „câștiguri” sunt false.

**Aplicare — reguli minime:** durata și n fixate dinainte; fără oprire înainte de termen decât pentru probleme grave (erori, scădere mare de venit); o singură metrică principală; segmentele analizate sunt doar cele declarate dinainte; rezultatele surprinzătoare se repetă înainte de implementare. Dacă platforma oferă inferență secvențială, poți privi oricând — dar numai cu ea.

## Trafic mic: ce faci când testul A/B nu e posibil

Majoritatea IMM-urilor din România nu au volumul din tabelul de mai sus. Asta nu înseamnă „decide după instinct”, ci schimbarea tipului de dovadă.

**1. Fă schimbări mai mari.** Cu trafic mic poți detecta doar efecte mari, deci testează variante radical diferite (altă ofertă, alt preț, garanție, onboarding asistat vs self-service), nu culori de butoane. Azevedo și colegii arată, pe date de la Bing, că distribuția efectelor are „cozi groase”: câteva idei au efecte foarte mari. Când cozile sunt suficient de groase, strategia optimă se inversează față de cea clasică — multe experimente mici, fiecare capabil să detecteze efectele mari, în loc de puține experimente foarte puternice statistic [@azevedo-etal-2020]. **Dovadă (B).**

**2. Redu varianța.** Metoda CUPED folosește datele din perioada dinaintea experimentului pentru a reduce variabilitatea metricii; la Bing, varianța a scăzut cu circa 50%, echivalentul aceleiași puteri cu jumătate din utilizatori sau din durată [@deng-etal-2013]. **Dovadă (B):** necesită date istorice per utilizator — aplicabil la SaaS cu clienți existenți, mai puțin la vizitatori anonimi. Variante simple: analizează doar utilizatorii expuși efectiv schimbării; alege o metrică mai frecventă (activare în 7 zile în loc de plată la 30 de zile), cu condiția să fie legată de rezultat.

**3. Folosește inferență secvențială** dacă vrei să te uiți des la rezultate [@johari-etal-2017].

**4. Dovezi calitative înainte de cantitative.** Interviuri cu clienți care au plecat și cu cei care au rămas, înregistrări de sesiuni, sondaje la ieșire, analiza tichetelor de suport. Ele nu dau efecte, dar ridică probabilitatea a priori ca o idee să funcționeze și elimină ideile proaste înainte de a consuma trafic.

**5. Comparații înainte/după cu disciplină.** Dacă nu există grup de control, fixează dinainte metrica și perioada, compară cu aceeași perioadă din anul anterior și cu o metrică neafectată de schimbare (de control), notează toate celelalte schimbări simultane (reclame, prețuri, sezon). Concluzia rămâne „sugestivă”, nu „dovedită” — exemplul 871% vs 5,4% de mai sus arată cât de mult poate greși [@kohavi-thomke-2017].

**6. Decide după valoarea așteptată, nu după semnificație.** Când o schimbare e ieftină, reversibilă și susținută de dovezi calitative, poate fi implementată fără test, cu monitorizare și criteriu de revenire. Testul e obligatoriu doar când schimbarea e costisitoare, greu reversibilă sau riscantă pentru venit (prețuri, eliminarea unei funcții).

## Viralitate: coeficientul K, timpul de ciclu și limitele lor

**Ce spune dovada.** David Skok definește coeficientul viral K ca număr de clienți noi convertiți de fiecare client existent (invitații trimise × rata de conversie a invitațiilor) și timpul ciclului viral ca durata unei bucle complete. Creșterea virală autonomă cere K > 1; sub 1, creșterea se stinge. Skok susține că timpul de ciclu e factorul cel mai important: în modelul său, după 20 de zile, un ciclu de 2 zile produce 20.470 de utilizatori, iar unul de o zi peste 20 de milioane [@skok-2009]. **Opinie practician (D).**

Un experiment de teren cu 1,4 milioane de prieteni ai 9.687 de utilizatori Facebook a arătat că funcțiile virale proiectate în produs generează influență între utilizatori; mesajele pasive automate (notificări de tip „broadcast”) au crescut influența cu 246%, iar adăugarea mesajelor personalizate active doar cu încă 98% — personalizate sunt mai eficiente pe mesaj, dar sunt trimise mult mai rar [@aral-walker-2011]. **Dovadă (B).**

**Mecanismul.** Pentru K < 1, viralitatea nu creează creștere autonomă, dar amplifică orice achiziție: fiecare client adus plătit aduce în medie încă K, care aduc K², și așa mai departe, deci totalul este 1 / (1 − K) clienți per client cumpărat (serie geometrică). Cu K = 0,15, factorul e 1,18 (CAC efectiv mai mic cu ~15%); cu K = 0,3, factorul e 1,43; cu K = 0,5, 2.

**Când funcționează.** În produse cu utilizare între oameni (colaborare, documente partajate) și cicluri scurte. Pentru un SaaS de nișă B2B, un K realist e mic, dar valoros, iar clienții recomandați tind să fie mai valoroși și mai fideli [@schmitt-skiera-vandenbulte-2011].

**Când eșuează.** Modelele K presupun o populație infinită; în nișe mici (electricieni dintr-un județ, de exemplu), rata de conversie a invitațiilor scade pe măsură ce piața se saturează. K măsurat în prima lună, pe cei mai entuziaști clienți, supraestimează valoarea medie. Programele de recomandare cu recompense mari pot atrage clienți nepotriviți.

**Aplicare (exemplu ilustrativ).** SaaS-ul pentru electricieni: dacă 30% dintre clienți recomandă pe cineva în primul an și 50% dintre recomandați devin clienți, K ≈ 0,15 pe an. Ciclul e lung (luni), deci nu va „exploda”, dar reduce CAC-ul efectiv cu aproximativ 15% și aduce clienți cu retenție probabil mai bună. Măsurarea minimă: câmpul „cum ai aflat de noi” la înregistrare plus cod de recomandare.

## Contabilitatea creșterii: nou, păstrat, reactivat, pierdut

**Ce spune dovada.** Tribe Capital descompune venitul fiecărei perioade în: **nou** (clienți activi pentru prima dată), **păstrat**, **expansiune** (creșteri la clienții existenți), **contracție** (scăderi la clienți care rămân activi), **pierdut** (churn) și **reactivat** (clienți plecați care revin). Raportul rapid (*quick ratio*) = (nou + reactivat + expansiune) / (pierdut + contracție); sub 1, venitul total scade [@tribecapital-2019]. **Opinie practician (D):** sursa nu dă un prag-țintă; valorile-țintă care circulă în ecosistemul de investiții nu au fost verificate și nu sunt folosite aici.

**Mecanismul.** Creșterea netă ascunde dinamica: +3.000 lei MRR poate însemna 3.500 noi și 500 pierduți (sănătos) sau 15.000 noi și 12.000 pierduți (o afacere care cumpără creștere și pierde clienți aproape la fel de repede). Descompunerea arată care pârghie e defectă.

**Exemplu lucrat (calcul ilustrativ).** SaaS la 599 lei/lună, început de lună: 60 de clienți, MRR 35.940 lei. În lună: 6 clienți noi (+3.594 lei), 1 reactivat (+599 lei), 4 clienți cumpără un modul suplimentar de 99 lei (+396 lei expansiune), 3 pleacă (−1.797 lei). MRR final = 35.940 + 3.594 + 599 + 396 − 1.797 = **38.732 lei**. Quick ratio = (3.594 + 599 + 396) / 1.797 ≈ **2,55**: pentru fiecare leu pierdut se adaugă 2,55 lei. Dacă luna următoare cei 6 noi vin dintr-o promoție cu prima lună gratuită și pleacă 4 după ea, același raport va cădea brusc — motiv pentru care se calculează lunar și pe cohorte.

**Când funcționează.** Pentru abonamente (MRR) și, adaptat, pentru e-commerce (clienți activi într-o fereastră de 90 de zile: noi, recurenți, reactivați, inactivi).

**Când eșuează.** Cu volume mici, raportul e foarte volatil (o singură plecare a unui client mare îl schimbă); folosește medii trimestriale. Raportul nu spune nimic despre profitabilitate: poți avea un raport excelent cu CAC nesustenabil (vezi „Unit economics”).

**Aplicare.** Raport lunar cu cele șase componente, în lei și în număr de clienți, plus o propoziție: „care componentă s-a mișcat cel mai mult și de ce?”.

## Instrument: design de experiment, model de creștere și prioritizare

### 1. Fișa de experiment (completată înainte de start)

1. **Ipoteza:** „Pentru că [observație din date/interviuri], credem că [schimbarea] va crește [metrica] la [segment].”
2. **Rata de bază a succesului:** pornește de la presupunerea că o idee are o șansă modestă (la companiile mari, 10–33% dintre experimente au rezultate pozitive [@kohavi-thomke-2017]).
3. **Metrica principală (OEC), contra-metrica, unitatea de randomizare.**
4. **Baza actuală (p₁), MDE (p₂), n pe variantă** cu formula din secțiunea despre putere; **durata** = 2n / volumul lunar, rotunjită în sus la săptămâni întregi, minimum 2 săptămâni.
5. **Regula de oprire:** dată fixă; oprire anticipată doar pentru probleme grave sau cu metodă secvențială.
6. **Decizia dinainte:** ce facem dacă iese pozitiv, neutru, negativ (inclusiv „neutru = păstrăm varianta mai simplă”).
7. **Verificări:** test A/A sau verificarea alocării (proporțiile pe variante corespund planului?), tracking verificat pe ambele variante.
8. **Rezultat și învățare:** documentat inclusiv pentru testele pierdute.

**Exemplu lucrat (ilustrativ).** Magazin cu 30.000 de sesiuni/lună, conversie 2%. Ideea: livrare gratuită de la 199 lei. Ținta realistă: +20% relativ (2,0% → 2,4%). n ≈ 21.106 sesiuni pe variantă → ~42.200 în total → ~1,4 luni → rulăm 6 săptămâni întregi. Contra-metrica: marja de contribuție pe sesiune (livrarea gratuită poate crește conversia și scădea profitul). Dacă ținta ar fi fost +10%, ar fi trebuit ~5,4 luni: nefezabil, deci s-ar fi testat o variantă mai puternică sau s-ar fi decis pe alt tip de dovadă.

### 2. Șablonul modelului de creștere

| Nivel | SaaS B2B (exemplu) | Magazin online (exemplu) |
|---|---|---|
| Rezultat | MRR, MRR net nou | Contribuție lunară după marketing |
| Achiziție | vizitatori calificați, trialuri, cost/trial | sesiuni pe canal, cost/sesiune |
| Activare | % care trimit primul deviz real în 7 zile | % cu prima comandă livrată și nereturnată |
| Monetizare | conversie trial → plată, ARPU | conversie, valoare medie comandă, marjă |
| Retenție | curba cohortelor, churn logo și venit | % a doua comandă în 90 de zile |
| Buclă | recomandări, devize văzute de terți | recenzii cu poză, recomandări |

Pentru fiecare celulă: valoarea actuală, sursa datelor, cine e responsabil, ce experiment o poate mișca. Modelul se recalculează lunar: dacă îmbunătățești un factor cu x%, rezultatul crește proporțional doar dacă ceilalți rămân constanți — verifică asta pe cohortă.

### 3. Prioritizarea: de ce ICE nu e suficient

ICE (impact × încredere × ușurință, descris în „Scalare, prioritizare și luarea deciziilor”) e rapid, dar are trei defecte: (1) notele 1–10 sunt ordinale, iar înmulțirea lor nu are sens matematic — un 8 nu e „de două ori” un 4; (2) „încrederea” e de obicei supraestimată, deși rata de bază a ideilor câștigătoare e mică; (3) ignoră dacă poți măsura rezultatul cu traficul tău. **Ipoteză (propunere a acestui modul):** înlocuiește-l cu un calcul simplu de valoare așteptată:

`Valoare estimată = P(succes) × efect plauzibil (lei/lună) × durata efectului − cost`, plus o notă separată „pot măsura asta?” (MDE ≤ efectul plauzibil?).

**Exemplu ilustrativ:** idee A — onboarding asistat (P = 0,3; efect +3 clienți/lună × 599 lei = 1.797 lei MRR; cost 4.000 lei); idee B — redesign pagină de prețuri (P = 0,2; efect +1 client/lună = 599 lei; cost 2.500 lei). Pe 12 luni, ignorând churn-ul pentru simplitate, valoarea așteptată a lui A ≈ 0,3 × 1.797 × 12 − 4.000 ≈ 2.469 lei; a lui B ≈ 0,2 × 599 × 12 − 2.500 ≈ −1.062 lei. Ideea B poate fi totuși aleasă dacă e foarte ieftină de testat și învățarea e valoroasă — dar decizia devine explicită.

## Întrebări de contestare

1. Cohortele tale recente se aplatizează sau scad spre zero? Dacă nu știi, de ce ai crește achiziția acum?
2. Care este acțiunea de activare și ai verificat că cei care o fac rămân mai mult — sau doar presupui?
3. Metrica pe care o urmărești poate crește fără ca viața clientului să se îmbunătățească? Care e contra-metrica?
4. Cu volumul tău lunar, ce efect minim poate detecta testul propus și cât durează? Efectul realist al ideii e mai mare sau mai mic decât acesta?
5. Rezultatul „câștigător” a fost oprit la prima semnificație, verificat pe mai multe metrici sau segmente, ori obținut într-o perioadă atipică?
6. Ce s-a mai schimbat în aceeași perioadă (reclame, prețuri, sezon, presă) când compari înainte/după?
7. Din creșterea netă a lunii, cât e nou, cât reactivat, cât expansiune și cât s-a pierdut?
8. Coeficientul de recomandare e măsurat pe toți clienții sau doar pe primii entuziaști? Mai există suficienți potențiali clienți în nișă?
9. Scorul de PMF are câte răspunsuri și de la cine — utilizatori activi sau oricine a răspuns?
10. Care idee ai prioritiza dacă ai presupune că doar una din cinci funcționează?

## Limitele dovezilor

- **Cifrele despre rata de succes a experimentelor** (10–20%, o treime) provin de la Microsoft, Google și Bing — produse mature, intens optimizate, cu milioane de utilizatori. La un produs tânăr, mai multe idei pot avea efecte mari (sau mai mari), dar și măsurarea e mai zgomotoasă. Direcția (majoritatea ideilor nu funcționează) e consistentă; procentul exact nu se transferă.
- **Statistica testelor A/B** e solidă matematic; ce variază e respectarea condițiilor (independența unităților, absența opririi oportuniste). Simularea de peeking din acest modul e un calcul ilustrativ propriu, cu parametri aleși, nu un rezultat publicat.
- **Cadrele de practicieni** (North Star, bucle de creștere, testul Ellis, quick ratio, K-factor) au valoare euristică, dar puține validări independente. Pragul de 40% provine dintr-un benchmark informal; cazul Superhuman e relatat de propriul fondator.
- **Datele de retenție** citate sunt din aplicații mobile de consum (2015) și dintr-o bancă germană (recomandări); un SaaS B2B românesc de nișă poate avea curbe și efecte foarte diferite.
- **Viralitatea:** experimentul Facebook e despre o aplicație de consum într-o rețea socială; în B2B de nișă, rețelele sunt mici, iar saturarea apare repede.
- **Context IMM/România:** volumele de trafic sunt adesea cu un ordin de mărime sub pragurile din literatură; în majoritatea cazurilor decizia se va lua pe dovezi calitative, comparații disciplinate și valoare așteptată, nu pe semnificație statistică. Toate calculele din modul sunt **ilustrative** și trebuie refăcute cu datele reale ale utilizatorului.
