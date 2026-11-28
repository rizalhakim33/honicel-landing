import { InstagramIcon } from "@/components/InstagramIcon";
import Logo from "@/components/Logo";
import { SITE } from "@/lib/site";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionary";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export default function Footer({ locale, dict }: Props) {
  return (
    <footer className="border-t border-slate-800 bg-slate-dark px-5 py-14 text-slate-400 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="space-y-3">
          <a href="#top" aria-label={dict.nav.homeAria}>
            <Logo variant="light" className="h-7 w-auto" />
          </a>
          <p className="max-w-sm text-xs text-slate-400">
            {SITE.name} — {SITE.address.full}
          </p>
        </div>

        <div className="flex flex-col gap-3 text-xs sm:items-end">
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-slate-navy px-4 py-2 font-medium text-white transition-colors hover:bg-electric-blue"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>{dict.footer.follow(SITE.instagramHandle)}</span>
          </a>
          <p>
            © {SITE.copyrightYear} {SITE.name}. {dict.footer.rights}
          </p>
          <a
            href={localizedPath(locale, "/")}
            className="transition-colors hover:text-white"
          >
            honicelindonesia.co.id
          </a>
        </div>
      </div>
    </footer>
  );
}
