import { SITE } from "@/lib/site";
import { getActiveContent, getActiveDictionary } from "@/lib/server-i18n";

/** About PT. Honicel Indonesia + statistik kunci. */
export default async function About() {
  const dict = await getActiveDictionary();
  const { stats } = await getActiveContent();
  const t = dict.about;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-slate-100 px-5 py-20 sm:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <p className="text-xs font-bold tracking-[0.2em] text-electric-blue uppercase">
            {t.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="font-display text-3xl leading-tight font-bold text-slate-navy sm:text-4xl"
          >
            {t.title}
          </h2>
          <p className="text-base leading-relaxed text-slate-600">
            <strong>{SITE.name}</strong> {t.p1Rest}
          </p>
          <p className="text-sm leading-relaxed text-slate-500 sm:text-base">
            {t.p2}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-6">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-3xl border border-slate-200/70 bg-ice-surface p-6"
            >
              <div
                className={`font-display text-3xl font-extrabold sm:text-4xl ${
                  stat.accent ? "text-electric-blue" : "text-slate-navy"
                }`}
              >
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-slate-navy">
                {stat.title}
              </div>
              <p className="mt-1 text-xs text-slate-500">{stat.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
