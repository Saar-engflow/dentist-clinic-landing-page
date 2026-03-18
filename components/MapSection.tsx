'use client';

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

const MapClient = dynamic(() => import("./MapClient"), { ssr: false });

export default function MapSection() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-16 pt-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="mb-10 flex flex-col gap-4"
      >
        <p className="text-sm uppercase tracking-[0.25em] text-[#c9a84c]">Visit Us</p>
        <h2 className="text-3xl sm:text-4xl">Find Us in Lusaka</h2>
        <p className="max-w-2xl text-[#d8d2c6]">
          Located on Cairo Road in Lusaka Central, moments from the city’s premier business hotels.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid gap-6 lg:grid-cols-3"
      >
        <div className="lg:col-span-2 overflow-hidden rounded-3xl border border-[#c9a84c]/40 shadow-xl shadow-black/40">
          <MapClient />
        </div>
        <div className="glass flex flex-col gap-4 rounded-3xl p-6">
          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-[#c9a84c]" />
            <div>
              <p className="font-semibold">Plot 42, Cairo Road</p>
              <p className="text-sm text-[#d8d2c6]">Lusaka Central, Lusaka, Zambia</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FaPhone className="text-[#c9a84c]" />
            <p className="text-sm text-[#d8d2c6]">+260 97 123 4567</p>
          </div>
          <div className="flex items-center gap-3">
            <FaEnvelope className="text-[#c9a84c]" />
            <p className="text-sm text-[#d8d2c6]">ivory@ivorydental.co.zm</p>
          </div>
          <p className="mt-4 rounded-xl bg-white/5 px-4 py-3 text-sm text-[#a8d5ba]">
            Secure, private parking available for all appointments.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
