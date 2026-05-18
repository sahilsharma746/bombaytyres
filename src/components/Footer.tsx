"use client";

import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "SUV Builds", href: "/suv-builds" },
  { name: "Tyres", href: "/tyres" },
];

const catalogLinks = [
  { name: "Alloy Wheels", href: "/alloy-wheels" },
  { name: "Gallery", href: "/gallery" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#190a06] border-t border-[#5c4037]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-6 md:px-20 py-20 md:py-28 max-w-[1440px] mx-auto">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="font-[family-name:var(--font-oswald)] text-[32px] leading-[1.2] font-medium text-[#ffb59e] uppercase mb-6">
            BOMBAY TYRES
          </div>
          <p className="text-[#e6beb2] text-[16px] leading-[1.6] mb-8 max-w-[280px]">
            Premium Customs & Alloy Wheels since 1989. Himachal&apos;s premier destination for automotive performance & SUV builds.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/bombay_tyres_mandi_hp/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#c6c6c6] hover:text-[#ffb59e] transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">photo_camera</span>
            </a>
            <a
              href="https://www.youtube.com/@Bombay.Tyres.Customs"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#c6c6c6] hover:text-[#ffb59e] transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">play_circle</span>
            </a>
            <a
              href="https://linktr.ee/the.bombay.tyres.customs"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#c6c6c6] hover:text-[#ffb59e] transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">public</span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-[family-name:var(--font-oswald)] text-[18px] font-medium uppercase text-[#ffb59e] mb-6">Quick Links</h4>
          <ul className="space-y-4">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="text-[#e6beb2] hover:text-[#ffdbd0] transition-all text-[16px]">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Catalog */}
        <div>
          <h4 className="font-[family-name:var(--font-oswald)] text-[18px] font-medium uppercase text-[#ffb59e] mb-6">Explore</h4>
          <ul className="space-y-4">
            {catalogLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="text-[#e6beb2] hover:text-[#ffdbd0] transition-all text-[16px]">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Workshop Info */}
        <div>
          <h4 className="font-[family-name:var(--font-oswald)] text-[18px] font-medium uppercase text-[#ffb59e] mb-6">Workshop</h4>
          <p className="text-[#e6beb2] text-[16px] leading-[1.6] mb-4">
            NH-21, Mangvayin Road,<br />Phul Ghrat, Mandi,<br />Himachal Pradesh 175001
          </p>
          <a href="tel:+918657711418" className="text-[#ffb59e] font-[family-name:var(--font-oswald)] text-[18px] block mb-4">
            086577 11418
          </a>
          <div className="flex items-center gap-2 text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em] uppercase">
            <span className="material-symbols-outlined text-[16px]">schedule</span>
            <span>Open Daily — Closes 8 PM</span>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="px-6 md:px-20 py-8 border-t border-white/5 max-w-[1440px] mx-auto text-center md:text-left">
        <p className="text-[#e6beb2]/60 text-[11px] font-semibold tracking-[0.15em] uppercase">
          &copy; {new Date().getFullYear()} Bombay Tyres Service & Customs — Since 1989. Precision Engineered in Mandi, HP.
        </p>
      </div>
    </footer>
  );
}
