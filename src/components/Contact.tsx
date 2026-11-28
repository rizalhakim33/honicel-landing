import { Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { SITE } from "@/lib/site";
import { getActiveContent, getActiveDictionary } from "@/lib/server-i18n";
import ContactForm from "@/components/ContactForm";

/** Section kontak: info kantor + form inquiry. */
export default async function Contact() {
  const dict = await getActiveDictionary();
  const { products } = await getActiveContent();
  const t = dict.contact;

  const details = [
    {
      icon: MapPin,
      title: t.factory,
      body: (
        <>
          Jalan Raya Panjunan No. 4, Babatan,
          <br />
          Sukodono, Sidoarjo,
          <br />
          Jawa Timur 61258 — Indonesia
        </>
      ),
    },
    {
      icon: Phone,
      title: t.phone,
      body: (
        <>
          Tel / WA:{" "}
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-electric-blue hover:underline"
          >
            {SITE.phoneDisplay}
          </a>
        </>
      ),
    },
    {
      icon: Mail,
      title: t.email,
      body: (
        <a href={`mailto:${SITE.email}`} className="hover:text-electric-blue">
          {SITE.email}
        </a>
      ),
    },
    {
      icon: InstagramIcon,
      title: t.instagram,
      body: (
        <a
          href={SITE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-electric-blue hover:underline"
        >
          {SITE.instagramHandle}
        </a>
      ),
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="px-5 py-24 sm:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-electric-blue uppercase">
              {t.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="font-display mt-2 text-3xl font-bold text-slate-navy sm:text-4xl"
            >
              {t.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              {t.subtitle}
            </p>
          </div>

          <address className="space-y-5 not-italic">
            {details.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-electric-blue">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </address>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-200/80 bg-ice-surface p-8 sm:p-10">
            <h3 className="font-display text-xl font-bold text-slate-navy">
              {t.formTitle}
            </h3>
            <p className="mt-1 text-xs text-slate-500">{t.formSubtitle}</p>

            <ContactForm
              products={products.map((p) => p.name)}
              dict={dict.form}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
