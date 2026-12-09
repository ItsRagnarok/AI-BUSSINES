---
title: Ingineria vânzărilor B2B — proiectarea sistemului de vânzare de la grupul de cumpărare la prognoză
specialist: sales
domains: [sales, strategy]
category: b2b-sales-engineering
layer: expert
tags: [grup-de-cumparare, buyer-enablement, challenger, spin, meddicc, mutual-action-plan, business-case, pilot, no-decision, jolt, pipeline, prognoza, criterii-de-iesire]
---

# Ingineria vânzărilor B2B

> **Când folosești modulul:** când trebuie proiectat (sau reparat) sistemul de vânzare B2B ca întreg: cum cumpără clientul, ce etape are procesul, ce criterii verificabile mută o oportunitate mai departe, cum se construiește un business case cuantificat, cum se proiectează un pilot și cum se face o prognoză în care poți avea încredere. Potrivit pentru un SaaS vertical (ex. aplicație pentru firme de instalații electrice la ~599 lei/lună) care trece de la vânzarea făcută „din instinct” de fondator la un proces repetabil.
> **Legătură cu fundamentele:** extinde „Calificare, discovery, demo și closing în vânzarea B2B” (BANT, SPIN, MEDDIC, etape de pipeline și formula vitezei pipeline-ului sunt explicate acolo pe scurt) și „Playbook - primii 20 de clienți B2B plătitori pentru un SaaS sau serviciu nou” (pilotul plătit, matematica outreach-ului). Aici mergem în mecanisme, dovezi, critici și instrumente de proiectare.

## Cum cumpără de fapt organizațiile: grupul de cumpărare și „buying jobs”

Orice sistem de vânzare B2B pornește de la o ipoteză despre cum decide clientul. Cele mai multe procese de vânzare sunt însă desenate după cum vrea vânzătorul să vândă (lead → demo → ofertă → semnătură), nu după cum cumpără organizația.

**Ce spune dovada.** **Dovadă (C):** Gartner a chestionat 750 de cumpărători B2B implicați în achiziții complexe și a raportat că aceștia petrec doar aproximativ 17% din timpul total al procesului de cumpărare în întâlniri cu potențiali furnizori; dacă sunt trei furnizori în competiție, fiecare primește în jur de 5% din timpul clientului [@gartner-2018-b2b-buying]. Restul timpului se duce pe cercetare independentă și pe discuții interne în grupul de cumpărare. Același corp de cercetare descrie cumpărarea ca pe un set de „joburi” care trebuie îndeplinite — identificarea problemei, explorarea soluțiilor, construirea cerințelor, selecția furnizorului, validarea și crearea consensului — iar cumpărătorii le parcurg în buclă, revenind la aproape fiecare cel puțin o dată, nu liniar [@gartner-2018-b2b-buying].

**Dovadă (C):** într-un sondaj Gartner pe 632 de cumpărători B2B (august–septembrie 2024), 74% dintre echipele de cumpărare au manifestat „conflict nesănătos” în procesul de decizie, iar grupurile care ajung la consens au raportat de aproximativ 2,5 ori mai des o tranzacție de calitate înaltă [@gartner-2025-buying-group-conflict].

**Mecanismul.** Într-o firmă, decizia de a cumpăra un software nu e o alegere între furnizori, ci o schimbare organizațională: cineva trebuie să-și schimbe rutina (dispecerul, șefii de echipă), cineva își asumă riscul (administratorul), cineva plătește (contabilul vede factura lunar). Fiecare are alt criteriu de succes. Dezacordul intern nu se rezolvă prin argumente mai bune ale vânzătorului, ci prin instrumente care îi ajută pe oamenii din interior să cadă de acord.

**Când funcționează acest model.** Pentru tichete și complexități mari, cu mai mulți oameni implicați. La un IMM românesc cu 10–40 de angajați, „grupul” e adesea mic (administrator + un om de încredere + uneori contabilul), dar mecanica rămâne: utilizatorul zilnic poate bloca adopția chiar după ce patronul a semnat.

**Când eșuează.** Datele Gartner provin din achiziții complexe, preponderent la companii mari; nu știm cât de bine se transferă la o microîntreprindere unde decide o singură persoană în 20 de minute. Multiplicatorii raportați sunt corelaționali și auto-declarați de cumpărători.

**Aplicare luni dimineață.**
1. Pentru fiecare oportunitate deschisă, scrie numele tuturor celor afectați de schimbare (nu doar al decidentului): cine plătește, cine folosește, cine pierde control, cine câștigă vizibilitate.
2. Pentru fiecare „buying job”, notează ce material ai care îl ajută pe client să-l termine singur: un calculator de cost al problemei (identificare), o comparație onestă între Excel / WhatsApp / aplicație (explorare), o listă de cerințe tipice (cerințe), un studiu de caz verificabil (validare), un rezumat de o pagină pentru discuția internă (consens).
3. Presupune că 80%+ din „vânzare” se întâmplă când nu ești în cameră; proiectează pentru acel moment.

## Buyer enablement: de la a convinge la a ușura decizia

Buyer enablement înseamnă furnizarea de informații și instrumente care îl ajută pe cumpărător să îndeplinească pașii necesari unei achiziții — nu să-l convingă de produs, ci să-i reducă efortul și riscul de a decide.

