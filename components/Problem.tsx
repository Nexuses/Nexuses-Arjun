"use client";

import { motion } from "framer-motion";

const ease = [0.22, 0.8, 0.26, 1] as const;

export default function Problem() {
  return (
    <section className="section-pad relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden />
      <div className="container-max relative px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease }}
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-ink md:text-4xl lg:text-[2.75rem]"
          >
            Pipeline stalls when your data is a patchwork
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.08, ease }}
            className="mt-5 text-base leading-relaxed text-muted md:text-lg"
          >
            Stale CRM exports, scraped spreadsheets, and five enrichment tools later — reps still
            chase the wrong people. Nexuses Profiles replaces the scramble with one place to browse
            verified profiles, apply your criteria, and extract clean lists at the volume you need.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, delay: 0.12, ease }}
          className="mx-auto mt-14 grid max-w-4xl gap-3 sm:grid-cols-3"
        >
          {[
            { bad: "Scattered lists", good: "One searchable workspace" },
            { bad: "Guesswork filters", good: "Criteria you control" },
            { bad: "Over-buying data", good: "Extract only what you need" },
          ].map((item) => (
            <div
              key={item.bad}
              className="rounded-2xl border border-line bg-white px-6 py-7 text-center shadow-[var(--sh1)]"
            >
              <p className="text-sm text-[var(--accent-em)] line-through decoration-[var(--accent-em)]/70">
                {item.bad}
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
                {item.good}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
