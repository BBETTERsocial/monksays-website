import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type HeroProps = {
  title?: string;
  titleLine2?: string;
  hideTitle?: boolean;
  brandHeading?: boolean;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  imageSrc?: string;
  imageAlt?: string;
  eyebrow?: string;
};

export function Hero({
  title,
  titleLine2,
  hideTitle = false,
  brandHeading = false,
  subtitle,
  primaryCta,
  secondaryCta,
  imageSrc = "/images/hero.png",
  imageAlt = "Manufacturing atmosphere at Monksays Superfoods Manufacturing Unit in India",
  eyebrow,
}: HeroProps) {
  const showVisibleTitle = Boolean(title) && !hideTitle;
  const showText =
    Boolean(eyebrow) ||
    showVisibleTitle ||
    Boolean(subtitle) ||
    Boolean(primaryCta || secondaryCta);

  return (
    <section className="hero">
      <div className="hero-media hero-settle">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          preload
          fetchPriority="high"
          quality={75}
          decoding="async"
          className="object-cover object-[72%_center] md:object-center"
          sizes="100vw"
        />
      </div>

      <div
        className={`hero-scrim ${showText ? "hero-scrim--text" : "hero-scrim--plain"}`}
        aria-hidden
      />
      <div className="measure-lines pointer-events-none absolute inset-0 z-[1]" aria-hidden />

      {title && hideTitle ? (
        <h1 className="sr-only">
          {titleLine2 ? `${title} ${titleLine2}` : title}
        </h1>
      ) : null}

      {showText ? (
        <div className="hero__body">
          <div className="container-site w-full">
            <div className="hero-copy w-full max-w-3xl xl:max-w-4xl">
            {eyebrow ? (
              <p
                className="eyebrow eyebrow-light hero-in mb-7"
                style={{ "--hero-delay": "40ms" } as React.CSSProperties}
              >
                {eyebrow}
              </p>
            ) : null}

            {showVisibleTitle ? (
              brandHeading ? (
                <h1>
                  <span
                    className="hero-brand__name hero-in"
                    style={{ "--hero-delay": "80ms" } as React.CSSProperties}
                  >
                    {title}
                  </span>
                  <span
                    className="hero-brand__rule hero-in"
                    style={{ "--hero-delay": "160ms" } as React.CSSProperties}
                    aria-hidden
                  />
                  {titleLine2 ? (
                    <span
                      className="hero-brand__unit hero-in"
                      style={{ "--hero-delay": "220ms" } as React.CSSProperties}
                    >
                      {titleLine2}
                    </span>
                  ) : null}
                </h1>
              ) : (
                <h1
                  className="heading-hero hero-in"
                  style={{ "--hero-delay": "80ms" } as React.CSSProperties}
                >
                  {title}
                </h1>
              )
            ) : null}

            {subtitle ? (
              <p
                className="hero-support hero-in mt-4 md:mt-6"
                style={{ "--hero-delay": "280ms" } as React.CSSProperties}
              >
                {subtitle}
              </p>
            ) : null}

            {(primaryCta || secondaryCta) && (
              <div
                className={`hero-in flex flex-col gap-3 sm:flex-row sm:items-center ${
                  showVisibleTitle || subtitle ? "mt-6 md:mt-10" : "mt-0"
                }`}
                style={{ "--hero-delay": "360ms" } as React.CSSProperties}
              >
                {primaryCta ? (
                  <Link href={primaryCta.href} className="btn btn-gold">
                    {primaryCta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                ) : null}
                {secondaryCta ? (
                  <Link
                    href={secondaryCta.href}
                    className="btn btn-outline-light"
                  >
                    {secondaryCta.label}
                  </Link>
                ) : null}
              </div>
            )}
            </div>
          </div>
        </div>
      ) : (
        <div className="hero__body" aria-hidden />
      )}
    </section>
  );
}