**Ce spune dovada.** **Dovadă (C):** cercetarea Gartner asociază percepția cumpărătorilor că informația primită de la furnizor i-a ajutat să avanseze cu o probabilitate semnificativ mai mare de a încheia o tranzacție „de calitate, fără regrete” (cumpărătorul simte că așteptările au fost îndeplinite și că nu s-a mulțumit cu mai puțin); multiplicatorii raportați diferă între publicațiile Gartner, iar consensul în grup apare ca factor separat, de aproximativ 2,5 ori [@gartner-2025-buying-group-conflict]. Constatarea că doar ~17% din timp e petrecut cu furnizorii explică de ce: restul deciziei se construiește din materiale pe care clientul le folosește singur [@gartner-2018-b2b-buying].

**Mecanismul.** Cumpărătorul B2B e copleșit nu de lipsa de informație, ci de informație contradictorie. Fiecare membru al grupului găsește alte surse, alte cifre, alte riscuri. Un material care structurează decizia (criterii, pași, întrebări de pus oricărui furnizor) scade costul cognitiv și reduce conflictul intern. Vânzătorul care oferă structura de decizie influențează și criteriile — fără să pară că vinde.

**Când funcționează.** Când clientul cumpără categoria pentru prima dată (o firmă de instalații care n-a avut niciodată software de teren nu știe ce să ceară). Când decizia implică 2+ oameni cu priorități diferite.

**Când eșuează.** Când materialele sunt broșuri deghizate: un „ghid de alegere” care are un singur câștigător evident își pierde credibilitatea. Când clientul a decis deja și vrea doar prețul — atunci enablement-ul devine o întârziere.

**Exemplu de aplicare (ilustrativ, nu un caz real):** pentru SaaS-ul de teren, un „kit de decizie” de 4 pagini: (1) foaie de calcul „cât vă costă lucrările nefacturate” pe care administratorul o completează cu datele lui; (2) listă de 12 întrebări de pus oricărui furnizor (inclusiv: export date, ce se întâmplă la încetarea contractului, conformitate GDPR); (3) plan de implementare în 14 zile cu cine face ce; (4) rezumat de o pagină pe care campionul îl poate trimite patronului sau asociatului.

**Aplicare.** Pentru fiecare obiecție recurentă din ultimele 20 de discuții, întreabă: „Ce material i-ar fi permis clientului să-și răspundă singur, înainte să ajungă la mine?” Construiește materialul, nu scriptul.

## Challenger: ce a găsit cercetarea CEB și ce nu poate dovedi

*The Challenger Sale* (Dixon & Adamson, 2011) este probabil cea mai influentă carte de vânzări B2B din ultimii 15 ani. Merită înțeleasă exact, pentru că este des citată greșit.

**Ce spune dovada.** **Dovadă (C):** echipa CEB (ulterior Gartner) a evaluat peste 6.000 de vânzători pe 44 de atribute și a grupat comportamentele în cinci profiluri: Hard Worker, Relationship Builder, Lone Wolf, Reactive Problem Solver și Challenger [@dixon-adamson-2011]. Aproximativ 40% dintre performerii de top (definiți ca primii ~20% din fiecare forță de vânzare, raportat la țintă) aparțineau profilului Challenger; în vânzările complexe ponderea raportată crește la peste jumătate, iar Relationship Builder a fost profilul cel mai slab reprezentat printre performerii de top [@dixon-adamson-2011]. Comportamentul Challenger e rezumat ca „teach, tailor, take control”: aduci clientului o perspectivă nouă despre propria afacere, o adaptezi fiecărui interlocutor și conduci discuția, inclusiv despre bani.

**Criticile.** **Dovadă (B), critică academică:** Rapp, Bachrach, Panagopoulos și Ogilvie (2014), în *Journal of Personal Selling & Sales Management*, observă că modelul nu fusese examinat sistematic de cercetători și propun o evaluare empirică și conceptuală a noutății, meritelor și slăbiciunilor lui [@rapp-etal-2014]. **Opinie (D):** Noel Capon (Columbia) a numit cartea un „breakthrough construit pe o fundație șubredă” și a ridicat problema că lucrarea promovează firma care a produs-o [@capon-2015]. Probleme metodologice care rezultă din descrierea studiului: atributele au fost evaluate de manageri (nu observate), designul e transversal (o fotografie, nu un experiment), profilurile au fost construite de autori din aceleași date pe care apoi le „confirmă”, iar cifrele circulă în variante diferite chiar în materialele autorilor (de aceea sursa e marcată „contestat”).

**Mecanismul plauzibil.** În vânzările complexe, clientul nu are nevoie de un furnizor amabil, ci de cineva care îi arată un cost ascuns pe care nu-l vedea. „Insight-ul comercial” mută discuția de la produs la problema clientului — exact ce face și SPIN prin întrebările de implicație.

**Când funcționează.** Când chiar ai o perspectivă pe care clientul n-o are — de exemplu, date agregate de la zeci de firme similare („firmele de instalații cu 8–15 echipe pierd de regulă câteva lucrări pe lună nefacturate”; folosește doar cifre pe care le ai cu adevărat). Când clientul nu a definit încă problema.

**Când eșuează.** Când „provocarea” e doar aroganță: un fondator tânăr care îi explică unui patron cu 25 de ani în meserie cum să-și conducă firma. În piețe mici, bazate pe încredere (cum sunt multe nișe din România), relația nu e opusul provocării; e condiția ca provocarea să fie ascultată. Și, după cum arată cercetarea ulterioară a aceluiași autor despre indecizie, a insista pe costul status quo-ului când clientul vrea deja să cumpere, dar se teme, poate strica vânzarea (vezi secțiunea despre JOLT).

**Aplicare.** Scrie 3 „insight-uri” pe care le poți susține cu date reale din clienții tăi. Dacă nu le poți susține, nu le folosi — mai bine o întrebare SPIN bună decât o „provocare” inventată.

