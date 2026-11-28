import Link from "next/link";
import {
  ArrowRight,
  Box,
  Cpu,
  Hexagon,
  Layers,
  Scissors,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { getActiveContent, getActiveDictionary, getActiveLocale } from "@/lib/server-i18n";
import { localizedPath } from "@/lib/i18n";
import type { Product } from "@/lib/content";

const ICONS: Record<Product["icon"], LucideIcon> = {
  hexagon: Hexagon,
  box: Box,
  scissors: Scissors,
  layers: Layers,
  "shield-check": ShieldCheck,
};

/** Produk & solusi inti Honicel. */
export default async function Products() {
  const dict = await getActiveDictionary();
  const locale = await getActiveLocale();
  const { products } = await getActiveContent();
  const t = dict.productsSection;

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-y border-slate-200/60 bg-ice-surface px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-14 flex max-w-3xl flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-electric-blue uppercase">
              {t.eyebrow}
            </p>
            <h2
              id="products-heading"
              className="font-display mt-2 text-3xl font-bold text-slate-navy sm:text-4xl"
            >
              {t.title}
            </h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              {t.subtitle}
            </p>
          </div>
          <Link
            href={localizedPath(locale, "/products")}
            className="inline-flex items-center gap-1 text-sm font-semibold text-electric-blue hover:underline"
          >
            {t.viewAll}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const Icon = ICONS[product.icon];
            const blue = product.tone === "blue";

            return (
              <article
                key={product.slug}
                className={`group relative flex flex-col justify-between rounded-3xl border bg-white p-7 transition-all ${
                  blue
                    ? "border-slate-200/80 hover:border-electric-blue"
                    : "border-slate-200/80 hover:border-slate-navy"
                }`}
              >
                <div>
                  <div
                    className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
                      blue
                        ? "bg-blue-50 text-electric-blue group-hover:bg-electric-blue group-hover:text-white"
                        : "bg-slate-100 text-slate-navy group-hover:bg-slate-navy group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-navy">
                    <Link
                      href={localizedPath(locale, `/products/${product.slug}`)}
                      className="transition-colors after:absolute after:inset-0 after:content-[''] hover:text-electric-blue"
                    >
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    {product.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-electric-blue">
                  <span>{product.badge}</span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 hover:underline"
                    aria-label={t.inquireAria(product.name)}
                  >
                    {t.inquire}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}

          {/* Technology & R&D */}
          <article className="flex flex-col justify-between rounded-3xl bg-slate-dark p-7 text-white">
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-electric-blue/20 text-electric-blue">
                <Cpu className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold">{t.rdTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {t.rdText}
              </p>
            </div>
            <div className="mt-6 border-t border-slate-800 pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-semibold text-electric-blue transition-colors hover:text-white"
              >
                {t.rdCta}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
