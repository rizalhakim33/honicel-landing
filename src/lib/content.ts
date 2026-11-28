/** Konten landing page & produk, tersedia dalam EN dan ID. */

import { contentEn } from "./content/en";
import { contentId } from "./content/id";
import type { Locale } from "./i18n";
import type { Content } from "./content/types";

export type {
  Content,
  Faq,
  GreenBenefit,
  Industry,
  Product,
  ProductIcon,
  ProductTone,
  Stat,
} from "./content/types";

export const CONTENT: Record<Locale, Content> = {
  en: contentEn,
  id: contentId,
};

/** Helper: ambil konten sesuai locale. */
export function getContent(locale: Locale): Content {
  return CONTENT[locale];
}

/** Helper: URL WhatsApp dengan pesan inquiry per produk, sesuai bahasa. */
export function productWhatsAppUrl(locale: Locale, productName: string): string {
  const text =
    locale === "id"
      ? `Halo PT. Honicel Indonesia, saya tertarik dengan ${productName}. Mohon info harga, spesifikasi, dan ketersediaan sampelnya.`
      : `Hello PT. Honicel Indonesia, I am interested in ${productName}. Please share pricing, specifications, and sample availability.`;
  return `https://wa.me/6285259398309?text=${encodeURIComponent(text)}`;
}
