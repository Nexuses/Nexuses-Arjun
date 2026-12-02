"use client";

import { motion } from "framer-motion";
import DemoForm from "./DemoForm";

const ease = [0.22, 0.8, 0.26, 1] as const;

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full glow-pink opacity-80" aria-hidden />
      <div className="container-max relative section-pad px-5 text-center md:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease }}
          className="mx-auto max-w-3xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl lg:text-[2.75rem]"
        >
          See Nexuses Profiles on your ICP —{" "}
          <span className="text-accent-italic">in a 30-minute demo.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08, ease }}
          className="mx-auto mt-5 max-w-xl text-base text-muted md:text-lg"
        >
          We’ll walk browse, select, and extract on your criteria — and show how Profiles feeds the
          rest of the Nexus platform.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.14, ease }}
          className="mx-auto mt-8 flex justify-center"
        >
          <DemoForm compact id="final-demo" />
        </motion.div>
      </div>
    </section>
  );
}
