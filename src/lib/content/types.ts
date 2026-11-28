/** Tipe data konten yang dipakai bersama oleh versi EN & ID. */

export type ProductIcon = "hexagon" | "box" | "scissors" | "layers" | "shield-check";
export type ProductTone = "blue" | "slate";

export type Product = {
  slug: string;
  name: string;
  description: string;
  badge: string;
  icon: ProductIcon;
  tone: ProductTone;
  headline: string;
  longDescription: string[];
  features: { title: string; text: string }[];
  applications: string[];
  specs: { label: string; value: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export type Stat = {
  value: string;
  title: string;
  text: string;
  accent: boolean;
};

export type GreenBenefit = {
  no: string;
  title: string;
  text: string;
  accent: boolean;
};

export type Industry = {
  icon: string;
  label: string;
};

export type Faq = { q: string; a: string };

export type DetailCard = { title: string; text: string };
export type NumberedStep = { no: string; title: string; text: string };
export type SectorDetail = { title: string; text: string; products: string[] };

/** Isi tambahan halaman /about. */
export type AboutPageContent = {
  heroTitle: string;
  heroIntro: string;
  capabilitiesTitle: string;
  capabilitiesIntro: string;
  capabilities: DetailCard[];
  valuesTitle: string;
  valuesIntro: string;
  values: DetailCard[];
  ctaTitle: string;
  ctaText: string;
};

/** Isi tambahan halaman /sustainability. */
export type SustainabilityPageContent = {
  heroTitle: string;
  heroIntro: string;
  cycleTitle: string;
  cycleIntro: string;
  cycle: NumberedStep[];
  complianceTitle: string;
  complianceIntro: string;
  compliance: DetailCard[];
  ctaTitle: string;
  ctaText: string;
};

/** Isi tambahan halaman /industries. */
export type IndustriesPageContent = {
  heroTitle: string;
  heroIntro: string;
  sectorsTitle: string;
  sectorsIntro: string;
  sectors: SectorDetail[];
  ctaTitle: string;
  ctaText: string;
};

/** Isi tambahan halaman /contact. */
export type ContactPageContent = {
  heroTitle: string;
  heroIntro: string;
  stepsTitle: string;
  stepsIntro: string;
  steps: NumberedStep[];
  visitTitle: string;
  visitText: string;
};

export type Content = {
  products: Product[];
  stats: Stat[];
  greenBenefits: GreenBenefit[];
  industries: Industry[];
  faqs: Faq[];
  aboutPage: AboutPageContent;
  sustainabilityPage: SustainabilityPageContent;
  industriesPage: IndustriesPageContent;
  contactPage: ContactPageContent;
};
