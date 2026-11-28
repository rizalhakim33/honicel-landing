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
      className="bg-gradient-to-b from-ice-surface to-white px-5 py-16 sm:px-8 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-electric-blue">
            <span className="h-2 w-2 rounded-full bg-electric-blue" aria-hidden="true" />
            {t.badge}
          </p>

          <h1
            id="hero-heading"
            className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-navy sm:text-5xl lg:text-6xl"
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
              className="rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-slate-navy transition-all hover:border-slate-navy"
            >
              {t.ctaSustainability}
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5">
          <div className="relative flex aspect-square w-full max-w-sm items-center justify-center rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
            <svg
              className="h-full w-full"
              viewBox="0 0 240 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <polygon points="120,24 156,45 156,87 120,108 84,87 84,45" stroke="#CBD5E1" strokeWidth="2.5" fill="#F8FAFC" />
              <polygon points="156,87 192,108 192,150 156,171 120,150 120,108" stroke="#CBD5E1" strokeWidth="2.5" fill="#F8FAFC" />
              <polygon points="84,87 120,108 120,150 84,171 48,150 48,108" stroke="#CBD5E1" strokeWidth="2.5" fill="#F8FAFC" />
              <polygon points="120,150 156,171 156,213 120,234 84,213 84,171" stroke="#CBD5E1" strokeWidth="2.5" fill="#F8FAFC" />
              <polygon points="120,78 156,99 156,141 120,162 84,141 84,99" fill="#1677FF" />
              <circle cx="182" cy="54" r="10" fill="#2B394A" />
            </svg>

            <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur">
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
      </div>
    </section>
  );
}
