---
title: Estimarea proiectelor software și riscul prețului fix
specialist: strategy
domains: [strategy, finance]
category: software-estimation
layer: expert
tags: [estimare-software, pret-fix, depasiri-de-cost, intervale-de-predictie, ancorare, descompunere, jurnal-de-estimare, discovery-platit, contingenta, risc-proiect, ecommerce, blestemul-castigatorului]
---

# Estimarea proiectelor software și riscul prețului fix

> **Când folosești modulul:** când utilizatorul (dezvoltator sau mică agenție web) trebuie să dea un preț pentru un magazin online, o platformă, o aplicație, un CRM, o migrare de date sau o lucrare de securitate; când vrea „un număr” rapid pentru client; când un proiect cu preț fix a depășit deja bugetul; când clientul cere reduceri de preț sau tăieri de funcționalități.
> **Legătură cu alte module:** planning fallacy, viziunea din exterior și prognoza pe clasă de referință sunt explicate general în modulul „Știința deciziei” — nu le repetăm aici. Acest modul le aplică la software: cât de mari sunt erorile, ce le cauzează, ce le reduce măsurabil și cum transformi o estimare incertă într-un preț și o structură de contract care nu te falimentează. Pentru stabilirea prețului pe valoare vezi modulul „Pricing strategic”.

## Cât de precise sunt estimările software și în ce direcție greșesc

**Ce spune dovada.** Magne Jørgensen rezumă literatura astfel: dovezile documentează copleșitor o tendință de depășire a costului și efortului, în medie în jur de 30%, iar acuratețea nu s-a schimbat mult din anii 1980; metoda dominantă rămâne estimarea expertă [@jorgensen-2014b]. **Dovadă (A):** rezumat bazat pe recenzii ale multor studii. Nu există dovezi substanțiale că modelele formale bat judecata experților [@jorgensen-2004]. **Dovadă (A).**

Recenzia din *Psychological Bulletin* nuanțează: în studiile din inginerie și management subestimarea a fost raportată mai des decât supraestimarea, dar nu și în cele din psihologie, iar „regula” că sarcinile mici sunt supraestimate și cele mari subestimate poate fi parțial un artefact statistic [@halkjelsvik-jorgensen-2012]. **Dovadă (A).** În cartea lor ulterioară, aceiași autori arată că, pe ansamblu, supraestimarea e la fel de frecventă ca subestimarea, pentru că datele sunt dominate de sarcini mici, estimate corect sau pesimist; la proiectele software de cel puțin 100 de ore apare însă o depășire mediană de circa 20% [@halkjelsvik-jorgensen-2018]. **Dovadă (B).**

**Mecanismul.** Timpul de lucru are o distribuție asimetrică spre dreapta: poți termina o sarcină puțin mai repede decât ai crezut, dar o poți termina de câteva ori mai târziu. Economiile nu compensează depășirile. Halkjelsvik și Jørgensen dau un exemplu dintr-un proiect IT cu 443 de sarcini: 215 au fost estimate pesimist și doar 196 optimist, dar proiectul în ansamblu a depășit cu 15% (2.723 de ore estimate, 3.130 reale) [@halkjelsvik-jorgensen-2018]. Concluzia lor practică: suma valorilor „cele mai probabile” ale sarcinilor nu este valoarea cea mai probabilă a totalului; o adunare corectă folosește media fiecărei sarcini, care e mai mare decât valoarea cea mai probabilă [@halkjelsvik-jorgensen-2018].

**Când contează.** Aproape orice magazin online sau platformă trece de pragul de 100 de ore. Bucățile mici (o pagină, un bug) le estimezi probabil bine; proiectul întreg, nu.

**Când eșuează generalizarea.** „30%” e o medie peste studii foarte diferite; nu spune nimic despre eroarea ta, care poate fi mai mică sau mult mai mare. De aceea instrumentul central al modulului este jurnalul personal de estimare.

**Aplicare.** Pornește de la ipoteza că estimarea intuitivă a proiectului întreg e prea mică. Nu aduna „cât durează de obicei” fiecare bucată; adaugă explicit rezerva pentru coada distribuției și verifică-ți factorul personal de depășire înainte de a da prețul.

## De ce ofertele cu preț fix sunt sistematic prea mici: selecția și blestemul câștigătorului

**Ce spune dovada.** Jørgensen identifică concentrarea clienților pe preț mic drept o cauză majoră a depășirilor: tendința de subestimare apare mai ales în situații competitive, ca licitațiile, în timp ce în dezvoltarea internă nu apare, ba chiar poate apărea opusul. Explicația: propunerile care subestimează efortul au mai multe șanse să fie alese. În licitațiile cu accent puternic pe preț, clientul tinde să aleagă ofertantul supraoptimist — fenomen numit în alte domenii „blestemul câștigătorului” [@jorgensen-2014b]. **Dovadă (A).**

Un studiu pe tipul de contract confirmă direcția: atât pe un set internațional mare de proiecte și sarcini software mici, externalizate, cât și pe proiecte norvegiene cu client public, contractele cu preț fix au fost asociate cu un risc mai mare de eșec decât cele de tip „timp și materiale”; diferența s-a explicat prin modul de selecție a furnizorului, implicarea clientului, practicile agile și urmărirea beneficiilor [@jorgensen-etal-2017]. **Dovadă (B):** date observaționale, asociere, nu cauzalitate demonstrată.

