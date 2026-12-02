"use client";

import { motion } from "framer-motion";
import DemoForm from "./DemoForm";

const ease = [0.22, 0.8, 0.26, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] glow-pink"
        animate={{ opacity: [0.75, 1, 0.75], scale: [1, 1.04, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="pointer-events-none absolute inset-0 glow-soft" aria-hidden />

      <div className="container-max relative px-5 pt-16 pb-0 md:px-8 md:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="font-[family-name:var(--font-display)] text-[2.35rem] leading-[1.05] font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Nexuses Profiles
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease }}
            className="mt-5 font-[family-name:var(--font-display)] text-xl leading-[1.25] font-medium tracking-tight text-ink2 sm:text-2xl md:text-3xl lg:text-[2.1rem]"
          >
            Browse the buyers who matter.{" "}
            <span className="text-accent-italic">Extract only what you need.</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
          >
            Nexus’s data platform for filtering verified B2B profiles by the criteria you set — then
            selecting and extracting exactly the quantity your team requires.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
            className="mx-auto mt-8 flex flex-col items-center gap-4"
          >
            <DemoForm compact id="demo" />
            <a
              href="#product"
              className="text-sm font-medium text-muted transition hover:text-ink"
            >
              See how browsing works ↓
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.32, ease }}
          className="relative mt-14 w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] md:mt-20"
          aria-hidden
        >
          <HeroProductPlane />
        </motion.div>
      </div>
    </section>
  );
}

function HeroProductPlane() {
  const rows = [
    { name: "Priya S.", title: "CFO", company: "Contoso Finance", loc: "Dubai", selected: true },
    { name: "Marcus L.", title: "VP Sales", company: "Northwind Labs", loc: "Austin", selected: true },
    { name: "Elena R.", title: "CTO", company: "Tailspin Systems", loc: "London", selected: false },
    { name: "James K.", title: "Head of IT", company: "Litware Consulting", loc: "Singapore", selected: true },
    { name: "Aisha M.", title: "CMO", company: "Fabrikam Cloud", loc: "Bengaluru", selected: false },
    { name: "Noah P.", title: "RevOps Lead", company: "Adventure Works", loc: "Toronto", selected: false },
  ];

  return (
    <div className="relative overflow-hidden border-t border-line bg-gradient-to-b from-panel/80 to-bg pt-6 pb-0">
      <div className="mx-auto w-full max-w-[1450px] px-3 md:px-6">
        <div
          className="overflow-hidden rounded-t-[14px] p-px shadow-[0_30px_70px_-28px_rgba(80,20,70,0.42)]"
          style={{
            background:
              "linear-gradient(135deg, rgba(228,55,122,0.55), rgba(197,0,105,0.45) 36%, rgba(180,74,212,0.4) 68%, rgba(240,106,42,0.5))",
          }}
        >
          <div className="overflow-hidden rounded-t-[13px] bg-white">
          <div className="relative flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e3e2de]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e3e2de]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e3e2de]" />
            <span className="mx-auto rounded-md bg-panel px-3.5 py-0.5 text-[11px] font-medium text-grey">
              Nexuses Profiles · Search workspace
            </span>
          </div>

          <div className="grid md:grid-cols-[240px_1fr]">
            <aside className="hidden border-r border-line bg-panel/50 p-4 md:block">
              <p className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-grey uppercase">
                Filters
              </p>
              {["Job title", "Seniority", "Company size", "Location", "Industry", "Technologies"].map(
                (f) => (
                  <div key={f} className="mb-3 border-b border-line2 pb-3 last:mb-0 last:border-0">
                    <p className="text-sm font-medium text-ink2">{f}</p>
                    <div className="mt-2 h-2 w-full rounded-sm bg-line2" />
                  </div>
                )
              )}
            </aside>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
                {["C-level", "Finance", "500–5,000 emp", "MEA + APAC"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-line bg-panel px-2.5 py-1 text-xs font-medium text-ink2"
                  >
                    {chip}
                  </span>
                ))}
                <span className="ml-auto text-xs font-medium text-muted">
                  12,480 matches · 3 selected
                </span>
              </div>

              <div className="divide-y divide-line2">
                {rows.map((row) => (
                  <div
                    key={row.name}
                    className={`grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3.5 sm:grid-cols-[auto_1.2fr_1fr_0.7fr_auto] ${
                      row.selected ? "bg-[color-mix(in_srgb,var(--accent)_4%,white)]" : "bg-white"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-[4px] border ${
                        row.selected
                          ? "border-accent bg-accent text-[10px] text-white"
                          : "border-line bg-white"
                      }`}
                    >
                      {row.selected ? "✓" : ""}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">{row.name}</p>
                      <p className="truncate text-xs text-muted sm:hidden">
                        {row.title} · {row.company}
                      </p>
                    </div>
                    <p className="hidden truncate text-sm text-ink2 sm:block">{row.title}</p>
                    <p className="hidden truncate text-sm text-muted sm:block">{row.company}</p>
                    <p className="text-xs text-grey sm:text-sm">{row.loc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}
