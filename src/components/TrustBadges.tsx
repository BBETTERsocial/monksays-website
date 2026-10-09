import { getActiveCertifications, siteConfig } from "@/lib/site-config";

const formats = ["Softgel capsules", "Hard capsules", "Powders", "Oils"];

/**
 * Renders certification badges only when real values exist in site-config.
 * Never invents certificates or capacity numbers.
 */
export function TrustBadges({
  heading = "Trusted manufacturing standards",
}: {
  heading?: string;
}) {
  const active = getActiveCertifications();
  const hasStats = siteConfig.stats.length > 0;

  if (active.length === 0 && !hasStats) {
    return (
      <section
        className="surface-deep band-pad relative"
        aria-label="Manufacturing focus"
      >
        <div className="container-site flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
          <p className="eyebrow eyebrow-light">
            Contract &amp; private-label · India
          </p>
          <ul className="font-display text-cream/85 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium md:gap-x-7 md:text-[0.9375rem]">
            {formats.map((format, index) => (
              <li key={format} className="flex items-center gap-5 md:gap-7">
                {index > 0 ? (
                  <span
                    className="hidden h-3.5 w-px bg-[var(--line-light-strong)] sm:block"
                    aria-hidden
                  />
                ) : null}
                {format}
              </li>
            ))}
          </ul>
          {/* TODO: Add real certifications (GMP, FSSAI, ISO) in site-config.ts to show badges */}
        </div>
      </section>
    );
  }

  return (
    <section
      className="surface-deep band-pad relative"
      aria-labelledby="trust-heading"
    >
      <div className="container-site">
        <h2 id="trust-heading" className="sr-only">
          {heading}
        </h2>
        {active.length > 0 ? (
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {active.map((cert) => (
              <li
                key={cert.label}
                className="border-t border-[var(--line-light)] pt-4"
              >
                <span className="label-caps text-gold-light block">
                  {cert.label}
                </span>
                <span className="font-display text-cream mt-1.5 block text-[0.9375rem] font-medium">
                  {cert.value}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        {hasStats ? <StatsStrip /> : null}
      </div>
    </section>
  );
}

export function StatsStrip() {
  if (siteConfig.stats.length === 0) return null;

  return (
    <ul className="mt-10 grid grid-cols-2 gap-x-10 gap-y-8 md:grid-cols-4">
      {siteConfig.stats.map((stat) => (
        <li
          key={stat.label}
          className="border-t border-[var(--line-light)] pt-4"
        >
          <p className="marker-num text-3xl text-white md:text-4xl">
            {stat.value}
          </p>
          <p className="text-cream/65 mt-1.5 text-sm">{stat.label}</p>
        </li>
      ))}
    </ul>
  );
}
