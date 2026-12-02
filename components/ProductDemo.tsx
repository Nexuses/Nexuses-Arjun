"use client";

import { motion } from "framer-motion";

const ease = [0.22, 0.8, 0.26, 1] as const;

const steps = [
  {
    title: "Browse",
    body: "Search millions of contacts and accounts. See titles, companies, locations, and signals in one workspace.",
  },
  {
    title: "Select",
    body: "Tick the profiles that match your ICP. Build precise lists without exporting noise you’ll never call.",
  },
  {
    title: "Extract",
    body: "Pull emails, phones, and firmographics at the quantity you choose — ready for CRM or Nexus outreach.",
  },
];

const profiles = [
  {
    initials: "PS",
    name: "Priya S.",
    title: "Chief Financial Officer",
    company: "Contoso Finance",
    email: "priya.s@contoso.com",
    phone: "+971 · · · · 4821",
    selected: true,
  },
  {
    initials: "ML",
    name: "Marcus L.",
    title: "VP of Sales",
    company: "Northwind Labs",
    email: "marcus@northwind.io",
    phone: "+1 · · · · 9034",
    selected: true,
  },
  {
    initials: "ER",
    name: "Elena R.",
    title: "Chief Technology Officer",
    company: "Tailspin Systems",
    email: "elena@tailspin.co",
    phone: "+44 · · · · 2190",
    selected: false,
  },
  {
    initials: "JK",
    name: "James K.",
    title: "Head of IT Security",
    company: "Litware Consulting",
    email: "j.kim@litware.com",
    phone: "+65 · · · · 7742",
    selected: true,
  },
];

export default function ProductDemo() {
  return (
    <section id="product" className="section-pad border-b border-line bg-panel/40">
      <div className="container-max px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease }}
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Browse. Select.{" "}
            <span className="text-accent-italic">Extract.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06, ease }}
            className="mt-4 text-base text-muted md:text-lg"
          >
            The same motion revenue teams expect from Apollo, Lusha, and ZoomInfo — built into the
            Nexus platform and owned by Nexuses.
          </motion.p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-3 md:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                0{i + 1}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--sh2)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-panel/60 px-4 py-3 sm:px-5">
            <p className="text-sm font-semibold text-ink">Selected profiles</p>
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted">3 of 4 selected · Extract 3 credits</span>
              <span className="rounded-lg bg-dark px-3 py-1.5 text-xs font-semibold text-white">
                Extract data
              </span>
            </div>
          </div>

          <ul className="divide-y divide-line2">
            {profiles.map((p, i) => (
              <motion.li
                key={p.name}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.1 + i * 0.07, ease }}
                className={`grid gap-3 px-4 py-4 sm:grid-cols-[auto_1fr_1fr_auto] sm:items-center sm:px-5 ${
                  p.selected ? "bg-[color-mix(in_srgb,var(--accent)_3.5%,white)]" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border text-[10px] ${
                      p.selected
                        ? "border-accent bg-accent text-white"
                        : "border-line bg-white text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-dark text-xs font-semibold text-white">
                    {p.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{p.name}</p>
                    <p className="text-xs text-muted">
                      {p.title} · {p.company}
                    </p>
                  </div>
                </div>
                <p className="pl-7 text-sm text-ink2 sm:pl-0">{p.email}</p>
                <p className="pl-7 text-sm text-muted sm:pl-0">{p.phone}</p>
                <span
                  className={`w-fit pl-7 text-xs font-medium sm:pl-0 ${
                    p.selected ? "text-accent" : "text-faint"
                  }`}
                >
                  {p.selected ? "Ready" : "Browse only"}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
