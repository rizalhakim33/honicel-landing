/** Kamus teks antarmuka untuk setiap locale. */

import { dictionaryEn } from "./dictionary/en";
import { dictionaryId } from "./dictionary/id";
import type { Locale } from "./i18n";
import type { Dictionary } from "./dictionary/types";

export type { Dictionary } from "./dictionary/types";

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: dictionaryEn,
  id: dictionaryId,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
