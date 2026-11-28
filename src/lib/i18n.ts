/** Konfigurasi i18n: daftar locale yang didukung + helper deteksi bahasa. */

export const locales = ["en", "id"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/** Deteksi locale dari header Accept-Language (fallback: defaultLocale). */
export function negotiateLocale(header: string | null): Locale {
  if (!header) return defaultLocale;
  const prefs = header
    .split(",")
    .map((part) => part.split(";")[0].trim().toLowerCase())
    .filter(Boolean);

  for (const pref of prefs) {
    if (pref.startsWith("id")) return "id";
    if (pref.startsWith("en")) return "en";
  }
  return defaultLocale;
}

/** Path ber-prefix locale — contoh: localizedPath("id", "/about") → "/id/about". */
export function localizedPath(locale: Locale, path: string): string {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Ganti locale pada pathname yang sudah ber-prefix (dipakai language switcher). */
export function swapLocale(pathname: string, locale: Locale): string {
  const rest = pathname.replace(/^\/(en|id)(?=\/|$)/, "");
  return localizedPath(locale, rest || "/");
}
