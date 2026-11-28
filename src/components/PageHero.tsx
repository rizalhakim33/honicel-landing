import Breadcrumb, { type Crumb } from "@/components/Breadcrumb";

type Props = {
  title: string;
  intro: string;
  crumbs: Crumb[];
};

/**
 * Header standar halaman turunan (bukan beranda).
 * Eyebrow sengaja tidak dipakai karena section di bawahnya sudah punya eyebrow sendiri.
 */
export default function PageHero({ title, intro, crumbs }: Props) {
  return (
    <section className="bg-gradient-to-b from-ice-surface to-white px-5 pt-8 pb-4 sm:px-8 sm:pb-6">
      <div className="mx-auto max-w-6xl">
        <Breadcrumb items={crumbs} />

        <div className="mt-8 max-w-3xl">
          <h1 className="font-display text-4xl leading-tight font-extrabold text-slate-navy sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{intro}</p>
        </div>
      </div>
    </section>
  );
}
