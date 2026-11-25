/**
 * Shared content blocks for the programmatic landing pages.
 *
 * Both `/jasa-pindah-*` (service intents) and `/jasa-pindah-semarang-*` (route
 * intents) render the same skeleton — hero, prose, scope list, FAQ — so the
 * block shapes live here and the two content files only contribute copy.
 */

export interface CopyBlock {
  title: string;
  body: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface HeroBlock {
  eyebrow: string;
  h1: string;
  lead: string;
  bullets: readonly CopyBlock[];
}

export interface IntroBlock {
  title: string;
  paragraphs: readonly string[];
  highlights: readonly CopyBlock[];
}

export interface IncludedBlock {
  title: string;
  description: string;
  items: readonly CopyBlock[];
}
