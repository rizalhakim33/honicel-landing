import type { Metadata } from "next";
import { notFound } from "next/navigation";

import About from "@/components/About";
import CtaBand from "@/components/CtaBand";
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
  const path = localizedPath(locale, "/about");

  return {
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    alternates: {
      canonical: path,
      languages: {
        en: "/en/about",
        id: "/id/about",
        "x-default": "/en/about",
      },
    },
    openGraph: {
      url: path,
      title: `${dict.meta.aboutTitle} | ${SITE.name}`,
      description: dict.meta.aboutDescription,
      locale: dict.meta.ogLocale,
      images: [{ ...OG_IMAGE, alt: dict.meta.ogAlt }],
    },
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const { aboutPage } = getContent(locale);
  const home = localizedPath(locale, "/");

  return (
    <>
      <PageHero
        title={aboutPage.heroTitle}
        intro={aboutPage.heroIntro}
        crumbs={[
          { label: dict.common.home, href: home },
          { label: dict.about.eyebrow },
        ]}
      />

      <About />

      <section
        aria-labelledby="capabilities-heading"
        className="border-y border-slate-200/60 bg-ice-surface px-5 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2
              id="capabilities-heading"
              className="font-display text-2xl font-bold text-slate-navy sm:text-3xl"
            >
              {aboutPage.capabilitiesTitle}
            </h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              {aboutPage.capabilitiesIntro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aboutPage.capabilities.map((item, index) => (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200/70 bg-white p-6"
              >
                <span
                  className="text-xs font-bold text-electric-blue"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-2 text-base font-bold text-slate-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="values-heading"
        className="px-5 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2
              id="values-heading"
              className="font-display text-2xl font-bold text-slate-navy sm:text-3xl"
            >
              {aboutPage.valuesTitle}
            </h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              {aboutPage.valuesIntro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {aboutPage.values.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl bg-blue-50/70 p-6"
              >
                <h3 className="font-display text-base font-bold text-slate-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={aboutPage.ctaTitle}
        text={aboutPage.ctaText}
        whatsappUrl={SITE.whatsapp}
        contactHref={localizedPath(locale, "/contact")}
        whatsappLabel={dict.productsPage.chat}
        contactLabel={dict.productsPage.inquiry}
      />
    </>
  );
}
