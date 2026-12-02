"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const ease = [0.22, 0.8, 0.26, 1] as const;

const faqs = [
  {
    q: "How is Nexuses Profiles different from Apollo, Lusha, or ZoomInfo?",
    a: "Same job — browse, select, extract — but Profiles is built by Nexuses and lives inside the Nexus platform. Your lists hand off cleanly to Intent Data, AI Outreach, and AI Caller without stitching another vendor into the stack.",
  },
  {
    q: "How fresh is the data?",
    a: "Profiles are continuously refreshed and verified before extract. You browse at scale, then unlock contact details only for the records you select — so freshness is tied to what you actually use.",
  },
  {
    q: "Can we control how many records we extract?",
    a: "Yes. Set quantity caps per search or campaign. Pull 50 for a pilot or 5,000 for a quarter — credits follow the volume you choose.",
  },
  {
    q: "Does it integrate with our CRM and the Nexus platform?",
    a: "Export to CSV or push into your CRM. Inside Nexus, selected profiles flow into Intent Data scoring and AI Outreach sequences so your team stays in one loop.",
  },
  {
    q: "How do we stay compliant?",
    a: "Workflows are designed with regional consent and opt-out practices in mind. We’ll walk through coverage and policy fit for your markets on the demo.",
  },
  {
    q: "How do engagements start?",
    a: "Book a 30-minute demo. We’ll map your ICP, show the browse → select → extract flow on your criteria, and share how Profiles connects to the rest of Nexus.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad border-b border-line">
      <div className="container-max px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Quick answers
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06, ease }}
            className="mt-4 text-base text-muted"
          >
            The essentials, in under a minute.
          </motion.p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-line border-y border-line">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04, ease }}
              >
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="font-[family-name:var(--font-display)] text-base font-semibold text-ink md:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`mt-1 shrink-0 text-xl leading-none text-muted transition-transform duration-300 ease-[var(--ease)] ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm leading-relaxed text-muted md:text-[0.95rem]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
