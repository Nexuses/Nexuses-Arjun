"use client";

import { motion } from "framer-motion";

const ease = [0.22, 0.8, 0.26, 1] as const;

const features = [
  {
    title: "Verified contact data",
    body: "Work emails and direct dials refreshed continuously so outreach lands where it should.",
  },
  {
    title: "Company intelligence",
    body: "Firmographics, tech signals, and hiring cues beside every profile — context before the first touch.",
  },
  {
    title: "Precision list building",
    body: "Save searches, clone winning lists, and hand reps only the accounts they can cover.",
  },
  {
    title: "Enrichment & export",
    body: "Push selected records to CSV, CRM, or Nexus AI Outreach without leaving the workspace.",
  },
  {
    title: "Compliance-minded by design",
    body: "Consent-aware workflows and regional coverage so GTM teams stay on the right side of policy.",
  },
];

export default function Features() {
  return (
    <section className="section-pad border-b border-line bg-dark text-white">
      <div className="container-max px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Everything you need to turn criteria into pipeline
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06, ease }}
            className="mt-4 text-base text-dmuted md:text-lg"
          >
            Built for revenue teams who measure meetings and revenue — not vanity activity.
          </motion.p>
        </div>

        <div className="mx-auto mt-14 max-w-4xl divide-y divide-dline border-y border-dline">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease }}
              className="grid gap-2 py-7 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] md:gap-10 md:py-8"
            >
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold md:text-xl">
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed text-dmuted md:text-base">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
