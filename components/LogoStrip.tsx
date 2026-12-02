"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
  { src: "/logos/aisera.webp", alt: "Aisera" },
  { src: "/logos/rsm.webp", alt: "RSM" },
  { src: "/logos/andersen.webp", alt: "Andersen" },
  { src: "/logos/forvis.webp", alt: "Forvis Mazars" },
  { src: "/logos/crayon.webp", alt: "Crayon" },
  { src: "/logos/datamatics.webp", alt: "Datamatics" },
  { src: "/logos/6clicks.webp", alt: "6clicks" },
  { src: "/logos/credex.webp", alt: "Credex" },
  { src: "/logos/skp.webp", alt: "SKP" },
  { src: "/logos/nexdigm.webp", alt: "Nexdigm" },
  { src: "/logos/aurionpro.webp", alt: "Aurionpro" },
  { src: "/logos/opensesame.webp", alt: "OpenSesame" },
];

export default function LogoStrip() {
  return (
    <section className="border-b border-line bg-bg py-14 md:py-16">
      <div className="container-max px-5 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: [0.22, 0.8, 0.26, 1] }}
          className="text-center text-sm font-medium text-muted md:text-base"
        >
          Trusted by ambitious companies growing with Nexuses — from listed enterprises to AI
          scale-ups.
        </motion.p>

        <div className="mt-10 grid grid-cols-2 items-center gap-x-8 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {logos.map((logo, i) => (
            <motion.div
              key={logo.alt}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.45, delay: i * 0.03, ease: [0.22, 0.8, 0.26, 1] }}
              className="flex h-12 items-center justify-center opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={140}
                height={42}
                className="max-h-9 w-auto object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
