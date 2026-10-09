"use client";

import { useState } from "react";
import type { FaqItem } from "@/content/shared";

export function FAQAccordion({
  faqs,
  heading = "Frequently asked questions",
  summary = "Clear answers for brand and procurement teams evaluating a manufacturing partner.",
}: {
  faqs: FaqItem[];
  heading?: string;
  summary?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="surface-sand section-pad" aria-labelledby="faq-heading">
      <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-heading" className="heading-section mt-5">
            {heading}
          </h2>
          <p className="lede mt-5">{summary}</p>
        </div>

        <div className="border-t border-[var(--line)] lg:col-span-8">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={faq.question} className="faq-row">
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="faq-trigger"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="font-display text-forest text-base leading-snug font-semibold md:text-[1.0625rem]">
                      {faq.question}
                    </span>
                    <span className="faq-icon" aria-hidden />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen}
                  className="faq-panel"
                >
                  <div>
                    <p className="text-muted pr-6 pb-6 text-[0.975rem] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
