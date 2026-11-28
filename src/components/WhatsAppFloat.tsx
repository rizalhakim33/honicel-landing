import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { Dictionary } from "@/lib/dictionary";

/**
 * Tombol WhatsApp mengambang (floating) — selalu terlihat di semua halaman.
 * Mengarah ke click-to-chat WhatsApp tanpa pesan awal.
 */
export default function WhatsAppFloat({ dict }: { dict: Dictionary }) {
  return (
    <div className="fixed right-5 bottom-5 z-50 print:hidden">
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dict.whatsapp.aria}
        title={dict.whatsapp.title}
        className="group relative flex items-center gap-3 rounded-full bg-[#25D366] py-3.5 pr-4 pl-4 text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition-all hover:bg-[#1EBE5A] hover:shadow-[0_10px_28px_rgba(37,211,102,0.55)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:pr-5"
      >
        {/* Pulse kecil sebagai penarik perhatian */}
        <span
          className="absolute -top-1 -right-1 h-3.5 w-3.5 animate-ping rounded-full bg-[#25D366]/70"
          aria-hidden="true"
        />
        <span
          className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#25D366]"
          aria-hidden="true"
        />

        <WhatsAppIcon className="h-6 w-6 shrink-0" />

        <span className="hidden text-sm font-semibold whitespace-nowrap sm:block">
          {dict.whatsapp.label}
        </span>
      </a>
    </div>
  );
}
