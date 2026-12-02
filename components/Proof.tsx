"use client";

import { motion } from "framer-motion";

const ease = [0.22, 0.8, 0.26, 1] as const;

const outcomes = [
  {
    metric: "Faster list builds",
    detail: "Replace multi-tool enrichment with one browse → select → extract loop.",
  },
  {
    metric: "Cleaner outreach",
    detail: "Ship only ICP-fit contacts into Nexus AI Outreach and your CRM.",
  },
  {
    metric: "Credits that stretch",
    detail: "Pay for quantity you actually use — not databases you’ll never dial.",
  },
];

export default function Proof() {
  return (
    <section className="section-pad border-b border-line">
      <div className="container-max px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Built by Nexuses — for teams already growing with us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06, ease }}
            className="mt-4 text-base text-muted md:text-lg"
          >
            Profiles sits inside the same Nexus platform that powers Intent Data, AI Outreach, and
            AI Caller — so your data handoff is native, not another integration project.
          </motion.p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-3">
          {outcomes.map((o, i) => (
            <motion.div
              key={o.metric}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07, ease }}
              className="rounded-2xl border border-line bg-white p-6 shadow-[var(--sh1)]"
            >
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
                {o.metric}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{o.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