**Mecanismul.** Chiar dacă furnizorii ar estima corect în medie, clientul care alege cel mai mic preț selectează sistematic estimările cele mai optimiste; lumea pare astfel plină de estimări supraoptimiste chiar fără o tendință generală spre optimism [@halkjelsvik-jorgensen-2018]. Consecința pentru tine: **proiectele pe care le câștigi sunt, în medie, cele pe care le-ai subestimat**.

**Când funcționează / când eșuează prețul fix.** Funcționează când ai făcut de multe ori exact același lucru (al zecelea magazin Shopify cu temă standard și aceleași integrări), cu scop închis în scris și fără concurență doar pe preț. Eșuează la cerințe vagi, integrări nevăzute, licitații pe preț sau când afli bugetul înainte să estimezi.

**Aplicare.** Halkjelsvik și Jørgensen notează că remediile uzuale sunt adăugarea unei contingențe proporționale cu incertitudinea și cu numărul de concurenți, iar uneori cea mai bună opțiune este să nu ofertezi deloc în situații cu risc mare de blestem al câștigătorului [@halkjelsvik-jorgensen-2018]. **Opinie practician (D),** formulată de cercetători. Întrebarea pe care consilierul o pune înaintea oricărei oferte: „Câți alții ofertează și pe ce criteriu alege clientul?” Dacă răspunsul e „mulți, pe preț”, fie crești contingența, fie schimbi jocul (fază de discovery plătită, ofertă pe opțiuni), fie te retragi.

## Coada groasă: de ce media depășirilor te minte

**Ce spune dovada.** Flyvbjerg și Budzier au analizat 1.471 de proiecte IT: depășirea medie de cost a fost 27%, dar unul din șase proiecte a fost o „lebădă neagră”, cu o depășire medie de cost de 200% și de termen de aproape 70% [@flyvbjerg-budzier-2011]. **Dovadă (B):** set mare de date, raportat într-un articol HBR; eșantionul e dominat de agenții publice (92%) și de proiecte din SUA (83%), cu un cost mediu de 167 de milioane de dolari. Exemplul lor: un proiect SAP la Levi Strauss, cu buget sub 5 milioane de dolari, s-a încheiat cu o pierdere de 192,5 milioane, parțial pentru că un client major (Walmart) a cerut integrarea cu propriul sistem de aprovizionare [@flyvbjerg-budzier-2011].

Analiza extinsă, publicată în *Journal of Management Information Systems*, pe 5.392 de proiecte IT, arată că depășirile urmează o distribuție de tip lege a puterii: multe abateri mici și o coadă groasă de depășiri extreme. Raportul cost real/estimat a avut mediana 1,0 și media 1,8; economiile și depășirile au fost aproximativ la fel de frecvente [@flyvbjerg-etal-2022]. **Dovadă (B).** Detaliu relevant pentru proiectele mici: cea mai mare depășire din set a fost un mic proiect de personalizare a unui flux de lucru, bugetat la 1.500 de dolari, care a costat 425.000 [@flyvbjerg-etal-2022]. Autorii notează și că estimările conțineau de regulă puțină contingență, până la 15%.

**Mecanismul.** Autorii propun interdependența componentelor: o problemă într-o componentă legată de multe altele declanșează reacții în lanț, iar simularea lor arată că un singur element poate genera depășiri mari [@flyvbjerg-etal-2022]. Într-un magazin online, componentele cu multe legături sunt integrările (plăți, curier, facturare, ERP, stocuri) și migrarea datelor.

**Când contează.** Mediana de 1,0 e o veste bună doar dacă poți supraviețui cozii: un freelancer face puține proiecte pe an, iar unul care costă triplu poate mânca profitul anului.

**Când eșuează analogia.** Datele lui Flyvbjerg vin din proiecte mari, multe publice. Nu le folosi ca factor de multiplicare, ci ca argument pentru forma distribuției și pentru recomandările lor: proiecte sparte în bucăți de mărime, complexitate și durată limitate și planuri de contingență [@flyvbjerg-budzier-2011].

**Aplicare.** (1) Tratează separat componentele „cu multe legături” (scop variabil, plafon, fază proprie). (2) Test de stres: „Dacă proiectul costă dublu, ce se întâmplă cu cash-ul meu și cu celelalte proiecte?” (3) Prețuiește pe o percentilă mai mare decât mediana și separă explicit riscul tău de cel al clientului.

## Raportul CHAOS: o cifră pe care nu trebuie s-o mai citezi

**Ce spune sursa.** Raportul CHAOS al Standish Group din 1994, bazat pe 365 de respondenți (manageri IT) și 8.380 de aplicații, a afirmat 16,2% proiecte reușite, 52,7% „cu probleme” și 31,1% anulate, cu un cost mediu de 189% din estimarea inițială [@standish-1994-chaos]. **Dovadă (C), statut contestat.** Aceste cifre circulă și azi în prezentări de vânzări, articole și oferte.

**Ce spune critica.** Jørgensen și Moløkken-Østvold au argumentat că există motive serioase de îndoială asupra cifrei de depășire din 1994 și că folosirea ei poate frâna progresul, pentru că studii ulterioare arată depășiri mult mai mici [@jorgensen-molokken-2006]. **Dovadă (B).** Eveleens și Verhoef identifică patru probleme în definițiile Standish: succesul e măsurat doar ca acuratețe a estimării inițiale de cost, timp și funcționalitate; măsura e unilaterală și produce rate de succes nerealiste; urmărirea ei pervertește practica bună de estimare; iar cifrele agregate sunt fără sens, pentru că mediază numere cu biasuri necunoscute. Aplicând definițiile Standish pe 5.457 de prognoze din 1.211 proiecte reale, au constatat că cifrele Standish nu reflectau deloc realitatea cazurilor lor [@eveleens-verhoef-2010]. **Dovadă (B).** Jørgensen adaugă că ameliorarea spectaculoasă din rapoartele CHAOS ulterioare e probabil doar rezultatul schimbării metodei, de la o selecție supra-reprezentată de proiecte-problemă la una mai reprezentativă [@jorgensen-2014b].

