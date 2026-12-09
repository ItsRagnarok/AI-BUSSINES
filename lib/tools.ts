import type Anthropic from "@anthropic-ai/sdk";
import { z } from "zod/v4";
import {
  DecisionMatrixInput,
  ExpectedValueInput,
  MarketSizeInput,
  PriceChangeInput,
  decisionMatrix,
  expectedValue,
  marketSize,
  priceChange,
} from "./decision-tools";
import { formatLibrary, searchLibrary } from "./retrieval";
import { SPECIALIST_IDS } from "./specialists";
import { saveMemory } from "./memory-save";

// Unelte pe care Claude le poate apela. Calculele sunt făcute de cod,
// determinist, ca să nu existe greșeli de aritmetică în sfaturile financiare.

const round = (n: number, d = 2) => (Number.isFinite(n) ? Math.round(n * 10 ** d) / 10 ** d : null);

const SaasInput = z.strictObject({
  pret_lunar: z.number().positive().describe("Prețul abonamentului pe lună (fără TVA), în lei sau euro"),
  marja_bruta_pct: z.number().min(0).max(100).describe("Marja brută în % (după costuri de servire: hosting, suport, comisioane)"),
  churn_lunar_pct: z.number().positive().max(100).describe("Rata lunară de pierdere a clienților, în %"),
  cac: z.number().min(0).describe("Costul de achiziție al unui client (vânzări + marketing)"),
});

const BreakEvenInput = z.strictObject({
  costuri_fixe_lunare: z.number().min(0).describe("Costuri fixe pe lună"),
  pret_unitar: z.number().positive().describe("Prețul de vânzare pe unitate/client/lună (fără TVA)"),
  cost_variabil_unitar: z.number().min(0).describe("Costul variabil pe unitate/client/lună"),
});

const EcomInput = z.strictObject({
  pret_cu_tva: z.number().positive().describe("Prețul plătit de client, cu TVA"),
  tva_pct: z.number().min(0).max(100).describe("Cota de TVA în % (0 dacă firma nu e plătitoare)"),
  cogs: z.number().min(0).describe("Costul produsului (achiziție/producție) pe bucată, fără TVA"),
  transport: z.number().min(0).describe("Cost transport + ambalare suportat de firmă pe comandă"),
  comision_pct: z.number().min(0).max(100).describe("Comisioane procent din prețul cu TVA (marketplace, procesator plăți)"),
  rata_retur_pct: z.number().min(0).max(100).describe("Procentul comenzilor returnate"),
  cost_retur: z.number().min(0).describe("Costul unui retur (transport, produs nevandabil etc.)"),
  cost_reclama_per_comanda: z.number().min(0).describe("CPA: costul de reclamă pe comandă (0 dacă nu știi încă)"),
});

const FunnelInput = z.strictObject({
  tinta: z.number().positive().describe("Numărul de clienți doriți la finalul funnel-ului"),
  etape: z
    .array(
      z.strictObject({
        nume: z.string().describe("Numele etapei, ex: 'răspuns la mesaj'"),
        rata_pct: z.number().positive().max(100).describe("Rata de conversie din etapa anterioară în aceasta, în %"),
      }),
    )
    .describe("Etapele în ordine, de la primul contact până la client plătitor"),
  etapa_initiala: z.string().describe("Numele etapei de start, ex: 'prospecți contactați'"),
});

const MemoryInput = z.strictObject({
  tip: z.enum(["profil", "decizie", "experiment", "lectie", "obiectiv", "fapt"]),
  titlu: z.string().describe("Titlu scurt"),
  continut: z.string().describe("Conținutul factual: ce, de ce, cifre, rezultat"),
  in_asteptare: z.boolean().describe("true doar pentru o decizie sau un experiment încă deschis, care trebuie urmărit. Faptele, lecțiile și profilul nu sunt niciodată în așteptare."),
  predictie: z.string().optional().describe("Jurnal de decizii: ce rezultat măsurabil aștepți (ex. '8 clienți noi în 60 de zile')"),
  incredere_pct: z.number().min(0).max(100).optional().describe("Cât de sigur e utilizatorul/consilierul că predicția se va adeveri, în %"),
  data_revizuire: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .describe("Data (AAAA-LL-ZZ) la care se verifică rezultatul sau se ia decizia amânată"),
  general: z
    .boolean()
    .optional()
    .describe("true dacă informația e despre utilizator în general (competențe, obiective personale), nu despre afacerea conversației. Implicit: aparține afacerii conversației, dacă există una."),
});