## Mobilizatorii: cine mișcă de fapt o decizie de grup

Cartea ulterioară a echipei CEB, *The Challenger Customer* (Adamson, Dixon, Spenner & Toman, 2015), mută atenția de la vânzător la omul din organizația clientului care poate construi consensul.

**Ce spune dovada.** **Dovadă (C):** autorii descriu „mobilizatori” — oameni care motivează schimbarea în organizație — în trei tipuri: **Go-Getter** (orientat spre proiect, vrea să facă lucrurile să se întâmple), **Teacher** (vrea să înțeleagă și să explice altora) și **Skeptic** (testează riguros orice propunere); spre deosebire de ei, „talkers” (ghizi, prieteni, cățărători) sunt plăcuți și disponibili, dar nu mișcă decizia, iar vânzătorii medii tind să investească tocmai în aceștia [@adamson-etal-2015].

**Mecanismul.** Diferența față de „campionul” clasic din MEDDIC: campionul e definit prin simpatie față de tine; mobilizatorul, prin capacitatea de a schimba organizația — indiferent de simpatie. Scepticul, care îți dă cele mai grele întrebări, poate fi cel mai valoros aliat, pentru că atunci când el spune „da”, ceilalți îl cred.

**Când funcționează.** În firme cu 3+ oameni care contează în decizie. În IMM-uri românești, mobilizatorul e adesea un șef de echipă respectat sau fiul/fiica patronului care preia firma — nu cel mai prietenos interlocutor.

**Când eșuează.** Tipologia este derivată din cercetarea proprie a CEB, cu aceleași limite metodologice ca *The Challenger Sale*; nu există, din ce am putut verifica, o validare independentă. La o microfirmă cu un singur decident, conceptul e irelevant.

**Test practic al mobilizatorului (Opinie practician (D)):**
- Îți pune întrebări despre implementare și riscuri, nu doar despre funcții.
- Îți spune ce va obiecta X înainte ca X să obiecteze.
- Face o acțiune costisitoare pentru el: programează o întâlnire cu patronul, îți dă date reale, testează aplicația cu echipa.
- Dacă singurul semn de susținere e entuziasmul verbal, ai un „talker”.

**Aplicare.** În fiecare oportunitate, scrie cine e mobilizatorul și ce acțiune verificabilă a făcut în ultimele 14 zile. Dacă nu există acțiune, nu ai mobilizator.

## SPIN dincolo de tipurile de întrebări: avansuri, beneficii și vânzarea mare

Fundamentele explică cele patru tipuri de întrebări SPIN. Mai puțin cunoscute — și mai utile pentru proiectarea procesului — sunt celelalte constatări ale cercetării lui Neil Rackham.

**Ce spune dovada.** **Dovadă (C):** cercetarea Huthwaite din spatele *SPIN Selling* (1988) s-a bazat pe observarea a peste 35.000 de apeluri de vânzare; constatări-cheie: în vânzările complexe, mai puțin de 10% din întâlniri se termină cu o comandă sau un refuz clar; vânzătorii care prezintă **beneficii** (legate de nevoi explicite ale clientului) primesc mai puține obiecții decât cei care prezintă **avantaje** (ce poate face produsul pentru oricine); iar tehnicile de closing care funcționează în vânzările mici funcționează slab în cele mari [@rackham-1988]. Rackham a descris rezultatul unei întâlniri ca **avans** (clientul face un pas concret care mișcă vânzarea) sau **continuare** (discuția continuă fără angajament) [@rackham-1988]. Huthwaite raportează și volume de vânzări mai mari la grupurile instruite față de grupuri de control, dar aceasta e o afirmație a firmei care vinde instruirea.

**Mecanismul.** Obiecțiile nu sunt o fatalitate de „tratat”, ci adesea un simptom că ai prezentat soluția înainte ca clientul să-și formuleze nevoia. Un avantaj („aplicația generează automat devize”) invită comparația și obiecția („avem deja Excel”); un beneficiu legat de o nevoie pe care clientul a spus-o cu voce tare („ați spus că pierdeți o oră pe seară cu devizele — asta dispare”) nu are contra-argument natural.

**Când funcționează.** Vânzări cu mai multe întâlniri, ciclu de săptămâni sau luni, valoare percepută greu de înțeles la prima vedere.

**Când eșuează.** Studiul e proprietar, nu a trecut prin peer-review, iar o parte dintre date provin din anii '70–'80 (Xerox, IBM etc.). Nu știm cât se aplică unei vânzări de 599 lei/lună închise într-un singur apel.

**Aplicare în proiectarea procesului.** Definește obiectivul fiecărei întâlniri ca un **avans** specific (o acțiune a clientului), nu ca „o discuție bună”:
- Discovery → avans = clientul îți trimite date reale (nr. de lucrări/lună, timp de facturare) sau acceptă o a doua întâlnire cu decidentul.
- Demo → avans = clientul nominalizează 2 echipe pentru pilot și o dată de start.
- Business case → avans = clientul validează cifrele în scris („da, astea sunt cifrele noastre”).
Dacă o întâlnire se termină fără avans, oportunitatea nu trece de etapă — oricât de „bine” a mers.

## Pierderea în fața lui „nu decidem”: status quo, indecizie și JOLT

În multe pipeline-uri B2B, principalul concurent nu e alt furnizor, ci decizia de a nu face nimic. Proiectarea sistemului trebuie să trateze explicit acest risc.

