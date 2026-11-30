import { SITE } from "@/lib/site";
import { getActiveContent, getActiveDictionary, getActiveLocale } from "@/lib/server-i18n";
import { localizedPath } from "@/lib/i18n";

/**
 * Structured data (JSON-LD) untuk mesin pencari & AI.
 * Referensi: https://developers.google.com/search/docs/appearance/structured-data
 * Validasi: https://search.google.com/test/rich-results
 */
export default async function JsonLd() {
  const content = await getActiveContent();
  const dict = await getActiveDictionary();
  const locale = await getActiveLocale();
  const homeUrl = `${SITE.url}${localizedPath(locale, "/")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        legalName: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/logo-honicel.png`,
        slogan: SITE.tagline,
        foundingDate: SITE.foundingDate,
        email: SITE.email,
        telephone: `+6285259398309`,
        sameAs: [SITE.instagram, `${SITE.url}`],
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.address.streetAddress,
          addressLocality: SITE.address.addressLocality,
          addressRegion: SITE.address.addressRegion,
          postalCode: SITE.address.postalCode,
          addressCountry: SITE.address.addressCountry,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE.geo.latitude,
          longitude: SITE.geo.longitude,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: "+62-852-5939-8309",
            email: SITE.email,
            areaServed: "ID",
            availableLanguage: ["id", "en"],
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "Manufacturer"],
        "@id": `${SITE.url}/#business`,
        name: SITE.name,
        url: SITE.url,
        image: `${SITE.url}/logo-honicel.png`,
        priceRange: "$$",
        description: dict.meta.description,
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "08:00",
          closes: "17:00",
        },
        parentOrganization: { "@id": `${SITE.url}/#organization` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        description: dict.meta.description,
        inLanguage: locale,
        publisher: { "@id": `${SITE.url}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": homeUrl,
        url: homeUrl,
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage: locale,
        isPartOf: { "@id": `${SITE.url}/#website` },
        breadcrumb: { "@id": `${homeUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${homeUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: dict.common.home, item: homeUrl },
        ],
      },
      {
        "@type": "ItemList",
        name: dict.common.productsAndSolutions,
        itemListElement: content.products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Product",
            name: product.name,
            description: product.description,
            sku: product.slug,
            brand: { "@type": "Brand", name: SITE.name },
            manufacturer: { "@id": `${SITE.url}/#organization` },
            category: product.badge,
            url: `${SITE.url}${localizedPath(locale, `/products/${product.slug}`)}`,
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: content.faqs.map((faq) => ({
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
