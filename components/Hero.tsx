'use client';

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

const headline = "Lusaka's Most Trusted Smile Specialists";

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0d0d0d]"
    >
      <div className="absolute inset-0">
        <Image
          src="https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=1"
          alt="Dentist with patient"
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNgYAAAAAMAAWgmWQ0AAAAASUVORK5CYII="
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="hero-blob -left-24 -top-10 md:left-16 md:top-10" />
        <div className="noise-overlay" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-32 pt-24">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-3xl space-y-6 text-center md:text-left"
        >
          <div className="flex flex-wrap justify-center gap-2 text-sm uppercase tracking-[0.25em] text-[#c9a84c] md:justify-start">
            <span className="rounded-full bg-white/10 px-3 py-1">Premium Care</span>
            <span className="rounded-full bg-white/10 px-3 py-1">Lusaka Central</span>
            <span className="rounded-full bg-white/10 px-3 py-1">Since 2009</span>
          </div>

          <h1 className="text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            {headline.split(" ").map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="mr-2 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.92, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="max-w-2xl text-lg text-[#d8d2c6]"
          >
            Ivory Dental Studio delivers bespoke dental experiences with Swiss-level precision and
            warm Zambian hospitality—right in the heart of Cairo Road, Lusaka.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a17d1e] px-6 py-3 text-base font-semibold text-[#0d0d0d] shadow-lg shadow-[#c9a84c]/30 transition hover:scale-[1.03]"
            >
              Book a Visit
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-[#c9a84c]/60 px-6 py-3 text-base font-semibold text-[#f5f0e8] transition hover:border-[#c9a84c] hover:text-[#c9a84c]"
            >
              Explore Services
            </Link>
          </motion.div>
        </motion.div>

        <div className="pointer-events-none mt-8 grid w-full max-w-2xl gap-3 sm:grid-cols-3 sm:max-w-full sm:gap-4 md:absolute md:bottom-8 md:right-8 md:flex md:w-auto md:flex-col md:items-start md:gap-3">
          {[
            { label: "Years of Excellence", value: "15+" },
            { label: "Smiles Transformed", value: "2,000+" },
            { label: "Patient Rating", value: "4.9" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + i * 0.1, duration: 0.5 }}
              className="glass flex min-w-[0] items-center justify-between rounded-2xl px-4 py-3 text-sm text-[#f5f0e8]/90 shadow-lg shadow-black/40 sm:min-w-[200px] md:min-w-[220px]"
            >
              <span>{stat.label}</span>
              <span className="text-lg font-semibold text-[#c9a84c]">{stat.value}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
