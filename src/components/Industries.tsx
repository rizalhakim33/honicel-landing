import {
  Armchair,
  Car,
  DoorOpen,
  Refrigerator,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { getActiveContent, getActiveDictionary } from "@/lib/server-i18n";

const ICONS: Record<string, LucideIcon> = {
  "door-open": DoorOpen,
  armchair: Armchair,
  truck: Truck,
  refrigerator: Refrigerator,
  car: Car,
};

/** Industri yang dilayani. */
export default async function Industries() {
  const dict = await getActiveDictionary();
  const { industries } = await getActiveContent();
  const t = dict.industries;

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="bg-slate-dark px-5 py-20 text-white sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-electric-blue uppercase">
              {t.eyebrow}
            </p>
            <h2
              id="industries-heading"
              className="font-display mt-2 text-3xl font-bold sm:text-4xl"
            >
              {t.title}
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">{t.subtitle}</p>
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {industries.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li
                key={item.label}
                className="space-y-3 rounded-2xl border border-slate-700/70 bg-slate-navy/80 p-6 text-center"
              >
                <Icon className="mx-auto h-7 w-7 text-electric-blue" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold">{item.label}</h3>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
