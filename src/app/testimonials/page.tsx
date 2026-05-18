"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/AnimatedCounter";

const testimonials = [
  { name: "Rajesh Kumar", vehicle: "Mahindra Thar", review: "Absolutely brilliant work on my Thar! The off-road build is outstanding. Sajan Singh and the team were extremely helpful throughout the process. Best modification shop in Himachal.", rating: 5, tag: "Off-Road Build" },
  { name: "Vikram Singh", vehicle: "Maruti Jimny", review: "Got my Jimny fully kitted — front bumper, roof rack, ladder, snow chains. These guys are Jimny specialists for sure. Highly professional team!", rating: 5, tag: "Jimny Mod" },
  { name: "Priya Sharma", vehicle: "Premium Sedan", review: "Best tyre service in Mandi. They helped me choose the perfect Yokohama tyres. Great prices, clear explanations before service, and excellent quality.", rating: 5, tag: "Tyre Deal" },
  { name: "Amit Thakur", vehicle: "SUV Owner", review: "The wheel alignment and balancing service is top-notch. My car drives so much smoother now. Will definitely come back for alloy upgrades!", rating: 5, tag: "Alignment" },
  { name: "Deepak Chauhan", vehicle: "Bike Owner", review: "Got bike tyres fitted here. Good quality at reasonable prices. Quick service and knowledgeable staff. Didn't expect this level of professionalism from a tyre shop!", rating: 5, tag: "Bike Tyres" },
  { name: "Rohit Verma", vehicle: "Audio Enthusiast", review: "Amazing bass setup in my car! Clean fittings and insane sound quality. The team really knows their audio systems. Best car audio installation in the region.", rating: 5, tag: "Car Audio" },
  { name: "Suresh Kapoor", vehicle: "Bolero Owner", review: "Upgraded to premium alloy wheels and new tyres. The transformation of my Bolero is incredible. Staff was very helpful in selecting the right size and fitment.", rating: 5, tag: "Alloy Wheels" },
  { name: "Naveen Sharma", vehicle: "Sedan Owner", review: "Sajan Singh and the entire team are very professional. They recommended the right tyres for my driving needs and the alignment was spot on. Trusted since years.", rating: 5, tag: "Staff Excellence" },
  { name: "Manish Gupta", vehicle: "Off-Road Enthusiast", review: "Installed Aozoom projector headlamps and the visibility improvement is night and day. Great product quality and clean installation. Go-to shop in Mandi.", rating: 5, tag: "Lighting" },
  { name: "Sanjay Thakur", vehicle: "Jimny Owner", review: "Custom seat covers and interior accessories for my Jimny. Perfect fit and premium quality. The guys understand Jimnys inside out. Highly recommend!", rating: 5, tag: "Jimny Interior" },
  { name: "Anil Patel", vehicle: "Family Car", review: "Helpful and knowledgeable staff. Clear explanations about which tyres work best for hill driving. Fair prices and quick service. Five stars!", rating: 5, tag: "Service Quality" },
  { name: "Karan Singh", vehicle: "4x4 Builder", review: "Got Prad 4x4 accessories installed on my vehicle. The fitment quality is perfect and they have a great range of off-road gear. The only shop you need in HP!", rating: 5, tag: "4x4 Accessories" },
];

const keywords = ["Tyre Deal", "Alloys", "Jimny Modification", "Bike Tyres", "Helpful Staff", "Sajan Singh", "Great Prices", "Clean Fittings", "Professional", "Wheel Alignment", "Best in Mandi"];

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-8 max-w-[1440px] mx-auto px-6 md:px-20 text-center">
        <span className="text-[12px] font-semibold tracking-[0.3em] uppercase text-[#ffb59e] mb-4 block">Customer Reviews</span>
        <h1 className="font-[family-name:var(--font-oswald)] text-[40px] md:text-[72px] font-bold leading-[1.1] tracking-[-0.02em] text-[#fcdcd3] uppercase mb-6">
          What Our<br /><span className="text-[#ffb59e]">Customers Say</span>
        </h1>
        <p className="text-[18px] leading-[1.6] text-[#e6beb2] max-w-2xl mx-auto">
          4.6★ Google rating with 381+ reviews. Customers consistently praise our prices, helpful staff, clear explanations, and quality work.
        </p>
      </section>

      {/* Stats */}
      <section className="py-12 md:py-16 max-w-5xl mx-auto px-6 md:px-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <AnimatedCounter end={46} suffix="/5" label="Google Rating" highlight />
          <AnimatedCounter end={381} suffix="+" label="Total Reviews" />
          <AnimatedCounter end={35} suffix="+" label="Years Serving" highlight />
          <AnimatedCounter end={98} suffix="%" label="Would Recommend" />
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-12 md:py-20 max-w-[1440px] mx-auto px-6 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="glass-card p-8 rounded-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={`text-lg ${i < t.rating ? "text-yellow-500" : "text-[#5c4037]"}`}>★</span>
                  ))}
                </div>
                <span className="bg-[#ffb59e]/10 text-[#ffb59e] px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase">{t.tag}</span>
              </div>
              <p className="text-[#e6beb2] text-[16px] leading-[1.6] mb-6 italic">&ldquo;{t.review}&rdquo;</p>
              <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="w-10 h-10 rounded-full bg-[#ff571a]/20 flex items-center justify-center text-[#ffb59e] font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-[#fcdcd3] font-semibold text-sm">{t.name}</p>
                  <p className="text-[#ad897e] text-xs">{t.vehicle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Keywords */}
      <section className="py-12 md:py-16 bg-[#1f0f0b]">
        <div className="max-w-4xl mx-auto px-6 md:px-20 text-center">
          <h3 className="font-[family-name:var(--font-oswald)] text-xl text-[#fcdcd3] uppercase mb-6">Common Review Keywords</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {keywords.map((kw) => (
              <span key={kw} className="px-4 py-2 border border-[#5c4037] text-[12px] font-semibold tracking-[0.1em] uppercase text-[#e6beb2] hover:border-[#ffb59e]/50 transition-colors">{kw}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#190a06]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff571a]/10 rounded-full blur-[150px]" />
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto text-center relative z-10">
          <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold text-[#fcdcd3] uppercase mb-6">Join 381+ Happy Customers</h2>
          <p className="text-[#e6beb2] text-[18px] mb-10">Experience the Bombay Tyres difference. Contact us today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:+918657711418" className="bg-[#ff571a] text-white px-12 py-5 uppercase font-[family-name:var(--font-oswald)] tracking-widest btn-glow">Call: 086577 11418</a>
            <a href="https://wa.me/918657711418" target="_blank" rel="noopener noreferrer" className="border border-white/20 text-[#fcdcd3] px-12 py-5 uppercase font-[family-name:var(--font-oswald)] tracking-widest hover:bg-white/5 transition-all">WhatsApp Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
