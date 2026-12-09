// Afacerile utilizatorului (ARTERA, Iusarymi, ALPORA...). O conversație și o
// memorie pot aparține unei afaceri; business_id null = general.

import { db } from "./supabase";
import type { Business } from "./types";

const FIELDS = "id, slug, name, url, role, kind";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(v: unknown): v is string {
  return typeof v === "string" && UUID.test(v);
}

export async function listBusinesses(): Promise<Business[]> {
  const { data, error } = await db().from("businesses").select(FIELDS).order("name");
  if (error) throw new Error(error.message);
  return (data ?? []) as Business[];
}

export async function getBusiness(id: string | null | undefined): Promise<Business | null> {
  if (!isUuid(id)) return null;
  const { data, error } = await db().from("businesses").select(FIELDS).eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as Business | null) ?? null;
}

export function describeBusiness(b: Business): string {
  return `${b.name}${b.url ? ` (${b.url})` : ""}${b.role ? `: ${b.role}` : ""}`;
}

// Instrucțiunea pentru model: la un client, utilizatorul e furnizorul, nu proprietarul.
export function businessDirective(b: Business): string {
  if (b.kind === "test") {
    return `Utilizatorul acestei conversații folosește un cont de test (${b.name}). NU e proprietarul aplicației: nu ai și nu folosi nicio informație despre proprietar sau afacerile lui. Răspunde pentru afacerea pe care o descrie utilizatorul în conversație. Dacă îți lipsesc date esențiale (ce vinde, cui, la ce preț, cifre), întreabă-l sau fă ipoteze explicite. Ce salvezi în memorie rămâne în acest spațiu de test.`;
  }
  if (b.kind === "client") {
    return `Conversația e despre ${describeBusiness(b)} ${b.name} e un CLIENT al utilizatorului, nu afacerea lui: utilizatorul îi livrează servicii. Sfătuiește-l ca furnizor: cum livrează rezultate măsurabile pentru client, cum le arată și le raportează, cum prețuiește și extinde colaborarea (abonament, servicii noi), cum păstrează clientul și cum folosește proiectul ca referință pentru alți clienți. Când recomanzi ceva pentru afacerea clientului (ex. SEO, conversie), formulează-l ca propunere pe care utilizatorul o face clientului. Nu presupune că utilizatorul încasează vânzările clientului sau decide în locul lui. Ce salvezi în memorie aparține acestui client, în afară de ce e despre utilizator în general.`;
  }
  return `Conversația e despre ${describeBusiness(b)} E un proiect propriu al utilizatorului. Memoriile marcate cu altă afacere nu apar aici. Ce salvezi în memorie aparține acestui proiect, în afară de ce e despre utilizator în general.`;
}

export function slugify(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}
