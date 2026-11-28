/** Tipe kamus teks antarmuka (bukan konten produk). */

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogLocale: string;
    ogAlt: string;
    productsTitle: string;
    productsDescription: string;
    productsOgDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    sustainabilityTitle: string;
    sustainabilityDescription: string;
    industriesTitle: string;
    industriesDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  common: {
    home: string;
    productsAndSolutions: string;
    readMore: string;
    viewAll: string;
    skipToContent: string;
    changeLanguage: string;
    viewDetails: (name: string) => string;
  };
  topBar: { dutchTech: string };
  nav: {
    links: { href: string; label: string }[];
    getQuote: string;
    openMenu: string;
    closeMenu: string;
    homeAria: string;
    mainNavLabel: string;
    mobileNavLabel: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    ctaProducts: string;
    ctaSustainability: string;
    heritage: string;
    dutchTech: string;
    fscAvailable: string;
    imageAlt: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1Rest: string;
    p2: string;
  };
  productsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    inquire: string;
    inquireAria: (name: string) => string;
    rdTitle: string;
    rdText: string;
    rdCta: string;
  };
  sustainability: {
    eyebrow: string;
    title: string;
    p: string;
    fscStrong: string;
    fscRest: string;
  };
  industries: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    factory: string;
    phone: string;
    email: string;
    instagram: string;
    formTitle: string;
    formSubtitle: string;
  };
  form: {
    fullName: string;
    companyName: string;
    email: string;
    phone: string;
    productInterest: string;
    message: string;
    fullNamePh: string;
    companyPh: string;
    emailPh: string;
    phonePh: string;
    messagePh: string;
    submit: string;
    successStart: string;
    successStrong: string;
    successRest: string;
    successLink: string;
    successTail: string;
    messageGreeting: string;
    messageName: string;
    messageCompany: string;
    messageEmail: string;
    messagePhone: string;
    messageProduct: string;
    messageNotes: string;
    messageClosing: string;
  };
  footer: {
    follow: (handle: string) => string;
    rights: string;
  };
  whatsapp: {
    aria: string;
    title: string;
    label: string;
  };
  productsPage: {
    eyebrow: string;
    title: string;
    description: string;
    catalogAria: string;
    detailsAria: (name: string) => string;
    viewDetails: string;
    customTitle: string;
    customText: string;
    consult: string;
    ctaTitle: string;
    ctaText: string;
    chat: string;
    inquiry: string;
  };
  productPage: {
    requestQuote: string;
    allProducts: string;
    overview: string;
    customSpecTitle: string;
    customSpecText: string;
    specifications: string;
    keyFeatures: string;
    applications: string;
    faqTitle: (name: string) => string;
    related: string;
    ctaTitle: (name: string) => string;
    ctaText: string;
    chat: string;
    inquiry: string;
    visualCaption: string;
    recyclable: string;
    metaSuffix: string;
  };
  notFound: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    description: string;
    home: string;
    contact: string;
  };
};
