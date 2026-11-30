# PT. Honicel Indonesia — Corporate Website (Next.js)

Konversi dari `honicel_indonesia_corporate_website.html` ke **Next.js 16 (App Router) + Tailwind CSS v4 + TypeScript**, lengkap dengan optimasi **SEO on-page**.

## Menjalankan

```bash
npm install
npm run dev      # development → http://localhost:3100
npm run build    # production build
npm start        # jalankan build produksi → http://localhost:3100
npm run lint     # ESLint
```

> Port default proyek ini di-set ke **3100** (lihat `scripts` di `package.json`). Untuk port lain: `next dev -p 4000` atau `PORT=4000 npm start`.

## Struktur

```
src/
  app/
    layout.tsx            # Root layout: font, metadata global, header/footer, floating WA
    page.tsx              # Landing page (hero, about, produk, sustainability, industri, contact)
    globals.css           # Design token Tailwind v4 (@theme)
    sitemap.ts            # /sitemap.xml (homepage + /products + 5 halaman produk)
    robots.ts             # /robots.txt
    opengraph-image.tsx   # OG image otomatis 1200×630 (share ke sosial/WhatsApp)
    icon.svg              # Favicon
    not-found.tsx         # Halaman 404 kustom
    products/
      page.tsx            # /products — katalog (CollectionPage + ItemList JSON-LD)
      [slug]/page.tsx     # /products/[slug] — 5 halaman detail (SSG, dynamicParams=false)
  components/             # TopBar, Navbar, Hero, About, Products, Sustainability,
                          # Industries, Contact, ContactForm, Footer, Logo, Breadcrumb,
                          # ProductVisual, WhatsAppFloat, WhatsAppIcon, JsonLd, dll.
  lib/
    site.ts               # Single source of truth: domain, kontak, alamat, menu
    content.ts            # Konten produk (termasuk detail, FAQ, spesifikasi) + FAQ umum
public/
  logo-honicel.png        # Emblem logo (PNG transparan) untuk navbar, footer & structured data
  logo.svg                # Cadangan logo lama (wordmark SVG)
```

## SEO on-page yang sudah diterapkan

| Area | Implementasi |
| --- | --- |
| `<title>` / meta description | `metadata` di `layout.tsx` (template + default) dan `page.tsx` |
| Canonical & metadataBase | `alternates.canonical` + `metadataBase` |
| Open Graph & Twitter Card | `openGraph`, `twitter`, + gambar OG `public/hero.png` |
| Robots & crawler | `robots` metadata + file `robots.ts` (allow, disallow `/_next/` & `/api/`) |
| Sitemap | `sitemap.ts` → `/sitemap.xml` |
| Structured data (JSON-LD) | Homepage: `Organization`, `LocalBusiness/Manufacturer`, `WebSite`, `WebPage`, `BreadcrumbList`, `ItemList`, `FAQPage`. `/products`: `CollectionPage` + `ItemList`. Detail produk: `Product` + `BreadcrumbList` + `FAQPage` |
| Halaman produk | `/products` (katalog) + `/products/[slug]` ×5, prerender (SSG), `generateMetadata` per halaman (title/description/canonical/OG), slug tak dikenal → **HTTP 404 asli** |
| Semantik HTML | 1× `<h1>`, hierarki `h2/h3`, `<header>/<nav>/<main>/<section>/<article>/<address>/<footer>`, skip-link, `aria-labelledby`, `aria-label` |
| Aksesibilitas | Skip to content, focus-visible, `prefers-reduced-motion`, alt/aria pada ikon dekoratif |
| Performa | Font self-host via `next/font` (Inter + Plus Jakarta Sans), SVG inline (tanpa request ikon CDN), tanpa Tailwind/Lucide CDN |
| Bahasa | `<html lang="en">` — ganti ke `id` bila kontak diubah ke Bahasa Indonesia |

### Sebelum online

1. URL otomatis mengikuti hosting (Vercel/Netlify/Cloudflare) atau host saat `dev`; set env `SITE_URL` hanya jika ingin override manual.
2. Submit `https://<domain>/sitemap.xml` ke **Google Search Console** & **Bing Webmaster**.
3. Validasi JSON-LD: <https://search.google.com/test/rich-results>
4. Cek Core Web Vitals: <https://pagespeed.web.dev>
5. Update `SITE.copyrightYear` setiap tahun (dinamis `new Date()` tidak boleh saat prerender).
