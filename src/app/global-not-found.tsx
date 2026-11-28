import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: "Page Not Found | PT. Honicel Indonesia",
  robots: { index: false },
};

/** 404 untuk URL di luar semua route (tidak memakai layout locale). */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="bg-white font-sans text-slate-navy">
        <section className="bg-ice-surface px-5 py-28 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-7xl font-extrabold text-electric-blue">
              404
            </p>
            <h1 className="font-display mt-4 text-3xl font-bold text-slate-navy sm:text-4xl">
              Page not found
            </h1>
            <p className="mt-2 text-lg font-semibold text-slate-500">
              Halaman tidak ditemukan
            </p>
            <p className="mt-4 text-slate-500">
              The page you are looking for is unavailable. Halaman yang Anda cari
              tidak tersedia.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/en"
                className="rounded-full bg-slate-navy px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-slate-dark"
              >
                Back to Home / Beranda
              </Link>
            </div>
          </div>
        </section>
      </body>
    </html>
  );
}
