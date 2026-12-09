---
title: Știința deciziei — proces, prognoză calibrată și controlul calității deciziilor mari
specialist: strategy
domains: [strategy, finance, sales, marketing, ecommerce, psychology]
category: decision-science
layer: expert
tags: [decizii, behavioral-strategy, planning-fallacy, outside-view, reference-class-forecasting, premortem, calibrare, brier, superforecasting, valoarea-informatiei, zgomot, groupthink, hidden-profile, avocatul-diavolului, cost-de-oportunitate, jurnal-de-decizii, debiasing]
---

# Știința deciziei

> **Când folosești modulul:** înainte de orice decizie mare și greu reversibilă (angajare-cheie, investiție peste câteva luni de profit, canal nou, preț, intrare pe o piață, parteneriat exclusiv) și ori de câte ori utilizatorul prezintă o singură variantă, o prognoză foarte optimistă sau o concluzie trasă dintr-un singur rezultat. Este baza „motorului de decizie” al consilierului: protocol, matrice cu test de sensibilitate, premortem, jurnal de decizii cu calibrare și lista de erori care trebuie semnalate.
> **Legătură cu fundamentele:** extinde „Scalare, prioritizare și luarea deciziilor” (ICE/RICE, reversibil vs ireversibil, valoare așteptată, pre-mortem, jurnal de decizii — explicate acolo pe scurt). Aici găsești dovezile din spatele acestor instrumente, limitele lor și versiunile avansate.

## De ce procesul de decizie contează mai mult decât analiza

**Ce spune dovada.** Lovallo și Sibony au analizat 1.048 de decizii majore (lansări de produse, achiziții, investiții de capital) și au întrebat managerii în ce măsură au aplicat 17 practici: unele țineau de cantitatea analizei (model financiar detaliat, analize de sensibilitate), altele de proces (discutarea explicită a incertitudinilor, a punctelor de vedere care contraziceau liderul, criterii stabilite dinainte). După controlul pentru industrie, geografie și mărimea firmei, procesul a explicat rezultatele de circa șase ori mai mult decât analiza; pe subeșantionul de 673 de decizii cu date de randament, trecerea de la cuartila de jos la cea de sus a calității procesului a fost asociată cu un ROI mai mare cu 6,9 puncte procentuale [@lovallo-sibony-2010]. **Dovadă (C):** este cercetare de consultanță, pe practici și rezultate raportate de manageri, deci posibil influențată de memoria selectivă.

Un al doilea fir, independent, vine de la Paul Nutt, care a reconstituit 356 de decizii din organizații medii și mari din SUA și Canada și a urmărit dacă soluțiile au fost folosite integral și menținute doi ani. Aproximativ jumătate au eșuat după acest criteriu. Eșecurile nu țineau în principal de factori externi, ci de tactici: impunerea unei idei gata făcute (37% din cazuri; soluțiile rezultate au fost folosite integral doar în 42% din cazuri), implementarea prin „edict” (40% din cazuri, cea mai mare rată de eșec) și căutarea îngustă de alternative. Managerii care au stabilit un obiectiv înainte de a căuta soluții (doar 30% din cazuri) au avut rezultate mai bune [@nutt-1999]. **Dovadă (B):** studiu observațional pe cazuri, eșantion nealeatoriu (Nutt a pornit de la oficiali pe care îi cunoștea).

**Mecanismul.** Analiza răspunde la întrebarea pusă; procesul decide dacă întrebarea e bună și dacă cineva are voie să spună că răspunsul e greșit. Un model financiar perfect construit pe varianta preferată a fondatorului doar formalizează o decizie deja luată. Practicile de proces (alternative reale, dezacord explicit, criterii fixate înainte de a vedea datele) atacă direct erorile sistematice: confirmarea, optimismul, ancorarea pe prima idee.

**Când funcționează.** La decizii importante și relativ rare, unde există timp pentru câteva zile de lucru: un al doilea produs, angajarea primului om de vânzări, intrarea pe un marketplace, un contract mare cu un furnizor.

**Când eșuează.** La decizii urgente sau triviale procesul devine birocrație. De asemenea, un „proces” jucat formal (alternative de paie, riscuri trecute pro forma) nu aduce nimic — Kahneman, Lovallo și Sibony avertizează explicit despre liste de „riscuri și măsuri” perfunctorii și alternative neplauzibile puse doar ca să facă recomandarea să arate bine [@kahneman-lovallo-sibony-2011].

**Aplicare.** Pentru o firmă de 1–10 oameni, „procesul” înseamnă trei lucruri ieftine: obiectivul scris înainte de soluții, minimum trei variante reale și o persoană (sau consilierul) cu rolul explicit de a contesta. Restul instrumentelor din acest modul sunt rafinări.

## Viziunea din exterior: planning fallacy și prognoza pe clasă de referință