**Mecanismul erorii.** Dacă definești „succesul” ca respectarea primei estimări, obții mult „eșec” indiferent de calitatea muncii: un proiect care a livrat mai mult, mai ieftin, dar mai târziu, apare ca eșec.

**Aplicare.** Consilierul nu folosește cifrele CHAOS nici pentru a speria clientul, nici pentru a justifica buffere; argumentele solide sunt direcția erorii, coada groasă și datele proprii. Dacă utilizatorul citează CHAOS, consilierul spune: „cifră contestată, metodologie nepublicată”.

## Ancorele și informația irelevantă: cum îți strică estimarea clientul (și tu)

**Ce spune dovada.** Judecata experților poate fi foarte precisă, dar e ușor de indus în eroare. Cea mai puternică distorsiune apare când estimatorul află, înainte sau în timpul estimării, bugetul, așteptările clientului sau timpul disponibil: fără să observe, produce estimări prea apropiate de aceste ancore. Chiar și formulări încărcate, ca „Cât ar costa acest proiect mic și simplu?”, pot influența estimarea; și nu s-au găsit metode fiabile de a „reveni” după ce ai fost influențat [@jorgensen-2014b]. Singura cale eficientă de a elimina influența este evitarea expunerii la informația respectivă [@jorgensen-grimstad-2008]. **Dovadă (B).**

Într-un experiment cu 410 dezvoltatori profesioniști, ancore de productivitate mici sau mari au avut un efect mare asupra estimărilor (d robust = 1,19); un workshop despre biasuri a redus efectul (d = 0,72) și varianța estimărilor de circa trei ori, dar nu l-a eliminat [@shepperd-etal-2018]. **Dovadă (B).**

**Contrapunctul important.** Într-un experiment de teren, 46 de firme de outsourcing au fost plătite să estimeze aceleași cinci proiecte, cu specificația originală sau cu una manipulată (mai scurtă, cu informații despre efortul mic al sistemului vechi, despre așteptările nerealiste de cost ale clientului sau cu termen scurt). Efectele au fost mult mai mici decât în laborator [@jorgensen-grimstad-2011]. **Dovadă (B).** Ancorarea e reală, dar mărimea ei în ofertarea reală e probabil mai mică decât sugerează experimentele de laborator.

**Alte două efecte de format, cu aplicare directă:**
- **Unitatea de măsură.** Profesioniștii instruiți să estimeze în ore au dat estimări cu 33–59% mai mici decât cei care au estimat aceleași proiecte în zile [@jorgensen-2016]. **Dovadă (B).**
- **Ordinea specificațiilor.** Când 30 de firme au licitat pe o specificație redusă și apoi pe cea completă, sau invers, doar ordinea a schimbat prețul pe care l-ar fi plătit clientul cu aproximativ 40% [@jorgensen-2006]. **Dovadă (B):** un singur proiect. Pe aceeași linie, Halkjelsvik și Jørgensen notează că scoaterea de lucru dintr-un proiect deja estimat și cererea unei noi estimări tind să crească supraoptimismul [@halkjelsvik-jorgensen-2018].

**Mecanismul.** Un număr prezent în minte (bugetul, prețul unui concurent, „la alt client a fost gata în două săptămâni”) devine punct de plecare, iar ajustarea e insuficientă. Ora, ca unitate mică, sugerează o sarcină mică.

**Aplicare.**
1. Estimează **înainte** să afli bugetul. Dacă îl știi deja, notează-l ca ancoră și cere unui coleg o estimare independentă, fără buget.
2. Estimează în **zile**, nu în ore, orice bucată mai mare de o zi.
3. Când clientul taie funcționalități, **nu scădea din prețul vechi**: refă estimarea de jos în sus pe lista nouă și aplică din nou factorul personal.
4. Înlocuiește „mic și simplu” din cerere cu lista concretă de funcții.

## Ce îmbunătățește măsurabil estimările: istoric propriu, checklisturi, descompunere cu limite

**Ce spune dovada — date istorice și checklisturi.** Una dintre cele mai bine documentate căi de a îmbunătăți estimările este folosirea datelor istorice relevante și a checklisturilor adaptate firmei: activitățile sunt uitate mai rar, rezerva pentru risc e adăugată mai des, iar experiența anterioară e refolosită; totuși, multe companii nu folosesc niciuna dintre ele [@jorgensen-2014b]. **Dovadă (A).** Halkjelsvik și Jørgensen raportează că proiectele care au folosit checklisturi au avut estimări în medie cu 10% prea mici, față de 38% prea mici la cele fără checklist [@halkjelsvik-jorgensen-2018]. **Dovadă (B):** cifra provine dintr-un studiu citat în carte.

