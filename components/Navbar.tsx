'use client';

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaTooth } from "react-icons/fa";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 10);
  });

  useEffect(() => {
    const handler = () => setOpen(false);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const handleAnchorClick = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 z-50 w-full"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 py-4 transition-all duration-300 ${
          scrolled ? "bg-black/70 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
        }`}
      >
        <Link href="#home" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#c9a84c]">
            <FaTooth size={20} />
          </span>
          <div className="leading-tight">
            <p className="text-sm text-[#b8b0a4]">Ivory</p>
            <p className="text-base">Dental Studio</p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium uppercase tracking-[0.08em] md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick(item.href);
              }}
              className="text-[#f5f0e8]/80 transition hover:text-[#c9a84c]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick("#contact");
            }}
            className="rounded-full bg-gradient-to-r from-[#c9a84c] to-[#9f832f] px-4 py-2 text-[#0d0d0d] shadow-lg shadow-[#c9a84c]/30 transition hover:scale-[1.03]"
          >
            Book Appointment
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="rounded-full bg-white/10 p-2 text-[#f5f0e8] md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <HiX size={22} /> : <HiOutlineMenu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="mx-4 mt-0 overflow-hidden rounded-2xl border border-white/10 bg-black/80 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10 px-6 py-4 text-sm uppercase tracking-[0.08em]">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-3 text-[#f5f0e8]/80 transition hover:text-[#c9a84c]"
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick(item.href);
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#contact"
                className="mt-3 rounded-full bg-gradient-to-r from-[#c9a84c] to-[#9f832f] px-4 py-3 text-center text-[#0d0d0d] font-semibold"
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick("#contact");
                }}
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