**Ce spune dovada.** **Dovadă (A):** Samuelson și Zeckhauser (1988) au arătat, prin experimente de decizie și prin date reale despre alegerea planurilor de sănătate și pensie, că oamenii aleg disproporționat varianta existentă — „status quo bias” [@samuelson-zeckhauser-1988]. **Dovadă (C):** Dixon și McKenna (*The JOLT Effect*, 2022) au analizat 2,5 milioane de conversații de vânzare înregistrate și raportează că între 40% și 60% dintre tranzacțiile pierdute se termină în „nicio decizie”, că semne de indecizie apar în aproximativ 9 din 10 apeluri, iar rata de câștig scade de la ~30% la nivel mediu de indecizie la ~6% la indecizie ridicată [@dixon-mckenna-2022].

**Mecanismul — distincția critică.** Dixon și McKenna separă două lucruri: (1) **preferința pentru status quo** — clientul nu e convins că problema merită rezolvată; (2) **indecizia** — clientul e convins, vrea să cumpere, dar se teme să nu greșească (să aleagă greșit, să plătească prea mult, să nu obțină rezultatul). Pentru (1) ajută întrebările de implicație și costul cuantificat al problemei. Pentru (2), aceleași tactici agravează situația: dacă îi mai spui o dată clientului cât de grav e status quo-ul, îi crești anxietatea, nu încrederea [@dixon-mckenna-2022].

**Comportamentele JOLT** (descrise de autori ca specifice performerilor de top): **J**udge — evaluezi nivelul de indecizie; **O**ffer — oferi o recomandare clară („pentru o firmă ca a dumneavoastră, aș începe cu planul X, cu 4 echipe”), nu un meniu; **L**imit — limitezi explorarea (mai multe opțiuni, demo-uri și documente nu ajută un client paralizat); **T**ake risk off the table — iei riscul de pe masă (pilot cu criterii, clauză de ieșire, garanție) [@dixon-mckenna-2022].

**Când funcționează.** Când clientul a confirmat problema și bugetul, dar amână. Semnale: cere încă o variantă, încă o referință, încă o lună de gândire; pune întrebări „ce se întâmplă dacă…”.

**Când eșuează.** Datele vin din înregistrările unor platforme de conversații, analizate de autori care vând instruire pe baza concluziilor; definițiile „indeciziei” sunt ale lor. Nu e un experiment controlat.

**Aplicare.**
- La pierderea „fără decizie”, diagnostichează: a fost status quo (clientul nu credea în problemă) sau indecizie (credea, dar se temea)? Remediile sunt opuse.
- Proiectează oferta cu un mecanism standard de reducere a riscului (vezi secțiunea despre pilot) — nu improviza reduceri.
- Reduce intenționat numărul de opțiuni prezentate unui client nehotărât: o recomandare + o alternativă.

## MEDDICC ca sistem de inspecție, nu ca formular

**Originea.** **Opinie practician (D):** firma care comercializează azi cadrul relatează că MEDDIC a fost creat în 1996 la PTC (Parametric Technology Corporation) de Dick Dunkel, în echipa condusă de John McMahon, împreună cu Jack Napoli, pentru a disciplina calificarea oportunităților într-o forță de vânzare în creștere rapidă; aceeași sursă atribuie o parte importantă din creșterea PTC disciplinei MEDDIC, fără dovezi independente [@meddicc-1996-origins]. Nu există, din ce am putut verifica, studii controlate care să compare rezultatele echipelor care folosesc MEDDICC cu ale celor care nu-l folosesc. Este o practică de succes în enterprise software, nu un rezultat de cercetare.

**Ce adaugă față de fundamente.** Fundamentele explică literele (Metrics, Economic buyer, Decision criteria, Decision process, Identify pain, Champion + Paper process, Competition). Valoarea reală a cadrului nu e lista, ci folosirea lui ca **instrument de inspecție**: managerul (sau fondatorul, pentru el însuși) nu întreabă „cum merge deal-ul?”, ci „ce dovadă ai pentru fiecare literă?”.

**Mecanismul.** Optimismul vânzătorului e sistematic: o întâlnire plăcută e citită ca semnal de cumpărare. Un cadru care cere dovezi externe verificabile pentru fiecare element scade optimismul și face pipeline-ul comparabil între oportunități.

**Dovezi acceptabile vs. neacceptabile (Opinie practician (D)):**
| Element | Dovadă acceptabilă | Nu e dovadă |
|---|---|---|
| Metrics | cifre furnizate de client, confirmate în scris | cifre estimate de tine |
| Economic buyer | ai vorbit direct cu el despre bani | „mi-a zis dispecerul că patronul e de acord” |
| Decision criteria | lista lor, în cuvintele lor | lista ta de funcții |
| Decision process | pași cu date și oameni | „decidem luna viitoare” |
| Pain | consecință cuantificată, cu proprietar | „ar fi util” |
| Champion / mobilizator | o acțiune costisitoare făcută pentru tine | entuziasm verbal |
| Paper process | știi cine semnează, ce contract, ce termen de plată | „semnăm când ne decidem” |
| Competition | știi alternativele, inclusiv „nu facem nimic” | „nu au alte variante” |

**Când e prea mult.** Pentru un abonament de 599 lei/lună vândut într-un singur apel administratorului, MEDDICC complet e birocrație. Folosește versiunea scurtă: Pain (cuantificat), Economic buyer (prezent), Decision process (data deciziei), Competition (inclusiv status quo). Folosește-l complet doar peste un prag de valoare (ex. contracte pentru 20+ echipe sau rețele de franciză) sau când sunt 3+ oameni în decizie.

