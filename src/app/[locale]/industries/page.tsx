import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CtaBand from "@/components/CtaBand";
import Industries from "@/components/Industries";
import PageHero from "@/components/PageHero";
import { getContent } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { OG_IMAGE, SITE } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const path = localizedPath(locale, "/industries");

  return {
    title: dict.meta.industriesTitle,
    description: dict.meta.industriesDescription,
    alternates: {
      canonical: path,
      languages: {
        en: "/en/industries",
        id: "/id/industries",
        "x-default": "/en/industries",
      },
    },
    openGraph: {
      url: path,
      title: `${dict.meta.industriesTitle} | ${SITE.name}`,
      description: dict.meta.industriesDescription,
      locale: dict.meta.ogLocale,
      images: [{ ...OG_IMAGE, alt: dict.meta.ogAlt }],
    },
  };
}

export default async function IndustriesPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const { industriesPage } = getContent(locale);
  const home = localizedPath(locale, "/");

  return (
    <>
      <PageHero
        title={industriesPage.heroTitle}
        intro={industriesPage.heroIntro}
        crumbs={[
          { label: dict.common.home, href: home },
          { label: dict.industries.eyebrow },
        ]}
      />

      <Industries />

      <section
        aria-labelledby="sectors-heading"
        className="px-5 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2
              id="sectors-heading"
              className="font-display text-2xl font-bold text-slate-navy sm:text-3xl"
            >
              {industriesPage.sectorsTitle}
            </h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              {industriesPage.sectorsIntro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {industriesPage.sectors.map((sector, index) => (
              <article
                key={sector.title}
                className={`flex flex-col rounded-2xl border border-slate-200/70 bg-ice-surface p-6 ${
                  index === industriesPage.sectors.length - 1 &&
                  industriesPage.sectors.length % 2 === 1
                    ? "md:col-span-2"
                    : ""
                }`}
              >
                <h3 className="font-display text-lg font-bold text-slate-navy">
                  {sector.title}
                </h3>
                <p className="mt-2 max-w-2xl flex-1 text-sm leading-relaxed text-slate-600">
                  {sector.text}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {sector.products.map((name) => (
                    <li
                      key={name}
                      className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-500"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={industriesPage.ctaTitle}
        text={industriesPage.ctaText}
        whatsappUrl={SITE.whatsapp}
        contactHref={localizedPath(locale, "/contact")}
        whatsappLabel={dict.productsPage.chat}
        contactLabel={dict.productsPage.inquiry}
      />
    </>
  );
}
