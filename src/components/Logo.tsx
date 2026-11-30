import Image from "next/image";
import { SITE } from "@/lib/site";

type LogoProps = {
  /** dark = teks navy untuk latar terang, light = putih untuk latar gelap */
  variant?: "dark" | "light";
  className?: string;
  /** Nama perusahaan yang tampil di samping emblem (juga accessible name). */
  title?: string;
  /** Tagline brand yang tampil di bawah nama perusahaan. */
  tagline?: string;
  /** Muat emblem segera — untuk navbar yang selalu berada di atas fold. */
  eager?: boolean;
};

/** Dimensi asli emblem (PNG transparan). */
const EMBLEM = { width: 1272, height: 1434 } as const;

/** Lebar render emblem: 36px (mobile) / 44px (sm+). */
const EMBLEM_SIZES = "(max-width: 640px) 36px, 44px";

/**
 * Emblem Honicel + wordmark teks di sebelahnya:
 * nama perusahaan ("PT. Honicel Indonesia") dan tagline.
 */
export default function Logo({
  variant = "dark",
  className = "",
  title = SITE.name,
  tagline = SITE.tagline,
  eager = false,
}: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 ${className}`}>
      <Image
        src="/logo-honicel.png"
        alt=""
        width={EMBLEM.width}
        height={EMBLEM.height}
        sizes={EMBLEM_SIZES}
        aria-hidden="true"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="h-9 w-auto shrink-0 sm:h-11"
      />
      <span className="flex min-w-0 flex-col gap-y-0.5">
        <span
          className={`text-xs leading-tight font-bold tracking-tight sm:text-sm lg:text-[15px] ${
            isLight ? "text-white" : "text-slate-navy"
          }`}
        >
          {title}
        </span>
        <span
          className={`hidden text-[11px] leading-snug md:block ${
            isLight ? "text-slate-400" : "text-slate-500"
          }`}
        >
          {tagline}
        </span>
      </span>
    </span>
  );
}
