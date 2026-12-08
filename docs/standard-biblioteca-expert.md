# Standardul bibliotecii expert (nivelul 2)

Biblioteca are două straturi:

- **Fundamente** (`knowledge/<specialist>/*.md`, 18 documente) — playbook-uri practice. **Nu se modifică.**
- **Expert** (`knowledge/expert/*.md`) — module aprofundate, bazate pe cercetare, cu surse originale și niveluri de încredere. Completează fundamentele, nu le repetă.

Prioritatea este **calitatea, aplicabilitatea și profunzimea**, nu volumul.

## 1. Regula de aur: nimic inventat

- Fiecare cifră, rezultat de studiu sau exemplu de companie trebuie să provină dintr-o sursă reală pe care ai **verificat-o** (WebSearch / pagina editorului / DOI / Google Scholar / pagina HBR, MIT SMR, McKinsey etc.).
- Dacă nu poți verifica o cifră: **nu o scrie**. Descrie efectul calitativ („efect mare”, „aproximativ dublu”) doar dacă și asta e verificat. Mai bine fără cifră decât cu o cifră greșită.
- Nu atribui unui autor o idee pe care n-a formulat-o. Nu „rotunji” rezultate în sus.
- Exemplele ilustrative inventate (ex. „un SaaS la 599 lei/lună”) sunt permise doar dacă sunt marcate clar ca **exemplu ilustrativ / calcul ipotetic**, nu ca fapt.
- Fapte legislative/fiscale din România: evită-le; dacă sunt indispensabile, marchează „(de verificat la data aplicării)”.

## 2. Nivelurile de încredere (folosite peste tot)

| Nivel | Ce înseamnă | Exemple de surse |
|---|---|---|
| **A** — dovadă solidă | meta-analize, efecte replicate în mai multe studii independente, experimente de teren mari, date publice auditate | meta-analiză în *Psychological Bulletin*; efect replicat (ancorarea) |
| **B** — dovadă moderată | un studiu peer-reviewed sau un experiment de teren bine documentat, încă nereplicat independent; analize mari de date publicate în jurnale | un articol în *Journal of Marketing*, *Management Science*, *QJE* |
| **C** — cercetare din industrie | rapoarte de consultanță/vendori (McKinsey, BCG, Bain, Gartner, Forrester, CEB), sondaje; metodologie parțial opacă, posibil conflict de interes | „Gartner: grupul de cumpărare B2B are 6–10 persoane” |
| **D** — experiență practică / opinie | cărți de practicieni, studii de caz unice, eseuri, anecdote ale fondatorilor, reguli empirice (ex. LTV/CAC > 3) | *Never Split the Difference*, blogul unui VC |

Statut suplimentar al sursei: `ok`, `contestat` (replicări eșuate sau rezultate mixte — spune explicit), `retras` (articol retras — se citează doar ca avertisment).

Articolele HBR / MIT SMR: nivelul depinde de ce raportează. Un articol HBR care rezumă un studiu peer-reviewed → nivelul studiului. Un eseu de opinie în HBR → D.

## 3. Cum citezi în text

- Marker de citare imediat după afirmație: `[@cheie]`, ex. `... de aproximativ două ori mai mare [@kahneman-knetsch-thaler-1990].` Mai multe surse: `[@a] [@b]`.
- Cheia: `numefamilie-an` (un autor), `nume1-nume2-an` (doi autori), `nume1-etal-an` (trei sau mai mulți). Doar litere mici ASCII, cifre și cratimă (fără diacritice). Sufix `a`/`b` dacă același autor are două lucrări în același an. Organizații: `mckinsey-2023-pricing`, `gartner-2019-b2b-buying`.
- Fiecare afirmație importantă are și o etichetă de tip de dovadă în text, de ex.: **Dovadă (A):**, **Dovadă (C):**, **Opinie practician (D):**, **Ipoteză:**. Cititorul trebuie să vadă imediat ce e dovedit și ce e părere.
- Fiecare cheie folosită trebuie să existe în fișierul de surse al modulului (vezi §5). Validatorul respinge citări fără sursă.

## 4. Structura unui modul

Fișier: `knowledge/expert/<NN>-<slug>.md` (ex. `09-negotiation-science.md`). Un modul poate avea 1–2 fișiere (`09-negotiation-science.md`, `09b-negotiation-scenarii.md`) dacă e necesar; fiecare fișier are frontmatter propriu.

