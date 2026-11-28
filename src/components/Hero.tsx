import Image from "next/image";
import Link from "next/link";
import { getActiveDictionary, getActiveLocale } from "@/lib/server-i18n";
import { localizedPath } from "@/lib/i18n";

/** Hero section — satu-satunya <h1> di halaman. */
export default async function Hero() {
  const dict = await getActiveDictionary();
  const locale = await getActiveLocale();
  const t = dict.hero;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-ice-surface"
    >
      <Image
        src="/hero.jpg"
        alt={t.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[80%_center] sm:object-right"
      />

      {/* Lapisan putih agar teks tetap terbaca di atas foto. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/30 sm:from-white sm:via-white/75 sm:to-transparent"
      />

      <div className="relative mx-auto flex min-h-[34rem] max-w-6xl flex-col justify-center px-5 py-16 sm:min-h-[38rem] sm:px-8 sm:py-24">
        <div className="max-w-xl space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/90 px-3.5 py-1.5 text-xs font-bold tracking-wider text-electric-blue uppercase backdrop-blur">
            <span
              className="h-2 w-2 rounded-full bg-electric-blue"
              aria-hidden="true"
            />
            {t.badge}
          </p>

          <h1
            id="hero-heading"
            className="font-display text-4xl leading-[1.1] font-extrabold tracking-tight text-slate-navy sm:text-5xl lg:text-6xl"
          >
            {t.titleLine1}
            <br />
            <span className="text-electric-blue">{t.titleLine2}</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {t.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={localizedPath(locale, "/products")}
              className="rounded-full bg-slate-navy px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-dark"
            >
              {t.ctaProducts}
            </Link>
            <a
              href="#sustainability"
              className="rounded-full border border-slate-300 bg-white/70 px-7 py-3.5 text-sm font-semibold text-slate-navy backdrop-blur transition-all hover:border-slate-navy hover:bg-white"
            >
              {t.ctaSustainability}
            </a>
          </div>

          <div className="flex max-w-md items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur">
            <div>
              <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                {t.heritage}
              </div>
              <div className="text-sm font-bold text-slate-navy">
                {t.dutchTech}
              </div>
            </div>
            <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-electric-blue">
              {t.fscAvailable}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
