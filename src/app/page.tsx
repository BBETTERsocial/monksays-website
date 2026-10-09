import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Hero } from "@/components/Hero";
import { TrustBadges } from "@/components/TrustBadges";
import { ServiceCard } from "@/components/ServiceCard";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";
import {
  industries,
  landingFaqs,
  processSteps,
  whyChoose,
} from "@/content/shared";
import {
  softgelContent,
  hardGelContent,
  powderContent,
  oilContent,
} from "@/content";
import { JsonLd, faqPageSchema, serviceItemListSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Softgel, Capsule, Powder & Oil Manufacturing | Monksays",
  description:
    "Contract & private-label softgel, hard capsule, powder and oil manufacturing in India for nutraceutical, herbal, Ayurvedic and dietary-supplement brands.",
  path: "/",
});

const serviceCards = [
  { content: softgelContent, iconKey: "softgel" as const },
  { content: hardGelContent, iconKey: "hard-gel" as const },
  { content: powderContent, iconKey: "powder" as const },
  { content: oilContent, iconKey: "oil" as const },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={[faqPageSchema(landingFaqs), serviceItemListSchema()]} />

      <Hero
        brandHeading
        title="Monksays"
        titleLine2="Superfoods Manufacturing Unit"
        subtitle="Contract and private-label softgel, hard capsule, powder and oil manufacturing in India for nutraceutical, herbal, Ayurvedic and dietary-supplement brands."
        primaryCta={{ label: "Get a Manufacturing Quote", href: "/contact" }}
        secondaryCta={{ label: "View Capabilities", href: "#capabilities" }}
        imageSrc="/images/hero.png"
        imageAlt="Monksays Superfoods Manufacturing Unit manufacturing facility in India"
      />

      <TrustBadges />

      <section
        id="capabilities"
        className="surface-cream section-pad"
        aria-labelledby="services-heading"
      >
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What we make</p>
            <h2 id="services-heading" className="heading-section mt-5">
              Manufacturing capabilities
            </h2>
            <p className="lede mt-5">
              Softgels, hard capsules, powders and oils under one partner in
              India — for brand owners, startups and distributors who need
              reliable contract and private-label manufacturing.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
            {serviceCards.map(({ content, iconKey }, index) => (
              <Reveal key={content.slug} delay={index * 70}>
                <ServiceCard
                  title={content.shortTitle}
                  description={content.cardDescription}
                  href={content.href}
                  iconKey={iconKey}
                  index={index}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="surface-paper section-pad"
        aria-labelledby="why-heading"
      >
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Our approach</p>
            <h2 id="why-heading" className="heading-section mt-5">
              Why choose Monksays
            </h2>
            <p className="lede mt-5">
              A manufacturing partner focused on consistency, formulation
              support and private-label readiness for supplement brands.
            </p>
          </Reveal>

          <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-8">
            {whyChoose.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 60}
                className="spec-row"
              >
                <span className="marker-num text-gold-deep text-xs">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="heading-sub mt-3 text-[1.125rem]">{item.title}</h3>
                <p className="text-muted mt-2.5 text-[0.9375rem] leading-relaxed text-pretty">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps steps={processSteps} />

      <section
        className="surface-cream section-pad"
        aria-labelledby="industries-heading"
      >
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Who we serve</p>
            <h2 id="industries-heading" className="heading-section mt-5">
              Industries served
            </h2>
            <p className="lede mt-5">
              Monksays Superfoods Manufacturing Unit supports brands across
              nutraceutical and traditional wellness categories in India.
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
            {industries.map((item, index) => (
              <Reveal
                as="li"
                key={item}
                delay={index * 60}
                className="spec-row font-display text-forest flex items-center gap-3 text-[0.9375rem] font-medium"
              >
                <Check className="text-gold h-4 w-4 shrink-0" aria-hidden />
                {item}
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-10 border-t border-[var(--line)] pt-7">
            <p className="text-muted max-w-3xl text-[0.9375rem] leading-relaxed">
              Explore{" "}
              <Link
                href="/softgel-capsule-manufacturing"
                className="link-inline"
              >
                softgels
              </Link>
              ,{" "}
              <Link href="/hard-capsule-manufacturing" className="link-inline">
                hard capsules
              </Link>
              ,{" "}
              <Link href="/powder-manufacturing" className="link-inline">
                powders
              </Link>{" "}
              and{" "}
              <Link href="/oil-manufacturing" className="link-inline">
                oils
              </Link>
              , or{" "}
              <Link href="/contact" className="link-inline">
                contact us
              </Link>{" "}
              to discuss your project.
            </p>
            <Link href="/contact" className="link-sweep mt-5">
              Start a manufacturing enquiry
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <FAQAccordion faqs={landingFaqs} />
      <ContactSection />
    </>
  );
}