**Aplicare.** Pune câmpurile MEDDICC în CRM ca text obligatoriu cu dovadă, nu ca bife. O bifă fără dovadă e mai rea decât un câmp gol, pentru că ascunde necunoscutul.

## Propunerea de valoare cuantificată și business case-ul

**Ce spune dovada.** **Dovadă (C):** Anderson, Narus și van Rossum (2006), pe baza practicilor unor furnizori din piețe business, au constatat că termenul „propunere de valoare” nu are o definiție comună și că majoritatea propunerilor afirmă economii și beneficii fără să le susțină. Ei disting trei tipuri: **toate beneficiile** (listezi tot ce oferi), **punctele de diferență favorabile** (ce ai în plus față de următoarea alternativă) și **focusul rezonant** (unul sau două puncte de diferență care contează cel mai mult pentru client, demonstrate și documentate) — ultimul fiind recomandat [@anderson-narus-vanrossum-2006]. Instrumentul lor de susținere este **ecuația valorii în cuvinte** („value word equation”): exprimi în cuvinte și operatori matematici cum se calculează diferența de performanță dintre oferta ta și următoarea cea mai bună alternativă, astfel încât clientul să poată pune propriile cifre [@anderson-narus-vanrossum-2006].

**Dovadă (B):** un studiu pe 816 vânzători și directori de vânzări din 30 de organizații a găsit că strategia de vânzare se traduce în performanță parțial prin vânzarea bazată pe valoare (value-based selling) și orientarea spre client a vânzătorilor; dintre dimensiunile strategiei, doar segmentarea a avut efect direct asupra performanței vânzătorilor [@terho-etal-2015].

**Mecanismul.** O cifră pe care clientul a produs-o el însuși e crezută; o cifră pe care o aduci tu e suspectă. Ecuația în cuvinte mută calculul în mâna clientului. Comparația cu **următoarea cea mai bună alternativă** (nu cu „nimic”) e mai onestă și mai convingătoare: pentru o firmă de instalații, alternativa reală e Excel + WhatsApp + o oră pe seară a patronului, nu haosul total.

**Când funcționează.** Când valoarea e operațională și măsurabilă (timp, lucrări scăpate, întârzieri de încasare). Când clientul acceptă să-ți dea date.

**Când eșuează.** Când business case-ul e umflat (clientul simte și îți pierzi credibilitatea pe tot restul). Când valoarea principală e greu de cuantificat (liniște, imagine profesională) — atunci spune explicit că nu o pui în calcul, ca argument suplimentar, nu ca cifră. Când clientul nu are date de bază — atunci business case-ul devine un plan de măsurare în pilot.

**Reguli de construcție (Opinie practician (D)):**
1. Maximum 3 factori de valoare; aleși din ce a spus clientul în discovery.
2. Fiecare factor: ecuație în cuvinte → cifra clientului → factor de realizare (procentul din potențial pe care îl crezi realist, de regulă 25–50% la început).
3. Calculează pragul de rentabilitate: cât de puțin trebuie să funcționeze soluția ca să-și plătească prețul. Acesta e adesea cel mai convingător număr.
4. Arată și scenariul pesimist. Un business case fără scenariu pesimist nu e credibil.

Un exemplu complet, în lei, este în „Instrument 3” de mai jos.

## Pilotul și proof-of-concept-ul cu criterii de succes

Fundamentele recomandă un pilot plătit de 30 de zile cu criterii scrise. Aici: cum proiectezi pilotul astfel încât să producă o decizie, nu o prelungire.

**Ce spune dovada.** Nu am găsit cercetare riguroasă despre designul piloților B2B; recomandările de mai jos sunt **Opinie practician (D)**, construite pe două mecanisme documentate: indecizia din teama de a greși, pe care o reduce eliminarea riscului [@dixon-mckenna-2022], și tendința spre status quo, care face ca orice amânare să favorizeze „nu facem nimic” [@samuelson-zeckhauser-1988].

**Mecanismul.** Un pilot bun nu testează produsul; testează o ipoteză de valoare agreată dinainte. Fără criterii, pilotul devine o perioadă de „mai vedem”, care se încheie de obicei cu status quo-ul.

**Cele 7 elemente ale unui pilot care produce decizie:**
1. **Ipoteza scrisă:** „Dacă 4 echipe raportează lucrările din aplicație 3 săptămâni, timpul de la finalizarea lucrării la factură scade de la ~X zile la sub 2 zile.”
2. **Linia de bază măsurată înainte de start** (din datele clientului, nu estimate).
3. **Criterii de succes cantitative și calitative**, maximum 3, cu prag (ex. ≥90% din lucrări raportate în aplicație; timp de facturare ≤2 zile; șefii de echipă declară că folosesc aplicația fără ajutor).
4. **Domeniu limitat:** câteva echipe, un tip de lucrare. Un pilot pe toată firma e o implementare deghizată.
5. **Responsabili de ambele părți**, cu nume.
6. **Data deciziei fixată la start** și regula: „dacă criteriile sunt îndeplinite, trecem la abonament complet de la data X; dacă nu, ne oprim fără costuri suplimentare”.
7. **Preț:** plătit (redus sau creditat), pentru angajament.

**Când eșuează.** Când criteriile depind de lucruri pe care nu le controlezi (ex. „creșterea vânzărilor”). Când pilotul începe fără linie de bază — la final nu ai cu ce compara. Când clientul cere „încă o lună” — tratează cererea ca semnal de indecizie și întreabă ce risc anume rămâne neacoperit.

**Aplicare.** Transformă documentul de pilot într-un contract de o pagină semnat de ambele părți. Semnătura pe criterii e, în sine, un avans.

