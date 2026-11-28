import Link from "next/link";

type Props = {
  title: string;
  text: string;
  whatsappUrl: string;
  contactHref: string;
  whatsappLabel: string;
  contactLabel: string;
};

/** Band ajakan di akhir halaman turunan. */
export default function CtaBand({
  title,
  text,
  whatsappUrl,
  contactHref,
  whatsappLabel,
  contactLabel,
}: Props) {
  return (
    <section className="bg-slate-dark px-5 py-16 text-white sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mt-2 text-sm text-slate-400">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-electric-blue px-6 py-3 text-sm font-semibold transition-all hover:bg-electric-hover"
          >
            {whatsappLabel}
          </a>
          <Link
            href={contactHref}
            className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold transition-all hover:border-white"
          >
            {contactLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