const SearchInput = z.strictObject({
  interogare: z.string().describe("Ce cauți, în română, cuvinte cheie"),
  expert: z.enum([...SPECIALIST_IDS, "toti"]).describe("Filtrează pe domeniul unui expert sau 'toti'"),
});

function schema(s: z.ZodType): Anthropic.Beta.BetaTool.InputSchema {
  const { $schema: _ignored, ...rest } = z.toJSONSchema(s) as Record<string, unknown>;
  return rest as Anthropic.Beta.BetaTool.InputSchema;
}

// Contextul rundei curente: afacerea conversației (null = general).
export interface ToolContext {
  businessId: string | null;
  // Spațiu de test: totul se salvează în spațiul lui, nimic „general”.
  strict?: boolean;
}

interface ToolDef {
  tool: Anthropic.Beta.BetaTool;
  input: z.ZodType;
  run: (input: never, ctx: ToolContext) => Promise<string>;
}

const defs: ToolDef[] = [
  {
    tool: {
      name: "calcul_saas_unit_economics",
      description:
        "Calculează unit economics pentru un abonament (SaaS/servicii recurente): durata medie de viață, LTV, raport LTV/CAC, luni de recuperare a CAC. Folosește-l pentru orice întrebare despre rentabilitatea unui abonament.",
      input_schema: schema(SaasInput),
    },
    input: SaasInput,
    run: async (i: z.infer<typeof SaasInput>) => {
      const profitLunar = i.pret_lunar * (i.marja_bruta_pct / 100);
      const viataLuni = 100 / i.churn_lunar_pct;
      const ltv = profitLunar * viataLuni;
      return JSON.stringify({
        profit_brut_lunar_per_client: round(profitLunar),
        durata_medie_viata_luni: round(viataLuni, 1),
        ltv_profit_brut: round(ltv),
        ltv_cac: i.cac > 0 ? round(ltv / i.cac, 2) : "CAC = 0",
        luni_recuperare_cac: i.cac > 0 ? round(i.cac / profitLunar, 1) : 0,
        interpretare_orientativa: "LTV/CAC ≥ 3 și recuperare CAC < 12 luni sunt considerate sănătoase pentru SaaS B2B (orientativ).",
      });
    },
  },
  {
    tool: {
      name: "calcul_break_even",
      description: "Calculează pragul de rentabilitate: câte unități/clienți pe lună acoperă costurile fixe.",
      input_schema: schema(BreakEvenInput),
    },
    input: BreakEvenInput,
    run: async (i: z.infer<typeof BreakEvenInput>) => {
      const contributie = i.pret_unitar - i.cost_variabil_unitar;
      if (contributie <= 0) {
        return JSON.stringify({ eroare: "Prețul nu acoperă costul variabil: fiecare vânzare pierde bani. Nu există prag de rentabilitate." });
      }
      const unitati = i.costuri_fixe_lunare / contributie;
      return JSON.stringify({
        contributie_unitara: round(contributie),
        marja_contributie_pct: round((contributie / i.pret_unitar) * 100, 1),
        unitati_break_even: Math.ceil(unitati),
        venit_break_even: round(Math.ceil(unitati) * i.pret_unitar),
      });
    },
  },
  {
    tool: {
      name: "calcul_ecommerce_comanda",
      description:
        "Calculează profitul pe comandă în e-commerce după TVA, COGS, transport, comisioane, retururi și reclame, plus ROAS-ul și CPA-ul de break-even.",
      input_schema: schema(EcomInput),
    },
    input: EcomInput,
    run: async (i: z.infer<typeof EcomInput>) => {
      const pretFaraTva = i.pret_cu_tva / (1 + i.tva_pct / 100);
      const comision = i.pret_cu_tva * (i.comision_pct / 100);
      const costRetururi = (i.rata_retur_pct / 100) * i.cost_retur;
      const contributieInainteReclame = pretFaraTva - i.cogs - i.transport - comision - costRetururi;
      const profit = contributieInainteReclame - i.cost_reclama_per_comanda;
      return JSON.stringify({
        pret_fara_tva: round(pretFaraTva),
        comisioane: round(comision),
        cost_retururi_mediat: round(costRetururi),
        contributie_inainte_de_reclame: round(contributieInainteReclame),
        marja_contributie_pct: round((contributieInainteReclame / pretFaraTva) * 100, 1),
        cpa_break_even: round(contributieInainteReclame),
        roas_break_even: contributieInainteReclame > 0 ? round(i.pret_cu_tva / contributieInainteReclame, 2) : "nerentabil chiar fără reclame",
        profit_net_pe_comanda_dupa_reclame: round(profit),
      });
    },
  },
  {
    tool: {
      name: "calcul_funnel_invers",
      description:
        "Pornind de la ținta de clienți și ratele de conversie pe etape, calculează invers câte intrări trebuie în fiecare etapă (ex: câți prospecți trebuie contactați pentru 20 de clienți).",
      input_schema: schema(FunnelInput),
    },
    input: FunnelInput,
    run: async (i: z.infer<typeof FunnelInput>) => {
      const rezultat: { etapa: string; necesar: number }[] = [];
      let necesar = i.tinta;
      for (let k = i.etape.length - 1; k >= 0; k--) {
        rezultat.unshift({ etapa: i.etape[k].nume, necesar: Math.ceil(necesar) });
        necesar = necesar / (i.etape[k].rata_pct / 100);
      }
      rezultat.unshift({ etapa: i.etapa_initiala, necesar: Math.ceil(necesar) });
      const rataTotala = i.etape.reduce((acc, e) => acc * (e.rata_pct / 100), 1);
      return JSON.stringify({ etape: rezultat, rata_conversie_totala_pct: round(rataTotala * 100, 3) });
    },
  },
  {
    tool: {
      name: "matrice_decizie",
      description:
        "Compară 2–8 alternative pe criterii ponderate (scoruri 0–10, mai mare = mai bine) și testează dacă decizia rezistă la schimbarea ponderilor. Folosește-l ori de câte ori recomanzi o opțiune dintre mai multe (modele de business, canale, oferte, angajări). Include și varianta „status quo” când e relevantă.",
      input_schema: schema(DecisionMatrixInput),
    },
    input: DecisionMatrixInput,
    run: async (i: z.infer<typeof DecisionMatrixInput>) => JSON.stringify(decisionMatrix(i)),
  },
  {
    tool: {
      name: "valoare_asteptata",
      description:
        "Calculează valoarea așteptată, dispersia, probabilitatea de pierdere și riscul de ruină pentru opțiuni cu scenarii (pesimist/realist/optimist cu probabilități). Folosește-l pentru pariuri incerte: lansări, investiții, angajări, campanii mari.",
      input_schema: schema(ExpectedValueInput),
    },
    input: ExpectedValueInput,
    run: async (i: z.infer<typeof ExpectedValueInput>) => JSON.stringify(expectedValue(i)),
  },
  {
    tool: {
      name: "impact_schimbare_pret",
      description:
        "Calculează cât volum trebuie câștigat (la reducere) sau cât volum poți pierde (la scumpire) ca să rămâi la aceeași contribuție, plus scenarii de volum. Folosește-l pentru orice discuție despre reduceri, scumpiri sau prețuri promoționale.",
      input_schema: schema(PriceChangeInput),
    },
    input: PriceChangeInput,
    run: async (i: z.infer<typeof PriceChangeInput>) => JSON.stringify(priceChange(i)),
  },
  {
    tool: {
      name: "dimensiune_piata",
      description:
        "Estimează piața de jos în sus (TAM/SAM/SOM) pe segmente: număr de clienți × venit anual × procent adresabil × procent câștigabil, și o compară cu ținta de venit. Folosește-l când evaluezi o oportunitate sau un obiectiv de venit.",
      input_schema: schema(MarketSizeInput),
    },
    input: MarketSizeInput,
    run: async (i: z.infer<typeof MarketSizeInput>) => JSON.stringify(marketSize(i)),
  },
  {
    tool: {
      name: "salveaza_in_memorie",
      description:
        "Salvează în memoria de business: profilul afacerii, o decizie, un experiment (cu rezultatul), o lecție, un obiectiv sau un fapt important. Folosește când utilizatorul ia o decizie, stabilește un obiectiv, raportează un rezultat sau spune ceva ce trebuie reținut pe termen lung.",
      input_schema: schema(MemoryInput),
    },
    input: MemoryInput,
    run: async (i: z.infer<typeof MemoryInput>, ctx: ToolContext) => {
      const jurnal = i.predictie
        ? `\nPredicție: ${i.predictie}${i.incredere_pct !== undefined ? ` (încredere ${i.incredere_pct}%)` : ""}`
        : "";
      const r = await saveMemory({
        kind: i.tip,
        title: i.titlu,
        content: i.continut + jurnal,
        // Doar deciziile și experimentele pot fi „de deblocat”; un fapt sau o
        // lecție marcate așa ar apărea greșit în „Acțiuni de deblocat”.
        open: i.in_asteptare && (i.tip === "decizie" || i.tip === "experiment"),
        dueDate: i.data_revizuire ?? null,
        businessId: i.general && !ctx.strict ? null : ctx.businessId,
      });
      const note =
        r.action === "creat"
          ? "Memorie nouă creată."
          : r.action === "actualizat"
            ? `Exista deja „${r.title}”: am actualizat-o în loc să creez un duplicat.`
            : `Exista deja „${r.title}” cu același conținut: nu am salvat nimic nou.`;
      return JSON.stringify({ salvat: true, actiune: r.action, nota: note });
    },
  },
  {
    tool: {
      name: "cauta_in_biblioteca",
      description:
        "Caută în biblioteca de cunoștințe (cărți, strategii, studii, playbook-uri) fragmente suplimentare. Folosește dacă fragmentele primite nu acoperă ce îți trebuie.",
      input_schema: schema(SearchInput),
    },
    input: SearchInput,
    run: async (i: z.infer<typeof SearchInput>) => {
      const chunks = await searchLibrary([i.interogare], i.expert === "toti" ? null : [i.expert], 6);
      return formatLibrary(chunks);
    },
  },
];

