import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ivory Dental Studio | Premium Dental Care in Lusaka",
  description:
    "Lusaka's most trusted dental clinic. Teeth whitening, implants, braces & more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-[#0d0d0d]">
      <body
        className={`${playfair.variable} ${dmSans.variable} antialiased text-[#f5f0e8] bg-[#0d0d0d]`}
      >
        {children}
      </body>
    </html>
  );
}
