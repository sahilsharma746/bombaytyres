"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 max-w-[1440px] mx-auto px-6 md:px-20">
        <h1 className="font-[family-name:var(--font-oswald)] text-[40px] md:text-[72px] font-bold leading-none tracking-[-0.02em] uppercase">
          <span className="text-[#ffb59e]">Connect with</span><br />
          <span className="text-[#fcdcd3]">The Workshop</span>
        </h1>
        <p className="text-[18px] leading-[1.6] tracking-[0.01em] text-[#e6beb2] max-w-2xl mt-4">
          Experience precision engineering and premium customization. Reach out to our experts in Mandi for custom SUV builds and high-performance tyre solutions.
        </p>
      </section>

      {/* Bento Grid */}
      <section className="pb-20 md:pb-28 max-w-[1440px] mx-auto px-6 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Inquiry Form */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="md:col-span-7 glass-card p-8 lg:p-12 rounded-lg">
            <h2 className="font-[family-name:var(--font-oswald)] text-[28px] md:text-[32px] font-medium text-[#ffb59e] uppercase mb-8">Service Inquiry</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ad897e]">Full Name</label>
                  <input type="text" placeholder="Your Name" className="bg-[#141414] border border-[#333] focus:border-[#ff571a] focus:ring-1 focus:ring-[#ff571a] transition-all p-3 text-[#fcdcd3] outline-none" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ad897e]">Phone Number</label>
                  <input type="tel" placeholder="+91 00000 00000" className="bg-[#141414] border border-[#333] focus:border-[#ff571a] focus:ring-1 focus:ring-[#ff571a] transition-all p-3 text-[#fcdcd3] outline-none" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ad897e]">Vehicle Model</label>
                <input type="text" placeholder="Mahindra Thar / Maruti Jimny / Bolero" className="bg-[#141414] border border-[#333] focus:border-[#ff571a] focus:ring-1 focus:ring-[#ff571a] transition-all p-3 text-[#fcdcd3] outline-none" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ad897e]">Service Interest</label>
                <select className="bg-[#141414] border border-[#333] focus:border-[#ff571a] focus:ring-1 focus:ring-[#ff571a] transition-all p-3 text-[#fcdcd3] outline-none appearance-none">
                  <option>Premium Tyre Replacement</option>
                  <option>Custom SUV Build</option>
                  <option>Alloy Wheel Upgrade</option>
                  <option>Jimny Modification</option>
                  <option>Suspension Tuning</option>
                  <option>Car Audio / Bass Setup</option>
                  <option>Aozoom Lighting / Projectors</option>
                  <option>Wheel Alignment & Balancing</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ad897e]">Project Details</label>
                <textarea placeholder="Describe your vision..." rows={4} className="bg-[#141414] border border-[#333] focus:border-[#ff571a] focus:ring-1 focus:ring-[#ff571a] transition-all p-3 text-[#fcdcd3] outline-none resize-none" />
              </div>
              <button type="submit" className="w-full bg-[#ff571a] text-white py-4 uppercase font-[family-name:var(--font-oswald)] tracking-widest btn-glow transition-all hover:tracking-[0.2em]">
                Submit Inquiry
              </button>
            </form>
          </motion.div>

          {/* Right Column - stretch to match form */}
          <div className="md:col-span-5 flex flex-col gap-6">
            {/* Quick Contact */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-card p-8 rounded-lg">
              <h3 className="font-[family-name:var(--font-oswald)] text-[28px] md:text-[32px] font-medium text-[#ffb59e] uppercase mb-6">Direct Access</h3>
              <div className="space-y-4">
                <a href="tel:+918657711418" className="flex items-center gap-4 bg-[#44302a] p-4 border border-white/5 hover:border-[#ffb59e]/50 transition-all group">
                  <div className="bg-[#ff571a] p-3 flex items-center justify-center">
                    <span className="material-symbols-outlined text-white">call</span>
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ad897e]">Call Workshop</p>
                    <p className="font-[family-name:var(--font-oswald)] text-[20px] text-[#fcdcd3]">086577 11418</p>
                  </div>
                </a>
                <a href="https://wa.me/918657711418?text=Hi%2C%20I%20want%20to%20inquire" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-[#44302a] p-4 border border-white/5 hover:border-[#ffb59e]/50 transition-all group">
                  <div className="bg-[#25D366] p-3 flex items-center justify-center">
                    <span className="material-symbols-outlined text-white">chat</span>
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ad897e]">WhatsApp Support</p>
                    <p className="font-[family-name:var(--font-oswald)] text-[20px] text-[#fcdcd3]">Chat with Experts</p>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Hours - grows to fill remaining space */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="glass-card p-8 rounded-lg flex-1">
              <h3 className="font-[family-name:var(--font-oswald)] text-[28px] md:text-[32px] font-medium text-[#ffb59e] uppercase mb-6">Workshop Hours</h3>
              <ul className="space-y-3 text-[16px] text-[#e6beb2]">
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Monday - Saturday</span>
                  <span className="text-[#fcdcd3] font-semibold">09:00 AM - 08:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span>Sunday</span>
                  <span className="text-[#ffb59e] font-semibold uppercase">Open</span>
                </li>
              </ul>
              <div className="mt-6 flex items-start gap-3">
                <span className="material-symbols-outlined text-[#ff571a]">info</span>
                <p className="text-[14px] text-[#ad897e] leading-tight">Payments: Cash, Credit/Debit Cards, Google Pay, NFC. Free Wi-Fi & parking available.</p>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Full-width Map */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-6 glass-card rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="material-symbols-outlined text-[#ff571a] text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
              <h4 className="font-[family-name:var(--font-oswald)] text-[28px] md:text-[40px] font-semibold text-[#fcdcd3] uppercase mb-4">Mandi Workshop</h4>
              <p className="text-[#e6beb2] text-[18px] leading-[1.6] mb-2">NH 21, Mangvayin Road, Phul Ghrat,<br />Mandi, Himachal Pradesh 175001</p>
              <p className="text-[#ad897e] text-sm mb-6">Plus Code: MWRP+P5 Mandi</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://maps.google.com/?q=Bombay+Tyres+Service+Mandi+HP" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-[#ff571a] text-white px-8 py-4 uppercase font-[family-name:var(--font-oswald)] tracking-widest btn-glow transition-all">
                  <span className="material-symbols-outlined">map</span> Open in Google Maps
                </a>
                <a href="tel:+918657711418" className="inline-flex items-center gap-3 border border-white/20 text-[#fcdcd3] px-8 py-4 uppercase font-[family-name:var(--font-oswald)] tracking-widest hover:bg-white/5 transition-all">
                  <span className="material-symbols-outlined">call</span> 086577 11418
                </a>
              </div>
            </div>
            <div className="h-[350px] md:h-auto md:min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3395.5!2d76.9230!3d31.7150!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3904e174b25c2d2d%3A0x0!2sNH-21%2C%20Mangvayin%20Road%2C%20Phul%20Ghrat%2C%20Mandi%2C%20Himachal%20Pradesh%20175001!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.3)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bombay Tyres Service - NH-21, Mandi, Himachal Pradesh"
              />
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
