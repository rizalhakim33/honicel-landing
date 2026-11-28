import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircleQuestion,
} from "lucide-react";

import Breadcrumb from "@/components/Breadcrumb";
import ProductVisual from "@/components/ProductVisual";
import { getContent, productWhatsAppUrl, type Product } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { OG_IMAGE, SITE } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** Hanya kombinasi locale & slug dari generateStaticParams yang valid. */
export const dynamicParams = false;

export function generateStaticParams() {
  return (["en", "id"] as const).flatMap((locale) =>
    getContent(locale).products.map((product) => ({
      locale,
      slug: product.slug,
    })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale: Locale = rawLocale;
  const product = getContent(locale).products.find((p) => p.slug === slug);
  if (!product) return {};

  const dict = getDictionary(locale);
  const description = `${product.headline}. ${product.description} ${dict.productPage.metaSuffix}`;
  const path = localizedPath(locale, `/products/${product.slug}`);

  return {
    title: product.name,
    description,
    keywords: [
      product.name.toLowerCase(),
      product.badge.toLowerCase(),
      ...product.applications.slice(0, 4),
    ],
    alternates: {
      canonical: path,
      languages: {
        en: `/en/products/${product.slug}`,
        id: `/id/products/${product.slug}`,
        "x-default": `/en/products/${product.slug}`,
      },
    },
    openGraph: {
      type: "article",
      url: path,
      title: `${product.name} | ${SITE.name}`,
      description,
      locale: dict.meta.ogLocale,
      images: [{ ...OG_IMAGE, alt: dict.meta.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ${SITE.name}`,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

function JsonLd({ locale, product }: { locale: Locale; product: Product }) {
  const dict = getDictionary(locale);
  const url = `${SITE.url}${localizedPath(locale, `/products/${product.slug}`)}`;
  const home = `${SITE.url}${localizedPath(locale, "/")}`;
  const productsUrl = `${SITE.url}${localizedPath(locale, "/products")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description: product.description,
        sku: product.slug,
        url,
        image: `${SITE.url}/products/${product.slug}.jpg`,
        brand: { "@type": "Brand", name: SITE.name },
        manufacturer: { "@id": `${SITE.url}/#organization` },
        category: product.badge,
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: dict.common.home, item: home },
          {
            "@type": "ListItem",
            position: 2,
            name: dict.common.productsAndSolutions,
            item: productsUrl,
          },
          { "@type": "ListItem", position: 3, name: product.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: product.faq.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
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

export default async function ProductPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const { products } = getContent(locale);
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const t = dict.productPage;
  const home = localizedPath(locale, "/");
  const productsHref = localizedPath(locale, "/products");

  const related = product.related
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is Product => Boolean(p));

  const accent = product.tone === "blue" ? "#1677FF" : "#2B394A";

  return (
    <>
      <JsonLd locale={locale} product={product} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-ice-surface to-white px-5 pt-8 pb-16 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-6xl">
          <Breadcrumb
            items={[
              { label: dict.common.home, href: home },
              { label: dict.common.productsAndSolutions, href: productsHref },
              { label: product.name },
            ]}
          />

          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-electric-blue uppercase">
                {product.badge}
              </p>

              <h1 className="font-display text-4xl leading-[1.1] font-extrabold tracking-tight text-slate-navy sm:text-5xl">
                {product.name}
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-slate-600">
                {product.headline}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={productWhatsAppUrl(locale, product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-electric-blue px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-electric-hover"
                >
                  {t.requestQuote}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href={productsHref}
                  className="rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-slate-navy transition-all hover:border-slate-navy"
                >
                  {t.allProducts}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ProductVisual
                src={`/products/${product.slug}.jpg`}
                alt={product.name}
                caption={t.visualCaption}
                recyclableLabel={t.recyclable}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deskripsi + Spesifikasi */}
      <section
        aria-labelledby="overview-heading"
        className="px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12">
          <article className="space-y-5 lg:col-span-7">
            <h2
              id="overview-heading"
              className="font-display text-3xl font-bold text-slate-navy"
            >
              {t.overview}
            </h2>
            {product.longDescription.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="leading-relaxed text-slate-600">
                {paragraph}
              </p>
            ))}

            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 text-sm text-slate-navy">
              <strong className="font-semibold">{t.customSpecTitle}</strong>{" "}
              {t.customSpecText}
            </div>
          </article>

          <div className="lg:col-span-5">
            <h2 className="font-display mb-4 text-xl font-bold text-slate-navy">
              {t.specifications}
            </h2>
            <dl className="divide-y divide-slate-100 rounded-3xl border border-slate-200/80 bg-ice-surface">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-start justify-between gap-4 px-5 py-4 text-sm"
                >
                  <dt className="font-semibold text-slate-navy">{spec.label}</dt>
                  <dd className="text-right text-slate-500">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        aria-labelledby="features-heading"
        className="border-y border-slate-200/60 bg-ice-surface px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="features-heading"
            className="font-display mb-8 text-3xl font-bold text-slate-navy"
          >
            {t.keyFeatures}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {product.features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-slate-200/80 bg-white p-6"
              >
                <div
                  className="mb-5 flex h-8 w-8 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                >
                  <Check className="h-4 w-4" />
                </div>
                <h3 className="font-display font-bold text-slate-navy">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section
        aria-labelledby="applications-heading"
        className="px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="applications-heading"
            className="font-display mb-8 text-3xl font-bold text-slate-navy"
          >
            {t.applications}
          </h2>
          <ul className="flex flex-wrap gap-3">
            {product.applications.map((application) => (
              <li
                key={application}
                className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-navy"
              >
                {application}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="faq-heading"
        className="border-y border-slate-200/60 bg-ice-surface px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex items-center gap-3">
            <MessageCircleQuestion
              className="h-6 w-6 text-electric-blue"
              aria-hidden="true"
            />
            <h2
              id="faq-heading"
              className="font-display text-3xl font-bold text-slate-navy"
            >
              {t.faqTitle(product.name)}
            </h2>
          </div>

          <div className="space-y-4">
            {product.faq.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-slate-200/80 bg-white p-5"
              >
                <summary className="cursor-pointer list-none font-display font-bold text-slate-navy marker:content-none">
                  {faq.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related products */}
      <section
        aria-labelledby="related-heading"
        className="px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2
              id="related-heading"
              className="font-display text-3xl font-bold text-slate-navy"
            >
              {t.related}
            </h2>
            <Link
              href={productsHref}
              className="inline-flex items-center gap-1 text-sm font-semibold text-electric-blue hover:underline"
            >
              {dict.common.viewAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={localizedPath(locale, `/products/${item.slug}`)}
                className="group rounded-3xl border border-slate-200/80 bg-white p-6 transition-all hover:border-electric-blue"
              >
                <span className="text-xs font-bold tracking-wider text-electric-blue uppercase">
                  {item.badge}
                </span>
                <h3 className="font-display mt-2 text-lg font-bold text-slate-navy">
                  {item.name}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-slate-500">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-electric-blue">
                  {dict.common.readMore}
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-dark px-5 py-16 text-white sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {t.ctaTitle(product.name)}
            </h2>
            <p className="mt-2 text-sm text-slate-400">{t.ctaText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={productWhatsAppUrl(locale, product.name)}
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
