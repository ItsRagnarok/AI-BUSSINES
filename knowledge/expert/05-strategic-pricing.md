---
title: Pricing strategic — prețul ca pârghie de profit, valoare, WTP, structură și disciplină
specialist: finance
domains: [finance, strategy, marketing, sales, ecommerce]
category: strategic-pricing
layer: expert
tags: [pricing, pret, price-waterfall, pocket-price, value-based-pricing, willingness-to-pay, van-westendorp, conjoint, elasticitate, good-better-best, value-metric, bundling, razboi-de-preturi, scumpire, reduceri, break-even]
---

# Pricing strategic

> **Când folosești modulul:** când utilizatorul vrea să stabilească, să crească sau să restructureze un preț (abonament SaaS, produs e-commerce, ofertă B2B), când se pune problema reducerilor, a pachetelor sau a reacției la un concurent mai ieftin. Modulul dă dovezile, mecanismele și instrumentele de calcul.
> **Legătură cu fundamentele:** extinde secțiunea „Strategia de preț” din „Modele de business și competiție” (value-based vs cost-plus, calculul valorii economice, pachete, ancorare) și „Matematica prețului și a marjei” din „Cash flow și profitabilitate” (adaos vs marjă, impactul reducerilor și al scumpirilor). Formulele de bază sunt explicate acolo; aici le aprofundăm, le legăm de dovezi și adăugăm instrumente de decizie.

## Prețul ca pârghie de profit: ce arată datele și unde se rupe argumentul

**Ce spune dovada.** Argumentul clasic vine de la consultanții McKinsey Marn și Rosiello: pe economia medie a 2.463 de companii din baza Compustat, o îmbunătățire de 1% a prețului (la volum constant) creștea profitul operațional cu 11,1%, față de 7,8% pentru o reducere de 1% a costurilor variabile, 3,3% pentru o creștere de 1% a volumului și 2,3% pentru o reducere de 1% a costurilor fixe [@marn-rosiello-1992]. O actualizare McKinsey pe contul de profit mediu al unei companii din S&P 1500 dă aproximativ 8% creștere a profitului operațional pentru 1% preț și calculează că volumul ar trebui să crească cu 18,7% doar pentru a compensa o reducere de preț de 5% [@marn-etal-2003]. **Dovadă (C):** analize de consultanță pe date contabile agregate, nu experimente.

**Mecanismul.** Nu e o descoperire empirică, ci aritmetică: o creștere de preț la volum constant trece integral în profit. Multiplicatorul este pur și simplu 1 / marja operațională. În exemplul S&P 1500, marja operațională este 12,5% (venituri 100, costuri variabile 68,3, costuri fixe 19,2), deci 1% preț = 1 / 12,5 = 8% profit. Aceleași cifre reproduc și pragul de 18,7%: marja de contribuție este 31,7%, iar volumul necesar după o reducere de 5% este 5 / (31,7 − 5) ≈ 18,7%. Valoarea „11,1%” din 1992 corespunde unei marje operaționale de circa 9%.

**Când funcționează.** Argumentul e util ca disciplină de management: arată că pierderile mici de preț (reduceri, condiții de plată, transport gratuit) au un impact disproporționat asupra profitului când marja operațională e mică. E cel mai relevant pentru distribuție, producție, e-commerce cu marje mici.

**Când eșuează.**
- Presupune volum constant. În realitate volumul reacționează; întrebarea corectă e cât volum îți permiți să pierzi (vezi „Instrument: schimbarea de volum de break-even”).
- La o firmă cu marjă operațională negativă sau apropiată de zero (un SaaS tânăr, un magazin nou), multiplicatorul „1 / marja operațională” devine absurd (infinit sau negativ). Acolo folosești marja de contribuție, nu cea operațională.
- Media ascunde distribuția: pentru unele produse și clienți prețul e deja peste disponibilitatea de plată.
- Efectele pe termen lung (pierderea încrederii, intrarea concurenților atrași de marje mari) nu apar în calcul.

**Exemplu real.** Un furnizor global de iluminat (caz deghizat, raportat de McKinsey) a atacat diferențele de preț realizat între clienți; în primul an prețul „de buzunar” mediu a crescut cu 3,6%, iar profitul operațional cu 51% [@marn-etal-2003]. **Dovadă (C):** studiu de caz unic, raportat de consultant, fără grup de control.

**Aplicare.** Pentru orice decizie de preț, calculează două numere înainte de a discuta: (1) cât crește contribuția la volum constant și (2) ce pierdere de volum anulează câștigul. Dacă nu știi marja de contribuție pe produs/plan, nu ești pregătit să decizi prețul.

## Cascada prețului (price waterfall) și prețul „de buzunar”

**Ce spune dovada.** Marn și Rosiello au introdus conceptul de *pocket price* (prețul care rămâne efectiv în buzunarul firmei după toate reducerile și costurile legate de tranzacție) și de *pocket price waterfall* (cascada de la prețul de listă la prețul de buzunar) [@marn-rosiello-1992]. În cazul furnizorului de iluminat descris de McKinsey, reducerile de pe factură coborau prețul mediu facturat cu 32,8% sub listă; elemente care nu apăreau pe factură (discount pentru plată rapidă, costul creditului comercial, bugete de co-marketing, rabaturi de volum anuale, promoții, transport suportat) mai luau încă 16,3 puncte procentuale, astfel încât prețul de buzunar ajungea la aproximativ jumătate din prețul de listă [@marn-etal-2003]. Pentru același produs, unii clienți plăteau sub 30% din listă, alții peste 90%; autorii spun că au văzut benzi de preț în care cel mai mare preț de buzunar era de cinci–șase ori mai mare decât cel mai mic [@marn-etal-2003]. **Dovadă (C).**

