'use client';

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GiToothbrush, GiTooth } from "react-icons/gi";
import { FaTooth, FaSmileBeam, FaTeethOpen, FaTeeth } from "react-icons/fa";

const services = [
  {
    title: "Teeth Whitening",
    desc: "In-office laser whitening for a dazzling result",
    icon: GiToothbrush,
    image:
      "https://images.pexels.com/photos/3779706/pexels-photo-3779706.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1",
  },
  {
    title: "Orthodontics (Braces)",
    desc: "Metal, ceramic & invisible aligners",
    icon: FaTeethOpen,
    image:
      "https://images.pexels.com/photos/3845653/pexels-photo-3845653.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1",
  },
  {
    title: "Dental Implants",
    desc: "Permanent tooth replacement solutions",
    icon: FaTooth,
    image:
      "https://images.pexels.com/photos/6502308/pexels-photo-6502308.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1",
  },
  {
    title: "Prosthetic Dentistry",
    desc: "Custom crowns, bridges & dentures",
    icon: FaTeeth,
    image:
      "https://images.pexels.com/photos/3845741/pexels-photo-3845741.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1",
  },
  {
    title: "Root Canal Treatment",
    desc: "Pain-free endodontic therapy",
    icon: GiTooth,
    image:
      "https://images.pexels.com/photos/4269693/pexels-photo-4269693.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1",
  },
  {
    title: "Cosmetic Dentistry",
    desc: "Smile makeovers & veneers",
    icon: FaSmileBeam,
    image:
      "https://images.pexels.com/photos/3762940/pexels-photo-3762940.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1",
  },
];

export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="services"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-6 py-24"
    >
      <motion.div
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={{
          hidden: { opacity: 0, y: 30 },
          show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        }}
        className="mb-12 flex flex-col gap-4"
      >
        <p className="text-sm uppercase tracking-[0.25em] text-[#c9a84c]">Expertise</p>
        <h2 className="text-3xl sm:text-4xl">What We Offer</h2>
        <p className="max-w-2xl text-[#d8d2c6]">
          Boutique treatments tailored to your bite, smile line, and lifestyle—delivered with calm,
          concierge-level service.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 0.1 * i, duration: 0.55 }}
              whileHover={{ scale: 1.03 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-white/5 shadow-xl shadow-black/30"
            >
              <div className="relative h-40 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  loading="lazy"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/60" />
              </div>
              <div className="flex flex-1 flex-col gap-3 px-5 py-6">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-white/10 p-3 text-[#c9a84c]">
                    <Icon size={20} />
                  </span>
                  <h3 className="text-xl">{service.title}</h3>
                </div>
                <p className="text-[#d8d2c6]">{service.desc}</p>
                <div className="mt-auto flex items-center gap-2 text-sm font-semibold text-[#a8d5ba]">
                  <span className="h-2 w-2 rounded-full bg-[#a8d5ba]" />
                  <span>Elite clinicians • Modern tech</span>
                </div>
              </div>
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#c9a84c]/60 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