## Planul de acțiune comun și criteriile de ieșire din etapă

**Planul de acțiune comun (mutual action plan, MAP)** este o listă de pași, cu responsabili și date, de la momentul actual până la utilizarea efectivă a produsului — agreată cu clientul. Fundamentele îl menționează ca tehnică de closing; aici îl tratăm ca element de arhitectură a procesului.

**Ce spune dovada.** Nu am găsit studii controlate despre MAP; este **Opinie practician (D)**. Logica se sprijină însă pe constatările despre grupurile de cumpărare: consensul intern e asociat cu tranzacții mai bune [@gartner-2025-buying-group-conflict], iar cumpărătorii parcurg „joburile” de cumpărare în buclă, nu liniar [@gartner-2018-b2b-buying]. Un MAP face vizibile joburile neterminate.

**Ce conține un MAP bun (pentru un SaaS de ~599 lei/lună, 2–4 săptămâni):**
| Pas | Responsabil client | Responsabil furnizor | Data | Dovada că s-a întâmplat |
|---|---|---|---|---|
| Validare cifre business case | administrator | fondator | ziua 3 | email de confirmare |
| Alegerea echipelor pilot | șef de echipă | — | ziua 5 | 2 nume |
| Import date clienți | dispecer | fondator | ziua 7 | lista importată |
| Instruire echipe (30 min) | șefi de echipă | fondator | ziua 8 | prezență |
| Revizuire la jumătatea pilotului | administrator | fondator | ziua 18 | raport |
| Decizia finală | administrator | — | ziua 30 | semnătură |

**Criteriile de ieșire din etapă.** Regula fundamentală (din fundamente): o oportunitate avansează când **clientul** face ceva verificabil. Proiectarea sistemului cere ca fiecare etapă să aibă: (a) un criteriu de intrare, (b) un criteriu de ieșire formulat ca acțiune a clientului, (c) un termen maxim de staționare, după care oportunitatea e reevaluată. Exemplu complet în „Instrument 1”.

**Mecanismul.** Criteriile de ieșire transformă pipeline-ul dintr-o listă de speranțe într-un instrument de măsură: dacă etapele sunt definite prin acțiunile clientului, rata de conversie între etape devine o statistică reală, utilizabilă pentru prognoză.

**Când eșuează.** Când criteriile sunt prea multe și prea grele pentru tichetul vândut (5 aprobări pentru un abonament de 599 lei). Când sunt aplicate retroactiv „ca să arate bine raportul”. Când MAP-ul e un document al vânzătorului pe care clientul nu l-a acceptat — atunci e doar o listă de dorințe.

## Matematica pipeline-ului: acoperire, viteză și prognoză

**Ce spune dovada.** **Dovadă (C):** într-un sondaj Gartner despre operațiunile de vânzări, doar 45% dintre liderii și vânzătorii chestionați au declarat încredere ridicată în acuratețea prognozelor [@gartner-2020-forecast-accuracy]. Restul secțiunii este matematică, nu cercetare: formulele sunt identități contabile, iar pragurile sunt reguli empirice (D).

**Acoperirea pipeline-ului (coverage).** Raportul dintre valoarea pipeline-ului calificat pentru o perioadă și ținta perioadei. Pragul necesar nu e un număr magic („3x”), ci inversul ratei tale de câștig istorice pe acel tip de pipeline:
`Acoperire necesară ≈ 1 ÷ rata de câștig (calificat → câștigat)`
Cu o rată de câștig de 25%, ai nevoie de ~4x; cu 40%, de ~2,5x. Dacă rata de câștig e calculată pe oportunități necalificate, acoperirea pare confortabilă și e falsă.

**Viteza pipeline-ului.** Fundamentele dau formula; important pentru proiectare este că are patru pârghii și că o creștere de 20% pe fiecare dintre ele produce aproximativ dublarea vitezei (1,2 × 1,2 × 1,2 ÷ (1/1,2) ≈ 2,07). Exemplu ilustrativ: 40 de oportunități calificate × 25% rată de câștig × 7.188 lei valoare anuală a contractului (599 × 12) ÷ 30 de zile ciclu ≈ **2.396 lei valoare anuală de contract câștigată pe zi**. Dacă ciclul scade la 21 de zile prin pilot standardizat, viteza crește la ~3.423 lei/zi, fără niciun lead în plus.

**Prognoza.** Trei metode, de la cea mai slabă la cea mai robustă (Opinie practician (D)):
1. **Opinia vânzătorului** („cred că închidem”) — sistematic optimistă.
2. **Ponderare pe etape** (valoare × probabilitatea istorică a etapei) — corectă doar dacă etapele au criterii de ieșire verificabile; altfel probabilitățile nu înseamnă nimic.
3. **Categorii bazate pe dovezi:** *commit* (toate elementele MAP până la semnătură sunt confirmate, data deciziei e în perioadă), *best case* (problemă și decident confirmați, lipsește cel puțin un pas), *pipeline* (restul). Prognoza = commit + o fracțiune istorică din best case.

**Măsurarea acurateței.** `Eroare = |prognoză − realizat| ÷ realizat`, urmărită lunar, separat pe număr de clienți și pe valoare. Urmărește și **biasul** (prognoza e sistematic peste sau sub?). Un bias constant se corectează mecanic; o eroare aleatorie mare arată că etapele nu sunt definite bine.

**Când eșuează.** La volume mici (un fondator cu 10–15 oportunități pe lună), ratele istorice sunt foarte zgomotoase: 2 câștiguri în plus sau în minus schimbă rata de câștig cu zeci de puncte procentuale. Folosește intervale („între 3 și 6 clienți noi”), nu cifre punctuale, până ai cel puțin câteva zeci de oportunități închise.