**Mecanismul.** Fiecare concesie e aprobată izolat, de oameni diferiți (vânzări, logistică, financiar), și pare mică. Nimeni nu vede suma. Clienții experimentați învață ce să ceară. McKinsey notează că în cazul descris mulți clienți mici primeau reduceri mai mari decât clienții mari, pentru că „știau pe cine să sune” — invers față de logica volumului [@marn-etal-2003].

**Când funcționează analiza.** În B2B cu negociere (distribuție de materiale electrice, servicii, licențe pentru firme mari), în e-commerce cu cupoane, transport gratuit, retururi și comisioane de marketplace. Pentru un SaaS cu preț afișat și plată cu cardul cascada e scurtă, dar apar totuși: luni gratuite, reduceri anuale, discounturi negociate de vânzători, comisioane de procesare, onboarding gratuit.

**Când eșuează.** O bandă largă de preț nu e automat rea: poate reflecta segmentare legitimă (clienți cu cost de servire diferit sau valoare diferită). Autorii înșiși avertizează că o bandă largă poate fi o oportunitate, nu doar o scurgere [@marn-etal-2003]. Dacă costul de servire diferă mult între clienți, trebuie analizată marja de buzunar (prețul de buzunar minus costul de servire), nu doar prețul.

**Aplicare — cascada unui magazin online (exemplu ilustrativ).** Preț afișat 249 lei cu TVA → 205,8 lei fără TVA (cota de 21% din fundamente, de verificat la data aplicării). Scazi: cupon mediu realizat (calculat pe toate comenzile, nu doar pe cele cu cupon), transport gratuit suportat, comision de plată, cost mediu al retururilor și al coletelor refuzate, comision de marketplace sau afiliere. Rezultatul este prețul de buzunar pe comandă. Fă calculul pe canal și pe tip de client (nou vs recurent).

**Regulă de lucru.** Stabilește praguri minime (floors) pe prețul de buzunar, nu pe prețul facturat: altfel concesiile din afara facturii pot coborî prețul real sub minim fără să fie aprobate explicit.

## Prețul bazat pe valoare: estimarea valorii economice

**Ce spune dovada.** Manualul de referință al lui Nagle și Müller (*The Strategy and Tactics of Pricing*, ediția a 6-a) tratează valoarea economică drept „forța călăuzitoare” a strategiei de preț: valoarea se estimează pornind de la prețul de referință al celei mai bune alternative a clientului, la care se adaugă (sau se scade) valoarea diferențierii, monetară și psihologică [@nagle-muller-2018]. **Opinie practician (D):** cadrul este larg folosit, dar nu există studii controlate care să arate că firmele care îl aplică obțin profit mai mare.

**Mecanismul.** Clientul nu compară prețul tău cu zero, ci cu alternativa lui (un concurent, Excel + WhatsApp, a nu face nimic, a angaja pe cineva). Valoarea economică totală = prețul alternativei + valoarea netă a diferențelor tale (pozitive și negative). Prețul trebuie să stea între costul tău (podea) și valoarea economică (plafon); împărțirea diferenței între tine și client este decizia strategică. Fundamentul „Modele de business și competiție” dă o formulă simplificată (timp economisit + bani în plus + riscuri evitate); diferența importantă aici este **alternativa de referință**: pentru un electrician care azi folosește caiet și Excel, alternativa costă aproape zero bani, dar mult timp; pentru unul care folosește deja un software concurent, alternativa are un preț explicit, iar valoarea ta se reduce la diferențe.

**Când funcționează.** Când valoarea e măsurabilă în bani pentru client (timp facturabil, oferte câștigate, erori evitate) și când vânzarea permite o conversație (B2B, consultativă).

**Când eșuează.**
- Clientul nu crede estimarea ta de valoare (vânzătorul are interes să o umfle). Valoarea trebuie demonstrată cu datele clientului.
- Valoarea diferă enorm între segmente; un singur preț bazat pe „valoarea medie” e prea mare pentru unii și prea mic pentru alții (de aici pachetele și segmentarea, mai jos).
- Pe piețe de comoditate, prețul de referință al alternativei domină și diferențierea are valoare mică.

**Exemplu ilustrativ (calcul ipotetic).** Electrician cu 3 angajați, folosește Excel. Ipoteze: 10 ore/lună de birou economisite × 70 lei/oră cost real = 700 lei; 1 ofertă în plus câștigată la două luni, cu marjă de 3.000 lei, din care atribui aplicației prudent 20% → 300 lei/lună; erori de facturare evitate ~100 lei/lună. Valoare economică brută ≈ 1.100 lei/lună. Alternativa (Excel) costă ~0 lei, dar învățarea și migrarea datelor costă (valoare negativă a diferenței, să zicem 1.000 lei o singură dată). La 599 lei/lună clientul păstrează aproximativ 45% din valoare — o împărțire rezonabilă. Dacă însă segmentul real e „electrician singur”, valoarea scade la ~300–400 lei/lună și 599 lei devine greu de justificat: e un argument pentru un pachet inferior, nu pentru reducere generală.

**Aplicare.** Construiește tabelul valorii economice pentru fiecare segment (singur / echipă mică / firmă cu 10+ oameni), validează fiecare rând în 5–10 interviuri cu cifrele clientului și folosește tabelul în vânzare („cât vă costă azi?”).

