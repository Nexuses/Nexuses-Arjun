"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "#product", label: "Product" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background,box-shadow,border-color] duration-300 ease-[var(--ease)] ${
        scrolled
          ? "border-b border-line bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md shadow-[0_1px_0_rgba(16,16,20,0.04)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-max flex h-[4.25rem] items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="relative z-10 shrink-0" aria-label="Nexuses Profiles home">
          <Image
            src="/logo.webp"
            alt="Nexuses"
            width={140}
            height={28}
            className="h-7 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.9375rem] font-medium text-ink2 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href="#contact" className="text-[0.9375rem] font-medium text-ink2 hover:text-ink">
            Contact
          </a>
          <a href="#demo" className="btn-primary">
            Book a Demo <span className="ar" aria-hidden>↗</span>
          </a>
        </div>

        <button
          type="button"
          className="relative z-10 flex h-10 w-10 items-center justify-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-0.5 w-full bg-ink transition-transform duration-300 ease-[var(--ease)] ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-ink transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-full bg-ink transition-transform duration-300 ease-[var(--ease)] ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-bg px-5 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-[family-name:var(--font-display)] text-lg font-medium"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="text-ink2" onClick={() => setOpen(false)}>
              Contact
            </a>
            <a
              href="#demo"
              className="btn-primary mt-2 h-12 w-full rounded-xl text-[15px]"
              onClick={() => setOpen(false)}
            >
              Book a Demo <span className="ar" aria-hidden>↗</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
