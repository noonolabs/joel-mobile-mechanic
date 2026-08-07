import { useState } from "react";
import { FAQS } from "../lib/business";
import { Icon } from "./Icon";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-navy-50/60 py-16 sm:py-20">
      <div className="container-x max-w-4xl">
        <div className="text-center">
          <span className="eyebrow">Common questions</span>
          <h2 className="h-display mt-4">Frequently asked questions</h2>
          <p className="mt-4 text-navy-700">
            Straight answers to what drivers usually ask. Anything else — just ask
            JR AI or call the shop.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.q}
                className={`card overflow-hidden transition-shadow ${isOpen ? "shadow-lift" : ""}`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
                  >
                    <span className="font-display text-sm font-bold text-navy-950 sm:text-base">
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? "rotate-180 bg-accent-600 text-white" : "bg-navy-100 text-navy-700"
                      }`}
                    >
                      <Icon name="chevron-down" size={16} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-navy-700">{faq.a}</p>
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