**Ce spune dovada.** În studiul clasic al lui Buehler, Griffin și Ross, 37 de studenți care își scriau lucrarea de licență au estimat că vor termina, în medie, în 33,9 zile; au avut nevoie de 55,5 zile. Doar 29,7% au terminat în termenul estimat. Mai grăitor: chiar și estimarea „dacă totul merge cât se poate de prost” (48,6 zile) a fost depășită de mai mult de jumătate dintre ei — doar 48,7% au terminat până la propriul scenariu pesimist [@buehler-griffin-ross-1994]. **Dovadă (B):** studiul original; efectul a fost găsit ulterior în multe contexte, dar aici citez doar lucrarea de bază.

La scară mare, baza de date a lui Flyvbjerg (peste 16.000 de proiecte, din peste 20 de domenii) arată că doar 8,5% dintre proiecte se încadrează în buget și termen, iar doar 0,5% în buget, termen și beneficiile promise [@flyvbjerg-gardner-2023]. **Dovadă (B):** set mare de date, dar raportat în carte; metodologia completă nu e publică integral.

**Mecanismul.** Kahneman și Lovallo descriu două „erori de izolare”: prognozele sunt îndrăznețe pentru că pornim de la planul propriu (*inside view* — viziunea din interior), care ignoră statistica proiectelor similare; iar alegerile sunt timide pentru că tratăm fiecare risc separat, fără să vedem că o serie de pariuri similare se compensează [@kahneman-lovallo-1993]. **Dovadă (B).** Planul descrie cum ar trebui să meargă lucrurile; clasa de referință arată cum au mers efectiv la alții, cu toate întârzierile pe care nu le poți anticipa individual.

**Prognoza pe clasă de referință (reference class forecasting).** Flyvbjerg a operaționalizat viziunea din exterior: (1) identifici o clasă de proiecte comparabile; (2) obții distribuția rezultatelor lor (de exemplu, raportul cost real / cost estimat); (3) poziționezi proiectul tău în distribuție și ajustezi estimarea [@flyvbjerg-2006]. **Dovadă (B).** Lovallo, Clarke și Camerer au testat ideea pe decizii reale: în investițiile de private equity, construirea unei clase de referință de analogii a dat rezultate mai bune decât bazarea pe câteva analogii familiare decidentului, iar o metodă bazată pe similaritate a bătut modelele de regresie în prognoza încasărilor unor filme [@lovallo-clarke-camerer-2012]. **Dovadă (B).**

**Când funcționează.** Când există o clasă de referință rezonabilă: termenul de dezvoltare al unei funcționalități (ai istoricul propriilor proiecte), timpul până la primul client dintr-un canal nou, costul unei lansări de magazin.

**Când eșuează.** Când clasa e aleasă ca să confirme ce vrei („proiectele care au reușit”) sau când situația e cu adevărat nouă. Remediul nu e renunțarea, ci clase multiple și raportarea intervalului, nu a unui singur număr.

**Exemplu lucrat (calcul ilustrativ).** Un SaaS pentru electricieni (599 lei/lună) estimează 8 săptămâni pentru integrarea cu un program de facturare. Echipa are 8 proiecte anterioare, cu rapoarte real/estimat de 1,1; 1,2; 1,4; 1,5; 1,6; 1,8; 2,0; 2,5. Mediana e 1,55, iar percentila 80 este ≈1,92. Prognoza onestă: „probabil 12–13 săptămâni; cu 80% încredere sub ~15 săptămâni”. Dacă promisiunea către clienți e legată de termen, se comunică 15, nu 8.

**Aplicare.** Consilierul cere, pentru orice termen sau buget, întrebarea „cât a durat ultima dată ceva asemănător, la noi sau la alții?” și multiplică estimarea internă cu raportul median istoric. Pentru deciziile repetitive (campanii, angajări, lansări de produse în magazin), tratează-le ca portofoliu: evaluează regula de decizie pe 10 pariuri, nu fiecare pariu izolat.

## Alternativele și costul de oportunitate: eroarea „da sau nu”

**Ce spune dovada.** În cele 356 de decizii analizate de Nutt, managerii au dezvoltat mai multe opțiuni în mai puțin de 20% din cazuri; când au făcut-o, rata de succes a crescut de la 56% la 70% [@nutt-1999]. **Dovadă (B).** Checklistul lui Kahneman, Lovallo și Sibony include explicit întrebarea „Au fost luate în calcul alternative credibile?” și recomandă ca echipa să prezinte cel puțin una sau două alternative la recomandarea principală, cu argumente pro și contra, și să spună ce informație ar fi infirmat ipoteza principală [@kahneman-lovallo-sibony-2011]. **Opinie practician (D),** formulată de cercetători.

Frederick și colegii au arătat că oamenii nu generează spontan costul de oportunitate: când opțiunea „nu cumpăr” e reformulată ca „păstrez banii pentru alte cumpărături”, interesul pentru cumpărare scade, chiar la oameni care încearcă să gândească atent (rezumatul Yale raportează o scădere de 20% a celor dispuși să plătească 15 dolari pe un DVD). Exemplul care a pornit cercetarea: un cumpărător care alegea între un sistem audio de 1.000 și unul de 700 de dolari a schimbat instantaneu alegerea când vânzătorul a reformulat-o ca „cel scump sau cel ieftin plus 300 de dolari de CD-uri” [@frederick-etal-2009]. **Dovadă (B).**

