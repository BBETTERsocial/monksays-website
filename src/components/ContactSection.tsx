import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  hasPublicAddress,
  hasPublicEmail,
  hasPublicPhone,
  siteConfig,
} from "@/lib/site-config";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal } from "./Reveal";

const reassurances = [
  {
    icon: Clock,
    text: "Reply within 1 business day",
  },
  {
    icon: ShieldCheck,
    text: "Confidential formulations",
  },
  {
    icon: MessageCircle,
    text: "Contract & private-label support",
  },
];

export function ContactSection({ id = "contact" }: { id?: string }) {
  return (
    <section
      id={id}
      className="surface-paper section-pad"
      aria-labelledby="contact-heading"
    >
      <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">Enquiries</p>
            <h2 id="contact-heading" className="heading-section mt-5">
              Start Your Manufacturing Project
            </h2>
            <p className="lede mt-5">
              Tell us your product, quantity and packaging needs. We reply
              within 1 business day.
            </p>
          </Reveal>

          <dl className="mt-12 border-t border-[var(--line)]">
            {hasPublicPhone() ? (
              <ContactRow icon={Phone} label="Phone">
                <a
                  href={siteConfig.phoneHref}
                  className="link-inline text-charcoal"
                >
                  {siteConfig.phone}
                </a>
              </ContactRow>
            ) : null}
            {hasPublicEmail() ? (
              <ContactRow icon={Mail} label="Email">
                <a
                  href={siteConfig.emailHref}
                  className="link-inline text-charcoal break-all"
                >
                  {siteConfig.email}
                </a>
              </ContactRow>
            ) : null}
            {hasPublicPhone() ? (
              <ContactRow icon={MessageCircle} label="WhatsApp">
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-inline text-charcoal"
                >
                  {siteConfig.whatsapp}
                </a>
              </ContactRow>
            ) : null}
            <ContactRow icon={MapPin} label="Location">
              <span className="text-charcoal block leading-relaxed">
                {hasPublicAddress() ? (
                  <>
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.country}
                  </>
                ) : (
                  "India"
                )}
              </span>
              {hasPublicAddress() ? (
                <a
                  href={siteConfig.address.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-sweep mt-2 text-sm"
                >
                  View on map
                </a>
              ) : null}
            </ContactRow>
            <ContactRow icon={Clock} label="Working hours">
              <span className="text-charcoal">{siteConfig.workingHours}</span>
            </ContactRow>
          </dl>

          <ul className="mt-10 flex flex-col gap-3">
            {reassurances.map((item) => (
              <li
                key={item.text}
                className="font-display text-forest flex items-center gap-3 text-sm font-medium"
              >
                <item.icon className="text-gold h-4 w-4 shrink-0" aria-hidden />
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="form-panel">
            <div className="form-panel__top" aria-hidden />
            <div className="p-6 md:p-9">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-[var(--line)] py-4 sm:flex sm:items-baseline sm:gap-6">
      <dt className="label-caps flex shrink-0 items-center gap-2.5 sm:w-36">
        <Icon className="text-leaf h-4 w-4 shrink-0" aria-hidden />
        {label}
      </dt>
      <dd className="mt-1.5 min-w-0 text-[0.9375rem] sm:mt-0">{children}</dd>
    </div>
  );
}
