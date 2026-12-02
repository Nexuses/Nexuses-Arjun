import Image from "next/image";
import Link from "next/link";

const productLinks = [
  { href: "#product", label: "Browse profiles" },
  { href: "#criteria", label: "Criteria & quantity" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

const platformLinks = [
  { href: "https://nexuses-lead-gen.vercel.app/", label: "Intent Data", external: true },
  { href: "https://nexuses-lead-gen.vercel.app/", label: "AI Outreach", external: true },
  { href: "https://nexuses-lead-gen.vercel.app/", label: "AI Caller", external: true },
  { href: "https://nexuses-lead-gen.vercel.app/", label: "Nexus Platform", external: true },
];

const offices = ["Noida, India", "Dubai, UAE", "Minnesota, USA", "London, UK"];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-dark text-white">
      <div className="container-max section-pad !pb-10 !pt-16 md:!pt-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.webp"
                alt="Nexuses"
                width={150}
                height={30}
                className="h-7 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-dmuted">
              Nexuses Profiles is Nexus’s data platform — browse verified B2B profiles, select what
              fits your ICP, and extract the quantity your pipeline needs.
            </p>
            <a href="#demo" className="btn-primary btn-on-dark mt-7">
              Book a Demo <span className="ar" aria-hidden>↗</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 md:justify-items-end">
            <div>
              <h5 className="mb-4 text-xs font-semibold tracking-[0.12em] text-dmuted uppercase">
                Product
              </h5>
              <ul className="space-y-3">
                {productLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-white/85 transition hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="mb-4 text-xs font-semibold tracking-[0.12em] text-dmuted uppercase">
                Platform
              </h5>
              <ul className="space-y-3">
                {platformLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/85 transition hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h5 className="mb-4 text-xs font-semibold tracking-[0.12em] text-dmuted uppercase">
                Offices
              </h5>
              <ul className="space-y-3">
                {offices.map((o) => (
                  <li key={o} className="text-sm text-white/85">
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-dline pt-8 text-sm text-dmuted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Nexuses. All rights reserved.</p>
          <p>Built by Nexuses — Growth, built as one team.</p>
        </div>
      </div>
    </footer>
  );
}