**Ce spune dovada — descompunerea.** Descompunerea (estimezi fiecare activitate și aduni) ajută în general judecata, dar în software rezultatele sunt amestecate: într-un studiu a ajutat doar într-unul din două experimente, experții care au estimat top-down, prin analogie, au fost mai preciși decât cei care au descompus, iar profesioniștii care au estimat bottom-up au fost mai supraoptimiști. Bottom-up ajută doar dacă incertitudinea întregului e mare și structura activează doar cunoștințe relevante — greu de știut dinainte —, deci e mai sigur să faci **și** top-down, **și** bottom-up, independent [@jorgensen-2004]. **Dovadă (A).** „Despachetarea” (doar listezi componentele, apoi estimezi întregul) tinde să crească estimările și adesea să le facă mai realiste, în timp ce planificarea pas cu pas poate crea iluzia de control, mai ales la datele de finalizare [@halkjelsvik-jorgensen-2018].

**Ce spune dovada — autocritica.** Când 13 profesioniști au fost rugați să-și justifice și apoi să-și critice estimările, 9 le-au crescut, dar creșterea medie a fost de doar 10% [@jorgensen-2004]. **Dovadă (B):** eșantion mic. Autocritica ajută puțin; nu înlocuiește datele.

**Mecanismul.** Istoricul aduce „viziunea din exterior” (vezi modulul „Știința deciziei”) la nivelul tău: cât a durat efectiv, nu cât ar trebui. Checklistul combate activitățile uitate (testare, comunicare, corecturi după feedback, redirecturi, lansare).

**Când eșuează.** Istoricul nu ajută la un tip nou de proiect sau dacă n-ai notat timpul real. Descompunerea în sute de sarcini de o oră dă falsă precizie și, prin efectul de unitate, estimări mai mici.

**Aplicare.** Fă o estimare top-down („magazinele similare au durat X–Y zile”) și una bottom-up pe structura standard, independent. Dacă diferă mult, nu face media: caută ce a uitat estimarea mai mică.

## Intervale, nu un singur număr: calibrarea și eroarea istorică

**Ce spune dovada.** Intervalele min–max, cum ar fi intervalele de „90% încredere”, sunt sistematic prea înguste pentru a reflecta incertitudinea reală a efortului [@jorgensen-2014b]. Recenzia din 2004 raportează că, la cerința unui interval de 90%, intervalele date de studenți au conținut valoarea reală în medie doar în 60% din cazuri, iar în mai multe proiecte industriale rata de nimerire a fost sub 50% [@jorgensen-2004]. **Dovadă (A).** Studiile pe proiecte reale confirmă o încredere excesivă puternică, iar una dintre explicațiile investigate este că feedbackul primit de estimatori poate răsplăti încrederea excesivă [@jorgensen-etal-2004]. **Dovadă (B).**

**Problema metodei PERT (estimarea în trei puncte).** PERT pornește de la valorile cea mai probabilă, minimă și maximă, stabilite din judecată — tocmai minimele și maximele prea apropiate; Jørgensen recomandă ca intervalul min–max să vină din eroarea istorică de estimare [@jorgensen-2014b]. Halkjelsvik și Jørgensen avertizează că PERT, așa cum e folosit tipic, subestimează media și, prin urmare, totalul [@halkjelsvik-jorgensen-2018]. **Dovadă (B).**

**Alternativa testată.** Jørgensen și Sjøberg au propus construirea intervalelor din distribuția empirică a acurateței estimărilor anterioare (de exemplu, raportul efort real/estimat pe sarcini trecute) și au demonstrat abordarea pe 145 de sarcini [@jorgensen-sjoberg-2003]. **Dovadă (B).** O variantă din recenzia din 2004: estimezi valoarea cea mai probabilă, calculezi mecanic minimul și maximul ca proporții fixe (de exemplu 50% și 200%, după ghidurile NASA citate acolo) și abia apoi apreciezi probabilitatea ca efortul real să cadă în interval; pe un set de sarcini de mentenanță, corespondența dintre nivelul de încredere și rata de nimerire s-a îmbunătățit semnificativ [@jorgensen-2004]. **Dovadă (B).**

**Mecanismul.** Un interval ales de tine devine o declarație despre competența ta: unul larg pare „neprofesionist”, iar valoarea cea mai probabilă ancorează limitele. Calculul mecanic din istoric elimină și ancora, și orgoliul.

**Când funcționează / când eșuează.** Cu cel puțin 10–15 sarcini comparabile notate; sub acest prag, pornește de la proporții fixe (de exemplu 0,8x–2x), nu de la intuiție. La un tip nou de proiect istoricul subestimează incertitudinea, iar un P80 din 12 proiecte nu spune nimic despre cel mai rău caz din 100.

**Aplicare.** În loc de „25 de zile”, gândește: „cel mai probabil 25, mediana mea istorică ar da ~30, iar în 80% din cazurile trecute sub ~37”. Prețul și contractul se stabilesc pe aceste trei valori, nu pe prima.

## Combinarea estimărilor independente, chiar și când lucrezi singur

**Ce spune dovada.** Media unor estimări din surse independente (expertiză, fundal și proces diferite) e probabil mai precisă decât majoritatea estimărilor individuale. Un proces de tip Delphi, ca Planning Poker, în care fiecare își arată simultan estimarea independentă, pare deosebit de util; discuția structurată adaugă valoare peste media mecanică, iar efectele negative tipice grupurilor nu sunt documentate în estimarea software [@jorgensen-2014b]. **Dovadă (A).**

Într-un proiect real în care jumătate din sarcini au fost estimate cu Planning Poker, estimările de consens au fost mai puțin optimiste și mai precise decât media mecanică a estimărilor individuale pentru aceleași sarcini [@molokken-haugen-2007]. **Dovadă (B):** un singur proiect, o singură firmă.

**Mecanismul.** Fiecare estimator uită alte activități; discuția despre diferențe („de ce 6 zile la curier?”) scoate la suprafață sarcinile uitate. Dacă al doilea estimator aude primul număr, acesta devine ancoră.

