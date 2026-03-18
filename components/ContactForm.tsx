'use client';

import { FormEvent, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { FaClock, FaQuoteLeft } from "react-icons/fa";

export default function ContactForm() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3200);
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="mb-10 flex flex-col gap-4"
      >
        <p className="text-sm uppercase tracking-[0.25em] text-[#c9a84c]">Appointments</p>
        <h2 className="text-3xl sm:text-4xl">Book Your Appointment</h2>
        <p className="max-w-2xl text-[#d8d2c6]">
          Tell us how we can help. Our care concierge will call you within 1 business hour.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid gap-6 lg:grid-cols-3"
      >
        <form
          onSubmit={handleSubmit}
          className="glass relative lg:col-span-2 rounded-3xl p-8"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <FormControl label="Full Name">
              <input
                required
                name="name"
                placeholder="Your full name"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-[#f5f0e8] outline-none transition focus:border-[#c9a84c]"
              />
            </FormControl>
            <FormControl label="Phone Number">
              <input
                required
                name="phone"
                placeholder="+260 97..."
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-[#f5f0e8] outline-none transition focus:border-[#c9a84c]"
              />
            </FormControl>
            <FormControl label="Email">
              <input
                required
                type="email"
                name="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-[#f5f0e8] outline-none transition focus:border-[#c9a84c]"
              />
            </FormControl>
            <FormControl label="Service">
              <select
                name="service"
                className="w-full appearance-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-[#f5f0e8] outline-none transition focus:border-[#c9a84c]"
              >
                <option className="bg-[#0d0d0d]">Teeth Whitening</option>
                <option className="bg-[#0d0d0d]">Orthodontics (Braces)</option>
                <option className="bg-[#0d0d0d]">Dental Implants</option>
                <option className="bg-[#0d0d0d]">Prosthetic Dentistry</option>
                <option className="bg-[#0d0d0d]">Root Canal Treatment</option>
                <option className="bg-[#0d0d0d]">Cosmetic Dentistry</option>
              </select>
            </FormControl>
            <FormControl label="Preferred Date">
              <input
                required
                type="date"
                name="date"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-[#f5f0e8] outline-none transition focus:border-[#c9a84c]"
              />
            </FormControl>
            <FormControl label="Message">
              <textarea
                name="message"
                rows={3}
                placeholder="Tell us about your smile goals"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-[#f5f0e8] outline-none transition focus:border-[#c9a84c]"
              />
            </FormControl>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="text-sm text-[#a8d5ba]">We confirm all visits via call & WhatsApp.</p>
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-[#c9a84c] to-[#a17d1e] px-6 py-3 text-sm font-semibold text-[#0d0d0d] shadow-lg shadow-[#c9a84c]/30 transition hover:scale-[1.02]"
            >
              Request Appointment
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={submitted ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute inset-x-0 -top-4 mx-auto w-fit rounded-full bg-[#a8d5ba]/90 px-4 py-2 text-sm font-semibold text-[#0d0d0d] shadow-lg"
          >
            Request received — we’ll call you shortly!
          </motion.div>
        </form>

        <div className="glass flex flex-col justify-between rounded-3xl p-8">
          <div className="flex items-center gap-3 text-[#a8d5ba]">
            <FaClock />
            <p className="text-sm">Mon – Sat: 08:00 – 17:00</p>
          </div>
          <div className="mt-4 space-y-2 text-sm text-[#d8d2c6]">
            <p>Emergency slots kept open daily.</p>
            <p>Complimentary smile assessment for first-time patients.</p>
          </div>
          <div className="mt-8 rounded-2xl bg-white/5 p-5">
            <FaQuoteLeft className="mb-3 text-[#c9a84c]" />
            <p className="font-serif text-lg italic text-[#f5f0e8]">
              “Every Lusaka smile deserves meticulous, compassionate care.”
            </p>
            <p className="mt-3 text-sm text-[#a8d5ba]">— Dr. Naleli Mwansa, Clinical Director</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

type FormControlProps = {
  label: string;
  children: ReactNode;
};

function FormControl({ label, children }: FormControlProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-[#f5f0e8]/90">
      <span>{label}</span>
      {children}
    </label>
  );
}