export const TOOL_LABELS: Record<string, string> = {
  calcul_saas_unit_economics: "Calculez unit economics",
  calcul_break_even: "Calculez pragul de rentabilitate",
  calcul_ecommerce_comanda: "Calculez profitul pe comandă",
  calcul_funnel_invers: "Calculez funnel-ul",
  matrice_decizie: "Compar alternativele",
  valoare_asteptata: "Calculez scenariile și riscul",
  impact_schimbare_pret: "Calculez impactul prețului",
  dimensiune_piata: "Estimez dimensiunea pieței",
  salveaza_in_memorie: "Salvez în memorie",
  cauta_in_biblioteca: "Caut în bibliotecă",
  web_search: "Caut pe internet",
  web_fetch: "Citesc linkul",
};

export function clientTools(): Anthropic.Beta.BetaTool[] {
  return defs.map((d) => ({ ...d.tool, eager_input_streaming: true }));
}

export const WEB_SEARCH_TOOL: Anthropic.Beta.BetaWebSearchTool20260318 = {
  type: "web_search_20260318",
  name: "web_search",
  max_uses: 8,
  // Fără user_location: API-ul respinge country "RO" (400 „Country code RO is not
  // supported”), ceea ce făcea ca orice cerere cu web să eșueze.
};

// Citește linkurile date de utilizator (pagini de vânzare, concurenți, articole).
// API-ul permite doar adrese care apar deja în conversație; plafonul de conținut
// ține costul sub control la paginile foarte lungi.
export const WEB_FETCH_TOOL: Anthropic.Beta.BetaWebFetchTool20260318 = {
  type: "web_fetch_20260318",
  name: "web_fetch",
  max_uses: 5,
  max_content_tokens: 40000,
};

// Rulează o unealtă client-side. Inputul vine de la model: îl validăm întâi.
export async function runTool(name: string, rawInput: unknown, ctx: ToolContext = { businessId: null }): Promise<{ content: string; isError: boolean }> {
  const def = defs.find((d) => d.tool.name === name);
  if (!def) return { content: `Unealtă necunoscută: ${name}`, isError: true };
  const parsed = def.input.safeParse(rawInput);
  if (!parsed.success) {
    return { content: `Input invalid: ${parsed.error.message}. Input primit: ${JSON.stringify(rawInput)}`, isError: true };
  }
  try {
    return { content: await def.run(parsed.data as never, ctx), isError: false };
  } catch (err) {
    return { content: `Eroare la rulare: ${err instanceof Error ? err.message : String(err)}`, isError: true };
  }
}
