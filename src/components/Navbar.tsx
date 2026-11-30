"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionary";

type Props = {
  locale: Locale;
  /* Hanya data serializable yang dikirim ke client component. */
  nav: Dictionary["nav"];
  changeLanguage: string;
};

/**
 * Sticky navbar + menu mobile (client component).
 * Link section memakai prefix locale supaya tetap berfungsi dari halaman mana pun.
 */
export default function Navbar({ locale, nav, changeLanguage }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href={localizedPath(locale, "/")}
          className="focus:outline-none"
          aria-label={nav.homeAria}
        >
          <Logo eager />
        </Link>

        <nav
          aria-label={nav.mainNavLabel}
          className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex"
        >
          {nav.links.map((link) => (
            <Link
              key={link.href}
              href={localizedPath(locale, link.href)}
              className="transition-colors hover:text-slate-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} label={changeLanguage} />
          <Link
            href={localizedPath(locale, "/contact")}
            className="hidden rounded-full bg-electric-blue px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-electric-hover sm:block"
          >
            {nav.getQuote}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-xl border border-slate-200 p-2.5 text-slate-navy lg:hidden"
            aria-label={open ? nav.closeMenu : nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={nav.mobileNavLabel}
          className="space-y-3 border-b border-slate-100 bg-white px-5 py-4 text-sm font-medium text-slate-600 lg:hidden"
        >
          {nav.links.map((link) => (
            <Link
              key={link.href}
              href={localizedPath(locale, link.href)}
              onClick={() => setOpen(false)}
              className="block py-1.5 hover:text-electric-blue"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={localizedPath(locale, "/contact")}
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-electric-blue px-5 py-2.5 text-center font-semibold text-white"
          >
            {nav.getQuote}
          </Link>
        </nav>
      )}
    </header>
  );
}
