"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, swapLocale, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  label: string;
};

/** Toggle bahasa EN/ID — mempertahankan halaman yang sedang dibuka. */
export default function LanguageSwitcher({ locale, label }: Props) {
  const pathname = usePathname() || `/${locale}`;

  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center rounded-full border border-slate-200 p-0.5"
    >
      {locales.map((item) => {
        const active = item === locale;
        return (
          <Link
            key={item}
            href={swapLocale(pathname, item)}
            hrefLang={item}
            aria-current={active ? "true" : undefined}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase transition-colors ${
              active
                ? "bg-slate-navy text-white"
                : "text-slate-500 hover:text-slate-navy"
            }`}
          >
            {item}
          </Link>
        );
      })}
    </div>
  );
}
