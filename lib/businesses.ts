// Afacerile utilizatorului (ARTERA, Iusarymi, ALPORA...). O conversație și o
// memorie pot aparține unei afaceri; business_id null = general.

import { db } from "./supabase";
import type { Business } from "./types";

const FIELDS = "id, slug, name, url, role";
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

export function slugify(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}
