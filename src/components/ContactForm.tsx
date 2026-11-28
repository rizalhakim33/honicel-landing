"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { Dictionary } from "@/lib/dictionary";

type Props = {
  products: string[];
  dict: Dictionary["form"];
};

/** Form inquiry (client component) — submit membuka WhatsApp dengan pesan terisi otomatis. */
export default function ContactForm({ products, dict }: Props) {
  const [sent, setSent] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    // Honeypot sederhana anti-spam
    const honeypot = (form.elements.namedItem("company_website") as HTMLInputElement | null)
      ?.value;
    if (honeypot) return;

    const data = new FormData(form);
    const message = [
      dict.messageGreeting,
      "",
      `${dict.messageName}: ${data.get("fullName")}`,
      `${dict.messageCompany}: ${data.get("companyName")}`,
      `${dict.messageEmail}: ${data.get("email")}`,
      `${dict.messagePhone}: ${data.get("phone")}`,
      `${dict.messageProduct}: ${data.get("productInterest")}`,
      `${dict.messageNotes}: ${String(data.get("message") ?? "").trim() || "-"}`,
      "",
      dict.messageClosing,
    ].join("\n");

    const url = `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, "_blank", "noopener,noreferrer");

    // Jika popup diblokir browser, tampilkan link cadangan
    setFallbackUrl(opened ? null : url);
    setSent(true);
    setError(null);
    form.reset();
  }

  const fieldClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-electric-blue focus:outline-none";
  const labelClass = "mb-1.5 block text-xs font-semibold text-slate-navy";

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate={false}>
        {/* Honeypot — tersembunyi dari manusia */}
        <input
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="full-name" className={labelClass}>
              {dict.fullName} *
            </label>
            <input
              id="full-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder={dict.fullNamePh}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="company-name" className={labelClass}>
              {dict.companyName} *
            </label>
            <input
              id="company-name"
              name="companyName"
              type="text"
              required
              autoComplete="organization"
              placeholder={dict.companyPh}
              className={fieldClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="work-email" className={labelClass}>
              {dict.email} *
            </label>
            <input
              id="work-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={dict.emailPh}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>
              {dict.phone} *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder={dict.phonePh}
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="product-interest" className={labelClass}>
            {dict.productInterest}
          </label>
          <select
            id="product-interest"
            name="productInterest"
            className={`${fieldClass} text-slate-navy`}
          >
            {products.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            {dict.message}
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            placeholder={dict.messagePh}
            className={fieldClass}
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-electric-blue py-3.5 text-sm font-semibold text-white transition-all hover:bg-electric-hover"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {dict.submit}
        </button>
      </form>

      <div role="status" aria-live="polite">
        {sent && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-medium text-emerald-700">
            {dict.successStart} <strong>{dict.successStrong}</strong>{" "}
            {dict.successRest}
            {fallbackUrl && (
              <>
                {" "}
                <a
                  href={fallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-emerald-900"
                >
                  {dict.successLink}
                </a>{" "}
                {dict.successTail}
              </>
            )}
          </div>
        )}
        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm font-medium text-red-700">
            {error}
          </div>
        )}
      </div>
    </>
  );
}
