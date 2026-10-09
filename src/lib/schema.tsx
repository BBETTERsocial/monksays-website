import {
  hasPublicAddress,
  hasPublicEmail,
  hasPublicPhone,
  isPlaceholderValue,
  siteConfig,
} from "./site-config";
import type { FaqItem } from "@/content/shared";

export function organizationSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    legalName: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    logo: `${siteConfig.url}/favicon.svg`,
    image: `${siteConfig.url}/images/hero.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: isPlaceholderValue(siteConfig.address.line1)
        ? undefined
        : siteConfig.address.line1,
      addressLocality: isPlaceholderValue(siteConfig.address.city)
        ? undefined
        : siteConfig.address.city,
      addressRegion: isPlaceholderValue(siteConfig.address.state)
        ? undefined
        : siteConfig.address.state,
      addressCountry: siteConfig.address.country,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    knowsAbout: [
      "Softgel capsule manufacturing",
      "Hard capsule manufacturing",
      "Nutraceutical powder manufacturing",
      "Herbal and Ayurvedic oil manufacturing",
      "Contract manufacturing",
      "Private label manufacturing",
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English"],
      url: `${siteConfig.url}/contact`,
    },
  };

  if (hasPublicEmail()) {
    schema.email = siteConfig.email;
    (schema.contactPoint as Record<string, unknown>).email = siteConfig.email;
  }
  if (hasPublicPhone()) {
    schema.telephone = siteConfig.phone;
    (schema.contactPoint as Record<string, unknown>).telephone =
      siteConfig.phone;
  }
  if (siteConfig.social.linkedin) {
    schema.sameAs = [siteConfig.social.linkedin];
  }
  if (hasPublicAddress() && siteConfig.address.mapUrl) {
    schema.hasMap = siteConfig.address.mapUrl;
  }

  return schema;
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };
}

export function faqPageSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href === "/" ? "" : item.href}`,
    })),
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: `${siteConfig.url}${input.url}`,
    serviceType: input.name,
    image: input.image
      ? `${siteConfig.url}${input.image}`
      : `${siteConfig.url}/images/hero.png`,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function aboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.name}`,
    url: `${siteConfig.url}/about`,
    description:
      "About Monksays Superfoods Manufacturing Unit — a contract and private-label manufacturing partner in India.",
    about: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    url: `${siteConfig.url}/contact`,
    description:
      "Manufacturing enquiry page for softgel, hard capsule, powder and oil projects in India.",
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    about: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };
}

export function serviceItemListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Manufacturing capabilities",
    itemListElement: siteConfig.services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${siteConfig.url}${service.href}`,
    })),
  };
}

export function enquiryHowToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to start a manufacturing enquiry with Monksays",
    description:
      "Share your product type, quantity and packaging needs. Monksays Superfoods Manufacturing Unit replies within one business day.",
    totalTime: "P1D",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Share the brief",
        text: "Tell us the dosage format, estimated quantity, packaging and whether the project is contract or private-label.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Feasibility review",
        text: "We review manufacturing feasibility and reply within one business day.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Project coordination",
        text: "If the brief fits, we coordinate formulation support, production, quality checks, packaging and labeling.",
      },
    ],
  };
}

export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) {
  const payload = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data.map(stripContext) }
    : data;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}

function stripContext(item: Record<string, unknown>): Record<string, unknown> {
  const rest = { ...item };
  delete rest["@context"];
  return rest;
}