**Mecanismul.** O decizie formulată „facem X sau nu?” ascunde toate celelalte utilizări ale aceluiași timp și ale acelorași bani. Mintea compară X cu „nimic”, iar aproape orice inițiativă arată bine comparată cu nimic.

**Când funcționează reformularea.** Mai ales la resurse limitate și fungibile: buget de marketing, ore ale fondatorului, cash. Pentru un fondator care lucrează 55–60 de ore pe săptămână, „ora fondatorului” este cea mai scumpă resursă și cea mai rar contabilizată.

**Când eșuează.** Prea multe alternative paralizează; după trei–cinci variante bine diferențiate câștigul marginal scade. Alternativele trebuie să fie reale (finanțabile, executabile), nu „paie” care fac varianta preferată să câștige.

**Aplicare — trei reformulări obligatorii:**
1. **„Și–și”:** se pot face ambele, secvențial sau la scară mică? (De exemplu, pilot de 30 de zile pe două canale în loc de alegere definitivă.)
2. **„Ce altceva cu aceiași bani/ore?”:** listează explicit 2 utilizări alternative ale bugetului de 30.000 lei sau ale celor 15 ore pe săptămână.
3. **„Varianta zero-plus”:** ce se întâmplă dacă nu facem nimic nou, dar repetăm mai bine ce funcționează deja (de exemplu, reducem churn-ul în loc să deschidem un canal nou)?

## Premortem: ce spune, de fapt, dovada

**Ce spune dovada.** Gary Klein a propus premortemul în 2007: după prezentarea planului, liderul anunță că proiectul a eșuat spectaculos; fiecare participant scrie independent, timp de câteva minute, toate motivele posibile, mai ales cele pe care nu le-ar spune din politețe; apoi fiecare citește câte un motiv, prin rotație, până se epuizează lista, iar responsabilul de proiect revizuiește planul [@klein-2007]. **Opinie practician (D).**

Klein justifică metoda printr-un studiu din 1989 al lui Mitchell, Russo și Pennington, despre care scrie că „imaginarea faptului că evenimentul s-a produs deja crește cu 30% capacitatea de a identifica corect motivele” [@klein-2007]. Rezumatul studiului original spune ceva mai nuanțat: perspectiva temporală (viitor vs trecut) a avut un efect mic; ce a contat a fost **certitudinea** rezultatului — explicațiile pentru evenimente tratate ca sigure au fost mai lungi și mai bogate în motive episodice, concrete [@mitchell-russo-pennington-1989]. **Dovadă (B).** Cifra de 30% circulă pe baza formulării lui Klein; nu am confirmat-o în textul original, iar consilierul nu ar trebui s-o prezinte ca rezultat precis.

Pentru efectul asupra încrederii excesive există un experiment al lui Veinott, Klein și Wiggins: participanții care au făcut premortem pe un plan au redus încrederea excesivă în plan mai mult decât cei care au făcut critică obișnuită sau liste pro/contra [@veinott-klein-wiggins-2010]. **Dovadă (B), slabă:** lucrare de conferință, un singur studiu principal.

**Mecanismul.** Două lucruri se întâmplă. Primul: certitudinea eșecului transformă o întrebare abstractă („ce ar putea merge rău?”) într-o poveste de explicat, iar oamenii generează mai ușor cauze pentru un fapt decât pentru o posibilitate. Al doilea: premortemul legitimează dezacordul — cine are rezerve nu mai pare neloial, ci face exercițiul cerut. Este o formă structurată a strategiei „consideră opusul”, care a redus erorile de judecată mai mult decât simpla instrucțiune „fii obiectiv” [@lord-lepper-preston-1984]. **Dovadă (B).**

**Când funcționează.** La începutul unui proiect cu mai mulți participanți care au informații diferite (vânzări, suport, tehnic) și când liderul acceptă cu adevărat să schimbe planul.

**Când eșuează.** Când devine ritual fără consecințe; când liderul vorbește primul și ancorează lista; când riscurile identificate nu primesc proprietar și semnal de alarmă. Premortemul nu înlocuiește viziunea din exterior: poți genera 20 de riscuri și tot subestima termenul.

**Aplicare.** Scriptul complet e în secțiunea „Instrument”. Pentru un fondator singur: consilierul joacă rolul echipei — cere 5 motive de eșec scrise de utilizator, apoi adaugă motivele din clasa de referință (cum eșuează de obicei acest tip de inițiativă) și cere pentru fiecare risc major un semnal de alarmă măsurabil și o dată de verificare.

## Prognoza calibrată: probabilități, scorul Brier și superprognoza

**Ce spune dovada.** Tetlock a urmărit 284 de experți (politică, mediul academic, afaceri, jurnalism) pe parcursul a aproximativ două decenii. Experții cu stil „vulpe” (eclectici, care combină multe surse și își ajustează opiniile) au fost mai preciși decât „aricii” (organizați în jurul unei mari idei), dar per ansamblu experții nu au depășit regulile statistice simple [@tetlock-2005]. **Dovadă (B).**

