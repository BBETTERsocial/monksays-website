/**
 * Single source of truth for business details.
 * Replace all PLACEHOLDER values before go-live.
 */
export const siteConfig = {
  name: "Monksays Superfoods Manufacturing Unit",
  shortName: "Monksays",
  tagline: "Contract & private-label manufacturing for supplement brands",
  description:
    "Contract and private-label manufacturer of nutraceutical, herbal, Ayurvedic and dietary-supplement products in India — softgels, hard capsules, powders and oils.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.monksays.com",

  /** PLACEHOLDER — replace with real contact details */
  phone: "+91-XXXXXXXXXX",
  phoneHref: "tel:+91XXXXXXXXXX",
  whatsapp: "+91-XXXXXXXXXX",
  whatsappHref: "https://wa.me/91XXXXXXXXXX",
  email: "enquiries@XXXXXXXX.com",
  emailHref: "mailto:enquiries@XXXXXXXX.com",

  address: {
    line1: "[Street / Industrial Area — PLACEHOLDER]",
    line2: "[City], [State] [PIN] — PLACEHOLDER",
    city: "[City]",
    state: "[State]",
    country: "India",
    mapUrl: "https://maps.google.com/?q=Monksays+Superfoods+Manufacturing+Unit",
  },

  workingHours: "Monday – Saturday, 9:00 AM – 6:00 PM IST",

  social: {
    linkedin: "", // PLACEHOLDER — add URL when available
  },

  /**
   * Certifications — leave value empty to hide a badge.
   * Only set a value when you hold a valid, current certificate.
   */
  certifications: [
    { label: "GMP", value: "" }, // PLACEHOLDER e.g. "GMP Certified"
    { label: "FSSAI", value: "" }, // PLACEHOLDER e.g. "Lic. No. XXXXX"
    { label: "ISO", value: "" }, // PLACEHOLDER e.g. "ISO 9001:2015"
  ] as const,

  /** Capacity / trust stats — leave empty; never invent numbers */
  stats: [] as { label: string; value: string }[],

  nav: [
    { label: "About", href: "/about" },
    { label: "Softgels", href: "/softgel-capsule-manufacturing" },
    { label: "Capsules", href: "/hard-capsule-manufacturing" },
    { label: "Powders", href: "/powder-manufacturing" },
    { label: "Oils", href: "/oil-manufacturing" },
    { label: "Contact", href: "/contact" },
  ] as const,

  services: [
    {
      slug: "softgel-capsule-manufacturing",
      title: "Softgel Capsule Manufacturing",
      shortTitle: "Softgel Capsules",
      href: "/softgel-capsule-manufacturing",
    },
    {
      slug: "hard-capsule-manufacturing",
      title: "Hard Capsule Manufacturing",
      shortTitle: "Hard Capsules",
      href: "/hard-capsule-manufacturing",
    },
    {
      slug: "powder-manufacturing",
      title: "Powder Manufacturing",
      shortTitle: "Powders",
      href: "/powder-manufacturing",
    },
    {
      slug: "oil-manufacturing",
      title: "Oil Manufacturing",
      shortTitle: "Oils",
      href: "/oil-manufacturing",
    },
  ] as const,

  disclaimer:
    "Product claims are the responsibility of the brand owner. Manufacturing subject to applicable regulations.",
} as const;

export type SiteConfig = typeof siteConfig;

export function getActiveCertifications() {
  return siteConfig.certifications.filter((c) => c.value.trim().length > 0);
}

/** True when a config value is still a placeholder (exclude from public schema). */
export function isPlaceholderValue(value: string): boolean {
  return /X{4,}|PLACEHOLDER|^\[[^\]]+\]$|XXXXXXXX/i.test(value);
}

export function hasPublicPhone() {
  return !isPlaceholderValue(siteConfig.phone);
}

export function hasPublicEmail() {
  return !isPlaceholderValue(siteConfig.email);
}

export function hasPublicAddress() {
  return (
    !isPlaceholderValue(siteConfig.address.line1) &&
    !isPlaceholderValue(siteConfig.address.city)
  );
}

/** Safe public location until the owner publishes a full industrial address. */
export function publicLocationLine() {
  if (hasPublicAddress()) {
    return `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.country}`;
  }
  return "India";
}
