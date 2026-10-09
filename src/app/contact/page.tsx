import { ContactSection } from "@/components/ContactSection";
import { JsonLd, breadcrumbSchema, contactPageSchema, enquiryHowToSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Monksays | Manufacturing Quote in India",
  description:
    "Contact Monksays Superfoods Manufacturing Unit in India for softgel, capsule, powder or oil manufacturing. Share product type, quantity and packaging — reply within 1 business day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Contact", href: "/contact" },
          ]),
          contactPageSchema(),
          enquiryHowToSchema(),
        ]}
      />
      <div className="page-header measure-lines relative">
        <div className="container-site pt-28 pb-12 md:pt-32 md:pb-16">
          <p className="eyebrow eyebrow-light">Contact</p>
          <h1 className="heading-section mt-6 max-w-3xl text-cream">
            Contact Monksays Superfoods Manufacturing Unit
          </h1>
          <span
            className="mt-7 block h-px w-full max-w-sm bg-[linear-gradient(90deg,var(--gold),transparent)]"
            aria-hidden
          />
          <p className="text-cream/80 mt-7 max-w-2xl text-[1.0625rem] leading-[1.72] md:text-[1.1875rem]">
            Reach our manufacturing team in India for contract and private-label
            enquiries across softgels, hard capsules, powders and oils. Tell us
            your product type, quantity and packaging needs — we reply within
            one business day.
          </p>
        </div>
      </div>
      <ContactSection id="enquiry" />
    </>
  );
}
