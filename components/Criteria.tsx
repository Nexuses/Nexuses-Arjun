"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 0.8, 0.26, 1] as const;
const STEP_MS = 3200;

const criteria = [
  {
    label: "Role & seniority",
    detail: "C-level, VP, Director, Manager — or custom title keywords.",
    panel: {
      title: "Applying role filters",
      rows: [
        { k: "Titles", v: "CFO, VP Finance, Controller" },
        { k: "Seniority", v: "C-level · VP · Director" },
      ],
      chips: ["CFO", "VP Finance", "Controller"],
      matches: 18420,
      extract: null as number | null,
      status: "Filtering by title & seniority…",
    },
  },
  {
    label: "Company & size",
    detail: "Industry, employee band, revenue range, and tech stack.",
    panel: {
      title: "Narrowing companies",
      rows: [
        { k: "Titles", v: "CFO, VP Finance, Controller" },
        { k: "Company size", v: "200 – 5,000 employees" },
        { k: "Industry", v: "Finance · SaaS · Professional services" },
      ],
      chips: ["200–5,000 emp", "Finance", "SaaS"],
      matches: 6120,
      extract: null,
      status: "Matching company size & industry…",
    },
  },
  {
    label: "Geography",
    detail: "Country, region, metro — aligned to how your sellers cover markets.",
    panel: {
      title: "Scoping markets",
      rows: [
        { k: "Titles", v: "CFO, VP Finance, Controller" },
        { k: "Company size", v: "200 – 5,000 employees" },
        { k: "Locations", v: "UAE, India, UK, USA" },
      ],
      chips: ["UAE", "India", "UK", "USA"],
      matches: 2840,
      extract: null,
      status: "Limiting to covered geographies…",
    },
  },
  {
    label: "Quantity control",
    detail: "Set caps per list or campaign so you never over-buy credits.",
    panel: {
      title: "Extracting your list",
      rows: [
        { k: "Titles", v: "CFO, VP Finance, Controller" },
        { k: "Company size", v: "200 – 5,000 employees" },
        { k: "Locations", v: "UAE, India, UK, USA" },
        { k: "Extract qty", v: "250 of 2,840 matches" },
      ],
      chips: ["Cap: 250", "Credits lean"],
      matches: 2840,
      extract: 250,
      status: "Extracting 250 verified profiles…",
    },
  },
];

export default function Criteria() {
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % criteria.length);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [inView]);

  const active = criteria[step];

  return (
    <section id="criteria" ref={sectionRef} className="section-pad border-b border-line">
      <div className="container-max grid items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease }}
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Filter by the criteria that define your ICP.{" "}
            <span className="text-accent-italic">Pull the volume you need.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06, ease }}
            className="mt-5 text-base leading-relaxed text-muted md:text-lg"
          >
            Narrow from broad coverage to the exact slice of buyers your team can work this week —
            then extract that slice, not the whole database.
          </motion.p>

          <ul className="mt-10 space-y-1">
            {criteria.map((c, i) => {
              const isActive = step === i;
              return (
                <li key={c.label}>
                  <button
                    type="button"
                    onClick={() => setStep(i)}
                    className={`w-full border-t border-line px-3 py-5 text-left transition-colors duration-300 ease-[var(--ease)] ${
                      isActive
                        ? "bg-[color-mix(in_srgb,var(--accent)_6%,transparent)]"
                        : "hover:bg-panel/60"
                    }`}
                    aria-current={isActive ? "step" : undefined}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full transition-colors duration-300 ${
                          isActive ? "bg-accent" : "bg-line"
                        }`}
                        aria-hidden
                      />
                      <div>
                        <h3
                          className={`font-[family-name:var(--font-display)] text-lg font-semibold transition-colors duration-300 ${
                            isActive ? "text-accent" : "text-ink"
                          }`}
                        >
                          {c.label}
                        </h3>
                        <p
                          className={`mt-1.5 text-sm leading-relaxed transition-colors duration-300 ${
                            isActive ? "text-ink2" : "text-muted"
                          }`}
                        >
                          {c.detail}
                        </p>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease }}
          className="relative overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-[var(--sh2)] sm:p-6"
          aria-live="polite"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-line2">
            <motion.div
              key={step}
              className="h-full bg-accent"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: STEP_MS / 1000, ease: "linear" }}
            />
          </div>

          <p className="text-xs font-semibold tracking-[0.14em] text-grey uppercase">
            List builder
          </p>
          <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
            Q1 Finance decision-makers
          </h3>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease }}
              className="mt-5"
            >
              <p className="mb-4 text-sm font-medium text-accent">{active.panel.title}</p>

              <div className="mb-5 flex flex-wrap gap-2">
                {active.panel.chips.map((chip, i) => (
                  <motion.span
                    key={chip}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.08 + i * 0.08, duration: 0.35, ease }}
                    className="rounded-lg border border-accent/25 bg-[color-mix(in_srgb,var(--accent)_8%,white)] px-2.5 py-1 text-xs font-medium text-accent"
                  >
                    {chip}
                  </motion.span>
                ))}
              </div>

              <div className="space-y-3">
                {active.panel.rows.map((row, i) => (
                  <motion.div
                    key={row.k}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.07, duration: 0.35, ease }}
                    className="flex items-start justify-between gap-4 border-b border-line2 pb-3"
                  >
                    <span className="text-sm text-muted">{row.k}</span>
                    <span className="text-right text-sm font-medium text-ink">{row.v}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-muted">Matches</p>
                  <AnimatedNumber value={active.panel.matches} />
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted">Extract quantity</p>
                  {active.panel.extract != null ? (
                    <AnimatedNumber value={active.panel.extract} accent />
                  ) : (
                    <p className="font-[family-name:var(--font-display)] text-3xl font-semibold text-faint">
                      —
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden bg-line2">
                <motion.div
                  className="h-full bg-accent"
                  initial={{ width: "4%" }}
                  animate={{
                    width:
                      step === 0
                        ? "35%"
                        : step === 1
                          ? "55%"
                          : step === 2
                            ? "72%"
                            : "100%",
                  }}
                  transition={{ duration: 0.85, ease }}
                />
              </div>
              <p className="mt-2 text-xs text-muted">{active.panel.status}</p>

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.4, ease }}
                  className="mt-5 space-y-2 border-t border-line2 pt-4"
                >
                  {[
                    "Priya S. · CFO · Contoso Finance",
                    "Marcus L. · VP Finance · Northwind",
                    "Aisha M. · Controller · Fabrikam",
                  ].map((row, i) => (
                    <motion.div
                      key={row}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.45 + i * 0.12, duration: 0.35, ease }}
                      className="flex items-center gap-2 text-sm text-ink2"
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-[4px] border border-accent bg-accent text-[10px] text-white">
                        ✓
                      </span>
                      {row}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function AnimatedNumber({ value, accent = false }: { value: number; accent?: boolean }) {
  return (
    <motion.p
      key={value}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease }}
      className={`font-[family-name:var(--font-display)] text-3xl font-semibold ${
        accent ? "text-accent" : "text-ink"
      }`}
    >
      {value.toLocaleString()}
    </motion.p>
  );
}
