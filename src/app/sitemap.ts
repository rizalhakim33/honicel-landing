import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { CONTENT } from "@/lib/content";
import { locales, localizedPath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const paths = [
    { path: "/", changeFrequency: "monthly" as const, priority: 1 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/products", changeFrequency: "weekly" as const, priority: 0.9 },
    ...CONTENT.en.products.map((product) => ({
      path: `/products/${product.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { path: "/sustainability", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/industries", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.7 },
  ];

  return paths.flatMap(({ path, changeFrequency, priority }) =>
    locales.map((locale) => ({
      url: `${SITE.url}${localizedPath(locale, path)}`,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          en: `${SITE.url}${localizedPath("en", path)}`,
          id: `${SITE.url}${localizedPath("id", path)}`,
          "x-default": `${SITE.url}${localizedPath("en", path)}`,
        },
      },
    })),
  );
}
