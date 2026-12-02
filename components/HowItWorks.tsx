"use client";

import { motion } from "framer-motion";

const ease = [0.22, 0.8, 0.26, 1] as const;

const steps = [
  {
    n: "01",
    title: "Define your ICP",
    body: "Set titles, seniority, company attributes, geography, and any must-have signals.",
  },
  {
    n: "02",
    title: "Browse & select",
    body: "Review matching profiles in the workspace. Tick the ones your sellers will actually work.",
  },
  {
    n: "03",
    title: "Extract to pipeline",
    body: "Export verified data to CRM or hand straight into Nexus Intent Data and AI Outreach.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad relative overflow-hidden border-b border-line bg-panel/50">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" aria-hidden />
      <div className="container-max relative px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl"
          >
            From ICP to extract in three steps
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06, ease }}
            className="mt-4 text-base text-muted md:text-lg"
          >
            Simple enough for a new SDR. Precise enough for RevOps.
          </motion.p>
        </div>

        <ol className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.09, ease }}
              className="relative"
            >
              <span className="font-[family-name:var(--font-accent)] text-4xl text-[var(--accent-em)] italic">
                {s.n}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
