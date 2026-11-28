import { headers } from "next/headers";
import { SITE, SITE_URL } from "@/lib/site";

/**
 * Basis URL untuk metadata (canonical, gambar OG, dsb).
 *
 * - Di hosting (Vercel/Netlify/Cloudflare) otomatis memakai URL deployment.
 * - Di localhost memakai host yang sedang dibuka (mis. localhost:3100).
 * - Tanpa info deployment sama sekali, jatuh ke domain kanonik di SITE.url.
 */
export async function getMetadataBase(): Promise<URL> {
  if (SITE_URL) return new URL(SITE_URL);

  if (process.env.NODE_ENV === "development") {
    const requestHeaders = await headers();
    const host =
      requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
    if (host) return new URL(`http://${host}`);
  }

  return new URL(SITE.url);
}
