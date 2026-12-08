// Motorul de decizie: calcule deterministe pentru compararea alternativelor.
// Funcții pure (testabile), folosite de uneltele din tools.ts.
import { z } from "zod/v4";

const round = (n: number, d = 2) => (Number.isFinite(n) ? Math.round(n * 10 ** d) / 10 ** d : null);

// ---------------------------------------------------------------------------
// 1. Matrice de decizie ponderată, cu test de sensibilitate
// ---------------------------------------------------------------------------

export const DecisionMatrixInput = z.strictObject({
  criterii: z
    .array(
      z.strictObject({
        nume: z.string().describe("Criteriul, ex. 'profit la 12 luni', 'risc', 'timp până la primul leu'"),
        pondere: z.number().positive().describe("Importanța relativă (orice scară, ex. 1–10); se normalizează automat"),
      }),
    )
    .min(2)
    .max(10)
    .describe("Criteriile de decizie. Scorurile se dau astfel încât MAI MARE = MAI BINE (la risc/cost: scor mare = risc/cost mic)."),
  optiuni: z
    .array(
      z.strictObject({
        nume: z.string(),
        scoruri: z.array(z.number().min(0).max(10)).describe("Câte un scor 0–10 pentru fiecare criteriu, în ordinea criteriilor"),
      }),
    )
    .min(2)
    .max(8)
    .describe("Alternativele comparate, inclusiv varianta 'status quo / nu fac nimic' când e relevantă"),
});

export function decisionMatrix(i: z.infer<typeof DecisionMatrixInput>) {
  const n = i.criterii.length;
  for (const o of i.optiuni) {
    if (o.scoruri.length !== n) throw new Error(`Opțiunea „${o.nume}” are ${o.scoruri.length} scoruri, dar sunt ${n} criterii.`);
  }
  const score = (weights: number[]) => {
    const total = weights.reduce((a, b) => a + b, 0) || 1;
    return i.optiuni.map((o) => o.scoruri.reduce((acc, s, k) => acc + s * (weights[k] / total), 0));
  };
  const base = i.criterii.map((c) => c.pondere);
  const scores = score(base);
  const order = scores.map((s, k) => ({ k, s })).sort((a, b) => b.s - a.s);
  const winner = order[0].k;

  // Ce schimbare de pondere ar răsturna câștigătorul? (pondere ×0, ×0.5, ×1.5, ×2)
  const sensitivity: { criteriu: string; schimbare: string; noul_castigator: string }[] = [];
  for (let c = 0; c < n; c++) {
    for (const f of [0, 0.5, 1.5, 2]) {
      const w = base.map((x, k) => (k === c ? x * f : x));
      const s = score(w);
      const best = s.indexOf(Math.max(...s));
      if (best !== winner) {
        sensitivity.push({ criteriu: i.criterii[c].nume, schimbare: f === 0 ? "ignorat" : `pondere ×${f}`, noul_castigator: i.optiuni[best].nume });
        break;
      }
    }
  }

  // Dominanță: o opțiune e cel puțin la fel de bună pe toate criteriile și mai bună pe unul.
  const dominate: string[] = [];
  i.optiuni.forEach((a, x) =>
    i.optiuni.forEach((b, y) => {
      if (x === y) return;
      const ge = a.scoruri.every((s, k) => s >= b.scoruri[k]);
      const gt = a.scoruri.some((s, k) => s > b.scoruri[k]);
      if (ge && gt) dominate.push(`„${a.nume}” domină „${b.nume}” (e cel puțin la fel de bună pe toate criteriile)`);
    }),
  );

  const margin = order.length > 1 ? order[0].s - order[1].s : 0;
  return {
    clasament: order.map(({ k, s }, pos) => ({ loc: pos + 1, optiune: i.optiuni[k].nume, scor_ponderat_din_10: round(s) })),
    diferenta_intre_primele_doua: round(margin),
    robustete:
      sensitivity.length === 0
        ? "Robustă: niciun criteriu, ignorat sau cu pondere înjumătățită/dublată, nu schimbă câștigătorul."
        : "Fragilă: câștigătorul depinde de ponderile de mai jos. Discută-le explicit înainte de decizie.",
    schimbari_care_rastoarna_decizia: sensitivity,
    dominante: dominate,
    avertisment:
      margin < 0.5
        ? "Diferența dintre primele două opțiuni e sub 0,5 puncte: practic egalitate. Decide după informația care lipsește (un test ieftin), nu după matrice."
        : "Scorurile sunt judecăți. Matricea arată consecințele lor, nu le face obiective.",
  };
}