## Instrument 1: Proiectarea procesului de vânzare cu criterii de ieșire

**Scop:** un proces în care fiecare etapă e definită prin ce face clientul, cu termen maxim și cu materialul de buyer enablement potrivit. Exemplu ilustrativ pentru un SaaS de teren la 599 lei/lună, vânzare condusă de fondator.

**Pași de proiectare:**
1. Ia ultimele 15–30 de oportunități (câștigate și pierdute) și reconstituie ce a făcut **clientul** în fiecare moment important.
2. Grupează acțiunile în 5–7 etape. Fiecare etapă trebuie să aibă o acțiune de ieșire pe care un terț ar putea-o verifica.
3. Fixează un termen maxim de staționare pe etapă (aproximativ de două ori durata mediană observată).
4. Atașează fiecărei etape „jobul” de cumpărare dominant și materialul care îl ajută.
5. După 60 de zile, calculează conversia între etape și durata reală; ajustează.

**Exemplu ilustrativ (cifrele sunt ipoteze de lucru, nu benchmark-uri):**
| Etapă | Criteriu de ieșire (acțiune a clientului) | Termen maxim | Job de cumpărare / material |
|---|---|---|---|
| 1. Conversație | acceptă discovery cu dată în calendar | 14 zile | identificarea problemei / calculator „cost lucrări nefacturate” |
| 2. Problemă confirmată | îți dă cifre reale (lucrări/lună, zile până la factură) | 10 zile | explorare / comparație onestă Excel vs. aplicație |
| 3. Decident angajat | decidentul economic participă la demo pe scenariul lui | 10 zile | cerințe / listă de 12 întrebări pentru orice furnizor |
| 4. Valoare validată | confirmă în scris cifrele business case-ului | 7 zile | validare / business case cu scenariu pesimist |
| 5. Pilot semnat | semnează documentul de pilot cu criterii și dată de decizie | 7 zile | consens / rezumat de o pagină pentru asociați |
| 6. Pilot încheiat | revizuire comună pe criterii la data stabilită | 35 de zile | validare / raport de rezultate |
| 7. Câștigat | abonament activ + prima plată | — | — |

**Reguli de funcționare:**
- O oportunitate fără acțiunea de ieșire nu avansează, indiferent de „feeling”.
- Depășirea termenului maxim → revizuire obligatorie: avansează, se mută în nurturing sau se închide ca pierdută cu motiv (status quo / indecizie / concurent / nepotrivire).
- Motivul de pierdere se alege dintr-o listă fixă; „fără decizie” se împarte obligatoriu în „status quo” și „indecizie”.

## Instrument 2: Scorecard de revizuire a oportunității (deal review)

**Scop:** o revizuire de 10 minute pe oportunitate, săptămânal, care înlocuiește întrebarea „cum merge?” cu dovezi. Opinie practician (D), construită pe MEDDICC [@meddicc-1996-origins], pe distincția avans/continuare [@rackham-1988] și pe riscul de indecizie [@dixon-mckenna-2022].

**Punctaj: 0 = lipsă / necunoscut, 1 = declarat de client verbal, 2 = dovadă verificabilă.**
| # | Criteriu | Întrebarea de control |
|---|---|---|
| 1 | Durere cuantificată | Ce cifră a dat clientul și cine e „proprietarul” problemei? |
| 2 | Decident economic | Ai vorbit tu direct cu el despre bani? |
| 3 | Proces de decizie | Care sunt pașii rămași, cu date și oameni? |
| 4 | Mobilizator | Ce acțiune costisitoare a făcut în ultimele 14 zile? |
| 5 | Ultimul avans | Care a fost ultima acțiune a clientului și când? |
| 6 | Valoare validată | Clientul a confirmat cifrele business case-ului în scris? |
| 7 | Concurență și status quo | Ce face dacă nu cumpără de la tine? Ce l-ar face să nu facă nimic? |
| 8 | Nivel de indecizie | Cere mai multe opțiuni / referințe / timp? (2 = nu, 0 = da, repetat) |

**Interpretare (praguri ilustrative, de recalibrat pe datele proprii):**
- 13–16 puncte: candidat pentru categoria *commit*.
- 8–12: *best case*; identifică cel mai slab criteriu și planifică un avans pentru el.
- sub 8: *pipeline*; dacă scorul nu a crescut în 3 săptămâni, închide sau mută în nurturing.
- Criteriul 8 la 0 cu restul mare: aplică JOLT — o singură recomandare, mai puține opțiuni, risc preluat (pilot, clauză de ieșire).

**Greșeli tipice:** punctaj acordat pe baza propriei opinii („cred că patronul e de acord” = 0, nu 1); revizuiri care devin povești în loc de dovezi; folosirea scorului ca țintă (vânzătorul învață să „bifeze” fără dovezi).

## Instrument 3: Business case de valoare — exemplu lucrat în lei

**Calcul ipotetic, cu cifre ilustrative.** Firmă de instalații electrice, 10 echipe în teren, ~180 de lucrări pe lună, valoare medie a lucrării 650 lei, cost orar complet al personalului administrativ 45 lei. Prețul SaaS: 599 lei/lună + TVA. Toate cifrele de bază trebuie înlocuite cu cifrele clientului, confirmate de el.

**Factor 1 — Timp de raportare și dispecerat.**
Ecuația în cuvinte: *minute economisite pe echipă pe zi × număr de echipe × zile lucrătoare × cost orar ÷ 60.*
10 echipe × 25 min × 21 zile = 5.250 min ≈ 87,5 ore × 45 lei = **3.937 lei/lună potențial**. Factor de realizare 50% → **1.969 lei/lună**.

