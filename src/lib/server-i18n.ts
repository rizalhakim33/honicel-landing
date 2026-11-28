import { locale as rootLocale } from "next/root-params";
import { notFound } from "next/navigation";

import { CONTENT, type Content } from "./content";
import { getDictionary, type Dictionary } from "./dictionary";
import { isLocale, type Locale } from "./i18n";

/** Locale aktif dari segmen dinamis `[locale]` (hanya untuk Server Component). */
export async function getActiveLocale(): Promise<Locale> {
  const value: string = await rootLocale();
  if (!isLocale(value)) notFound();
  return value;
}

/** Kamus UI sesuai locale aktif. */
export async function getActiveDictionary(): Promise<Dictionary> {
  return getDictionary(await getActiveLocale());
}

/** Konten produk & landing sesuai locale aktif. */
export async function getActiveContent(): Promise<Content> {
  return CONTENT[await getActiveLocale()];
}

export type { Content, Dictionary, Locale };
