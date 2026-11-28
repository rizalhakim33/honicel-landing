import { Mail, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { SITE } from "@/lib/site";
import type { Dictionary } from "@/lib/dictionary";

/** Bar kontak atas (telepon, email, Instagram). */
export default function TopBar({ dict }: { dict: Dictionary }) {
  return (
    <div className="border-b border-slate-800 bg-slate-dark px-5 py-2.5 text-xs text-slate-300 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-electric-blue" aria-hidden="true" />
            <span>{SITE.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="hidden items-center gap-1.5 transition-colors hover:text-white sm:flex"
          >
            <Mail className="h-3.5 w-3.5 text-electric-blue" aria-hidden="true" />
            <span>{SITE.email}</span>
          </a>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden text-slate-400 md:inline">
            {dict.topBar.dutchTech}
          </span>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-medium text-white transition-colors hover:text-electric-blue"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-electric-blue" />
            <span>{SITE.instagramHandle}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