**Factor 2 — Lucrări neraportate sau facturate cu întârziere care se pierd.**
Ecuația în cuvinte: *lucrări pe lună × procentul pierdut × valoarea medie × procentul recuperabil.* Atenție: costul lucrării a fost deja suportat, deci o lucrare recuperată aduce încasarea integrală, nu doar marja.
180 × 3% = 5,4 lucrări × 650 lei = 3.510 lei; recuperabil 50% → **1.755 lei/lună**.

**Factor 3 — Bani blocați (facturare mai rapidă).**
Ecuația în cuvinte: *zile câștigate în emiterea facturii × venit zilnic × costul anual al banilor ÷ 12.*
Venit lunar 180 × 650 = 117.000 lei → ~3.900 lei/zi. Factura emisă cu 7 zile mai devreme eliberează ~27.300 lei o singură dată; la un cost de finanțare presupus de 10%/an → **~228 lei/lună**. Mic, dar real; prezintă-l separat ca efect de cash.

**Total ajustat la risc:** 1.969 + 1.755 + 228 ≈ **3.952 lei/lună** față de 599 lei/lună. Cost de implementare (ilustrativ): 20 de ore de personal × 45 lei = 900 lei, o singură dată. Recuperare: sub o lună.

**Pragul de rentabilitate (cel mai convingător număr):**
`599 lei ÷ (45 lei/oră × 21 zile × 10 echipe) ≈ 0,063 ore ≈ 3,8 minute pe echipă pe zi.`
Adică: dacă aplicația economisește fiecărei echipe mai puțin de 4 minute pe zi, s-a plătit — fără să socotim lucrările recuperate.

**Scenariul pesimist:** doar factorul 1, la 25% realizare → 984 lei/lună > 599 lei. Scenariul pesimist e încă pozitiv; spune asta explicit.

**Ce NU pui în calcul (dar menționezi):** imaginea profesională în fața clienților mari, liniștea patronului, ușurința de a angaja oameni noi. Le numești ca beneficii necuantificate, nu le transformi în lei inventați.

**Cum îl folosești:** trimiți clientului foaia de calcul goală, cu ecuațiile în cuvinte; completați împreună cifrele; clientul confirmă în scris. Confirmarea scrisă e criteriul de ieșire din etapa 4 a procesului (Instrument 1).

## Întrebări de contestare

1. Cine, concret, mai trebuie să fie de acord pentru ca aplicația să fie folosită zilnic — nu doar cumpărată? Ai vorbit cu acea persoană?
2. Pierderile tale „fără decizie” sunt status quo (clientul nu credea în problemă) sau indecizie (credea, dar se temea)? Cum știi? Remediile sunt opuse.
3. Etapele din CRM sunt definite prin acțiuni ale clientului sau prin acțiuni ale tale („am trimis oferta”)?
4. Cifrele din business case sunt ale clientului, confirmate de el, sau estimările tale? Ai un scenariu pesimist care e încă pozitiv?
5. Pilotul are linie de bază, criterii cu prag, domeniu limitat și dată de decizie semnată? Dacă nu, ce îl deosebește de o perioadă gratuită de „mai vedem”?
6. Rata ta de câștig e calculată pe destule oportunități închise ca să fie mai mult decât zgomot? Prognoza e un interval sau o cifră falsă de precisă?
7. Pentru tichetul tău (599 lei/lună), procesul are prea multe etape? Costul vânzării (ore de fondator × valoarea orei) e sub valoarea clientului pe durata de viață?
8. „Insight-ul” pe care îl folosești în stil Challenger e susținut de date reale pe care le poți arăta, sau e o generalizare?
9. Ai confundat un „talker” prietenos cu un mobilizator? Ce acțiune costisitoare a făcut pentru tine?

## Limitele dovezilor

- **Cercetarea dominantă e de industrie (C), nu academică.** Gartner/CEB (grupuri de cumpărare, Challenger, Challenger Customer), Huthwaite (SPIN) și Challenger Inc. (JOLT) au metodologii parțial opace și interes comercial direct în concluzii — vând instruire sau consultanță pe baza lor. Cifrele circulă în variante diferite chiar în materialele autorilor (ex. ponderea Challenger printre performerii de top).
- **Puține teste cauzale.** Nu am găsit experimente controlate care să compare MEDDICC, MAP sau designul piloților cu alternative. Cercetarea academică (ex. value-based selling) e bazată pe sondaje transversale: arată asocieri, nu cauzalitate [@terho-etal-2015].
- **Bias de mărime și geografie.** Studiile provin în mare parte din SUA/Europa de Vest și din vânzări enterprise complexe. Un IMM românesc cu un singur decident, vândut într-un apel de 40 de minute, poate funcționa diferit: relația și încrederea personală cântăresc probabil mai mult, iar grupul de cumpărare e mai mic.
- **Status quo bias** e bine documentat în experimente și date reale, dar o replicare din 2020 a confirmat efectul în trei din patru scenarii testate, nu în toate [@samuelson-zeckhauser-1988].
- **Volume mici = statistici instabile.** La un fondator cu câteva zeci de oportunități pe an, ratele de conversie și prognozele vor avea erori mari; tratează-le ca ipoteze actualizate lunar, nu ca fapte.
- **Exemplele numerice din acest modul** (business case, viteza pipeline-ului, termenele etapelor) sunt ilustrative și trebuie înlocuite cu datele proprii.