În turneul de prognoză finanțat de IARPA, echipa lui Tetlock a identificat trei pârghii care au îmbunătățit atât calibrarea, cât și rezoluția prognozelor: **antrenamentul în raționament probabilist** (inclusiv folosirea claselor de referință și medierea mai multor estimări), **lucrul în echipă** (schimb de informații și de argumente) și **selecția celor mai buni** (primii 2% din primul an au fost grupați în echipe de elită) [@mellers-etal-2014]. Acești „superprognosticieni” și-au menținut performanța doi ani la rând, contrar regresiei spre medie, iar autorii concluzionează că sunt parțial descoperiți și parțial formați [@mellers-etal-2015]. **Dovadă (B):** un singur program de cercetare, dar mare și pe mai mulți ani. Editura cărții de popularizare raportează că voluntarii au depășit judecata colectivă a analiștilor de informații cu acces la date clasificate [@tetlock-gardner-2015].

**Scorul Brier.** Pentru a învăța din prognoze trebuie să le poți nota. Scorul Brier este media pătratelor diferențelor dintre probabilitatea dată și rezultat (1 dacă s-a întâmplat, 0 dacă nu) [@brier-1950]. În forma modernă: 0 = perfect, 0,25 = cineva care spune mereu „50%”, iar valori peste 0,25 înseamnă că ar fi fost mai bine să nu prognozezi. (Formularea originală din 1950 avea scala 0–2.) Scorul pedepsește atât încrederea excesivă, cât și lipsa de curaj.

**Supraprecizia.** Oamenii dau intervale prea înguste. Soll și Klayman arată că o parte a problemei vine din modul de construire a intervalului; cerând separat o limită de jos și una de sus (în loc de un singur interval de „90% încredere”), supraprecizia scade [@soll-klayman-2004]. **Dovadă (B).** O tehnică înrudită: după prima estimare, presupui că e greșită, cauți motivul și faci a doua estimare; media celor două e mai precisă decât oricare dintre ele, deși a doua estimare singură nu e mai bună [@herzog-hertwig-2009]. **Dovadă (B):** o reanaliză ulterioară a contestat cât de necesară e instrucțiunea „dialectică”, nu și beneficiul medierii.

**Când funcționează.** La întrebări cu răspuns verificabil într-un orizont clar („Vom avea peste 100 de clienți plătitori la 30 iunie?”), repetate des, cu feedback. Kahneman și Klein arată că intuiția devine de încredere doar în medii suficient de regulate și când decidentul a avut ocazia să învețe regularitățile prin feedback; încrederea subiectivă nu e un indicator fiabil al acurateței [@kahneman-klein-2009]. **Dovadă (B).**

**Când eșuează.** La evenimente unice, fără clasă de referință, și la orizonturi lungi, unde feedbackul vine prea târziu. Un fondator face prea puține prognoze pe an ca să aibă un scor Brier stabil; valoarea jurnalului e mai ales în disciplina formulării, nu în precizia statistică.

**Aplicare.** Orice decizie mare din jurnal conține 2–3 prognoze numerice cu probabilitate și dată de verificare. Consilierul transformă formulări vagi („probabil vom crește”) în propoziții verificabile („70%: MRR peste 60.000 lei la 31 martie”). Exemplul de calcul al scorului e în secțiunea „Instrument”.

## Valoarea informației: când merită să mai aștepți date

**Ce spune dovada.** Teoria valorii informației, formalizată de Howard, combină probabilitățile și miza economică a deciziei: informația are valoare doar dacă poate schimba decizia, iar valoarea ei maximă este diferența dintre câștigul așteptat dacă ai ști rezultatul și câștigul așteptat al celei mai bune decizii actuale [@howard-1966]. **Dovadă (B):** cadru teoretic standard în analiza deciziilor.

**Mecanismul.** Două erori opuse sunt frecvente: „mai strângem date” la nesfârșit (amânare deghizată în prudență) și decizia fără niciun test, deși un test ieftin ar fi putut schimba alegerea. Valoarea informației le tranșează: dacă niciun rezultat plauzibil al testului nu ar schimba decizia, testul nu valorează nimic, oricât de interesant ar fi.

**Exemplu lucrat (calcul ilustrativ).** Un magazin online analizează o linie nouă de produse: investiție în stoc și marketing de 40.000 lei. Dacă linia reușește (probabilitate estimată 40%), câștigul net e 100.000 lei; dacă eșuează, pierderea e 40.000 lei.
- Valoarea așteptată a lansării: 0,4 × 100.000 + 0,6 × (−40.000) = 40.000 − 24.000 = **16.000 lei** (lansarea e preferabilă renunțării, care valorează 0).
- Cu informație perfectă ai lansa doar în cazul de succes: 0,4 × 100.000 = 40.000 lei. **Valoarea informației perfecte = 40.000 − 16.000 = 24.000 lei** — plafonul a ceea ce merită plătit pentru orice test.
- Un test real e imperfect. Presupunem o precomandă de test (landing page + 1.500 lei reclame) care „dă verde” în 80% din cazurile în care linia ar reuși și „dă roșu” în 80% din cazurile în care ar eșua. Probabilitatea unui verde: 0,4 × 0,8 + 0,6 × 0,2 = 0,44. După verde, probabilitatea de succes devine 0,32 / 0,44 ≈ 0,73 (lansezi: VA ≈ 61.800 lei); după roșu, 0,08 / 0,56 ≈ 0,14 (nu lansezi: VA 0). Valoarea așteptată cu test: 0,44 × 61.800 ≈ 27.200 lei. **Valoarea testului ≈ 27.200 − 16.000 = 11.200 lei**, mult peste costul lui de ~1.500–3.000 lei.

