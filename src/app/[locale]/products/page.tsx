import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Box,
  Hexagon,
  Layers,
  Scissors,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import Breadcrumb from "@/components/Breadcrumb";
import {
  getContent,
  productWhatsAppUrl,
  type Product,
} from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

const ICONS: Record<Product["icon"], LucideIcon> = {
  hexagon: Hexagon,
  box: Box,
  scissors: Scissors,
  layers: Layers,
  "shield-check": ShieldCheck,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const path = localizedPath(locale, "/products");

  return {
    title: dict.meta.productsTitle,
    description: dict.meta.productsDescription,
    alternates: {
      canonical: path,
      languages: { en: "/en/products", id: "/id/products", "x-default": "/en/products" },
    },
    openGraph: {
      url: path,
      title: `${dict.meta.productsTitle} | ${SITE.name}`,
      description: dict.meta.productsOgDescription,
      locale: dict.meta.ogLocale,
    },
  };
}

function JsonLd({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { products } = getContent(locale);
  const url = `${SITE.url}${localizedPath(locale, "/products")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: dict.meta.productsTitle,
        url,
        description: dict.meta.productsDescription,
        inLanguage: locale,
        isPartOf: { "@id": `${SITE.url}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: dict.common.home,
            item: `${SITE.url}${localizedPath(locale, "/")}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: dict.common.productsAndSolutions,
            item: url,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: `${SITE.name} Products`,
        numberOfItems: products.length,
        itemListElement: products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE.url}${localizedPath(locale, `/products/${product.slug}`)}`,
          name: product.name,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default async function ProductsPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const { products } = getContent(locale);
  const t = dict.productsPage;
  const home = localizedPath(locale, "/");

  return (
    <>
      <JsonLd locale={locale} />

      <section className="bg-gradient-to-b from-ice-surface to-white px-5 pt-8 pb-16 sm:px-8 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <Breadcrumb
            items={[
              { label: dict.common.home, href: home },
              { label: dict.common.productsAndSolutions },
            ]}
          />

          <header className="mt-8 max-w-3xl">
            <p className="text-xs font-bold tracking-[0.2em] text-electric-blue uppercase">
              {t.eyebrow}
            </p>
            <h1 className="font-display mt-3 text-4xl leading-tight font-extrabold text-slate-navy sm:text-5xl">
              {t.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t.description}
            </p>
          </header>
        </div>
      </section>

      <section aria-label={t.catalogAria} className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const Icon = ICONS[product.icon];
              const blue = product.tone === "blue";
              const href = localizedPath(locale, `/products/${product.slug}`);

              return (
                <article
                  key={product.slug}
                  className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 transition-all hover:border-electric-blue"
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

                    <h2 className="font-display text-xl font-bold text-slate-navy">
                      <Link
                        href={href}
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500">
                      {product.headline}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {product.applications.slice(0, 3).map((application) => (
                        <li
                          key={application}
                          className="rounded-full bg-ice-surface px-3 py-1 text-[11px] font-semibold text-slate-500"
                        >
                          {application}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-electric-blue">
                    <span>{product.badge}</span>
                    <Link
                      href={href}
                      className="inline-flex items-center gap-1"
                      aria-label={t.detailsAria(product.name)}
                    >
                      {t.viewDetails}
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}

            {/* CTA card */}
            <article className="flex flex-col justify-between rounded-3xl bg-slate-dark p-7 text-white">
              <div>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-electric-blue/20 text-electric-blue">
                  <Box className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-bold">{t.customTitle}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {t.customText}
                </p>
              </div>
              <div className="mt-6 border-t border-slate-800 pt-4">
                <a
                  href={productWhatsAppUrl(locale, t.customTitle)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-electric-blue transition-colors hover:text-white"
                >
                  {t.consult}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-slate-dark px-5 py-16 text-white sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {t.ctaTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-400">{t.ctaText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={productWhatsAppUrl(locale, dict.meta.productsTitle)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-electric-blue px-6 py-3 text-sm font-semibold transition-all hover:bg-electric-hover"
            >
              {t.chat}
            </a>
            <Link
              href={localizedPath(locale, "/contact")}
              className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold transition-all hover:border-white"
            >
              {t.inquiry}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
