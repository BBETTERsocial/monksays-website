import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Terms of Use | Monksays",
  description:
    "Terms of use for the Monksays Superfoods Manufacturing Unit website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="surface-cream section-pad pt-28 md:pt-32">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="heading-section mt-5">Terms of Use</h1>
        <p className="text-muted mt-4 text-sm">
          Last updated: {new Date().getFullYear()} — editable template. Replace
          with counsel-reviewed text before go-live.
        </p>

        <div className="prose-answer mt-10 space-y-8 border-t border-[var(--line)] pt-10">
          <section>
            <h2 className="heading-sub text-[1.3rem]">Website purpose</h2>
            <p className="mt-2">
              This site provides information about manufacturing services
              offered by {siteConfig.name} and a channel for business enquiries.
              Content is for general information and does not constitute a
              binding offer until confirmed in writing.
            </p>
          </section>

          <section>
            <h2 className="heading-sub text-[1.3rem]">No medical claims</h2>
            <p className="mt-2">
              {siteConfig.disclaimer} Nothing on this website should be read as
              medical advice or a guarantee of health outcomes.
            </p>
          </section>

          <section>
            <h2 className="heading-sub text-[1.3rem]">Intellectual property</h2>
            <p className="mt-2">
              Site design, copy and branding elements are owned by{" "}
              {siteConfig.name} or its licensors. You may not copy or reuse them
              without permission.
            </p>
          </section>

          <section>
            <h2 className="heading-sub text-[1.3rem]">Liability</h2>
            <p className="mt-2">
              To the extent permitted by law, {siteConfig.name} is not liable
              for indirect or consequential loss arising from use of this
              website. Manufacturing engagements are governed by separate
              contracts.
            </p>
          </section>

          <p>
            Questions?{" "}
            <Link href="/contact" className="link-inline">
              Contact us
            </Link>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