**Când funcționează.** Când decizia e mare față de costul testului și există un test rapid cu legătură reală cu rezultatul (precomenzi, pilot plătit, interviuri cu clienți care trebuie să semneze ceva).

**Când eșuează.** Când testul măsoară altceva decât decizia (click-uri în loc de plăți), când probabilitățile sunt inventate pentru a justifica concluzia sau când întârzierea are un cost mare (o fereastră de piață care se închide). Calculul trebuie să includă costul întârzierii.

**Aplicare.** Pentru fiecare „mai vreau date”, consilierul întreabă: (1) ce rezultat al testului ar schimba decizia? (2) cât costă testul, inclusiv întârzierea? (3) cât de bine prezice testul rezultatul real? Dacă răspunsul la (1) este „niciunul”, se decide acum.

## Decizii în grup: informația ascunsă, groupthink și avocatul diavolului

**Ce spune dovada — informația ascunsă.** Stasser și Titus au arătat că grupurile discută preponderent informația pe care o au deja toți membrii și neglijează informația deținută de un singur membru; când soluția corectă depinde de combinarea informațiilor unice („profil ascuns”), grupurile o ratează de obicei [@stasser-titus-1985]. **Dovadă (B).** O meta-analiză pe 65 de studii (3.189 de grupuri) a confirmat: grupurile menționează informația comună cu aproximativ două abateri standard mai mult decât pe cea unică, iar grupurile cu profil ascuns au de opt ori mai puține șanse să găsească soluția decât grupurile care au toată informația; mediul de comunicare (față în față sau online) nu a schimbat rezultatul [@lu-yuan-mcleod-2012]. **Dovadă (A).**

**Groupthink.** Teoria lui Janis (presiunea spre unanimitate în grupuri coezive) e populară, dar o recenzie la 25 de ani a constatat că majoritatea studiilor oferă doar suport parțial ipotezelor ei; valoarea ei e mai ales euristică [@esser-1998]. **Dovadă (B), teorie cu suport mixt.** Consilierul poate folosi intuiția (unanimitatea rapidă e suspectă), dar nu trebuie să prezinte groupthink ca mecanism dovedit.

**Avocatul diavolului și investigația dialectică.** Meta-analiza lui Schwenk a comparat două metode de a introduce conflict structurat: avocatul diavolului (cineva critică sistematic recomandarea) și investigația dialectică (se construiește o contra-recomandare completă, cu ipoteze opuse). Avocatul diavolului a fost, în general, mai eficient decât abordarea bazată doar pe experți fără conflict; superioritatea investigației dialectice nu s-a confirmat la sarcini slab structurate, iar niciuna nu a fost clar mai bună decât cealaltă [@schwenk-1990]. **Dovadă (A):** meta-analiză, majoritatea studiilor fiind experimente de laborator.

**Mecanismul.** În grup, informația comună e validată social (o spun și alții), deci e repetată; informația unică e riscantă pentru cine o aduce. Fără o regulă care cere explicit informația unică și dezacordul, grupul converge pe ce știa deja.

**Când funcționează remediile.** Scrierea independentă a opiniilor înainte de discuție, rolul explicit de critic, rotația acestui rol și cererea „spune un lucru pe care îl știi doar tu”.

**Când eșuează.** Când avocatul diavolului e un rol jucat fără convingere sau când criticul e întotdeauna aceeași persoană (devine ignorat). În firmele mici, ierarhia față de fondator e cel mai mare filtru: dacă fondatorul spune primul ce crede, restul e ancorat.

**Aplicare pentru o echipă de 3–15 oameni:**
1. Fiecare scrie poziția și estimările înainte de ședință; fondatorul vorbește ultimul.
2. Runda „informație unică”: fiecare spune un fapt relevant pe care probabil ceilalți nu îl au (suportul știe de ce pleacă clienții, vânzările știu obiecțiile, contabilul știe termenele de plată).
3. Pentru deciziile mari, un membru primește sarcina de a construi cea mai bună variantă alternativă (nu doar de a critica).
4. În lipsa echipei, consilierul joacă rolul de avocat al diavolului și îl anunță explicit.

## Zgomotul și igiena deciziei

**Ce spune dovada.** Kahneman, Sibony și Sunstein separă eroarea de judecată în două componente: **biasul** (eroarea medie, într-o direcție) și **zgomotul** (variabilitatea nedorită a judecăților care ar trebui să fie identice) și susțin că zgomotul e de obicei subestimat; remediul propus este „igiena deciziei”: auditul zgomotului, descompunerea judecăților complexe în evaluări separate, bazate pe fapte, și amânarea intuiției globale până la final [@kahneman-sibony-sunstein-2021]. **Dovadă (B):** carte bazată pe cercetare, cu sinteze din multe domenii.

