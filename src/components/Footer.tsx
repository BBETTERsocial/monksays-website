import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import {
  hasPublicAddress,
  hasPublicEmail,
  hasPublicPhone,
  siteConfig,
} from "@/lib/site-config";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="surface-deep measure-lines relative overflow-hidden">
      {/* Quiet closing prompt — the last thing a buyer reads */}
      <div className="border-b border-[var(--line-light)]">
        <div className="container-site flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between md:py-12">
          <div>
            <p className="eyebrow eyebrow-light">Next step</p>
            <p className="font-display mt-4 max-w-xl text-2xl leading-tight font-semibold tracking-tight text-white md:text-[2rem]">
              Share your product brief and we will come back within one business
              day.
            </p>
          </div>
          <Link
            href="/contact"
            className="btn btn-gold shrink-0 self-start md:self-auto"
          >
            Get a Manufacturing Quote
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="container-site grid gap-10 py-12 md:grid-cols-12 md:gap-8 md:py-16">
        <div className="md:col-span-4">
          <p className="font-display text-2xl font-extrabold tracking-tight text-white">
            Monksays
          </p>
          <p className="font-display text-cream/60 mt-2 text-[0.68rem] font-medium tracking-[0.2em] uppercase">
            Superfoods Manufacturing Unit
          </p>
          <p className="text-cream/70 mt-6 max-w-sm text-sm leading-relaxed">
            Contract and private-label manufacturing of softgels, hard capsules,
            powders and oils for nutraceutical, herbal, Ayurvedic and
            dietary-supplement brands in India.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="label-caps text-cream/50">Capabilities</p>
          <ul className="mt-5 space-y-3 text-sm">
            {siteConfig.services.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="text-cream/80 hover:text-gold-light transition-colors"
                >
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="label-caps text-cream/50">Company</p>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-cream/80 hover:text-gold-light transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="label-caps text-cream/50">Enquiries</p>
          <ul className="text-cream/80 mt-5 space-y-4 text-sm">
            {hasPublicPhone() ? (
              <li className="flex gap-3">
                <Phone
                  className="text-gold mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden
                />
                <a
                  href={siteConfig.phoneHref}
                  className="hover:text-gold-light transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
            ) : null}
            {hasPublicEmail() ? (
              <li className="flex gap-3">
                <Mail className="text-gold mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <a
                  href={siteConfig.emailHref}
                  className="hover:text-gold-light break-all transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
            ) : null}
            <li className="flex gap-3">
              <MapPin
                className="text-gold mt-0.5 h-4 w-4 shrink-0"
                aria-hidden
              />
              <span className="leading-relaxed">
                {hasPublicAddress() ? (
                  <>
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                    <br />
                  </>
                ) : null}
                {siteConfig.address.country}
              </span>
            </li>
          </ul>
          <p className="text-cream/60 mt-5 text-sm">
            {siteConfig.workingHours}
          </p>
        </div>
      </div>

      {/* Extra bottom room clears the fixed mobile call bar and the desktop WhatsApp button */}
      <div className="border-t border-[var(--line-light)]">
        <div className="container-site text-cream/55 flex flex-col gap-3 pt-7 pb-[calc(6.5rem+env(safe-area-inset-bottom,0px))] text-xs leading-relaxed md:flex-row md:items-start md:justify-between md:pr-28 md:pb-7">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="max-w-xl md:text-right">{siteConfig.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
