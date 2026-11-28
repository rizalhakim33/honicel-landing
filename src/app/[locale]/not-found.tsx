import Link from "next/link";
import type { Metadata } from "next";

import { getActiveDictionary, getActiveLocale } from "@/lib/server-i18n";
import { localizedPath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: "Page Not Found",
  robots: { index: false },
};

export default async function NotFound() {
  const dict = await getActiveDictionary();
  const locale = await getActiveLocale();
  const t = dict.notFound;

  return (
    <section className="bg-ice-surface px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-display text-7xl font-extrabold text-electric-blue">
          404
        </p>
        <h1 className="font-display mt-4 text-3xl font-bold text-slate-navy sm:text-4xl">
          {t.title}
        </h1>
        <p className="mt-4 text-slate-500">{t.description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href={localizedPath(locale, "/")}
            className="rounded-full bg-slate-navy px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-slate-dark"
          >
            {t.home}
          </Link>
          <Link
            href={localizedPath(locale, "/contact")}
            className="rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-slate-navy transition-all hover:border-slate-navy"
          >
            {t.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}