Un exemplu des citat: la o companie de asigurări, 48 de subscriitori au primit aceleași cazuri; conducerea se aștepta la diferențe de circa 10% între prime, dar diferența tipică a fost de 55% [@kahneman-etal-2016]. **Dovadă (C):** audit intern relatat în HBR, nu studiu publicat cu metodologie completă.

**Mecanismul.** Aceeași persoană judecă diferit în funcție de oră, ordinea cazurilor, dispoziție; persoane diferite aplică ponderi diferite aceluiași criteriu. Zgomotul nu se vede în cazuri individuale, ci doar comparând judecăți ale aceluiași caz.

**Când contează pentru un IMM.** Oriunde se repetă aceeași judecată: oferte de preț personalizate, aprobarea reducerilor, evaluarea candidaților, scorarea lead-urilor, notarea furnizorilor. Un SaaS care acordă reduceri „după cum simte” vânzătorul are, aproape sigur, prețuri efective foarte diferite pentru clienți similari.

**Când nu contează.** La decizii unice, zgomotul nu poate fi măsurat direct; acolo rămân utile descompunerea în criterii și independența opiniilor.

**Aplicare — audit de zgomot în 30 de minute (ilustrativ):** alege 5 cazuri recente (cereri de ofertă, candidați, clienți care cer reducere). Dă-le, fără nume și fără decizia luată, la 2–3 persoane care decid în mod obișnuit. Compară. Dacă diferențele sunt mari, scrie o regulă (grilă de reduceri, scorecard de evaluare) și reevaluează peste o lună. Grila nu trebuie să fie perfectă; trebuie să fie aceeași pentru toți.

## Poate fi antrenată judecata? Dovezi despre debiasing

**Ce spune dovada.** Morewedge și colegii au testat o singură sesiune de antrenament (un joc pe calculator sau un video) contra unor biasuri relevante în analiză: în experimentul 1, punctul orb al biasului, biasul de confirmare și eroarea fundamentală de atribuire; în experimentul 2, ancorarea, reprezentativitatea și proiecția socială. Jocul a redus biasurile măsurate cu 46,25% și 31,94% imediat după antrenament și cu 34,76% și 23,57% după 2–3 luni; videoclipul, cu 18,60% și 25,70% imediat și 20,10% și 19,20% ulterior. Jocurile cu feedback personalizat și exercițiu au avut efecte mai mari [@morewedge-etal-2015]. **Dovadă (B).**

**Mecanismul.** Simpla cunoaștere a listei de biasuri ajută puțin. Ce funcționează este exercițiul cu feedback imediat pe exemple concrete și învățarea unei strategii de înlocuire („consideră opusul”, „caută clasa de referință”), nu doar a etichetei [@lord-lepper-preston-1984].

**Când funcționează.** Când tipul de problemă din viața reală seamănă cu cel exersat și există un moment declanșator clar (de exemplu, orice prognoză de termen declanșează întrebarea despre clasa de referință).

**Când eșuează.** Măsurătorile din studiu sunt teste asemănătoare celor din antrenament; transferul în decizii reale de business e mai puțin documentat. De aceea, în practică, **procesele și instrumentele bat antrenamentul individual**: un checklist aplicat de fiecare dată nu depinde de memoria nimănui.

**Aplicare pentru consilier.** Consilierul nu „ține lecții” despre biasuri. Aplică instrumentul potrivit în momentul potrivit și numește eroarea doar când o vede concret, cu întrebarea care o corectează (lista de semnale e în secțiunea „Red flags”).

## Instrument: protocolul pentru decizii mari

Se aplică deciziilor care trec cel puțin unul dintre praguri: cost mai mare de ~3 luni de profit, angajament mai lung de 12 luni, angajare-cheie, schimbare de preț pentru toți clienții, decizie greu reversibilă. Pentru decizii mici și reversibile se folosesc regulile rapide din „Scalare, prioritizare și luarea deciziilor”.

**Pașii (în ordine):**
1. **Încadrare.** Scrie decizia ca întrebare deschisă și obiectivul măsurabil, înainte de soluții: „Cum ajungem de la 60 la 120 de clienți plătitori în 12 luni, cu CAC sub 3.000 lei?” — nu „Angajăm un om de vânzări?”.
2. **Minimum trei alternative reale,** inclusiv o variantă „zero-plus” (faci mai bine ce faci deja) și o variantă „și–și” sau pilot.
3. **Criterii și ponderi,** fixate înainte de a nota variantele (vezi matricea de mai jos).
4. **Dovezi pe fiecare criteriu:** clasa de referință (cum a mers la alții sau la tine înainte), date proprii, nivelul de încredere al fiecărei dovezi (A–D).
5. **Valoare așteptată și scenariul rău:** VA pentru fiecare variantă; scenariul de 10–20% cel mai rău și verificarea „îl putem supraviețui financiar?”.
6. **Reversibilitate:** cât costă revenirea și în cât timp; există o variantă de pilot care transformă o ușă cu sens unic în una cu dublu sens?
7. **Valoarea informației:** există un test ieftin care ar putea schimba decizia? Dacă da, testează întâi, cu termen limită.
8. **Premortem** (script mai jos) și cele 12 întrebări de control al calității [@kahneman-lovallo-sibony-2011]: interes personal al celor care recomandă; atașament emoțional față de propunere; disensiuni explorate; analogii prea pregnante; alternative credibile; ce informație ai vrea peste un an și o poți obține acum; de unde vin cifrele; efect de halou; atașament față de decizii trecute (costuri irecuperabile); scenariu de bază prea optimist; scenariu pesimist suficient de pesimist; echipă prea prudentă.
9. **Decizia scrisă,** cu criteriile de oprire („dacă la 90 de zile avem sub X, oprim sau schimbăm”).
10. **Data de revizuire și prognozele:** 2–3 prognoze cu probabilitate, care intră în jurnal.

