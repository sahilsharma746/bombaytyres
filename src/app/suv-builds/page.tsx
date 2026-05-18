"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const builds = [
  { title: "Thar Midnight Edition", tag: "Featured Build", category: "Thar", desc: "6-inch lift, 35-inch mud terrain tires, and a fully custom performance exhaust system.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc2lqA04ZV9HaFlWmCH9csaIKhlBQr6yMakwzf0tHjCmG8MOmQZkHfOi8-Rj2RPlXqufppq4SFNkLBzJZ6BqLMcbsPCBX9D5U-SMyOyNOqYsawjDLy1KUpB4mmC12H1HeABUDiKUKzLqavzhDtsc-8mvOuXpcLe0ss5TgPetXgHgzicq8zyWd_wgV9P3Ar5zkgrX8Zr-awDzik2l7vCguZpx2D1Qj7AAZFfC4IfU5T_FyXpsXCtQfI1jqhlat3QXZxeAsGoXMdQTyf" },
  { title: "The Urban Nomad", tag: "Jimny Spec", category: "Jimny", desc: "Tactical olive green Jimny with matte black accessories, snorkel, and roof rack.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC12qx4c61boL2ahnP0t-5cY7kArjvGTJ7FnVorl_ZMczFJZun40vxnctR1LSFb2QcpGc0TmbfGv1C5wPCqvJNKr-tFfPgFA6YlnRW-cPxeNT-SRggGYFriZHs3YD4J1XrQXY2ymO1SpdQYav-74ncovv6cHQxsaGFCA7GyzzAS2Rg2ICbBDEorXxwRHGlrxvQcRXG4roaPkRIRfWWbYQKHOKJ1W1mu4oaQ3kmpYuZwi0NT1rJGB14VMsh8DxHm5mANX5G5PkcGZfq6" },
  { title: "Thar Summit Seeker", tag: "Rock Crawler", category: "Thar", desc: "Built for rock crawling without sacrificing highway comfort. 120+ custom parts.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPTz5clUkWwI_IWqLhW60HxY8YzSpRYMVGB7b0lH8C7OtPJJBVqGfstm74ZEpU631GJWHxTT0m8u4z8WZCBR6tWHrJW4KBOcwmIf1t52WE3gq-puY4TWY3Yi0eDd9_CBY7Q-cXvgefrdIErQjtAXUHqvovito7IgImpz0-d_QWNJ6CDcRkNU0k5z_N9YXqzW8MhGC1HzVdrJAefE3vFYBdbgru3J8XSr0ADnvESLVi5uwbzvB4cuPQ4Ob5gVghldjBTF8A2s_yANoY" },
  { title: "Jimny Snow Runner", tag: "Winter Build", category: "Jimny", desc: "Snow chains, all-terrain tyres, roof rack, ladder — ready for Himalayan winters.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ1Z8Mdnsw1GHvZbuR07_oGKFYa2aqXXYFvLu32nMg92FjIMPzKITMpJQWuQeVfrstClXPPzNsVB5ZWA11RFZ5zmFzgRXhr-x-MV2B6NWHQdkNvE2UR71fecvVC0XbLY4r6-QfjJY28exwJG79sv2QZxOb1mpZpSqgYnVX0ZQ9Ow8lYpKOTeJDH4pg2udtKlyA2eM7r7Bff3_4wHgxBK5v7mg8HEhrJ2MOEO0QGXfEhyW87Jd8WfgZSf6dXCN5pRdtdENZlJ7JQPU0" },
  { title: "Bolero Mountain Warrior", tag: "Heavy Duty", category: "Bolero", desc: "Bull bars, aggressive tyres, premium alloys, and robust protection for Himalayan terrain.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtvHOvITBzs2tZJpH95RO4XlnSEmntyWgglecYiuTlTEccSh_pHYQHtudHUd-88MqgWGX8bVk2mKjA9nQqcRwhP6eq8u0FWDKGeHGd5oNAsKyWQnhYpaqcxwFZQZrgGguhanOjrIbVeotUUI-NQScoe6-xnsawcSbT9WopL2uV2h-yT6vyq5VuZe2pDgAx37CVOy2yaXXoBCdA07a6lGOX12GVS7LELnkDB71bww8CWK1Q0sPYf5WTAyfVNld-MKfZfJQ_N-L44YEX" },
  { title: "Wheel Dynamics", tag: "Alloy Setup", category: "Other", desc: "Premium alloy wheels with precision fitment for any SUV platform.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBisEe8oquqI8CoFNqgY4tAFh3d5hVBL0kMNQcLNDjaaRpPKc9MRbVYWymgpyw7yY3FQ-3d0bKFowLX2DCeF_Zo8ltOv6wBSw_k-HlPPOdFtnNP6AxjrIVC_1i6IVPHF64VcLVaj-cMtj8KyIdzKwqY9QQkwAugUJQOBPmGCvCJA7dA-mq9RlHxnfWZVqqtxT-BOslR1_easH8rfkiRYAOeqyTmsK8njcSktoBTKGtBJMApK7hQVV6MBtc3PPA2H1n_05wcYDZIVXF5" },
  { title: "Expedition Fleet", tag: "Off-Road Events", category: "Other", desc: "Community off-road events with our custom-built SUV fleet.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3eoB_-C7kRNleQMuuKjAt4rJftIi_qi2kr-XAfuhs5soJ0X-gI5VT8nRmorwsLkb7bRY6gTN12uo3FnfqTGMuZwNJ4H6I14CbxY5b2HzeGZUykEx-HAtqQSuJQFJkjLp7ia0qeEVcwwdVXbZz3k0AqWaAeVl-pmV4nRbyX90WXvzCH0ZA4FajqIX8mZgvAcQvQjQJwmIjjSTufm-5NbhEPG51rW1I94UR3I6Pei6tb617B7bSBbFAZIIS5nb7DwC_n3r1kc3vjvVp" },
  { title: "Bolero Armoured Cruiser", tag: "Custom Build", category: "Bolero", desc: "Complete exterior makeover with lighting, audio, and off-road accessories.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuClHDqd5izoWnpWV5hN_cGMJ0746Xnnn8w7g2DXEktc58g7rctGwrIhmiXckY3vLOdSn6LFSdzBiy5-ZoOjHW0HGgfxfdWNdRly42IXnVwThBH9PU0flxtVoFI_aQaIkq1f_T8RPbWDit3vhksutxKh8M_hmtU1ZKTCU40AVTVKImWdX-6r4j8ZXtqSEzIZ2sAkmdg2bfL94sttDyQW0eqSE59UHiiqf9ygP3rpZKwCnWTFExmCVmT3SK7CV-pqXY-pWhz2YapixM-R" },
];

