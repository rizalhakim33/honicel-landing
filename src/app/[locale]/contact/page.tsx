import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Contact from "@/components/Contact";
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
  const path = localizedPath(locale, "/contact");

  return {
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
    alternates: {
      canonical: path,
      languages: {
        en: "/en/contact",
        id: "/id/contact",
        "x-default": "/en/contact",
      },
    },
    openGraph: {
      url: path,
      title: `${dict.meta.contactTitle} | ${SITE.name}`,
      description: dict.meta.contactDescription,
      locale: dict.meta.ogLocale,
      images: [{ ...OG_IMAGE, alt: dict.meta.ogAlt }],
    },
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const { contactPage } = getContent(locale);
  const home = localizedPath(locale, "/");

  return (
    <>
      <PageHero
        title={contactPage.heroTitle}
        intro={contactPage.heroIntro}
        crumbs={[
          { label: dict.common.home, href: home },
          { label: dict.contact.eyebrow },
        ]}
      />

      <Contact />

      <section
        aria-labelledby="steps-heading"
        className="border-y border-slate-200/60 bg-ice-surface px-5 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2
              id="steps-heading"
              className="font-display text-2xl font-bold text-slate-navy sm:text-3xl"
            >
              {contactPage.stepsTitle}
            </h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              {contactPage.stepsIntro}
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {contactPage.steps.map((step) => (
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

      <section aria-labelledby="visit-heading" className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 rounded-3xl bg-slate-dark p-8 text-white sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2
              id="visit-heading"
              className="font-display text-2xl font-bold sm:text-3xl"
            >
              {contactPage.visitTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {contactPage.visitText}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-electric-blue px-6 py-3 text-sm font-semibold transition-all hover:bg-electric-hover"
            >
              {dict.productsPage.chat}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
