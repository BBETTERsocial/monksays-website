import { Reveal } from "./Reveal";

type Step = { title: string; description: string };

export function ProcessSteps({
  steps,
  heading = "Manufacturing process",
  summary = "A clear path from formulation to finished product under one manufacturing partner.",
}: {
  steps: Step[];
  heading?: string;
  summary?: string;
}) {
  return (
    <section
      className="surface-deep measure-lines section-pad relative"
      aria-labelledby="process-heading"
    >
      <div className="container-site">
        <Reveal className="max-w-2xl">
          <p className="eyebrow eyebrow-light">How it runs</p>
          <h2 id="process-heading" className="heading-section mt-5">
            {heading}
          </h2>
          <p className="lede mt-5">{summary}</p>
        </Reveal>

        <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 70}
              className="step-row"
            >
              <span className="marker-num text-gold-light text-xs">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-3 text-xl font-semibold tracking-tight text-white text-balance">
                {step.title}
              </h3>
              <p className="text-cream/70 mt-3 text-[0.9375rem] leading-relaxed text-pretty">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