// ---------------------------------------------------------------------------
// 2. Valoarea așteptată pe scenarii, cu riscul de pierdere
// ---------------------------------------------------------------------------

export const ExpectedValueInput = z.strictObject({
  optiuni: z
    .array(
      z.strictObject({
        nume: z.string(),
        scenarii: z
          .array(
            z.strictObject({
              nume: z.string().describe("ex. 'pesimist', 'realist', 'optimist'"),
              probabilitate_pct: z.number().min(0).max(100),
              rezultat_net: z.number().describe("Câștigul (+) sau pierderea (−) NETĂ pe orizontul ales, după investiție"),
            }),
          )
          .min(2)
          .max(8),
      }),
    )
    .min(1)
    .max(6),
  capital_disponibil: z.number().positive().optional().describe("Banii pe care îi poate pierde afacerea/fondatorul fără să iasă din joc"),
  orizont: z.string().optional().describe("ex. '12 luni'"),
});

export function expectedValue(i: z.infer<typeof ExpectedValueInput>) {
  const rezultate = i.optiuni.map((o) => {
    const sum = o.scenarii.reduce((a, s) => a + s.probabilitate_pct, 0);
    if (sum <= 0) throw new Error(`Probabilitățile pentru „${o.nume}” însumează 0.`);
    const p = o.scenarii.map((s) => s.probabilitate_pct / sum);
    const ev = o.scenarii.reduce((a, s, k) => a + p[k] * s.rezultat_net, 0);
    const variance = o.scenarii.reduce((a, s, k) => a + p[k] * (s.rezultat_net - ev) ** 2, 0);
    const worst = Math.min(...o.scenarii.map((s) => s.rezultat_net));
    const best = Math.max(...o.scenarii.map((s) => s.rezultat_net));
    const pLoss = o.scenarii.reduce((a, s, k) => a + (s.rezultat_net < 0 ? p[k] : 0), 0);
    const ruin = i.capital_disponibil !== undefined && worst < 0 ? -worst / i.capital_disponibil : null;
    return {
      optiune: o.nume,
      valoare_asteptata: round(ev),
      deviatie_standard: round(Math.sqrt(variance)),
      cel_mai_rau_caz: round(worst),
      cel_mai_bun_caz: round(best),
      probabilitate_pierdere_pct: round(pLoss * 100, 1),
      pierdere_maxima_din_capital_pct: ruin === null ? null : round(ruin * 100, 1),
      ...(Math.abs(sum - 100) > 0.5 ? { nota: `Probabilitățile însumau ${round(sum, 1)}%; au fost normalizate la 100%.` } : {}),
    };
  });
  const sorted = [...rezultate].sort((a, b) => (b.valoare_asteptata ?? 0) - (a.valoare_asteptata ?? 0));
  const alerte: string[] = [];
  for (const r of rezultate) {
    if (r.pierdere_maxima_din_capital_pct !== null && r.pierdere_maxima_din_capital_pct >= 50) {
      alerte.push(`„${r.optiune}”: cel mai rău caz consumă ${r.pierdere_maxima_din_capital_pct}% din capitalul disponibil — risc de a ieși din joc, indiferent de valoarea așteptată.`);
    }
  }
  return {
    orizont: i.orizont ?? null,
    optiuni: sorted,
    alerte_risc_de_ruina: alerte,
    interpretare:
      "Valoarea așteptată ajută doar dacă pariul se poate repeta sau pierderea maximă e suportabilă. Probabilitățile sunt estimări: verifică dacă decizia se schimbă când le muți cu ±10–20 de puncte.",
  };
}

// ---------------------------------------------------------------------------
// 3. Impactul unei schimbări de preț asupra volumului necesar
// ---------------------------------------------------------------------------

export const PriceChangeInput = z.strictObject({
  pret_actual: z.number().positive().describe("Prețul actual pe unitate/client (fără TVA)"),
  cost_variabil_unitar: z.number().min(0).describe("Costul variabil pe unitate/client"),
  schimbare_pret_pct: z.number().min(-90).max(500).describe("Schimbarea de preț în %, ex. -10 pentru reducere, 15 pentru scumpire"),
  volum_actual: z.number().positive().optional().describe("Unități/clienți pe perioadă (opțional, pentru cifre absolute)"),
});

