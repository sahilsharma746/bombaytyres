"use client";

import { motion } from "framer-motion";

export default function SideNav() {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
      <motion.a
        href="https://wa.me/918657711418?text=Hi%2C%20I%20want%20to%20inquire%20about%20your%20services"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#44302a]/90 backdrop-blur-lg text-[#ffb59e] rounded-full flex items-center justify-center border border-white/10 shadow-[0px_0px_15px_rgba(255,77,0,0.4)] hover:scale-110 transition-transform active:scale-90"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.4 }}
        aria-label="Chat on WhatsApp"
      >
        <span className="material-symbols-outlined">chat</span>
      </motion.a>
      <motion.a
        href="tel:+918657711418"
        className="w-14 h-14 bg-[#44302a]/90 backdrop-blur-lg text-[#ffb59e] rounded-full flex items-center justify-center border border-white/10 shadow-[0px_0px_15px_rgba(255,77,0,0.4)] hover:scale-110 transition-transform active:scale-90"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.4 }}
        aria-label="Call us"
      >
        <span className="material-symbols-outlined">call</span>
      </motion.a>
      <motion.a
        href="https://maps.google.com/?q=Bombay+Tyres+Service+Mandi+HP"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#44302a]/90 backdrop-blur-lg text-[#ffb59e] rounded-full flex items-center justify-center border border-white/10 shadow-[0px_0px_15px_rgba(255,77,0,0.4)] hover:scale-110 transition-transform active:scale-90"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        aria-label="Find us on map"
      >
        <span className="material-symbols-outlined">location_on</span>
      </motion.a>
      <motion.a
        href="/contact"
        className="w-14 h-14 bg-[#ffb59e] text-[#5e1700] rounded-full flex items-center justify-center border border-white/10 shadow-[0px_0px_15px_rgba(255,77,0,0.6)] hover:scale-110 transition-transform active:scale-90"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.4 }}
        aria-label="Send inquiry"
      >
        <span className="material-symbols-outlined">edit_note</span>
      </motion.a>
    </div>
  );
}