**Când funcționează / când eșuează.** Util la proiecte noi ca tip, integrări necunoscute și oferte mari față de venitul anual. Inutil când „al doilea estimator” e clientul, interesat de un număr mic, sau un coleg care ți-a văzut deja estimarea.

**Aplicare pentru un dezvoltator solo.**
1. Trimite unui coleg de încredere specificația **fără** bugetul clientului și fără estimarea ta; cere-i un număr în zile.
2. Fă-ți propriile două estimări independente: top-down (analogie cu proiectele trecute) și bottom-up (structura de lucru).
3. Folosește factorul tău istoric ca a treia „sursă”, care nu are emoții.
4. Discută diferențele mari; nu face doar media.

## Conul incertitudinii: model util, dovezi slabe

**Ce spune practicianul.** Steve McConnell a popularizat „conul incertitudinii”, preluat de la Barry Boehm: la concept inițial, estimările pot greși de 4 ori în sus sau în jos (0,25x), un interval total de 16x, care se îngustează pe măsură ce cerințele și designul se definitivează. Conul e **cazul cel mai bun**, pentru estimatori pricepuți, și nu se îngustează singur — fără eliminarea activă a variabilității rămâne un „nor”; de aceea angajamentele ferme trebuie evitate până la îngustarea lui [@mcconnell-2010]. **Opinie practician (D).**

**Ce spun datele și critica.** Todd Little a analizat proiectele companiei Landmark Graphics: acuratețea estimării duratei a urmat o distribuție lognormală, iar intervalul de incertitudine a rămas aproape identic pe tot parcursul proiectelor, în conflict cu interpretarea populară a conului [@little-2006]. **Dovadă (B):** o singură companie. Laurent Bossavit a urmărit originea graficului și arată că Boehm a stabilit intervalele „subiectiv”, nu din date măsurate, și că forma simetrică a conului contrazice experiența, în care proiectele întârzie mult mai des decât se termină devreme [@bossavit-2013]. **Opinie practician (D).**

**Ce rămâne valabil.** Conul nu e o lege măsurată și nu trebuie folosit ca tabel de multiplicatori („la concept înmulțesc cu 4”). Ideea de bază e însă susținută indirect de cercetare: Jørgensen recomandă evitarea estimărilor timpurii bazate pe informație foarte incompletă și observă că estimările influențează munca — prea mici duc la calitate mai slabă și refacere, prea mari la extinderea muncii (legea lui Parkinson) [@jorgensen-2014b]. **Dovadă (A).**

**Mecanismul.** Incertitudinea scade doar prin decizii concrete: platformă, temă, integrări, volumul și formatul datelor, cine scrie conținutul. Timpul fără decizii nu reduce nimic, iar riscul e mai ales în sus.

**Aplicare.** Folosește conul ca argument de comunicare, nu de calcul: „La stadiul acesta pot da doar un interval larg. După o fază scurtă de clarificare, plătită, pot da un preț fix pe un scop definit.” Iar faza de clarificare trebuie să producă decizii, nu doar documente.

## De la estimare la preț: estimare, țintă, angajament și rezervă

**Ce spune dovada.** Jørgensen arată că „estimarea de cost” poate însemna lucruri diferite — costul cel mai probabil, costul planificat, bugetul sau prețul — și că amestecarea lor duce la obiective conflictuale, comunicare proastă și imposibilitatea de a învăța din erori [@jorgensen-2003]. **Opinie practician (D),** formulată de cercetător. Ghidul „evită obiectivele de estimare conflictuale” e unul dintre cele 12 susținute de recenzia din 2004 [@jorgensen-2004]. Observațiile din sesiuni reale de estimare arată că profesioniștii adaugă rezerve (padding) pentru a transforma estimările în angajamente apărabile: ca tampon de contingență, pentru alte sarcini sau pentru calitate [@matsubara-etal-2021]. **Dovadă (B):** studiu calitativ.

**Mecanismul.** Un număr care trebuie să fie simultan realist, competitiv și angajament nu e niciunul. Separarea pașilor te lasă onest cu tine (estimarea) și strategic cu clientul (prețul).

**Cei patru pași separați:**
1. **Estimarea efortului** — distribuția: cel mai probabil, mediana ajustată cu factorul tău, P80. Fără negociere aici.
2. **Costul tău** — efort × tariful tău intern (ce trebuie să câștigi pe zi ca să acoperi și zilele nefacturabile).
3. **Rezerva de risc** — pentru prețul fix, diferența dintre cost la mediană și cost la percentila pe care alegi s-o acoperi (de regulă P80), plus o primă pentru că preiei riscul clientului.
4. **Prețul** — ia în calcul valoarea pentru client și concurența (vezi modulul „Pricing strategic”), dar nu coboară sub costul la mediană; dacă ar trebui, schimbi scopul, nu prețul.

**Ce faci cu bufferul.** Când estimarea devine țintă, munca se „întinde” dacă estimarea e mare (scade productivitatea) sau se „comprimă” dacă e mică (scade calitatea); cu buget fix și conținut flexibil, presiunea poate merge spre mai puține funcții în loc de calitate mai slabă [@halkjelsvik-jorgensen-2018]. **Dovadă (B).** Bufferul nu e timp de „șlefuit”, ci rezervă de risc: dacă nu se consumă, e profitul care plătește proiectele pierdute.