const filterCategories = ["All Builds", "Thar", "Jimny", "Bolero", "Other"];

const features = [
  { icon: "upload", title: "Lift Kits", desc: "Extreme suspension tuning for uncompromising ground clearance and articulation." },
  { icon: "flare", title: "Elite Lighting", desc: "High-frequency LED bars and tactical pods for 360-degree night visibility. Aozoom India partner." },
  { icon: "speed", title: "Performance Styling", desc: "Aerodynamic body kits and custom performance exhausts for peak output." },
];

function GallerySection() {
  const [active, setActive] = useState("All Builds");
  const filtered = active === "All Builds" ? builds : builds.filter((b) => b.category === active);

  return (
    <section className="py-20 md:py-28 px-6 md:px-20 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold uppercase mb-4">Masterpiece Gallery</h2>
          <p className="text-[#e6beb2] text-[16px] max-w-md">Browse our curated collection of high-performance builds, categorized by machine platform.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {filterCategories.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-6 py-2 uppercase text-[12px] font-semibold tracking-[0.1em] transition-all ${
                active === f
                  ? "bg-[#ffb59e] text-[#5e1700]"
                  : "border border-[#5c4037] text-[#e6beb2] hover:border-[#ffb59e]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((build) => (
            <motion.div
              key={build.title}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="group relative overflow-hidden glass-card rim-light h-[400px] rounded-lg"
            >
              <img src={build.image} alt={build.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-6">
                <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em] uppercase mb-2 block">{build.tag}</span>
                <h3 className="font-[family-name:var(--font-oswald)] text-[22px] md:text-[26px] font-medium uppercase">{build.title}</h3>
                {build.desc && <p className="text-[#e6beb2] text-[14px] max-w-md mt-2 line-clamp-2">{build.desc}</p>}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default function SUVBuildsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOhBl5YKvM1Jgpz2LyiO5CboitN7yxxbsmVSwDFY8h1_CeTkWvw4ljGCvP0gEBn-ndV5Lt3HVbUanVKU8XxybzWctuNb4WEv1lxb32W5iCzpqFu15m67AeIXhtO_wIb7HeQVmLvaHCo7Gh1IBxXCbCIrsXs-F46Yl4n-L-UvRSBdLnpfIKkPVO0meA0ioi2JvdsLIdfFFhc56N4WpDXESoUj7lbrnb8_yWOzVOXlVB8IX3Gcm96mj8hGntYkWEArOKjbVXDtFbzkxi" alt="Custom SUV Build" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 px-6 md:px-20 max-w-[1440px] mx-auto w-full">
          <div className="max-w-3xl">
            <span className="inline-block bg-[#ff571a] text-white text-[12px] font-semibold tracking-[0.1em] px-4 py-1 mb-6 uppercase">Premium Customs</span>
            <h1 className="font-[family-name:var(--font-oswald)] text-[40px] md:text-[72px] font-bold leading-none uppercase mb-6">The Art of<br /><span className="text-[#ffb59e]">The Build</span></h1>
            <p className="text-[18px] leading-[1.6] text-[#e6beb2] mb-10 max-w-xl">Precision engineering meets aggressive styling. We redefine vehicles&apos; DNA for ultimate off-road dominance. Jimny specialist. Thar builds. Bolero customization.</p>
            <div className="flex gap-4">
              <a href="https://wa.me/918657711418?text=Hi%2C%20I%20want%20to%20start%20my%20SUV%20build" target="_blank" rel="noopener noreferrer" className="bg-[#ff571a] text-white px-10 py-4 uppercase text-[12px] font-semibold tracking-[0.1em] btn-glow active:scale-95 transition-all">Start Your Project</a>
              <Link href="/gallery" className="border border-white/20 bg-white/5 backdrop-blur-md text-white px-10 py-4 uppercase text-[12px] font-semibold tracking-[0.1em] hover:bg-white/10 transition-all">View Gallery</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Gallery */}
      <GallerySection />

      {/* Features */}
      <section className="bg-[#281712] py-20 md:py-28">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          {/* Interior showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-20 md:mb-32">
            <div className="order-2 lg:order-1">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuClHDqd5izoWnpWV5hN_cGMJ0746Xnnn8w7g2DXEktc58g7rctGwrIhmiXckY3vLOdSn6LFSdzBiy5-ZoOjHW0HGgfxfdWNdRly42IXnVwThBH9PU0flxtVoFI_aQaIkq1f_T8RPbWDit3vhksutxKh8M_hmtU1ZKTCU40AVTVKImWdX-6r4j8ZXtqSEzIZ2sAkmdg2bfL94sttDyQW0eqSE59UHiiqf9ygP3rpZKwCnWTFExmCVmT3SK7CV-pqXY-pWhz2YapixM-R" alt="SUV Interior" className="w-full glass-card rim-light primary-glow rounded-lg" />
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-4 block">Craftsmanship</span>
              <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold uppercase mb-8">Performance Interiors & Styling</h2>
              <ul className="space-y-6">
                {[
                  { icon: "settings_input_component", title: "Bespoke Audio Layouts", desc: "Studio-grade acoustic engineering tailored to your SUV's cabin geometry." },
                  { icon: "light_mode", title: "Dynamic Ambient Lighting", desc: "Multi-zone LED synchronization with Aozoom India premium projector headlamps." },
                  { icon: "airline_seat_recline_extra", title: "Premium Performance Seats", desc: "Ergonomic racing-inspired seating with custom leather and Jimny seat covers." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#ffb59e] mt-1">{item.icon}</span>
                    <div>
                      <h4 className="font-[family-name:var(--font-oswald)] text-[20px] uppercase mb-1">{item.title}</h4>
                      <p className="text-[#e6beb2] text-[16px] leading-[1.6]">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="glass-card p-10 rim-light hover:border-[#ffb59e]/50 transition-all group rounded-lg">
                <span className="material-symbols-outlined text-[#ffb59e] text-4xl mb-6">{f.icon}</span>
                <h3 className="font-[family-name:var(--font-oswald)] text-[28px] md:text-[32px] font-medium uppercase mb-4">{f.title}</h3>
                <p className="text-[#e6beb2] text-[16px] leading-[1.6] mb-6">{f.desc}</p>
                <div className="h-1 w-0 bg-[#ffb59e] group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After + Case Study */}
      <section className="py-20 md:py-28 px-6 md:px-20 max-w-[1440px] mx-auto">
        <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold uppercase mb-16 text-center">The Transformation Path</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative group cursor-pointer overflow-hidden rounded-lg">
            <div className="absolute top-6 left-6 z-10 bg-black/80 px-4 py-2 text-[12px] font-semibold tracking-[0.1em] uppercase border border-white/20">Stage 1: Stock</div>
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtvHOvITBzs2tZJpH95RO4XlnSEmntyWgglecYiuTlTEccSh_pHYQHtudHUd-88MqgWGX8bVk2mKjA9nQqcRwhP6eq8u0FWDKGeHGd5oNAsKyWQnhYpaqcxwFZQZrgGguhanOjrIbVeotUUI-NQScoe6-xnsawcSbT9WopL2uV2h-yT6vyq5VuZe2pDgAx37CVOy2yaXXoBCdA07a6lGOX12GVS7LELnkDB71bww8CWK1Q0sPYf5WTAyfVNld-MKfZfJQ_N-L44YEX" alt="Stock Thar" className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="relative group cursor-pointer overflow-hidden rounded-lg">
            <div className="absolute top-6 left-6 z-10 bg-[#ffb59e] text-[#5e1700] px-4 py-2 text-[12px] font-semibold tracking-[0.1em] uppercase">Stage 2: Custom</div>
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPTz5clUkWwI_IWqLhW60HxY8YzSpRYMVGB7b0lH8C7OtPJJBVqGfstm74ZEpU631GJWHxTT0m8u4z8WZCBR6tWHrJW4KBOcwmIf1t52WE3gq-puY4TWY3Yi0eDd9_CBY7Q-cXvgefrdIErQjtAXUHqvovito7IgImpz0-d_QWNJ6CDcRkNU0k5z_N9YXqzW8MhGC1HzVdrJAefE3vFYBdbgru3J8XSr0ADnvESLVi5uwbzvB4cuPQ4Ob5gVghldjBTF8A2s_yANoY" alt="Custom Thar" className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
        </div>
        <div className="mt-12 glass-card p-12 rim-light rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-1">
              <h3 className="font-[family-name:var(--font-oswald)] text-[28px] md:text-[32px] font-medium uppercase mb-4 text-[#ffb59e]">Case Study</h3>
              <p className="text-[#e6beb2] text-[16px] leading-[1.6]">The &ldquo;Summit Seeker&rdquo; build focused on rock crawling capability without sacrificing highway comfort.</p>
            </div>
            <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "120+", label: "Custom Parts" },
                { value: "4 Weeks", label: "Build Duration" },
                { value: "Prad 4x4", label: "Partner Gear" },
                { value: "35\"", label: "Tyre Spec" },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="text-[#ffb59e] font-[family-name:var(--font-oswald)] text-[24px]">{stat.value}</span>
                  <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#e6beb2] mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#190a06]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff571a]/10 rounded-full blur-[150px]" />
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto text-center relative z-10">
          <h2 className="font-[family-name:var(--font-oswald)] text-[40px] md:text-[56px] font-bold uppercase mb-6">Build Your Dream SUV</h2>
          <p className="text-[#e6beb2] text-[18px] mb-10 max-w-xl mx-auto">Share your vision with our experts. Free consultation on all 4x4 builds. Partnered with Prad 4x4, Bimbra 4x4 & GPNE India.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="https://wa.me/918657711418?text=Hi%2C%20I%20want%20to%20customize%20my%20SUV" target="_blank" rel="noopener noreferrer" className="bg-[#ff571a] text-white px-12 py-5 uppercase font-[family-name:var(--font-oswald)] tracking-widest btn-glow flex items-center justify-center gap-3">
              <span className="material-symbols-outlined">chat</span> Start Your Build
            </a>
            <a href="tel:+918657711418" className="border border-white/20 text-[#fcdcd3] px-12 py-5 uppercase font-[family-name:var(--font-oswald)] tracking-widest hover:bg-white/5 transition-all">Call: 086577 11418</a>
          </div>
        </div>
      </section>
    </>
  );
}
