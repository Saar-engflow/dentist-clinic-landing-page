'use client';

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Chanda Mwale",
    treatment: "Teeth Whitening",
    text: "I came in terrified of the dentist and left smiling wider than ever! The whitening results are incredible.",
    avatar: "https://i.pravatar.cc/80?img=1",
  },
  {
    name: "Bwalya Mutale",
    treatment: "Orthodontics",
    text: "My braces journey at Ivory was seamless. The team is warm, professional, and always on time.",
    avatar: "https://i.pravatar.cc/80?img=2",
  },
  {
    name: "Ngosa Phiri",
    treatment: "Dental Implants",
    text: "After losing a tooth in an accident, the implant they gave me is indistinguishable from the real thing.",
    avatar: "https://i.pravatar.cc/80?img=3",
  },
  {
    name: "Mutinta Banda",
    treatment: "Root Canal",
    text: "The root canal was completely painless. I was shocked at how comfortable the whole experience was.",
    avatar: "https://i.pravatar.cc/80?img=4",
  },
  {
    name: "Kabwe Lungu",
    treatment: "Cosmetic Dentistry",
    text: "Finally a dental clinic in Lusaka that feels truly world-class. The veneers look absolutely stunning.",
    avatar: "https://i.pravatar.cc/80?img=5",
  },
  {
    name: "Thandiwe Zulu",
    treatment: "Prosthetic Dentistry",
    text: "The prosthetic crown fits perfectly. You'd never know it wasn't my original tooth.",
    avatar: "https://i.pravatar.cc/80?img=6",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const interval = setInterval(() => {
      if (isHovering) return;
      const { scrollLeft, clientWidth, scrollWidth } = el;
      const next = scrollLeft + clientWidth;
      if (next >= scrollWidth - clientWidth) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollTo({ left: next, behavior: "smooth" });
      }
    }, 3200);

    return () => clearInterval(interval);
  }, [isHovering]);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="mb-10 flex flex-col gap-4"
      >
        <p className="text-sm uppercase tracking-[0.25em] text-[#c9a84c]">Testimonials</p>
        <h2 className="text-3xl sm:text-4xl">What Our Patients Say</h2>
        <p className="max-w-2xl text-[#d8d2c6]">
          Real stories from Lusaka residents who trusted us with their smiles.
        </p>
      </motion.div>

      <div
        ref={scrollerRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="testimonial-track overflow-x-auto rounded-3xl border border-white/10 bg-white/5 p-4"
      >
        {testimonials.map((item, i) => (
          <motion.article
            key={item.name}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.05 * i, duration: 0.5 }}
            className="testimonial-card glass flex h-full flex-col gap-4 rounded-2xl p-5"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[#c9a84c]/60">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  fill
                  loading="lazy"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-[#a8d5ba]">{item.treatment}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[#c9a84c]">
              {Array.from({ length: 5 }).map((_, idx) => (
                <FaStar key={idx} size={14} />
              ))}
            </div>
            <p className="text-sm text-[#d8d2c6]">{item.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
