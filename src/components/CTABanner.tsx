import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTABanner({
  heading = "Ready to start your manufacturing project?",
  subtext = "Tell us your product type, quantity and packaging needs. We reply within one business day.",
  ctaLabel = "Request a Quote",
  ctaHref = "/contact",
}: {
  heading?: string;
  subtext?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="surface-deep measure-lines section-pad-sm relative">
      <div className="container-site flex flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-12">
        <div className="max-w-2xl">
          <p className="eyebrow eyebrow-light">Next step</p>
          <h2 className="heading-section mt-5">{heading}</h2>
          <p className="lede mt-4">{subtext}</p>
        </div>
        <Link href={ctaHref} className="btn btn-gold shrink-0">
          {ctaLabel}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