**Când clientul cere „un singur număr”** (ipoteză de lucru, nu rezultat testat): dă un singur preț, dar pe un scop scris, cu excluderi explicite și cu regula „cerere nouă = estimare nouă”; sau oferă două–trei pachete de scop la prețuri fixe diferite, ca negocierea să fie pe scop, nu pe reducerea aceluiași scop. Nu da numărul pe loc, în ședință, unde ancorele sunt maxime.

**Aplicare.** Scrie cele patru valori separat în fișa proiectului. Un preț sub costul la mediană e o decizie comercială conștientă (de exemplu, proiect-portofoliu), nu o estimare.

## Structura contractului: discovery plătit, scop fix și scop variabil

**Ce spune dovada.** Prețul fix e asociat cu un risc mai mare de eșec decât contractul pe timp și materiale, iar diferența trece prin modul de selecție și implicarea clientului [@jorgensen-etal-2017]. **Dovadă (B).** Flyvbjerg și Budzier recomandă spargerea proiectelor mari în proiecte de mărime, complexitate și durată limitate [@flyvbjerg-budzier-2011]. McConnell recomandă evitarea angajamentelor ferme până când incertitudinea a fost redusă [@mcconnell-2010] (**D**), iar Jørgensen sugerează că planificarea doar a următoarei etape, cu feedback din etapele anterioare, poate evita răul estimărilor prea timpurii [@jorgensen-2014b].

**Mecanismul.** Fiecare fază transformă necunoscute în decizii și scurtează coada pentru faza următoare. Partea variabilă pune riscul unde e controlul: dacă migrarea depinde de exportul furnizat de client, clientul poartă riscul.

**Structura recomandată (Opinie practician (D) / Ipoteză, construită pe dovezile de mai sus):**
1. **Faza 0 — discovery plătit (de regulă 2–5 zile).** Livrabile: lista de funcții prioritizată, inventarul integrărilor cu acces de test confirmat, mostră reală din datele de migrat, decizia de platformă și temă, cine furnizează conținutul și până când. Prețul se plătește indiferent dacă proiectul continuă; poate fi dedus din proiect ca stimulent.
2. **Faza 1 — scop fix, preț fix.** Doar ce a devenit cunoscut în discovery: temă, pagini, configurare, funcții standard.
3. **Scop variabil, cu plafon.** Integrări neobișnuite, migrarea de date, personalizări ale unor module terțe: facturate pe zi, cu o estimare (mediana) și un plafon (P80) peste care e nevoie de aprobarea scrisă a clientului.
4. **Faza 2 și următoarele.** Funcțiile „ar fi bine”, după lansare, cu estimare nouă.

**Când funcționează / când eșuează.** Merge cu clienți care înțeleg incertitudinea, la proiecte cu integrări, migrări și securitate. Clientul care compară doar prețul total va vedea scopul variabil ca risc și va alege prețul fix mai mic — statistic, pe cel care a subestimat. Răspunsul nu e să cobori prețul, ci să scrii ce e inclus și ce nu și să accepți că unele proiecte nu trebuie câștigate.

**Aplicare.** Orice ofertă peste ~10 zile are cel puțin două faze; componentele „roșii” din checklistul de risc intră automat în scop variabil sau în discovery.

## Instrument: protocolul de estimare pentru un proiect web

Se aplică oricărui proiect peste ~5 zile de lucru. Pașii sunt în ordine; nu sări peste pasul 2.

1. **Discovery.** În scris: obiectivul, lista de funcții, integrările (documentație, acces de test), volumul și formatul datelor de migrat, cine furnizează conținutul și când. Dacă nu se poate obține într-o discuție scurtă, propune discovery plătit.
2. **Izolează ancorele.** Nu întreba de buget înainte de pasul 7; dacă îl știi, notează-l ca ancoră și cere unui coleg o estimare independentă.
3. **Top-down.** Cât au durat **efectiv** (din jurnal) proiectele proprii cele mai asemănătoare?
4. **Bottom-up.** Pe structura standard, în **zile**, valoarea cea mai probabilă pe bucată, plus management și comunicare (din istoric; altfel 15–20%, ca ipoteză).
5. **Factorul personal.** Totalul bottom-up × mediana raportului real/estimat (valoare centrală) și × P80. Dacă diferă de top-down cu peste ~25%, caută ce lipsește.
6. **Riscuri.** Checklistul de risc; componentele roșii ies din prețul fix.
7. **Preț și structură.** Cost la mediană, cost la P80, primă de risc pentru partea fixă, plafon pentru partea variabilă. Abia acum compari cu bugetul clientului.
8. **Înregistrare.** Estimarea intră în jurnal înainte de trimiterea ofertei.

**Exemplu lucrat (exemplu ilustrativ, cifre ipotetice).** Un magazin Shopify pentru un retailer de articole sportive: temă comercială personalizată, aproximativ 1.200 de produse migrate din vechiul magazin, plăți cu cardul, integrare de curier pentru AWB și urmărire, integrare cu programul de facturare. Tarif intern: 1.500 lei pe zi (aproximativ 300 EUR, la un curs ilustrativ de 5 lei/EUR).

*Bottom-up (zile, valoarea cea mai probabilă):* configurare și personalizare temă 5; import produse și variante 3; plăți 1; integrare curier 3; integrare facturare 2; pagini de conținut, meniuri, politici 2; redirecturi 301 și verificări SEO 1; testare completă și corecturi 3. Total 20 de zile, plus 15% management și comunicare = **23 de zile**.

*Top-down:* trei magazine comparabile din jurnal au durat efectiv 24, 28 și 35 de zile; mediana **28**.

