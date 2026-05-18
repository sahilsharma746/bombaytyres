"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All Works", "SUV Builds", "Alloy Wheels", "Interior Mods", "Tyres", "Audio"];

const galleryItems = [
  { title: "Project: Himalayan Shadow", category: "SUV Builds", tag: "Featured Build", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKNRhTfExSiE5iKKyaWwoIJoKEL0xrdYaLQF9mg-hQZ1eNwVMoZ9APRMDC0ZhxMFfTHqnr_4PxeTvHwwJ3RZSkI8cLtQkiOaV9hC8djgwTW_GpPhCkVfqmt4YOwLO_lfWxqw9MvRdtFMkYjj6K1QOVEGo5VciIooMXMHYxb_PvgiVyQpVZCPQdUI12Jqo36slYhpn0zlaodA_awL6O2jRM6eD41CCdAwFQbCDyOsw1qXQjMiPo3qZnUtCOuQSp3dz218Kx0bg2hyBp", span: "md:col-span-8", aspect: "aspect-[16/9]" },
  { title: "Premium Alloy Close-Up", category: "Alloy Wheels", tag: "Forged Series", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfrmee1wf9HG7QYQol1GhRO5FB_cWZ8tTs3ccq3F3DLFgXtilxa_hkrSc63BV72lnVVnWFol9QLA0G4Ftt0XYBixOeiEF24imqV8xOBu0ZV3I79lLBX5TU1Ce42r_El1c91oygId4QMSS0kxY5FOzWjbKvggHUfTi28Lrl3U4GRYx_8MEk5wZsCUbY3fB98-Vor6yQrdnxsSk5Q28oC7_Wm9n6WrLf5VVCa8_hkYTBaiPkGhomvI0KYtBOjMAcfW9v5P2Hxl4_s8_W", span: "md:col-span-4", aspect: "aspect-square" },
  { title: "Carbon Stealth Cabin", category: "Interior Mods", tag: "Interior / Audio", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBP3XQDVmiVGLlYYeHYQolxaTPCQwIhLPG8RARCV0rbf9LY_uGBTmxErStjarQBPoK55Y7kGWgpDwX7-0VtlZN2E0IlDuTVFv7EYeK96_c0MvNdjwygD9d0hB4NFL_26EIy6TApsoaH2xCxy16u-hywxQ4od6SXLseeztw6vbcOzp13C95XdG0DflsCDYcWnvXAYVLEF1tbY-hiD35cp7QFl68lo3juUyMIMzeQtSkV_eCrz6iXp9jQeKXct-PvT5Pj7fD9W1JQUQRo", span: "md:col-span-4", aspect: "aspect-[4/5]" },
  { title: "Jimny Expedition Ready", category: "SUV Builds", tag: "Expedition Ready", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ1Z8Mdnsw1GHvZbuR07_oGKFYa2aqXXYFvLu32nMg92FjIMPzKITMpJQWuQeVfrstClXPPzNsVB5ZWA11RFZ5zmFzgRXhr-x-MV2B6NWHQdkNvE2UR71fecvVC0XbLY4r6-QfjJY28exwJG79sv2QZxOb1mpZpSqgYnVX0ZQ9Ow8lYpKOTeJDH4pg2udtKlyA2eM7r7Bff3_4wHgxBK5v7mg8HEhrJ2MOEO0QGXfEhyW87Jd8WfgZSf6dXCN5pRdtdENZlJ7JQPU0", span: "md:col-span-8", aspect: "aspect-[16/10]" },
  { title: "Suspension Components", category: "SUV Builds", tag: "Off-Road Parts", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuUWoE9qIL8sxWWbbIboYNgXxxLH11pxAdxoQVIiDF2sn3NqEtfM-8XQG_Iwa7wVDCLQnb1RJLD0fjwHWy8z88q4Jimti8APfzZeByf6lc7TBDviq26OgdTGJKn7oNPP1LH6kMnlSHjeUV7IBLmZje2bTwCkA23khFjQGJEvu3Ro0cFktLwyNc2cYbwo6oP1s_D9ziKPoxeEjHurw88ZxNDdRwyxIsyq0fi0Kv5TCynb6jI_OPqHy8RWY-lvxbEVxxABMfORkOT8uT", span: "md:col-span-3", aspect: "aspect-[3/4]" },
  { title: "Off-Road Events 2024", category: "SUV Builds", tag: "Community", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAM8PdwQt83HqIZFg0vBAiuQntikGYv14-EjIIPPMip53Hy3l1DLiwTCIusNmnX6OhVsdV5xMlF-2Nc4GpR0joLAlR0swQAYdDtQWYjRc6xjcxxz8TprPuTXdPxH19FB6bADQVX20264iWnkgZJwN2Pg7Fk6m-tocISl1Wod08qg5ErhuSWUGrWI4H0gQq89CpNqc-b7eJHysOxSBfOdL2Jofy5ubehhwmhO9Myy3UrNQvQ3ud5SwOdUTspK1_ZqsP1uMU1bzUkf6L3", span: "md:col-span-9", aspect: "aspect-[21/9]" },
  { title: "Thar Midnight Edition", category: "SUV Builds", tag: "Custom Build", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc2lqA04ZV9HaFlWmCH9csaIKhlBQr6yMakwzf0tHjCmG8MOmQZkHfOi8-Rj2RPlXqufppq4SFNkLBzJZ6BqLMcbsPCBX9D5U-SMyOyNOqYsawjDLy1KUpB4mmC12H1HeABUDiKUKzLqavzhDtsc-8mvOuXpcLe0ss5TgPetXgHgzicq8zyWd_wgV9P3Ar5zkgrX8Zr-awDzik2l7vCguZpx2D1Qj7AAZFfC4IfU5T_FyXpsXCtQfI1jqhlat3QXZxeAsGoXMdQTyf", span: "md:col-span-6", aspect: "aspect-video" },
  { title: "Bespoke Audio Setup", category: "Audio", tag: "Bass Setup", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIDmow9uWJYBAIayFaMKMOEUy5DA0Xk4ax_WqKywiH6XHsKLRlO4jgfIq8LTt8XDVLTVL9Py_jisJFEm_kmcfgGjNK0qCkgVSdlztEzktPmQ1MEDSpsO6EJF036g12IHmBunKWZtykz8NBNZYCkypIn5xFZ4nkc6BxhnxVM7aDCqoxuzhK4Y8iF3BYzGXYJnN_3SAgp8M66vI1rdYbtitIcIGgZZardAB2m1kmvPMNzprLVWSjhR7uu8DYNf6sv32CB_6jlVxk3cn3", span: "md:col-span-6", aspect: "aspect-video" },
];

export default function GalleryPage() {
  const [active, setActive] = useState("All Works");
  const filtered = active === "All Works" ? galleryItems : galleryItems.filter((i) => i.category === active);

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 max-w-[1440px] mx-auto px-6 md:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.2em] uppercase mb-4 block">Visual Archive</span>
            <h1 className="font-[family-name:var(--font-oswald)] text-[40px] md:text-[72px] font-bold leading-none tracking-[-0.02em] text-[#ffb59e] uppercase mb-6">The Performance<br />Gallery</h1>
            <p className="text-[18px] leading-[1.6] tracking-[0.01em] text-[#e6beb2] max-w-lg">A curated showcase of precision-engineered SUV builds, high-performance alloys, and bespoke interior modifications. Browse 1,050+ projects on our <a href="https://www.instagram.com/bombay_tyres_mandi_hp/" target="_blank" rel="noopener noreferrer" className="text-[#ffb59e] underline underline-offset-4">Instagram</a>.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-6 py-2 border uppercase text-[12px] font-semibold tracking-[0.1em] transition-all ${
                  active === cat
                    ? "border-[#ffb59e] text-[#ffb59e] bg-[#ffb59e]/10 primary-glow"
                    : "border-white/10 text-[#e6beb2] hover:border-[#ffb59e]/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="pb-20 md:pb-28 max-w-[1440px] mx-auto px-6 md:px-20">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`${item.span} group relative overflow-hidden glass-card rounded-lg ${item.aspect}`}
              >
                <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 md:p-8">
                  <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em] uppercase mb-2">{item.tag}</span>
                  <h3 className="font-[family-name:var(--font-oswald)] text-[24px] md:text-[32px] font-medium text-white uppercase">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Instagram CTA */}
      <section className="mb-20 md:mb-28 max-w-[1440px] mx-auto px-6 md:px-20">
        <div className="py-16 glass-card rounded-xl text-center overflow-hidden relative">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#ffb59e]/5 rounded-full blur-[100px]" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#ffb59e]/5 rounded-full blur-[100px]" />
          <div className="relative z-10 px-6">
            <span className="material-symbols-outlined text-[#ffb59e] text-5xl mb-6">camera</span>
            <h2 className="font-[family-name:var(--font-oswald)] text-[28px] md:text-[48px] font-semibold text-white uppercase mb-4">Follow the Build Journey</h2>
            <p className="text-[#e6beb2] text-[16px] max-w-xl mx-auto mb-10">8,830+ followers. 1,051+ posts. Get daily updates, behind-the-scenes shots, and early access to our latest custom builds.</p>
            <a
              href="https://www.instagram.com/bombay_tyres_mandi_hp/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-transparent border-2 border-[#ffb59e] text-[#ffb59e] px-10 py-4 font-[family-name:var(--font-oswald)] uppercase tracking-widest hover:bg-[#ffb59e] hover:text-[#5e1700] transition-all duration-300 group"
            >
              @BOMBAY_TYRES_MANDI_HP
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
