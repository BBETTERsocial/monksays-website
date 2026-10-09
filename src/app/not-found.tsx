import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="surface-cream section-pad pt-28 md:pt-32">
      <div className="container-site max-w-xl">
        <p className="eyebrow">Error 404</p>
        <h1 className="heading-section mt-5">Page not found</h1>
        <span
          className="mt-7 block h-px w-full max-w-[14rem] bg-[linear-gradient(90deg,var(--gold),transparent)]"
          aria-hidden
        />
        <p className="lede mt-7">
          The page you requested does not exist. Explore our manufacturing
          capabilities or contact us for a quote.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-forest">
            Back to home
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
