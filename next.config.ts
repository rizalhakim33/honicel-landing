import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
   * Situs marketing ini 100% statis (tanpa `use cache` / data dinamis),
   * jadi Cache Components & Partial Prerender dimatikan agar:
   *  - semua route di-prerender penuh (lebih cepat & SEO-friendly)
   *  - `dynamicParams = false` bisa dipakai → slug tak dikenal = HTTP 404 asli
   */
  cacheComponents: false,
  experimental: {
    /* Halaman [locale] adalah root layout, jadi 404 global butuh file terpisah. */
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
