"use client";

import { useCallback, useEffect, useState } from "react";

export interface Overview {
  model: string;
  stats: { documents: number; chunks: number; openItems: number; conversations: number; memories: number; expertModules?: number; sources?: number };
  categories: Record<string, number>;
  openItems: { id: string; kind: string; title: string; due_date: string | null; created_at: string }[];
  goals: { id: string; title: string; due_date: string | null }[];
  tools: { semanticSearch: boolean; webSearch: boolean; calculators: boolean; memory: boolean };
}

export function useOverview() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const reload = useCallback(async () => {
    const res = await fetch("/api/overview");
    if (res.ok) setOverview(await res.json());
  }, []);
  useEffect(() => {
    reload();
  }, [reload]);
  return { overview, reload };
}
