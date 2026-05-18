"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Tyres", href: "/tyres" },
  { name: "Alloy Wheels", href: "/alloy-wheels" },
  { name: "SUV Builds", href: "/suv-builds" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b border-white/10 transition-all duration-500 ${
        isScrolled ? "bg-[#1f0f0b]/80 shadow-[0px_20px_40px_rgba(0,0,0,0.8)] py-2" : "bg-[#1f0f0b]/80 py-2"
      }`}>
        <div className="flex justify-between items-center px-6 md:px-20 max-w-[1440px] mx-auto h-16">
          {/* Logo */}
          <Link href="/" className="font-[family-name:var(--font-oswald)] text-2xl md:text-4xl tracking-tighter text-[#ffb59e] uppercase font-semibold">
            BOMBAY TYRES
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex gap-6 items-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-300 py-2 ${
                    isActive
                      ? "text-[#ffb59e] border-b-2 border-[#ffb59e] font-bold"
                      : "text-[#e6beb2] hover:text-[#ffb59e]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/918657711418?text=Hi%2C%20I%20want%20to%20inquire%20about%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block bg-[#ff571a] text-white px-6 py-2 uppercase font-[family-name:var(--font-oswald)] text-sm tracking-widest btn-glow active:scale-95 transition-all"
            >
              Get Quote
            </a>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              aria-label="Toggle menu"
            >
              <span className={`block w-6 h-[2px] bg-[#ffb59e] transition-all duration-300 ${isMobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`block w-6 h-[2px] bg-[#ffb59e] transition-all duration-300 ${isMobileOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-[2px] bg-[#ffb59e] transition-all duration-300 ${isMobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-[#0a0a0a]/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col h-full pt-24 pb-8 px-8">
              <div className="flex-1 flex flex-col justify-center gap-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={`block py-3 font-[family-name:var(--font-oswald)] text-3xl uppercase tracking-wider ${
                        pathname === link.href ? "text-[#ffb59e]" : "text-[#e6beb2]/60 hover:text-[#ffb59e]"
                      } transition-colors`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-3 pt-6 border-t border-white/10"
              >
                <a href="tel:+918657711418" className="flex items-center justify-center gap-3 w-full py-4 border border-white/10 text-[#e6beb2] uppercase text-sm tracking-widest">
                  <span className="material-symbols-outlined text-[20px]">call</span>
                  086577 11418
                </a>
                <a
                  href="https://wa.me/918657711418?text=Hi%2C%20I%20want%20to%20inquire%20about%20your%20services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 bg-[#ff571a] text-white uppercase font-[family-name:var(--font-oswald)] text-lg tracking-widest"
                >
                  Get Quote
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
