/**
 * URL deployment terdeteksi otomatis dari environment hosting:
 * - Vercel  : VERCEL_URL (preview) / VERCEL_PROJECT_PRODUCTION_URL (production)
 * - Netlify : URL
 * - Cloudflare Pages : CF_PAGES_URL
 * - Override manual (opsional): SITE_URL
 * null = tidak diketahui (mis. localhost / VPS biasa) → metadata tetap relatif
 * sehingga otomatis mengikuti host yang sedang dipakai.
 */
function detectDeploymentUrl(): string | null {
  const vercel =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_URL;

  const candidate =
    process.env.SITE_URL ||
    vercel ||
    process.env.URL ||
    process.env.CF_PAGES_URL;

  if (!candidate) return null;
  const trimmed = candidate.trim().replace(/\/+$/, "");
  return trimmed.startsWith("http") ? trimmed : `https://${trimmed}`;
}

/**
 * Basis URL absolut versi deployment ini. `null` saat tidak terdeteksi
 * (mis. localhost), sehingga canonical/OG image ditulis relatif dan
 * mengikuti domain yang membuka halaman.
 */
export const SITE_URL = detectDeploymentUrl();

/**
 * Single source of truth untuk seluruh data brand / kontak.
 * Dipakai oleh: metadata SEO, JSON-LD, sitemap, robots, dan komponen UI.
 */
export const SITE = {
  name: "PT. Honicel Indonesia",
  shortName: "Honicel Indonesia",
  tagline: "Pioneering Sustainable Honeycomb Technology",
  /** Domain kanonik cadangan untuk sitemap & JSON-LD (selalu absolut). */
  url: SITE_URL ?? "https://honicelindonesia.co.id",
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