export function priceChange(i: z.infer<typeof PriceChangeInput>) {
  const cm = (i.pret_actual - i.cost_variabil_unitar) / i.pret_actual;
  if (cm <= 0) throw new Error("Prețul actual nu acoperă costul variabil.");
  const dp = i.schimbare_pret_pct / 100;
  if (cm + dp <= 0) {
    return { eroare: "După schimbare, prețul nu mai acoperă costul variabil: orice volum pierde bani." };
  }
  // Volumul care păstrează aceeași contribuție totală: ΔV = −ΔP / (CM + ΔP)
  const dvBreakEven = -dp / (cm + dp);
  const newPrice = i.pret_actual * (1 + dp);
  const unitContribution = i.pret_actual - i.cost_variabil_unitar;
  const newUnitContribution = newPrice - i.cost_variabil_unitar;
  const out: Record<string, unknown> = {
    marja_contributie_actuala_pct: round(cm * 100, 1),
    pret_nou: round(newPrice),
    contributie_unitara: { inainte: round(unitContribution), dupa: round(newUnitContribution) },
    schimbare_volum_break_even_pct: round(dvBreakEven * 100, 1),
    interpretare:
      dp < 0
        ? `O reducere de ${Math.abs(i.schimbare_pret_pct)}% cere cu ${round(dvBreakEven * 100, 1)}% mai mult volum doar ca să rămâi la aceeași contribuție. Întreabă: e realist acest volum suplimentar și nu va răspunde concurența?`
        : `La o scumpire de ${i.schimbare_pret_pct}%, poți pierde până la ${round(-dvBreakEven * 100, 1)}% din volum și tot rămâi la aceeași contribuție.`,
  };
  if (i.volum_actual) {
    const contribBefore = unitContribution * i.volum_actual;
    out.volum_necesar_break_even = Math.ceil(i.volum_actual * (1 + dvBreakEven));
    out.contributie_totala_actuala = round(contribBefore);
    out.scenarii_volum = [-30, -20, -10, 0, 10, 20, 30, 50].map((v) => ({
      schimbare_volum_pct: v,
      contributie_totala: round(newUnitContribution * i.volum_actual! * (1 + v / 100)),
      fata_de_acum: round(newUnitContribution * i.volum_actual! * (1 + v / 100) - contribBefore),
    }));
  }
  return out;
}

// ---------------------------------------------------------------------------
// 4. Dimensiunea pieței, calculată de jos în sus (TAM / SAM / SOM)
// ---------------------------------------------------------------------------

export const MarketSizeInput = z.strictObject({
  segmente: z
    .array(
      z.strictObject({
        nume: z.string(),
        numar_clienti_potentiali: z.number().positive().describe("Câte firme/persoane există în segment (sursă: ONRC, INS, liste etc.)"),
        venit_anual_per_client: z.number().positive().describe("Cât ar plăti un client pe an (ACV / coș anual), fără TVA"),
        pct_adresabil: z.number().min(0).max(100).describe("Ce % poți servi realist (geografie, canal, potrivire produs) → SAM"),
        pct_castigabil: z.number().min(0).max(100).describe("Ce % din SAM poți câștiga în orizontul ales → SOM"),
      }),
    )
    .min(1)
    .max(10),
  venit_tinta_anual: z.number().positive().optional().describe("Venitul anual pe care vrei să-l atingi, pentru comparație"),
});

export function marketSize(i: z.infer<typeof MarketSizeInput>) {
  let tam = 0;
  let sam = 0;
  let som = 0;
  let clientsSom = 0;
  const segmente = i.segmente.map((s) => {
    const t = s.numar_clienti_potentiali * s.venit_anual_per_client;
    const a = t * (s.pct_adresabil / 100);
    const o = a * (s.pct_castigabil / 100);
    const c = s.numar_clienti_potentiali * (s.pct_adresabil / 100) * (s.pct_castigabil / 100);
    tam += t;
    sam += a;
    som += o;
    clientsSom += c;
    return { segment: s.nume, tam: round(t, 0), sam: round(a, 0), som: round(o, 0), clienti_som: Math.round(c) };
  });
  const out: Record<string, unknown> = {
    segmente,
    total: { tam: round(tam, 0), sam: round(sam, 0), som: round(som, 0), clienti_som: Math.round(clientsSom) },
  };
  if (i.venit_tinta_anual) {
    out.tinta = {
      venit_tinta_anual: i.venit_tinta_anual,
      pct_din_sam_necesar: round((i.venit_tinta_anual / sam) * 100, 1),
      acoperit_de_som: i.venit_tinta_anual <= som,
      interpretare:
        i.venit_tinta_anual > som
          ? "Ținta depășește SOM-ul estimat: ori piața e prea mică pentru obiectiv, ori ipotezele de cotă sunt prea prudente. Verifică ambele înainte de a merge mai departe."
          : "Ținta intră în SOM-ul estimat. Verifică dacă procentul de câștig e susținut de date (rate de conversie reale), nu doar de optimism.",
    };
  }
  return out;
}
