import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Sustainability from "@/components/Sustainability";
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
  const path = localizedPath(locale, "/sustainability");

  return {
    title: dict.meta.sustainabilityTitle,
    description: dict.meta.sustainabilityDescription,
    alternates: {
      canonical: path,
      languages: {
        en: "/en/sustainability",
        id: "/id/sustainability",
        "x-default": "/en/sustainability",
      },
    },
    openGraph: {
      url: path,
      title: `${dict.meta.sustainabilityTitle} | ${SITE.name}`,
      description: dict.meta.sustainabilityDescription,
      locale: dict.meta.ogLocale,
      images: [{ ...OG_IMAGE, alt: dict.meta.ogAlt }],
    },
  };
}

export default async function SustainabilityPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const { sustainabilityPage } = getContent(locale);
  const home = localizedPath(locale, "/");

  return (
    <>
      <PageHero
        title={sustainabilityPage.heroTitle}
        intro={sustainabilityPage.heroIntro}
        crumbs={[
          { label: dict.common.home, href: home },
          { label: dict.sustainability.eyebrow },
        ]}
      />

      <Sustainability />

      <section
        aria-labelledby="cycle-heading"
        className="border-y border-slate-200/60 bg-ice-surface px-5 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2
              id="cycle-heading"
              className="font-display text-2xl font-bold text-slate-navy sm:text-3xl"
            >
              {sustainabilityPage.cycleTitle}
            </h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              {sustainabilityPage.cycleIntro}
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sustainabilityPage.cycle.map((step) => (
              <li
                key={step.no}
                className="rounded-2xl border border-slate-200/70 bg-white p-6"
              >
                <span
                  className="font-display text-sm font-bold text-electric-blue"
                  aria-hidden="true"
                >
                  {step.no}
                </span>
                <h3 className="font-display mt-2 text-base font-bold text-slate-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="compliance-heading"
        className="px-5 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2
              id="compliance-heading"
              className="font-display text-2xl font-bold text-slate-navy sm:text-3xl"
            >
              {sustainabilityPage.complianceTitle}
            </h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              {sustainabilityPage.complianceIntro}
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {sustainabilityPage.compliance.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-slate-200/70 bg-ice-surface p-6"
              >
                <h3 className="font-display text-base font-bold text-slate-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={sustainabilityPage.ctaTitle}
        text={sustainabilityPage.ctaText}
        whatsappUrl={SITE.whatsapp}
        contactHref={localizedPath(locale, "/contact")}
        whatsappLabel={dict.productsPage.chat}
        contactLabel={dict.productsPage.inquiry}
      />
    </>
  );
}
