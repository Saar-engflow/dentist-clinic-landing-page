import Link from "next/link";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div className="space-y-3">
          <div className="text-lg font-semibold">Ivory Dental Studio</div>
          <p className="text-sm text-[#d8d2c6]">
            Premium dental artistry in Lusaka, blending precision technology with warm hospitality.
          </p>
          <div className="flex gap-3 pt-3">
            <SocialIcon href="#" icon={<FaFacebook />} />
            <SocialIcon href="#" icon={<FaInstagram />} />
            <SocialIcon href="https://wa.me/260971234567" icon={<FaWhatsapp />} />
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.2em] text-[#c9a84c]">Quick Links</p>
          <div className="flex flex-col gap-2 text-sm text-[#d8d2c6]">
            <Link href="#home" className="hover:text-[#c9a84c]">
              Home
            </Link>
            <Link href="#services" className="hover:text-[#c9a84c]">
              Services
            </Link>
            <Link href="#about" className="hover:text-[#c9a84c]">
              About
            </Link>
            <Link href="#testimonials" className="hover:text-[#c9a84c]">
              Testimonials
            </Link>
            <Link href="#contact" className="hover:text-[#c9a84c]">
              Bookings
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.2em] text-[#c9a84c]">Contact</p>
          <div className="text-sm text-[#d8d2c6]">
            <p>Plot 42, Cairo Road</p>
            <p>Lusaka Central, Lusaka, Zambia</p>
            <p className="pt-2">+260 97 123 4567</p>
            <p>ivory@ivorydental.co.zm</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-[#a8d5ba]">
        © 2025 Ivory Dental Studio. All rights reserved.
      </div>
    </footer>
  );
}

function SocialIcon({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9a84c]/60 text-[#c9a84c] transition hover:scale-105 hover:border-[#c9a84c] hover:text-[#0d0d0d] hover:bg-[#c9a84c]"
    >
      {icon}
    </Link>
  );
}