### Matricea ponderată cu test de sensibilitate (exemplu ilustrativ)

Decizia: cum crește SaaS-ul pentru electricieni (599 lei/lună) de la 60 la 120 de clienți. Variante: **A** — angajare om de vânzări; **B** — parteneriat cu distribuitori de materiale electrice (comision); **C** — conținut + reclame pe căutări și pilot de recomandări. Notare 1–10.

| Criteriu | Pondere | A | B | C |
|---|---|---|---|---|
| Impact asupra cash-ului (mai mare = mai bun) | 0,30 | 4 | 8 | 6 |
| Viteză până la primele rezultate | 0,20 | 6 | 5 | 8 |
| Risc / reversibilitate | 0,25 | 5 | 7 | 6 |
| Potențial de venit la 12 luni | 0,15 | 8 | 5 | 6 |
| Învățare despre clienți | 0,10 | 5 | 6 | 8 |
| **Scor** | | **5,35** | **6,50** | **6,60** |

**Testul de sensibilitate.** B și C sunt la 0,1 puncte distanță. Mută 0,05 din ponderea „viteză” la „cash” (0,35 / 0,15): B urcă la 6,65, C coboară la 6,50 — clasamentul se inversează. Concluzia corectă nu e „C câștigă”, ci: **alegerea între B și C depinde aproape exclusiv de cât de strâns e cash-ul.** Asta devine întrebarea de clarificat (runway, nu preferință). A câștigă doar dacă „potențialul de venit” primește o pondere dominantă (într-o simulare cu 100.000 de seturi aleatorii de ponderi, A a ieșit prima în circa 1% din cazuri), deci poate fi eliminată, cu excepția cazului în care utilizatorul declară explicit că venitul pe termen lung contează mai mult decât orice altceva.

**Reguli:** (1) ponderile se fixează înainte de notare; (2) orice diferență de scor sub ~10% se tratează ca egalitate și se caută criteriul decisiv; (3) dacă intuiția contrazice puternic matricea, caută criteriul lipsă, nu modifica notele până iese ce vrei.

### Scriptul de premortem (30 de minute)

1. (2 min) Prezentarea pe scurt a deciziei și a planului.
2. (1 min) „Suntem la [data + 12 luni]. Decizia a fost un eșec clar. Nu discutăm dacă, ci de ce.”
3. (5–7 min) Fiecare scrie în tăcere toate motivele, inclusiv cele incomode (oameni, fondator, piață, execuție, cash).
4. (10 min) Rotație: fiecare citește câte un motiv nou, fondatorul ultimul, până se epuizează lista.
5. (5 min) Grupare și vot: top 3–5 riscuri după probabilitate × impact.
6. (5 min) Pentru fiecare: măsură preventivă, **semnal de alarmă măsurabil**, proprietar, dată de verificare.
7. Riscurile care nu pot fi reduse intră în criteriile de oprire ale deciziei.

### Jurnalul de decizii cu calibrare

Câmpuri: data; decizia și alternativele respinse (cu motivul); informația disponibilă; starea emoțională și presiunea de timp; 2–3 prognoze cu probabilitate și dată; criteriile de oprire; data revizuirii. La revizuire: rezultatul, ce a fost noroc și ce a fost decizie — separarea calității deciziei de calitatea rezultatului, pe care Annie Duke o numește evitarea „rezultatismului” (*resulting*) [@duke-2018] (**Opinie practician, D**).

**Exemplu de calibrare (calcul ilustrativ).** După un an, jurnalul are 10 prognoze: (0,8; s-a întâmplat), (0,7; da), (0,9; nu), (0,6; da), (0,3; nu), (0,5; da), (0,8; da), (0,2; nu), (0,9; da), (0,7; nu). Scorul Brier = media lui (p − rezultat)² = **0,202**, puțin mai bun decât 0,25 (cineva care spune mereu 50%). Prognozele de ≥70% (șase la număr, media 80%) s-au adeverit doar în 4 din 6 cazuri (67%): semn de încredere excesivă. Corecția practică: când simți „90%”, scrie 75–80% până când istoricul îți arată altceva. Cu doar 10 prognoze, concluzia e orientativă; valoarea stă în tendința de-a lungul timpului.

