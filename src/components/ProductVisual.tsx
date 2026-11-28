import Image from "next/image";

type Props = {
  /** Path gambar produk, mis. /products/honeycomb-pallets.jpg */
  src: string;
  /** Alt text — biasanya nama produk. */
  alt: string;
  /** Label kecil di atas nama produk */
  caption?: string;
  /** Badge di kanan bar bawah */
  recyclableLabel?: string;
  /** Set true untuk gambar hero (LCP) di halaman detail produk. */
  priority?: boolean;
  sizes?: string;
};

/** Kartu foto produk dengan bar label di bagian bawah. */
export default function ProductVisual({
  src,
  alt,
  caption = "Product",
  recyclableLabel,
  priority = false,
  sizes = "(min-width: 1024px) 480px, 100vw",
}: Props) {
  return (
    <figure className="w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
      <div className="relative aspect-[4/3] w-full bg-white">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-contain p-4"
        />
      </div>

      <figcaption className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            {caption}
          </div>
          <div className="truncate text-sm font-bold text-slate-navy">{alt}</div>
        </div>
        {recyclableLabel && (
          <span className="shrink-0 rounded-lg bg-electric-blue px-2.5 py-1 text-xs font-bold whitespace-nowrap text-white">
            {recyclableLabel}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
