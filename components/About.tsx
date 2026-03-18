'use client';

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const highlights = [
  "ZICHS-certified practitioners",
  "State-of-the-art digital X-ray & laser equipment",
  "Open Mon–Sat, 08:00–17:00",
  "Flexible payment plans available",
];

export default function About() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="about"
      className="mx-auto flex max-w-6xl flex-col gap-12 scroll-mt-28 px-6 py-24 lg:flex-row lg:items-center"
    >
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
        transition={{ duration: 0.7 }}
        className="relative h-[420px] flex-1 overflow-hidden rounded-3xl border border-white/10"
      >
        <Image
          src="https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg"
          alt="Dental team"
          fill
          loading="lazy"
          className="object-cover"
        />
        <div className="noise-overlay" />
        <div className="absolute bottom-4 left-4 rounded-2xl bg-black/60 px-4 py-3 text-sm text-[#f5f0e8] shadow-lg shadow-black/40">
          <p className="font-semibold text-[#c9a84c]">Ivory Dental Studio</p>
          <p>Plot 42, Cairo Road, Lusaka Central</p>
          <p>Founded 2009</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="flex-1 space-y-5"
      >
        <p className="text-sm uppercase tracking-[0.25em] text-[#c9a84c]">Our Story</p>
        <h2 className="text-3xl sm:text-4xl">Where Precision Meets Compassionate Care</h2>
        <p className="text-[#d8d2c6]">
          Ivory Dental Studio blends meticulous European-grade protocols with the warmth of Zambian
          hospitality. From preventive dentistry to complex restorations, every smile plan is
          tailored, photographed, and co-created with you.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {highlights.map((item) => (
            <div key={item} className="flex items-start gap-3 rounded-xl bg-white/5 px-4 py-3">
              <FaCheckCircle className="mt-1 text-[#c9a84c]" />
              <p className="text-sm text-[#f5f0e8]">{item}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
