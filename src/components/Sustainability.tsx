import { Leaf } from "lucide-react";
import { getActiveContent, getActiveDictionary } from "@/lib/server-i18n";

/** Sustainability & manfaat hijau. */
export default async function Sustainability() {
  const dict = await getActiveDictionary();
  const { greenBenefits } = await getActiveContent();
  const t = dict.sustainability;

  return (
    <section
      id="sustainability"
      aria-labelledby="sustainability-heading"
      className="px-5 py-24 sm:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <p className="text-xs font-bold tracking-[0.2em] text-electric-blue uppercase">
            {t.eyebrow}
          </p>
          <h2
            id="sustainability-heading"
            className="font-display text-3xl leading-tight font-bold text-slate-navy sm:text-4xl"
          >
            {t.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.p}
          </p>

          <div className="flex items-center gap-3.5 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
            <Leaf className="h-6 w-6 shrink-0 text-electric-blue" aria-hidden="true" />
            <p className="text-xs font-medium text-slate-navy">
              <strong>{t.fscStrong}</strong> {t.fscRest}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {greenBenefits.map((benefit) => (
            <div
              key={benefit.no}
              className="flex items-start gap-3.5 rounded-2xl border border-slate-200/70 bg-ice-surface p-5"
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white ${
                  benefit.accent ? "bg-electric-blue" : "bg-slate-navy"
                }`}
                aria-hidden="true"
              >
                {benefit.no}
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-slate-navy">
                  {benefit.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{benefit.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