*Factorul personal* (din jurnalul din instrumentul următor): mediana ≈ 1,3; media ≈ 1,43; P80 1,6.
- Valoarea centrală: 23 × 1,3 ≈ **30 de zile** (apropiată de top-down, 28 — semn bun).
- Valoarea așteptată (media): 23 × 1,43 ≈ 33 de zile.
- P80: 23 × 1,6 ≈ **37 de zile**.

*Costuri:* la mediană 30 × 1.500 = 45.000 lei; la medie 33 × 1.500 = 49.500 lei; la P80 37 × 1.500 = 55.500 lei.

*Varianta A — preț fix integral:* 55.500 lei (≈ 11.100 EUR). Acoperă circa 80% din situațiile din istoricul tău; în una din cinci tot pierzi.

*Varianta B — hibrid (recomandată pentru acest risc):*
- **Fix:** temă, plăți, pagini, redirecturi, testare = 12 zile + 15% = 13,8 zile; × 1,6 (P80) ≈ 22 de zile → **33.000 lei preț fix**.
- **Variabil, cu plafon:** import produse, curier, facturare = 8 zile + 15% = 9,2 zile; estimare 9,2 × 1,3 ≈ 12 zile (**≈ 18.000 lei**), facturat pe zi, plafon 15 zile (9,2 × 1,6 ≈ 14,7) = 22.500 lei, peste care e nevoie de aprobare scrisă.
- Total probabil ≈ 51.000 lei; maxim fără reaprobare 55.500 lei.
- **Discovery prealabil:** 3 zile = 4.500 lei, deductibile dacă proiectul continuă.

Dacă clientul spune apoi „bugetul nostru e 35.000 lei”, nu cobori aceleași funcții la 35.000: arată ce scop încape în 35.000 și ce rămâne pentru faza 2.

## Instrument: jurnalul personal de estimare și factorul propriu de depășire

Scopul: înlocuiești intuiția despre propria eroare cu o distribuție măsurată, după abordarea bazată pe acuratețea istorică [@jorgensen-sjoberg-2003] și ghidul datelor documentate din sarcini anterioare [@jorgensen-2004].

**Câmpurile (o linie per proiect și, separat, per tip de sarcină):**

| Câmp | Exemplu |
|---|---|
| Data ofertei / data livrării | 03.02 / 28.04 |
| Client, tip proiect | Magazin Shopify, temă comercială |
| Tip sarcină | temă / migrare date / integrare plăți / integrare curier / integrare facturare / conținut / testare / management |
| Estimare (zile, cel mai probabil) | 3 |
| Real (zile, din pontaj) | 5,5 |
| Raport real/estimat | 1,83 |
| Ancore prezente la estimare? | buget spus de client: da/nu |
| Cauza principală a abaterii | export de date incomplet de la client |
| Schimbări de scop aprobate (zile) | 1 |

**Reguli:** pontezi zilnic (memoria de la final e și ea biasată); separi schimbările de scop aprobate de depășiri; notezi estimarea **înainte** de a trimite oferta.

**Calculul factorului (exemplu ilustrativ).** După 10 proiecte, rapoartele real/estimat sortate sunt: 0,9; 1,0; 1,1; 1,2; 1,25; 1,3; 1,4; 1,6; 1,9; 2,6.
- **Mediana** (media celor două valori din mijloc): (1,25 + 1,3) / 2 ≈ **1,28** — factorul pentru valoarea centrală.
- **Media:** 14,25 / 10 ≈ **1,43** — mai mare decât mediana, pentru că distribuția are coadă spre dreapta; media e cea relevantă pentru profitul pe un portofoliu de proiecte.
- **P80** (a 8-a valoare din 10): **1,6** — baza pentru prețul fix și pentru plafonul părții variabile.
- **Cel mai rău caz observat:** 2,6 — nu limita superioară reală (vezi coada groasă), dar un test de stres util.

**Interpretare (praguri ilustrative).** Mediana sub 1,1: estimezi bine acel tip, prețul fix e rezonabil. Mediana peste 1,3 sau P80 peste 1,8: fie activități uitate (vezi coloana „cauza”), fie scop care crește fără plată. Calculează factorul și pe tipuri de sarcini; dacă integrările sau migrarea au factori mult mai mari decât tema, ele trebuie scoase din prețul fix.

**Limite.** Sub 8–10 observații percentilele sunt instabile; completează cu proporții fixe (de exemplu, maxim = 2x valoarea cea mai probabilă). Un tip de proiect nou nu are istoric: tratează-l ca scop variabil.

## Instrument: checklistul de risc pentru proiecte web și e-commerce

Checklisturile adaptate propriei activități reduc activitățile uitate și ajută la adăugarea unei rezerve suficiente [@jorgensen-2014b]. Componentele cu multe interdependențe sunt cele care pot declanșa reacții în lanț [@flyvbjerg-etal-2022]. Lista de mai jos este o **opinie practician (D)** construită pe aceste principii; pragurile de „roșu” sunt ipoteze de calibrat cu jurnalul tău.

