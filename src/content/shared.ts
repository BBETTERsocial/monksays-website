export type FaqItem = {
  question: string;
  answer: string;
};

export type ServiceContent = {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubtext: string;
  overview: string;
  capabilities: string[];
  whyFormat: string;
  customization: string[];
  process: { title: string; description: string }[];
  quality: string;
  packaging: string[];
  privateLabel: string;
  industries: string[];
  cardDescription: string;
  faqs: FaqItem[];
};

export const landingFaqs: FaqItem[] = [
  {
    question: "What products does Monksays manufacture?",
    answer:
      "Monksays Superfoods Manufacturing Unit manufactures softgel capsules, hard capsules, powders and oils in India for nutraceutical, herbal, Ayurvedic and dietary-supplement brands. We support contract and private-label projects from formulation through packaging and labeling.",
  },
  {
    question: "Where is Monksays Superfoods Manufacturing Unit based?",
    answer:
      "Monksays Superfoods Manufacturing Unit is a manufacturing partner based in India. We support brands that need softgel, hard capsule, powder and oil production for domestic and other markets, subject to applicable regulations.",
  },
  {
    question: "Do you offer contract and private label manufacturing?",
    answer:
      "Yes. Monksays provides both contract manufacturing for established brands and private-label manufacturing for companies that want finished products under their own brand. Scope, packaging and labeling are agreed per project after reviewing your brief.",
  },
  {
    question: "Can you help with custom formulation development?",
    answer:
      "Yes. We can support custom formulation development based on your product goals, ingredient preferences and dosage form. Final feasibility depends on the formulation and project scope — share your brief via the enquiry form for a tailored response.",
  },
  {
    question: "What is the minimum order quantity?",
    answer:
      "Minimum order quantity depends on the formulation, dosage form, packaging and project scope. Softgels, hard capsules, powders and oils each have different batch considerations. Request a quote with your product type and estimated quantity for guidance.",
  },
  {
    question: "What packaging and labeling options are available?",
    answer:
      "Packaging and labeling options depend on product type and brand requirements. Typical formats include bottles, jars, blister packs, pouches, sachets and labeled containers. We can discuss formats that suit your market once we review your packaging brief.",
  },
  {
    question: "How long does manufacturing take?",
    answer:
      "Lead times depend on the formulation, raw-material availability, batch size, packaging complexity and regulatory documentation. After we receive your enquiry, we outline indicative timelines for your specific project scope.",
  },
  {
    question: "How do I start a manufacturing project?",
    answer:
      "Share your product type, estimated quantity, packaging needs and any formulation notes through our enquiry form or by calling or messaging WhatsApp. We reply within one business day to discuss next steps for your manufacturing project.",
  },
  {
    question: "Do you manufacture Ayurvedic and herbal products?",
    answer:
      "Yes. Monksays manufactures Ayurvedic and herbal products in India alongside nutraceutical and dietary-supplement formats, including softgels, hard capsules, powders and oils, subject to formulation feasibility and applicable regulations.",
  },
];

export const whyChoose = [
  {
    title: "Consistency across batches",
    description:
      "Process controls and quality checks support repeatable results for your brand’s product specifications.",
  },
  {
    title: "Formulation support",
    description:
      "Collaborate on dosage form, ingredient selection and manufacturing feasibility for your brief.",
  },
  {
    title: "Private label ready",
    description:
      "Build products under your brand identity with packaging and labeling aligned to your requirements.",
  },
  {
    title: "Scalable batch sizes",
    description:
      "Support projects from pilot runs to larger commercial batches based on demand and formulation scope.",
  },
  {
    title: "Packaging under one roof",
    description:
      "Manufacturing, quality checks, packaging and labeling coordinated as one production flow.",
  },
];

export const processSteps = [
  {
    title: "Formulation",
    description:
      "Define composition, dosage form and manufacturing feasibility.",
  },
  {
    title: "Manufacturing",
    description:
      "Produce softgels, capsules, powders or oils to agreed specifications.",
  },
  {
    title: "Quality Checks",
    description: "Verify key quality parameters before packaging proceeds.",
  },
  {
    title: "Packaging",
    description:
      "Fill and pack into formats suited to your product and market.",
  },
  {
    title: "Labeling",
    description: "Apply brand labels and required regulatory information.",
  },
  {
    title: "Finished Product",
    description: "Release finished goods ready for your distribution channel.",
  },
];

export const industries = [
  "Nutraceutical brands",
  "Herbal product companies",
  "Ayurvedic brands",
  "Dietary supplement brands",
  "Wellness and lifestyle brands",
];