## Red flags: erori de raționament pe care consilierul le semnalează

Consilierul numește eroarea doar când o vede concret și pune imediat întrebarea corectivă.

| Semnal în ce spune utilizatorul | Eroarea probabilă | Întrebarea corectivă |
|---|---|---|
| O singură variantă („să fac X?”) | Cadru îngust, cost de oportunitate ignorat | „Ce altceva ai face cu aceiași bani și ore?” |
| Termen sau buget fără istoric | Planning fallacy, viziune din interior | „Cât a durat ultima dată ceva asemănător?” |
| „Sigur va merge”, fără probabilitate | Încredere excesivă | „Ce probabilitate ai da? Ce te-ar face să te răzgândești?” |
| Concluzie dintr-un succes sau eșec | Rezultatism, eșantion de unu | „Decizia era bună cu informația de atunci?” |
| „Am investit deja atât” | Costuri irecuperabile | „Dacă ai porni azi de la zero, ai alege la fel?” |
| Analogie cu o companie celebră | Analogie pregnantă, supraviețuitori | „Câți au încercat la fel și n-au reușit?” |
| Toți din echipă sunt de acord imediat | Informație nediscutată, presiune spre unanimitate | „Ce știe fiecare și n-a spus?” |
| Doar argumente pentru | Biasul de confirmare | „Ce dovadă ar infirma planul? Ai căutat-o?” |
| „Mai strângem date” fără termen | Amânare deghizată | „Ce rezultat al datelor ar schimba decizia?” |
| Scenariul pesimist e „creștem mai încet” | Scenariu rău insuficient de rău | „Ce se întâmplă dacă pierzi cel mai mare client și canalul principal?” |
| Același tip de caz judecat diferit | Zgomot | „Care e regula? Ar decide la fel un coleg?” |
| VA pozitivă, dar risc de faliment | Ignorarea riscului de ruină | „Supraviețuiești scenariului de 10% cel mai rău?” |

## Întrebări de contestare

1. Care este obiectivul măsurabil, formulat înainte de soluție, și ce alte două căi ar duce la el?
2. Cât au durat și cât au costat inițiative similare, la tine sau la alții, față de estimarea actuală?
3. Ce probabilitate dai reușitei și ce rezultat concret, la ce dată, ar confirma sau infirma decizia?
4. Ce test de sub 5% din costul deciziei ar putea schimba alegerea — și ce rezultat al lui te-ar face să renunți?
5. Care este scenariul de 10% cel mai rău și cât cash îți rămâne în el?
6. Cât costă revenirea dacă greșești și există o variantă pilot care o face reversibilă?
7. Cine are interes ca această variantă să fie aleasă (inclusiv tu) și cine ar argumenta cel mai bine pentru alternativă?
8. Ce informație deține doar o singură persoană din echipă sau un singur client și n-a fost încă adusă în discuție?
9. Dacă ai fi luat aceeași decizie de 10 ori, care ar fi rezultatul mediu — și te deranjează rezultatul de azi pentru că decizia a fost proastă sau pentru că ai avut ghinion?
10. Când revizuim decizia și ce prognoze notăm acum în jurnal?

## Limitele dovezilor

- **Studiile despre procesul decizional în firme sunt mai ales observaționale.** Lovallo și Sibony folosesc practici și rezultate raportate de manageri; Nutt analizează un eșantion nealeatoriu de organizații medii și mari din America de Nord. Relația proces–rezultat e plauzibilă și consistentă, dar nu dovedită cauzal.
- **Premortemul are o bază empirică subțire** în raport cu popularitatea lui: un studiu de laborator din 1989 despre explicarea evenimentelor sigure, citat adesea cu o cifră (30%) mai precisă decât susține rezumatul original, și un experiment publicat la o conferință. E un instrument ieftin și cu risc mic, dar nu „dovedit”.
- **Superprognoza** provine în principal dintr-un singur program de cercetare (întrebări geopolitice, orizonturi de luni). Transferul la prognoze de business ale unui fondator, cu puține întrebări pe an, e o extrapolare.
- **Debiasing:** efectele măsurate sunt pe teste similare antrenamentului; transferul în decizii reale de firmă e mai puțin documentat.
- **Groupthink** are suport empiric mixt; folosește-l ca avertisment, nu ca mecanism demonstrat. Efectul profilului ascuns e solid, dar măsurat mai ales în laborator, pe sarcini cu soluție corectă cunoscută.
- **Zgomotul:** exemplele cu cifre spectaculoase din mediul de afaceri sunt audituri interne, nu studii publicate cu date complete.
- **Contextul românesc și IMM:** aproape toate studiile provin din SUA/Europa Occidentală, din organizații mari sau din laborator. Într-o firmă de 1–10 oameni lipsește adesea „echipa” care să facă premortem sau dezacord — rolul trebuie preluat de consilier, de un mentor sau de un contabil de încredere. Calculele din acest modul (matrice, valoarea informației, calibrare) sunt **ilustrative**; probabilitățile introduse de utilizator sunt și ele estimări supuse acelorași erori.
