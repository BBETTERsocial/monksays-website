import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { ServiceContent } from "@/content/shared";
import { services } from "@/content";
import { Hero } from "@/components/Hero";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Reveal } from "@/components/Reveal";
import {
  JsonLd,
  breadcrumbSchema,
  faqPageSchema,
  serviceSchema,
} from "@/lib/schema";

const serviceHeroImages: Record<string, string> = {
  "softgel-capsule-manufacturing": "/images/softgel-natural.jpg",
  "hard-capsule-manufacturing": "/images/hardcap-natural.jpg",
  "powder-manufacturing": "/images/powder-natural.jpg",
  "oil-manufacturing": "/images/oil-natural.jpg",
};

export function ServicePage({ content }: { content: ServiceContent }) {
  const related = services.filter((s) => s.slug !== content.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: content.title, href: content.href },
          ]),
          serviceSchema({
            name: content.title,
            description: content.metaDescription,
            url: content.href,
            image: serviceHeroImages[content.slug],
          }),
          faqPageSchema(content.faqs),
        ]}
      />

      <Hero
        eyebrow="Manufacturing capability"
        title={content.heroHeadline}
        subtitle={content.heroSubtext}
        primaryCta={{ label: "Request a Quote", href: "/contact" }}
        secondaryCta={{ label: "All capabilities", href: "/#capabilities" }}
        imageSrc={serviceHeroImages[content.slug] ?? "/images/hero.png"}
        imageAlt={`${content.title} at Monksays Superfoods Manufacturing Unit`}
      />

      <section
        className="surface-cream section-pad"
        aria-labelledby="overview-heading"
      >
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Overview</p>
            <h2 id="overview-heading" className="heading-section mt-5">
              {content.shortTitle} manufacturing at a glance
            </h2>
            <p className="prose-answer mt-6">{content.overview}</p>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={100}>
            <div className="border-t border-[var(--line-strong)] pt-7">
              <p className="label-caps">Capabilities</p>
              <p className="text-muted mt-3 text-sm leading-relaxed">
                Core manufacturing capabilities for this dosage format.
              </p>
              <ul className="mt-7">
                {content.capabilities.map((item) => (
                  <li
                    key={item}
                    className="text-charcoal flex gap-3 border-t border-[var(--line)] py-3.5 text-[0.9375rem]"
                  >
                    <Check
                      className="text-leaf mt-1 h-4 w-4 shrink-0"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="surface-paper section-pad"
        aria-labelledby="why-heading"
      >
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Format fit</p>
            <h2 id="why-heading" className="heading-section mt-5">
              Why this format
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={80}>
            <p className="prose-answer text-[1.125rem] leading-[1.75]">
              {content.whyFormat}
            </p>
          </Reveal>
        </div>
      </section>

      <section
        className="surface-cream section-pad"
        aria-labelledby="custom-heading"
      >
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Options</p>
            <h2 id="custom-heading" className="heading-section mt-5">
              Customization options
            </h2>
            <p className="lede mt-5">
              Options are confirmed per project based on formulation feasibility
              and brand requirements.
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
            {content.customization.map((item, index) => (
              <Reveal
                as="li"
                key={item}
                delay={index * 60}
                className="spec-row text-charcoal text-[0.9375rem] leading-relaxed"
              >
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps
        steps={content.process}
        heading="Manufacturing process"
        summary="From brief and formulation review through packaging and labeling."
      />

      <section
        className="surface-cream section-pad"
        aria-labelledby="quality-heading"
      >
        <div className="container-site grid gap-8 md:grid-cols-2 md:gap-12">
          <Reveal>
            <p className="eyebrow">Control</p>
            <h2 id="quality-heading" className="heading-section mt-5">
              Quality &amp; consistency
            </h2>
            <p className="prose-answer mt-6">{content.quality}</p>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Finishing</p>
            <h2 className="heading-section mt-5">Packaging options</h2>
            <p className="prose-answer mt-6">
              Packaging is selected to suit product type, quantity and market.
            </p>
            <ul className="mt-7">
              {content.packaging.map((item) => (
                <li
                  key={item}
                  className="text-charcoal flex gap-3 border-t border-[var(--line)] py-3.5 text-[0.9375rem]"
                >
                  <Check
                    className="text-gold mt-1 h-4 w-4 shrink-0"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        className="surface-paper section-pad"
        aria-labelledby="pl-heading"
      >
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Your brand</p>
            <h2 id="pl-heading" className="heading-section mt-5">
              Private label
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={80}>
            <p className="prose-answer text-[1.125rem] leading-[1.75]">
              {content.privateLabel}
            </p>
            <Link href="/contact" className="link-sweep mt-7">
              Start a private-label enquiry
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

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
              Brands across nutraceutical and traditional wellness categories in
              India.
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
            {content.industries.map((item, index) => (
              <Reveal
                as="li"
                key={item}
                delay={index * 60}
                className="spec-row font-display text-forest text-[0.9375rem] font-medium"
              >
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="surface-sand band-pad border-y border-[var(--line)]">
        <div className="container-site flex flex-col gap-4 md:flex-row md:items-center md:gap-10">
          <p className="label-caps shrink-0">Related services</p>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {related.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="link-inline font-display text-forest text-[0.9375rem] font-medium"
                >
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="link-inline font-display text-leaf text-[0.9375rem] font-medium"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <FAQAccordion faqs={content.faqs} />
    </>
  );
}