## Măsurarea disponibilității de plată (WTP): metode, avantaje, distorsiuni

**Ce spune dovada.**
- **Distorsiunea ipotetică.** O meta-analiză pe 77 de studii (115 mărimi de efect) arată că disponibilitatea de plată declarată în situații ipotetice depășește în medie disponibilitatea reală cu aproximativ 21%; distorsiunea e mai mare pentru produse scumpe și de specialitate, iar metodele indirecte (de tip conjoint) au supraestimat mai mult decât întrebările directe [@schmidt-bijmolt-2020]. **Dovadă (A).**
- **Comparația metodelor.** Miller și colegii au comparat, față de cumpărări reale, întrebarea deschisă, conjoint bazat pe alegeri (CBC), mecanismul Becker-DeGroot-Marschak (BDM) și conjoint cu stimulente reale (ICBC); metodele cu stimulente reale (BDM, ICBC) au trecut testele, iar autorii sugerează că și metodele ipotetice pot produce curbe de cerere utile pentru decizii de preț, deși supraestimează nivelul WTP [@miller-etal-2011]. **Dovadă (B).**
- **Van Westendorp** (Price Sensitivity Meter, 1976) pune patru întrebări (la ce preț e prea ieftin ca să aibă calitate, ieftin/chilipir, scump dar acceptabil, prea scump) și derivă un interval de prețuri acceptabile [@vanwestendorp-1976]. **Opinie practician (D):** metodă psihometrică foarte folosită, fără validare solidă față de cumpărări reale; arată percepția intervalului, nu prețul care maximizează profitul.
- **Gabor–Granger** (anii '60) întreabă dacă respondentul ar cumpăra la o serie de prețuri și construiește o curbă de cerere. Același risc de distorsiune ipotetică.

**Mecanismul distorsiunii.** Fără bani reali în joc, respondenții nu simt costul de oportunitate, iar întrebarea concentrează atenția pe preț mai mult decât decizia reală.

**Când funcționează.** Metodele declarative sunt bune pentru: ordinea de mărime, compararea relativă a pachetelor și a funcțiilor, detectarea pragurilor psihologice. Conjoint e util când decizia ține de compunerea pachetelor (ce funcții merită puse în Pro).

**Când eșuează.** Pentru nivelul absolut al prețului, mai ales în B2B, unde decidentul cumpără cu banii firmei și în comitet. La eșantioane mici (15–30 de interviuri, tipic pentru un IMM), conjoint nu are putere statistică; rezultatele sunt anecdotice.

**Aplicare pentru o firmă mică.** Tratează WTP declarat ca plafon optimist: aplică o reducere de cel puțin ~20% la nivelul declarat, conform meta-analizei. Exemplu ilustrativ: dacă mediana „scump dar acceptabil” la Van Westendorp e 800 lei/lună, ipoteza de lucru devine ~640 lei. Apoi validează cu **comportament real**: oferte trimise cu prețuri diferite unor prospecți comparabili, precomenzi, plăți anuale în avans, rata de acceptare a ofertelor. Ramanujam și Tacke (practicieni Simon-Kucher) recomandă discuția despre disponibilitatea de plată devreme, încă din faza de concept, înainte de a construi funcțiile [@ramanujam-tacke-2016]. **Opinie practician (D).** Planul complet e în „Instrument: plan de cercetare WTP”.

## Elasticitatea prețului: ce știm din meta-analize

**Ce spune dovada.** Meta-analiza lui Bijmolt, van Heerde și Pieters pe 1.851 de elasticități din 81 de studii găsește o elasticitate medie a cererii în funcție de preț de −2,62: o creștere de 1% a prețului reduce cantitatea vândută cu aproximativ 2,6% [@bijmolt-etal-2005]. **Dovadă (A)** pentru bunuri de consum, majoritatea din America de Nord și Europa de Vest.

**Mecanismul și limitele transferului.** Valoarea medie vine în mare parte din bunuri de larg consum cu substitute apropiate și din date de scanare în magazine, unde reducerile temporare provoacă și mutări de brand și stocare. Nu se transferă direct la un SaaS B2B vertical, unde costul de schimbare (migrarea datelor, reînvățarea) reduce sensibilitatea clienților existenți, dar nu și a celor noi.

**Ce faci cu ea.**
- **Ca test de plauzibilitate.** Teoria economică standard spune că, la elasticitate constantă *e*, marja (preț − cost marginal) / preț care maximizează profitul este 1 / |e|. La |e| = 2,62 ar rezulta o marjă de ~38%. Un comerciant online cu marja de contribuție de 15% pe o categorie cu elasticitate tipică probabil vinde prea ieftin; unul cu 70% pe un produs de comoditate probabil pierde volum. **Ipoteză:** calcul teoretic, presupune elasticitate constantă și cost marginal constant.
- **Ca prag de decizie.** Compară elasticitatea estimată cu elasticitatea de break-even: la o marjă de contribuție de 30%, o scumpire de 5% e profitabilă dacă pierzi sub 5 / (30 + 5) ≈ 14,3% din volum. La elasticitatea medie, pierderea ar fi ~13,1% — la limită. La o marjă de 60%, pragul urcă la 5 / 65 ≈ 7,7%, deci aceeași elasticitate face scumpirea neprofitabilă. Concluzia contraintuitivă: **cu cât marja e mai mare, cu atât pierderea de volum acceptabilă la o scumpire e mai mică.**
- **Măsoar-o la tine** (produse sau cohorte comparabile); cu volume mici, rezultatul e doar un semnal.

## Structura ofertei: good-better-best, garduri de preț și segmentare

**Ce spune dovada.** Arhitectura cu trei niveluri (good-better-best) se sprijină pe efecte de context bine documentate: Simonson și Tversky au arătat că o opțiune devine mai atractivă când este intermediară în setul de alegere (aversiunea față de extreme), iar compromisul câștigă cotă de piață [@simonson-tversky-1992]. **Dovadă (B)** — efect robust în laborator, discutat critic în literatura ulterioară; mecanismele comportamentale (ancorare, decoy) sunt tratate în modulul de pricing comportamental.

**Mecanismul economic (mai important decât cel psihologic).** Clienții au valori diferite pentru același produs. Un singur preț lasă bani pe masă la clienții care ar plăti mai mult și pierde clienții care ar plăti mai puțin. Pachetele permit **auto-selecția**: fiecare client alege nivelul care i se potrivește. Ca să funcționeze, ai nevoie de **garduri de preț** (price fences): diferențe pe care clienții cu valoare mare nu vor să le evite, iar cei cu valoare mică le acceptă. Exemple de garduri pentru un SaaS pentru electricieni: numărul de utilizatori/echipe, numărul de lucrări pe lună, integrarea cu contabilitatea, rapoarte pentru beneficiari, semnătură electronică, suport prioritar, multi-firmă. Exemple în e-commerce: mărimea pachetului, viteza livrării, garanție extinsă, abonament vs cumpărare unică.

**Când funcționează.** Când segmentele diferă clar ca valoare și există o funcție sau o metrică care corelează cu valoarea (o firmă cu 10 electricieni obține mult mai multă valoare decât unul singur).

**Când eșuează.**
- Gardul e ușor de ocolit (de ex. „1 utilizator” într-o firmă în care toată echipa folosește același cont). Rezultat: canibalizare — clienții mari cumpără pachetul mic.
- Pachetul de jos e prea bun: absoarbe clienții care ar fi plătit pentru mijloc.
- Pachetul de sus nu are valoare reală: nimeni nu-l cumpără și ancora devine neconvingătoare.
- Prea multe opțiuni pentru clienți fără timp (un electrician pe șantier): complexitatea scade conversia. **Ipoteză:** de testat pe datele proprii.

**Aplicare.**
1. Definește 2–3 segmente după valoare (nu după demografie): solo, echipă 2–5, firmă 6+.
2. Pentru fiecare, identifică funcția „must-have” care justifică trecerea la nivelul următor.
3. Pune metrica de valoare ca gard principal și 1–2 funcții ca garduri secundare.
4. Verifică după 3 luni distribuția pe pachete: dacă peste ~70% aleg pachetul de jos, gardul e prea slab sau prețul mijlocului prea mare; dacă aproape nimeni nu alege pachetul de jos, poate fi eliminat sau transformat în ofertă de intrare. **Opinie practician (D):** pragurile sunt reguli empirice.
5. Testează separat structura (conținutul pachetelor, gardurile) și prezentarea (ordine, ancorare, cadrarea economiilor). Efectele de percepție sunt tratate în modulul de pricing comportamental; regula de prioritate este **întâi structura economică corectă, apoi optimizarea perceptivă** — trucurile de prezentare nu salvează un preț greșit structural.

## Alegerea metricii de valoare (value metric)

**Ce este.** Metrica de valoare este unitatea după care crește prețul: per utilizator, per lucrare, per locație, per volum de tranzacții, per firmă (preț fix). Ramanujam și Tacke argumentează că prețul și modelul de monetizare trebuie decise devreme, odată cu designul produsului („designing the product around the price”), pe baza unei discuții timpurii despre disponibilitatea de plată [@ramanujam-tacke-2016]. **Opinie practician (D)** — cartea se bazează pe experiența de consultanță Simon-Kucher, nu pe studii controlate.

**Criterii de alegere (sinteză practică, D):**
1. **Corelează cu valoarea primită** de client: clientul care câștigă mai mult plătește mai mult.
2. **Crește odată cu clientul**: generează expansiune (vezi NRR în „Unit economics”) fără vânzare nouă.
3. **E previzibilă pentru client**: un electrician nu vrea o factură care variază imprevizibil de la lună la lună.
4. **E ușor de măsurat și greu de ocolit**: conturi partajate, lucrări „comasate”.
5. **Nu descurajează utilizarea care creează valoare**: dacă taxezi per lucrare introdusă, clientul poate evita să introducă lucrările mici, iar produsul pare mai puțin util — risc de churn.

**Opțiuni pentru un SaaS vertical pentru electricieni (analiză ilustrativă):**

| Metrică | Pro | Contra |
|---|---|---|
| Preț fix per firmă (599 lei) | simplu, previzibil | nicio expansiune; clienții mari plătesc la fel ca cei mici |
| Per utilizator/tehnician | corelează cu mărimea echipei, standard pe piață | clienții partajează conturi; descurajează adăugarea ajutoarelor |
| Per lucrare/proiect | corelează direct cu activitatea | variabil; descurajează introducerea lucrărilor mici |
| Hibrid: bază + tehnicieni peste un prag | previzibil + expansiune | mai greu de explicat |

**Aplicare.** Pentru o bază de clienți de IMM-uri foarte mici, un hibrid simplu (ex. preț de bază care include 3 tehnicieni + o sumă per tehnician suplimentar) păstrează previzibilitatea și creează expansiune pe măsură ce clientul angajează. Testează metrica pe clienți noi, nu pe cei existenți, și urmărește dacă scade utilizarea (semnal că metrica penalizează comportamentul dorit).

## Bundling: teorie și dovezi

**Ce spune dovada.** Adams și Yellen au arătat teoretic că vânzarea în pachet (pure bundling) și varianta mixtă (pachet + produse separate) pot crește profitul ca formă de discriminare de preț [@adams-yellen-1976]. **Dovadă (B):** rezultat teoretic, larg confirmat în modelele ulterioare. Sinteza lui Stremersch și Tellis distinge **price bundling** (pachet doar la preț redus, fără integrare) de **product bundling** (produse integrate care creează valoare în plus) și formulează 12 propoziții [@stremersch-tellis-2002], printre care:
- price bundling crește veniturile față de vânzarea separată când disponibilitățile de plată pentru cele două produse sunt asimetrice între segmente (un segment valorizează mai mult produsul A, altul produsul B);
- bundling-ul mixt e superior celui pur doar când valoarea pachetului variază între clienți; altfel pachetul pur dă cel puțin aceleași venituri;
- profitabilitatea price bundling-ului e mai mare cu cât marja de contribuție relativă e mai mare și cu cât economiile de scară sau de gamă sunt mai puternice;
- comunicarea optimă integrează prețul într-un singur preț de pachet, dar prezintă economia în mai multe componente.
**Dovadă (B):** sinteză teoretică susținută de simulări, nu test de teren.

**Mecanismul.** Pachetul „netezește” diferențele de valoare: clientul care ar plăti mult pentru A și puțin pentru B și cel care ar face invers plătesc amândoi prețul pachetului. La produse digitale cu cost marginal aproape zero (module SaaS), argumentul e mai puternic.

**Când eșuează.** Când valorile sunt corelate pozitiv (aceiași clienți vor ambele produse), pachetul doar acordă o reducere celor care ar fi cumpărat oricum. Când pachetul include componente nedorite, clienții percep prețul ca umflat. Pentru firme cu putere de piață, legarea forțată a produselor (tying) poate avea probleme de concurență; autorii discută explicit riscurile juridice — de verificat cu un avocat la data aplicării.

**Aplicare.**
- **SaaS:** module (devize, pontaj, facturare, rapoarte de verificare) vândute separat și în pachet; verifică dacă segmentele valorizează diferit modulele (asimetrie) — dacă da, pachetul mixt e candidat bun.
- **E-commerce:** pachete de produse complementare (ex. set de scule + accesorii) cresc valoarea coșului și diluează costul de curierat; verifică dacă reducerea nu se aplică în principal clienților care ar fi cumpărat oricum ambele produse (compară rata de cumpărare comună înainte și după).

## Războaiele prețurilor: când lupți, când eviți

**Ce spune dovada.** Rao, Bergen și Davis (HBR, 2000) propun ca, înainte de a răspunde unei scăderi de preț, managerul să înțeleagă de ce are loc războiul și ce caracteristici are, apoi să decidă dacă luptă, se retrage sau (rar) îl inițiază, luând în calcul răspunsuri non-preț: semnalarea intențiilor și a capacităților, concurența pe calitate, cooptarea altor actori; ei avertizează că politicile publice de tip „aliniem orice preț” pot semnala că ești gata să lupți cu toate resursele [@rao-etal-2000]. **Opinie practician (D):** cadru conceptual al unor cercetători, bazat pe exemple, nu pe test statistic.

**Mecanismul.** Un război al prețurilor transferă valoare de la industrie către clienți; firmele cu costuri mai mari sau marje mai mici ies primele. Pentru o firmă mică, cu cash limitat, a urma un concurent finanțat care subvenționează prețul este de obicei pierzător: concurentul poate pierde bani mai mult timp. Aritmetica din „Instrument: schimbarea de volum de break-even” arată de ce: la marja de contribuție de 81,6% a unui SaaS, o reducere de la 599 la 499 lei cere ~26% mai mulți clienți doar ca să rămâi pe loc.

**Când răspunzi cu preț.** Concurentul atacă segmentul tău central, clienții sunt foarte sensibili la preț, iar tu ai avantaj real de cost. Chiar și atunci, răspunde țintit (un pachet de intrare, o ofertă pentru segmentul atacat), nu cu o reducere generală pentru toți clienții existenți.

**Când nu răspunzi.** Concurentul atacă un segment care nu e profitabil pentru tine; clienții tăi cumpără pe bază de relație, integrare și cost de schimbare; prețul mic e temporar (bani de investitori, lansare).

**Aplicare — protocol în 5 pași (D):**
1. Verifică faptele: prețul real (de buzunar) al concurentului, condițiile, ce include.
2. Măsoară impactul: câte oferte ai pierdut efectiv pe preț în ultimele 30–60 de zile (nu impresii ale vânzătorilor).
3. Identifică segmentul expus și calculează costul răspunsului doar pentru acel segment.
4. Alege răspunsul minim eficient: argumente de valoare, pachet „fighter” cu funcții reduse, garanții, condiții de migrare.
5. Stabilește dinainte condiția de ieșire (ce indicator te face să renunți la răspuns).

## Creșterile de preț: corectitudine percepută și implementare

**Ce spune dovada.**
- Kahneman, Knetsch și Thaler au măsurat prin sondaje telefonice ce consideră publicul corect: 82% dintre respondenți (N = 107) au considerat incorect ca un magazin să crească prețul lopeților de zăpadă de la 15 la 20 de dolari a doua zi după o furtună, în timp ce 75% (N = 151) au considerat acceptabil ca un proprietar să crească chiria pentru a acoperi creșterea costurilor [@kahneman-etal-1986]. Regula descrisă: firmele pot transfera creșteri de cost, dar exploatarea unei creșteri de cerere față de un preț de referință e percepută ca incorectă. **Dovadă (B):** sondaje pe scenarii ipotetice, consumatori, nu clienți B2B.
- Anderson și Simester, într-un experiment de teren de 28 de luni cu peste 50.000 de clienți ai unui retailer, au arătat că clienții care, după ce au cumpărat, văd produsul oferit la un preț mai mic decât cel plătit cumpără mai puțin de la firmă; efectul e mai puternic la cei mai buni clienți și persistă pe toată perioada [@anderson-simester-2010]. **Dovadă (B).**

**Mecanismul.** Clienții judecă prețul față de un **preț de referință** (cel plătit anterior) și față de o regulă implicită de corectitudine. O scumpire justificată de costuri sau de valoare nouă e acceptată mai ușor; o scumpire percepută ca exploatare a dependenței clientului (costul de schimbare) produce ostilitate, care la un SaaS se vede în churn și recenzii.

**Când funcționează o scumpire.** Valoarea livrată a crescut vizibil; prețul nu a mai fost ajustat de mult; costurile au crescut (inflație, salarii); semnalele din fundamente sunt prezente (peste ~80% oferte acceptate fără negociere, churn mic).

**Când eșuează.** Fără comunicare și fără motiv; la clienți aflați deja în risc de churn; când vine imediat după o problemă de calitate; când clienții noi primesc un preț mai mic decât cei existenți (efectul Anderson–Simester).

**Aplicare — protocol de scumpire pentru un SaaS cu clienți IMM (D, cu sprijinul dovezilor de mai sus):**
1. Calculează pierderea de clienți de break-even (vezi instrumentul): la 599 → 649 lei, poți pierde până la ~9,3% din clienții afectați și ai aceeași contribuție.
2. Aplică întâi clienților noi; măsoară conversia 4–8 săptămâni.
3. Pentru clienții existenți, leagă scumpirea de un motiv concret (funcții noi, costuri), anunță cu 30–60 de zile înainte și oferă blocarea prețului vechi pentru plata anuală — transformă scumpirea într-un instrument de cash.
4. Segmentează: amână scumpirea pentru clienții cu utilizare scăzută (risc de churn) și pentru cei mai vechi clienți, dacă relația justifică.
5. Măsoară churn-ul pe cohorta scumpită vs. un grup amânat, nu doar churn-ul total.

## Disciplina reducerilor

**Ce spune dovada.** Cazul McKinsey al furnizorului de iluminat arată că reducerile nedisciplinate creează o bandă largă de prețuri de buzunar și că introducerea regulilor stricte de discount, a țintelor de preț de buzunar pe tip de client și a sistemelor de urmărire a fost asociată cu creșterea prețului mediu cu 3,6% [@marn-etal-2003]. **Dovadă (C).** Experimentul Anderson–Simester sugerează că reducerile vizibile pot reduce cumpărările ulterioare ale clienților care au plătit mai mult [@anderson-simester-2010]. **Dovadă (B).**

**Mecanismul.** O reducere acordată „ca să închidem luna” învață clientul să negocieze și învață vânzătorul că prețul e negociabil. În timp, prețul de listă devine fictiv. În plus, reducerea are un cost de volum disproporționat: la o marjă de contribuție de 40%, o reducere de 15% cere 15 / (40 − 15) = 60% mai mult volum pentru aceeași contribuție (formula e explicată în „Cash flow și profitabilitate”).

**Principii care funcționează (D):**
- **Give–get:** orice reducere se dă în schimbul a ceva cu valoare pentru tine — plată anuală în avans, contract pe 12–24 de luni, studiu de caz, recomandări, volum garantat, plată cu cardul la semnare.
- **Matrice de autoritate:** limite de reducere pe niveluri de aprobare (vânzător, manager, fondator).
- **Reduceri cu termen și motiv:** fiecare reducere are o dată de expirare și un cod de motiv, ca să poți analiza ulterior ce a funcționat.
- **Fără reduceri retroactive pentru clienții existenți** când lansezi o promoție pentru clienți noi; oferă-le altceva (lună bonus, funcție).
- **Monitorizare:** prețul de buzunar realizat vs. listă, lunar, pe vânzător și pe canal.

Șablonul complet este în „Instrument: politica de reduceri”.

## Instrument: schimbarea de volum de break-even

**Formula.** Pentru o schimbare de preț ΔP (pozitivă la scumpire, negativă la reducere), cu marja de contribuție inițială CM (ambele în lei pe unitate sau ambele în procente din preț), volumul care păstrează aceeași contribuție totală se schimbă cu:

`ΔQ / Q = −ΔP / (CM + ΔP)`

- La scumpire (ΔP > 0), rezultatul negativ arată **pierderea maximă de volum** acceptabilă.
- La reducere (ΔP < 0), rezultatul pozitiv arată **creșterea de volum necesară**.

**Verificare pe date publicate.** Cu marja de contribuție de 31,7% a companiei medii S&P 1500: la ΔP = −5%, ΔQ/Q = 5 / (31,7 − 5) ≈ +18,7% — exact cifra raportată de McKinsey [@marn-etal-2003].

**Exemplu lucrat — SaaS pentru electricieni (calcul ipotetic).** Preț 599 lei/lună fără TVA, cost variabil 110 lei/client/lună (hosting, suport, procesare plăți), contribuție CM = 489 lei.

| Preț nou | ΔP (lei) | ΔP (%) | ΔQ/Q de break-even |
|---|---|---|---|
| 649 | +50 | +8,3% | −9,3% (poți pierde până la 9,3% din clienți) |
| 699 | +100 | +16,7% | −17,0% |
| 549 | −50 | −8,3% | +11,4% (îți trebuie cu 11,4% mai mulți clienți) |
| 499 | −100 | −16,7% | +25,7% |

Verificare directă: 100 de clienți × 489 = 48.900 lei contribuție. La 649 lei și 95 de clienți: 95 × 539 = 51.205 lei, adică +4,7% contribuție chiar cu 5% clienți pierduți.

**Pași de utilizare.**
1. Calculează CM pe unitate (nu marja brută contabilă; include toate costurile care variază cu volumul: comisioane, transport, suport per client).
2. Calculează ΔQ/Q de break-even pentru 2–3 variante de preț.
3. Estimează reacția realistă a volumului (istoric, teste, elasticitate tipică, feedback de vânzări) și compar-o cu pragul.
4. Adaugă efectele de a doua ordine: clienții pierduți la un SaaS pierd contribuția pe toată durata de viață; clienții câștigați printr-o reducere pot avea churn mai mare; reducerile se extind la clienții existenți.
5. Decide doar dacă diferența dintre reacția estimată și prag e confortabilă (marjă de siguranță), nu la limită.

**Atenție.** La un SaaS, pragul se aplică bazei de clienți afectați; dacă scumpirea se aplică doar clienților noi, compari conversia noilor clienți, nu churn-ul.

## Instrument: cadru de decizie de preț

Folosește-l pentru orice decizie de preț importantă (preț de lansare, scumpire, pachet nou, răspuns la concurent). Fiecare pas are un rezultat scris.

1. **Obiectivul:** profit, cotă de piață, penetrare rapidă, cash? (Pentru un bootstrapper, de regulă contribuție și cash.)
2. **Podeaua:** cost variabil per unitate + cost de servire specific segmentului. Sub podea nu vinzi decât strategic și temporar.
3. **Plafonul:** valoarea economică pe segment, calculată față de alternativa reală a clientului (secțiunea despre valoare).
4. **Referințele:** prețurile concurenților și ale alternativelor, la nivel de preț de buzunar, nu de listă.
5. **Structura:** metrica de valoare, pachete, garduri (secțiunile dedicate).
6. **Sensibilitatea:** pragul de volum de break-even (instrumentul de mai sus) vs. reacția estimată a volumului.
7. **Reacția concurenților:** cine poate răspunde, cu ce cost, ce semnal transmiți.
8. **Corectitudinea percepută:** cum explici prețul clienților existenți; ai un motiv credibil?
9. **Testul:** ce poți testa la scară mică înainte de lansarea generală (clienți noi, o regiune, un canal, o perioadă).
10. **Criteriul de revizuire:** ce indicator, după cât timp, te face să revii asupra deciziei.

**Exemplu ilustrativ.** Pachet nou „Echipă” la 899 lei/lună pentru firme cu 4+ tehnicieni: podea ~150 lei cost variabil; plafon estimat ~2.000 lei/lună valoare pentru o echipă de 5; test doar pe clienți noi din segment, 2 luni; revizuire dacă rata de alegere a pachetului în segment e sub 20%.

## Instrument: politica de reduceri (șablon)

Șablon de politică pentru o firmă mică B2B (SaaS sau distribuție). Valorile sunt **ilustrative**; ajustează-le la marjele tale folosind formula de break-even.

**1. Principiu:** prețul de listă este prețul real. Reducerile sunt excepții, documentate, cu contrapartidă.

**2. Reduceri standard (fără aprobare):**

| Situație | Reducere | Contrapartidă |
|---|---|---|
| Plată anuală în avans | 10–15% | cash încasat la semnare |
| Contract 24 luni | +5% suplimentar | angajament scris |
| ONG / școală profesională (dacă e strategic) | 20% | logo, studiu de caz |

**3. Reduceri negociate (cu aprobare):**

| Nivel | Limită | Cine aprobă | Condiție |
|---|---|---|---|
| Vânzător | până la 5% | — | give–get obligatoriu |
| Manager / fondator | 5–15% | fondatorul | client cu potențial de expansiune sau referință |
| Excepție | peste 15% | fondatorul, în scris | analiză de break-even atașată |

**4. Interdicții:** reduceri permanente fără termen; reduceri retroactive; reduceri care coboară prețul de buzunar sub podeaua de contribuție; „luni gratuite” multiple cumulate cu reduceri.

**5. Durata:** orice reducere negociată expiră la reînnoire; la reînnoire prețul revine la listă minus reducerile standard.

**6. Evidență:** fiecare reducere are cod de motiv (preț concurent, buget client, referință, volum) și se raportează lunar: reducere medie, % deals cu reducere, preț de buzunar mediu pe vânzător și pe segment.

**7. Revizuire trimestrială:** reducerile au dus la clienți cu retenție similară? Dacă clienții cu reducere mare au churn mai mare, politica se înăsprește.

**Calcul de verificare (ilustrativ):** la CM 81,6% (SaaS), o reducere de 15% (−90 lei) cere 90 / (489 − 90) ≈ 22,6% mai mulți clienți; la CM 30% (distribuție), aceeași reducere de 15% cere 15 / (30 − 15) = 100% mai mult volum — de aceea limitele trebuie diferențiate pe linii de business.

## Instrument: plan de cercetare WTP pentru o firmă B2B mică

Obiectiv: un interval de preț și o structură de pachete validate în 6–8 săptămâni, cu buget mic. Planul combină metode declarative (ieftine, distorsionate) cu dovezi comportamentale (scumpe, mai valide), în ordinea recomandată de dovezile despre distorsiunea ipotetică [@schmidt-bijmolt-2020] [@miller-etal-2011].

**Săptămânile 1–2: interviuri de valoare (15–25 de clienți și prospecți, pe segmente).**
- Cum rezolvă azi problema, cât îi costă (timp, bani, erori), ce alternative au încercat.
- Ce funcție ar justifica un pachet superior.
- La final, cele patru întrebări Van Westendorp, ca indicator al intervalului perceput [@vanwestendorp-1976].
- Rezultat: tabelul valorii economice pe segment + interval de preț perceput.

**Săptămâna 3: ajustare pentru distorsiune.** Coboară nivelurile declarate cu ~20%; compară cu valoarea economică calculată. Dacă WTP ajustată e mult sub valoarea economică, problema e de comunicare a valorii; dacă valoarea economică e sub WTP, ai subestimat valoarea sau intervievații nu sunt reprezentativi.

**Săptămânile 4–7: test comportamental.**
- Oferte reale trimise prospecților noi, alternând două niveluri de preț (ex. 599 vs 699 lei) pe loturi comparabile; măsoară rata de acceptare și durata negocierii.
- Pagina de prețuri cu variante (dacă ai trafic suficient); altfel, oferte individuale.
- Ofertă de plată anuală în avans: rata de acceptare arată încrederea reală în valoare.

**Săptămâna 8: decizie.** Folosește „Instrument: cadru de decizie de preț” și pragul de break-even.

**Reguli de calitate.** Nu întreba clienții existenți „ați plăti mai mult?” (răspunsul strategic e „nu”). Nu trage concluzii din sub ~10 decizii reale pe variantă — tratează-le ca semnal. Notează cine a decis efectiv cumpărarea (proprietarul firmei, nu tehnicianul).

**Buget ilustrativ:** 20 de interviuri × 45 de minute ≈ 15 ore ale fondatorului.

## Întrebări de contestare

1. Care este marja de contribuție reală pe unitate/client, inclusiv costurile de servire, și cât volum îți permiți să pierzi la prețul propus?
2. Care este alternativa reală a clientului (concurent, Excel, a nu face nimic) și cât îl costă — în bani și în timp?
3. Ai dovezi comportamentale (oferte acceptate, plăți în avans) sau doar declarații? Cât din estimarea ta de WTP ar rezista unei reduceri de 20%?
4. Prețul de buzunar realizat diferă de prețul de listă? Cât pierzi prin reduceri, luni gratuite, transport gratuit, condiții de plată?
5. Metrica după care taxezi crește odată cu valoarea clientului sau penalizează exact comportamentul care îl face să rămână?
6. Pachetele au garduri pe care clienții cu valoare mare nu le pot ocoli? Ce procent alege fiecare pachet?
7. Concurentul ieftin atacă segmentul tău profitabil sau unul pe care l-ai putea ceda? Cât costă răspunsul doar pe segmentul atacat?
8. La o scumpire: ce motiv credibil comunici? Clienții noi vor primi un preț mai mic decât cei existenți?
9. Reducerea propusă are contrapartidă (cash, durată, referință)? Ce le spui clienților care au plătit prețul întreg?
10. Ce indicator, după cât timp, te face să revii asupra deciziei?

## Limitele dovezilor

- **Cifrele „1% preț = X% profit”** sunt aritmetică pe companii mari americane, publicate de consultanți [@marn-rosiello-1992] [@marn-etal-2003]; nu spun nimic despre cât volum se pierde și nu se aplică firmelor cu marjă operațională aproape de zero.
- **Elasticitatea medie** din meta-analiză provine în principal din bunuri de larg consum, din America de Nord și Europa de Vest [@bijmolt-etal-2005]; nu există o bază comparabilă pentru SaaS B2B vertical sau pentru piața din România.
- **WTP declarat** e sistematic supraestimat; corecția de ~21% e o medie pentru bunuri de consum, cu variație mare între studii [@schmidt-bijmolt-2020]; în B2B, cu decizii în grup, distorsiunea poate fi diferită — nu știm.
- **Cadrele de value-based pricing, value metric și răspuns la războaie de prețuri** [@nagle-muller-2018] [@ramanujam-tacke-2016] [@rao-etal-2000] sunt opinii de practicieni și cercetători, sprijinite pe cazuri; nu au fost testate în studii controlate.
- **Teoria bundling-ului** [@adams-yellen-1976] [@stremersch-tellis-2002] e solidă ca logică, dar rezultatele depind de distribuția disponibilităților de plată, pe care o firmă mică rar o cunoaște.
- **Corectitudinea percepută** a fost măsurată pe consumatori, prin scenarii ipotetice, în anii '80 [@kahneman-etal-1986]; reacția unui client B2B la o scumpire de abonament poate fi diferită, iar normele pot varia între țări.
- **Studiile de caz** (iluminat, +51% profit operațional) sunt raportate de consultantul implicat, fără grup de control și fără date despre cazurile nereușite.
- **Context IMM România:** volumele mici fac testele de preț zgomotoase; o decizie de preț trebuie tratată ca ipoteză revizuibilă, nu ca optimizare precisă. Aspectele de TVA și de concurență (legarea produselor, coordonarea prețurilor) trebuie verificate cu contabilul și cu un avocat la data aplicării.
