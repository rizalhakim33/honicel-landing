/**
 * Single source of truth untuk seluruh data brand / kontak.
 * Dipakai oleh: metadata SEO, JSON-LD, sitemap, robots, dan komponen UI.
 */
export const SITE = {
  name: "PT. Honicel Indonesia",
  shortName: "Honicel Indonesia",
  tagline: "First in Paper Honeycomb Technology",
  /** Ganti dengan domain produksi Anda. */
  url: "https://honicelindonesia.co.id",
  description:
    "PT. Honicel Indonesia menyediakan paper honeycomb eco-friendly: core material, packaging, pallet, dan angle board berkekuatan tinggi dengan teknologi Belanda sejak 1956.",
  locale: "en_ID",
  localeLang: "en",
  themeColor: "#1677FF",

  phoneDisplay: "0852 5939 8309",
  phoneHref: "tel:+6285259398309",
  whatsapp: "https://wa.me/6285259398309",
  email: "info@honicelindonesia.co.id",
  instagram: "https://instagram.com/honicel.indonesia",
  instagramHandle: "@honicel.indonesia",

  address: {
    streetAddress: "Jalan Raya Panjunan No. 4, Babatan",
    addressLocality: "Sukodono, Sidoarjo",
    addressRegion: "Jawa Timur",
    postalCode: "61258",
    addressCountry: "ID",
    full: "Jalan Raya Panjunan No. 4, Babatan, Sukodono, Sidoarjo, Jawa Timur 61258 — Indonesia",
  },

  geo: { latitude: -7.4472, longitude: 112.6441 },

  foundingDate: "1956",
  openingHours: "Mo-Sa 08:00-17:00",
  /**
   * Tahun copyright. Sengaja statis (bukan new Date()) karena halaman di-prerender
   * dan Next.js 16 melarang nilai tak-stabil saat prerender. Update tiap tahun.
   */
  copyrightYear: 2026,
} as const;

/** Gambar Open Graph / Twitter share (hero.png, 1672×941). */
export const OG_IMAGE = {
  url: "/hero.png",
  width: 1672,
  height: 941,
} as const;

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/industries", label: "Applications" },
  { href: "/contact", label: "Contact" },
] as const;
