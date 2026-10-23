import type { SceneFx } from "@/data/chronos";

/** Tema de estudo completo (mesma forma de Topic, com fontes livremente definidas por capítulo). */
export type StudyTopic = {
  id: string;
  region: string;
  title: string;
  period: string;
  bg: string;
  accent: string;
  fx: SceneFx;
  intro: string;
  sections: { h: string; p: string }[];
  facts: string[];
  sources: string[];
};

export type StudySources = Record<string, { book: string; author: string }>;
