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

  /**
   * Cache gambar di sisi browser.
   *
   * `/_next/image` saat ini balik dengan `max-age=0, must-revalidate` → tiap
   * pindah halaman browser kembali minta ulang semua gambar (tiap kali minta =
   * 1 request CDN, walau jawabannya cuma 304). Dengan TTL minimal 24 jam,
   * pengunjung yang membuka beberapa halaman atau kembali di hari yang sama
   * tidak mengulang request sama sekali.
   *
   * Nilai sengaja konservatif (1 hari): ganti foto/logo hari ini, pengunjung
   * lama paling lama melihat versi lama 24 jam — pengunjung baru selalu dapat
   * yang terbaru karena mereka belum punya cache.
   */
  images: {
    minimumCacheTTL: 60 * 60 * 24,
  },

  /**
   * Header tambahan. Dicek sebelum filesystem, jadi berlaku juga untuk file
   * di `/public` (lihat docs `headers`).
   *
   * - Gambar (logo, foto produk, og-image): 1 hari, mengikuti TTL di atas.
   * - robots.txt / sitemap.xml: 1 jam supaya perubahan SEO cepat terbaca
   *   crawler, tapi tidak diunduh ulang pada tiap crawl.
   *
   * `/_next/static/*` sengaja TIDAK disentuh: Next sudah memberi
   * `public, max-age=31536000, immutable` untuk file ber-hash, dan nilai itu
   * tidak bisa dioverride dari next.config.
   */
  async headers() {
    return [
      {
        source: "/((?!_next/).*)\\.(png|jpg|jpeg|webp|avif|svg|ico)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
      {
        source: "/((?!_next/).*)\\.(txt|xml)",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600" }],
      },
    ];
  },
};

export default nextConfig;
