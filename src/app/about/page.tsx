import Link from "next/link";
import {
  ArrowRight,
  Check,
  Handshake,
  Lock,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { TrustBadges } from "@/components/TrustBadges";
import { aboutFaqs, trustPillars } from "@/content/about";
import { hasPublicAddress, siteConfig } from "@/lib/site-config";
import { JsonLd, breadcrumbSchema, faqPageSchema, aboutPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Monksays | Trusted Manufacturing Partner in India",
  description:
    "Learn about Monksays Superfoods Manufacturing Unit — a contract and private-label partner for softgel, capsule, powder and oil manufacturing in India.",
  path: "/about",
});

const howWeEarnTrust = [
  {
    icon: MessageSquare,
    title: "We reply clearly",
    text: "Enquiries get a practical response within one business day — what we can do, what we need next, and how to proceed.",
  },
  {
    icon: Lock,
    title: "We respect your IP",
    text: "Formulations and brand plans shared with us are handled as confidential. Formal NDAs can be discussed during onboarding.",
  },
  {
    icon: ShieldCheck,
    title: "We stay conservative",
    text: "No inflated claims on capacity, certifications or timelines. What you see here matches what we can discuss project by project.",
  },
  {
    icon: Handshake,
    title: "We partner long-term",
    text: "Contract and private-label relationships built on repeatable quality, packaging coordination and open communication.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]),
          aboutPageSchema(),
          faqPageSchema(aboutFaqs),
        ]}
      />

      <Hero
        eyebrow="About Monksays"
        title="A manufacturing partner brands can trust"
        subtitle="Monksays Superfoods Manufacturing Unit helps nutraceutical, herbal, Ayurvedic and dietary-supplement brands in India bring softgels, hard capsules, powders and oils to market — with clarity, confidentiality and consistent process discipline."
        primaryCta={{ label: "Start a project", href: "/contact" }}
        secondaryCta={{ label: "View capabilities", href: "/#capabilities" }}
        imageSrc="/images/hero.png"
        imageAlt="Monksays Superfoods Manufacturing Unit in India"
      />

      <TrustBadges />

      <section
        className="surface-cream section-pad"
        aria-labelledby="who-heading"
      >
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Who we are</p>
            <h2 id="who-heading" className="heading-section mt-5">
              A B2B manufacturing partner, based in India
            </h2>
            <p className="prose-answer mt-6 md:text-[1.125rem]">
              Monksays Superfoods Manufacturing Unit is a B2B manufacturing
              partner for brands that need reliable softgel, hard capsule,
              powder and oil production in India. We support both contract
              manufacturing for established lines and private-label projects for
              companies building under their own brand.
            </p>
            <p className="prose-answer mt-5 md:text-[1.125rem]">
              Our role is practical: help you move from a formulation brief to
              finished, packaged product with quality checks and labeling
              coordination — without medical claims or inflated marketing
              promises.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={100}>
            <div className="border-t border-[var(--line-strong)] pt-7">
              <p className="label-caps">Unit</p>
              <p className="font-display text-forest mt-4 text-xl leading-snug font-semibold">
                {siteConfig.name}
              </p>
              <p className="text-muted mt-3 text-sm leading-relaxed">
                {hasPublicAddress() ? (
                  <>
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                    <br />
                  </>
                ) : null}
                {siteConfig.address.country}
              </p>

              <p className="label-caps mt-9">Formats</p>
              <ul className="mt-4">
                {siteConfig.services.map((s) => (
                  <li
                    key={s.href}
                    className="border-t border-[var(--line)] py-3.5"
                  >
                    <Link
                      href={s.href}
                      className="text-charcoal hover:text-leaf flex gap-3 text-[0.9375rem] transition-colors"
                    >
                      <Check
                        className="text-leaf mt-1 h-4 w-4 shrink-0"
                        aria-hidden
                      />
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="surface-paper section-pad"
        aria-labelledby="trust-heading"
      >
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Trust</p>
            <h2 id="trust-heading" className="heading-section mt-5">
              Why brands trust working with us
            </h2>
            <p className="lede mt-5">
              Trust is earned through how we communicate, protect your
              information and deliver manufacturing projects — not through
              invented statistics or fake testimonials.
            </p>
          </Reveal>

          <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
            {trustPillars.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 60}
                className="spec-row"
              >
                <span className="marker-num text-gold-deep text-xs">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="heading-sub mt-3">{item.title}</h3>
                <p className="text-muted mt-2.5 text-[0.9375rem] leading-relaxed">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="surface-deep measure-lines section-pad relative"
        aria-labelledby="earn-heading"
      >
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow eyebrow-light">Commitments</p>
            <h2 id="earn-heading" className="heading-section mt-5">
              How we earn customer confidence
            </h2>
            <p className="lede mt-5">
              Four commitments every manufacturing enquiry can expect.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {howWeEarnTrust.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 70}
                className="step-row"
              >
                <item.icon className="text-gold-light h-5 w-5" aria-hidden />
                <h3 className="font-display mt-4 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-cream/70 mt-3 text-[0.9375rem] leading-relaxed">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="surface-cream section-pad"
        aria-labelledby="expect-heading"
      >
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Working together</p>
            <h2 id="expect-heading" className="heading-section mt-5">
              What you can expect
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={80}>
            <p className="prose-answer text-[1.125rem] leading-[1.75]">
              Share your product type, estimated quantity and packaging needs.
              We review feasibility, discuss formulation support where relevant,
              and coordinate manufacturing, quality checks, packaging and
              labeling for contract or private-label projects in India.
            </p>
            <p className="text-muted mt-6 border-t border-[var(--line)] pt-5 text-sm leading-relaxed">
              {siteConfig.disclaimer}
            </p>
            <Link href="/contact" className="link-sweep mt-7">
              Request a manufacturing quote
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <FAQAccordion
        faqs={aboutFaqs}
        heading="About Monksays — FAQs"
        summary="Straightforward answers for brand owners evaluating a manufacturing partner."
      />
    </>
  );
}