```markdown
---
title: Știința negocierii — de la BATNA la scenarii complexe
specialist: psychology
domains: [psychology, sales]
category: negotiation-science
layer: expert
tags: [negociere, batna, ancorare, concesii, teoria-jocurilor]
---

# Știința negocierii

> **Când folosești modulul:** … (2–3 rânduri)
> **Legătură cu fundamentele:** extinde „Negocierea în vânzări B2B” (BATNA, ancorare, concesii — explicate acolo pe scurt).

## <Concept / mecanism 1>
Pentru fiecare idee importantă, în această ordine (ca text fluent sau subtitluri ###):
- **Ce spune dovada** — rezultatul, cu sursa și nivelul.
- **Mecanismul** — de ce funcționează (cauza, nu doar corelația).
- **Când funcționează** — condiții, tip de piață/client, B2B vs B2C.
- **Când eșuează** — contraindicații, rezultate contrare, replicări eșuate.
- **Exemplu real** — companie/studiu, cu rezultat măsurabil doar dacă e verificat.
- **Aplicare** — ce faci concret luni dimineață.

## <… alte secțiuni de conținut …>

## Instrument: <framework / procedură / matrice / model de calcul / scenariu>
Pași numerotați, criterii, praguri, formule. Un **exemplu lucrat** cu cifre (marcat ilustrativ) într-o afacere din România (lei/EUR).

## Întrebări de contestare
5–10 întrebări pe care consilierul trebuie să le pună utilizatorului înainte de a recomanda ceva în acest domeniu (ipoteze de verificat, erori tipice de raționament, costul de oportunitate, alternative).

## Limitele dovezilor
Ce nu știm, unde cercetarea e slabă, ce e contestat, unde contextul românesc/IMM poate diferi de studiile (de obicei din SUA, companii mari).
```

Reguli de formă:
- Limba română, cu diacritice. Termenii consacrați rămân în engleză când e uzual (BATNA, CAC, churn), explicați la prima folosire.
- Secțiuni H2 de 300–900 de cuvinte (fiecare devine 1–2 fragmente RAG și trebuie să aibă sens **citită separat**: repetă contextul minim, nu scrie „după cum am văzut mai sus”).
- Nu repeta ce e deja în fundamente; trimite la documentul de bază și du subiectul mai departe (mecanism, dovezi, condiții, instrumente avansate).
- Lungime orientativă: 3.500–6.000 de cuvinte pe modul. Mai scurt și dens e mai bine decât lung și generic.
- Fără umplutură, fără citate motivaționale, fără liste de 20 de „sfaturi”.

## 5. Fișierul de surse

`knowledge/sources/<NN>-<slug>.json` — un array JSON. Fiecare sursă citată în modul apare o singură dată:

```json
[
  {
    "key": "kahneman-tversky-1979",
    "authors": "Daniel Kahneman, Amos Tversky",
    "year": 1979,
    "title": "Prospect Theory: An Analysis of Decision under Risk",
    "venue": "Econometrica, 47(2), 263–291",
    "kind": "academic-theory",
    "evidence": "A",
    "status": "ok",
    "url": "https://doi.org/10.2307/1914185",
    "doi": "10.2307/1914185",
    "finding": "Pierderile cântăresc mai mult decât câștigurile echivalente; decidenții evaluează rezultatele față de un punct de referință.",
    "caveats": "Coeficientul de aversiune la pierdere variază mult între studii și contexte.",
    "verified": true,
    "verification_url": "https://www.jstor.org/stable/1914185"
  }
]
```

- `kind`: `meta-analysis` | `experiment` | `field-experiment` | `observational` | `academic-theory` | `book-research` (carte bazată pe cercetare proprie) | `industry-report` | `practitioner` | `case-study` | `dataset`.
- `evidence`: `A` | `B` | `C` | `D` (vezi §2). `status`: `ok` | `contestat` | `retras`.
- `finding`: ce susține sursa, în română, 1–2 fraze — exact ce ai folosit din ea.
- `caveats`: limite, critici, replicări (gol dacă nu e cazul).
- `verified`: `true` doar dacă ai confirmat existența sursei (autori, an, titlu, publicație) și rezultatul citat. `verification_url`: pagina pe care ai confirmat-o efectiv.
- Surse neverificabile: nu le include și nu le cita.
- `url`/`doi`: preferă DOI sau pagina oficială; `null` dacă nu există.

## 6. Validare

`npm run check:kb` verifică: frontmatter complet, citări care au sursă, surse fără câmpuri obligatorii, chei duplicate cu metadate diferite, paragrafe aproape identice cu fundamentele (duplicare).