| Zonă de risc | Întrebarea de verificat | Semnal roșu | Răspuns în ofertă |
|---|---|---|---|
| Integrare plăți | Există modul oficial pentru platformă? Acces la mediul de test? | Modul neoficial sau API custom; fără sandbox | Scop variabil; condiție: acces de test înainte de start |
| Integrare curier (AWB, tracking) | Documentația API e publică și actuală? Cine are contul? | Documentație veche, cont al clientului neactivat | Discovery tehnic; plafon |
| Facturare / ERP / stocuri | Sincronizare într-un sens sau în ambele? Cine deține sistemul? | Sincronizare bidirecțională, furnizor ERP greu accesibil | Fază separată; timp și materiale |
| Migrare de date | Avem o mostră reală de export? Câte produse, variante, clienți, comenzi? | Fără mostră; date în Excel-uri manuale; variante inconsistente | Mostră obligatorie în discovery; curățarea datelor la client sau facturată separat |
| SEO la migrare | Lista URL-urilor vechi și a celor cu trafic? | Site vechi mare fără acces la analytics | Redirecturi incluse doar pentru o listă furnizată |
| Conținut (texte, poze, politici) | Cine furnizează și până când? | „Le facem pe parcurs” | Termene în contract; întârzierile mută lansarea, nu se absorb gratuit |
| Teme și module terțe | Tema acoperă 90% din cerințe fără cod? Module întreținute activ? | Cerințe de design care „rup” tema; module abandonate | Limitări scrise; personalizările peste temă = scop variabil |
| Aprobări și decidenți | Câți oameni aprobă? Câte runde de revizie? | Mai mulți decidenți, niciunul final | Număr fix de runde; extra facturat |
| Cod existent / platformă custom | Ai văzut codul? Există teste, documentație? | Cod moștenit nevăzut | Audit plătit înainte de orice preț fix |
| Lucrări de securitate | Scopul e definit (ce sisteme, ce teste)? | „Verifică dacă e totul sigur” | Audit cu durată fixă; remedierile, estimate după audit |
| Performanță și găzduire | Cerințe de trafic, vârfuri (campanii)? | Lansare fixată pe o campanie mare | Test de încărcare ca livrabil separat |
| Termen impus | De ce data asta? E reală? | Termen ferm fără marjă | Scop redus sau preț mai mare; nu păstra scopul și prețul neschimbate la termen scurtat |

**Regula de decizie (ipoteză):** zero roșii — preț fix integral posibil, la P80. Una–două roșii — hibrid: roșiile ies în scop variabil cu plafon. Trei sau mai multe roșii — discovery plătit înainte de orice preț.

## Întrebări de contestare

1. Ai estimat înainte sau după ce ai aflat bugetul clientului ori prețul unui concurent? Dacă după, cine a făcut o estimare independentă?
2. Cât au durat **efectiv** ultimele trei proiecte asemănătoare, din pontaj, nu din memorie — și cum se compară cu estimarea de acum?
3. Care e factorul tău median real/estimat și P80 pentru acest tip de proiect? Dacă nu-l știi, de ce ar fi estimarea asta mai bună decât precedentele?
4. Ce componente au multe legături (plăți, curier, facturare, ERP, migrare)? Ai acces de test și mostre reale de date pentru fiecare?
5. Câți alți furnizori ofertează și pe ce criteriu decide clientul? Dacă e preț, cât de mare e riscul să câștigi tocmai pentru că ai subestimat?
6. Ce se întâmplă cu cash-ul tău dacă proiectul costă dublu, eventual în paralel cu alt proiect?
7. Ce parte a riscului îți asumi tu (preț fix) și ce parte rămâne la client (scop variabil, termene pentru conținut, plafon)? E scris?
8. Prețul final e sub costul tău la mediană? Dacă da, e o decizie comercială conștientă sau o estimare îndulcită?
9. Când clientul a tăiat funcționalități, ai refăcut estimarea de jos în sus sau ai scăzut din prețul vechi?
10. Ce decizie concretă ar reduce incertitudinea cel mai mult și cât costă o fază scurtă de discovery care s-o producă?

## Limitele dovezilor

- **Cercetarea de bază vine mai ales de la un singur grup** (Jørgensen și colegii, Simula, Norvegia): rezultate consistente, în reviste bune, dar dependente de aceiași autori și tipuri de studii.
- **Multe efecte sunt măsurate în laborator.** Experimentul de teren al lui Jørgensen și Grimstad a găsit efecte de ancorare mult mai mici; ideile se aplică, magnitudinile nu se transferă exact.
- **Depășirile extreme sunt documentate pe proiecte mari,** multe publice și din SUA. Ele susțin forma distribuției, nu un procent aplicabil unui magazin de câteva mii de euro; proiectele abandonate lipsesc, deci riscul real poate fi mai mare.
- **„Circa 30%” e un rezumat peste studii eterogene;** pentru sarcini mici estimările sunt adesea corecte sau pesimiste. Cifra relevantă e factorul personal, care cere pontaj disciplinat.
- **Cifrele CHAOS sunt contestate** și nu trebuie folosite ca dovadă; ele apar în modul doar ca avertisment.
- **Conul incertitudinii nu are o bază empirică solidă;** valorile 4x/0,25x sunt judecăți, iar singurul set de date analizat public (Little) nu a arătat îngustarea.
- **Nu există studii riguroase specifice pe proiecte e-commerce mici,** pe freelanceri sau pe piața românească. Recomandările despre discovery plătit, structura hibridă, praguri și checklist sunt extrapolări din principii susținute (istoric, checklisturi, evitarea angajamentelor timpurii, separarea riscului), marcate ca opinie sau ipoteză. Exemplele numerice sunt ilustrative.
- **Relația dintre tipul de contract și rezultat e observațională:** prețul fix e asociat cu mai multe eșecuri, dar mecanismele (selecția pe preț, implicarea clientului) pot conta mai mult decât contractul în sine.
- **Aspectele juridice și fiscale ale contractelor** (clauze, garanții, facturare) nu sunt acoperite aici și trebuie verificate separat.
