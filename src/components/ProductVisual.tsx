type Props = {
  /** Warna aksen inti heksagon */
  accent?: string;
  label?: string;
  /** Label kecil di atas nama produk */
  caption?: string;
  /** Badge di kanan bawah */
  recyclableLabel?: string;
};

/**
 * Visual heksagon dekoratif untuk halaman produk
 * (pengganti foto produk — silakan ganti dengan next/image saat foto tersedia).
 */
export default function ProductVisual({
  accent = "#1677FF",
  label = "Honeycomb Structure",
  caption = "Product",
  recyclableLabel = "100% Recyclable",
}: Props) {
  return (
    <div className="relative flex aspect-[4/3] w-full items-center justify-center rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
      <svg
        className="h-full w-full"
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <polygon points="120,24 156,45 156,87 120,108 84,87 84,45" stroke="#CBD5E1" strokeWidth="2.5" fill="#F8FAFC" />
        <polygon points="156,87 192,108 192,150 156,171 120,150 120,108" stroke="#CBD5E1" strokeWidth="2.5" fill="#F8FAFC" />
        <polygon points="84,87 120,108 120,150 84,171 48,150 48,108" stroke="#CBD5E1" strokeWidth="2.5" fill="#F8FAFC" />
        <polygon points="120,150 156,171 156,213 120,234 84,213 84,171" stroke="#CBD5E1" strokeWidth="2.5" fill="#F8FAFC" />
        <polygon points="120,78 156,99 156,141 120,162 84,141 84,99" fill={accent} />
        <circle cx="182" cy="54" r="10" fill="#2B394A" />
      </svg>

      <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur">
        <div>
          <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            {caption}
          </div>
          <div className="text-sm font-bold text-slate-navy">{label}</div>
        </div>
        <span
          className="rounded-lg px-2.5 py-1 text-xs font-bold text-white"
          style={{ backgroundColor: accent }}
        >
          {recyclableLabel}
        </span>
      </div>
    </div>
  );
}
