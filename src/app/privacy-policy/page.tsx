import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Privacy Policy | Monksays",
  description:
    "Privacy policy for Monksays Superfoods Manufacturing Unit website and enquiry form.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <article className="surface-cream section-pad pt-28 md:pt-32">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="heading-section mt-5">Privacy Policy</h1>
        <p className="text-muted mt-4 text-sm">
          Last updated: {new Date().getFullYear()} — editable template. Replace
          with counsel-reviewed text before go-live.
        </p>

        <div className="prose-answer mt-10 space-y-8 border-t border-[var(--line)] pt-10">
          <section>
            <h2 className="heading-sub text-[1.3rem]">Who we are</h2>
            <p className="mt-2">
              This website is operated by {siteConfig.name}, India. For privacy
              requests, use the{" "}
              <Link href="/contact" className="link-inline">
                contact form
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="heading-sub text-[1.3rem]">
              Information we collect
            </h2>
            <p className="mt-2">
              When you submit the enquiry form, we collect the details you
              provide (such as name, company, email, phone, product type,
              quantity and message) so we can respond to manufacturing
              enquiries.
            </p>
          </section>

          <section>
            <h2 className="heading-sub text-[1.3rem]">How we use it</h2>
            <p className="mt-2">
              We use enquiry information to reply to your request, discuss
              project scope and maintain records of business communications. We
              do not sell personal information.
            </p>
          </section>

          <section>
            <h2 className="heading-sub text-[1.3rem]">Retention</h2>
            <p className="mt-2">
              Enquiry records are retained as needed for legitimate business and
              legal purposes, then deleted or anonymised when no longer
              required.
            </p>
          </section>

          <section>
            <h2 className="heading-sub text-[1.3rem]">Your rights</h2>
            <p className="mt-2">
              Depending on applicable law, you may request access, correction or
              deletion of personal data we hold about you. Use the{" "}
              <Link href="/contact" className="link-inline">
                contact form
              </Link>{" "}
              to make a request.
            </p>
          </section>

          <p>
            <Link href="/contact" className="link-inline">
              Contact us
            </Link>{" "}
            with privacy questions.
          </p>
        </div>
      </div>
    </article>
  );
}
