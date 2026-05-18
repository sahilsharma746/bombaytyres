"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const alloyImages = [
  { title: "Vossen Stealth IV", tag: "FORGED SERIES", desc: "Ultra-lightweight aerospace grade aluminum for maximum strength-to-weight ratio.", specs: [{ label: "Weight", value: "8.4 KG" }, { label: "Finish", value: "Matte Anthracite" }], image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuzzMgaaMAjlrzAWqd5dmozOEQ8HO-e0U-FDQMxy_xWxbmDJXtC1zIXdh0CXqG4HVbM8_o__BWdqhFIV8__9gZrLpnKfHLxToVUV5sZuH8TuWeRNIvGtkBBsiDNQmJdWZTrrQJijaOgQ0A3UEQSHQQre2YFbQ7YD9mJnAPqC-Hxb8fkbEkxNXRGLbOEsWZb1Y6P8pgaN3umeSQRdjAFPgIw08boZhTeCsxQ4zTiEZN7GPoPbilsi7-mVm0FrJPlu6hHbdUGy4cTn8e", large: true },
  { title: "Yokohama Advan Sport V107", tag: "TYRE PARTNER", desc: "The ultimate balance of comfort and high-speed stability. Official factory fitment for premium SUVs.", specs: [{ label: "Wet Grip", value: "A++" }, { label: "Noise", value: "71 dB" }], image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRulG1Z-L2cJghVGz1N-GxdGYohtiWqYgh8G_EGlMpiM2ItYfCErszJmgq2C_6Kdh_jBMBnXq7Hov8myrGj2o1EoidmEv2hmhfYf0aSSGFqwb99eBe0uC7FtLLsLDe8El8eOrF3Algp8gNdDcZUhRfnL9385brrJOULAbYW18Le2CLeaHhYbIN-qaOBCAkUvcVdCsn4FCjI70U9WeuAGPstSiGS6pVr2wTnyDYwpSZZAGD0WfjXoyrzc56pX8Qw26OsfXbml0p2MAP" },
];

const gridItems = [
  { title: "Rock-Crusher 4x4", tag: "REINFORCED ALLOY", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8kf1I9_O4LtconHvIuWASEVGJHsi_kZV0Z0X0Mbb4BLWN5t1oMeR1rpM4HymHYt0dElTqAxuT3dfcojDhC56qFqe86daJ0ObWdFt7zDxzm1oAee_OCy8GOxQkxXo0F5EN23E5J58h2-PZGFVbyV7f-LXVv_8pACP2xVxrRDlfdPoWFoSxeWaRuaF6LrB7X2dvucRnWHjm5z1KVhWOGpr8CL3Ofn12cG2Cys0s-UdXbTY87FszrunD33xkq7GnUhecB4xmALFkb4jI" },
  { title: "Inventory Sync", tag: "2,500+ UNITS IN STOCK", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0_-G0d_A0aq0if2mIcNQcFhdeWCikcAcwF5Wg8FKcCIyEVKVf6S-13K8ycekGZatsYqsAeFops8xqMFqWb2loxvhh3L-tv5xUjcZg2-onanp3fXW2qmtLxpfbEtGpu20ElNBxT01A-KKKyJdIjNNNPvjYNVC1AgYycBHnMPv6A4pp7ta1J0SdFLrV9cOD7PmRWJr93N7BEvD0gGuBWtgWBOC8yrXm0DpLF1eLS6wKqcK7TiGVj_K8qAZINDUZU5WQ4NNn3_SqFac_" },
  { title: "The Fitment Lab", tag: "CUSTOM OFFSET EXPERTS", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgD4z_o5CM_r-1UZX1p2FqddEKORc7gl20qet-oqm0hoAGon4pUNEyxI2gzxrCC4848sNwi4n0NFAqOMqL276hKBpqYH-7gN41zDMc5plgxXi5TwrmDBlqRmTJOSHMyCuk7Pkk1V0xaI86cm-aHeB-fDBCnBJh8CrLo8meuSoBj5M-Pypa94OrRI2QcJ32BbotK4MiIPkj758sp4qhy99oQDAUTG7oikI8q1CwrAnGkaeT0JSc3XZ6ep4huyWYDuhCd7nCqzdimoHP" },
];

export default function AlloyWheelsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTnn9xzJCxYvvoXKCVi3n3Pg_v3dcRS8UzEElX4fYcWea79xqeGBLsmhyJHJJSYtsijnQX17vfpknTP0D4Bdwho_p056ojTFf5q3ehM8J53V1BQ9Abbzeo8pawBY7NroIoXWQYuLFojR4V9OqRk8PmqF6-qOVaoPcRxIiqss5N1XdeNbzJiITeCAI6IspxDSxakMOa5qHt0g_QWXjfc2oVGRgQ3QXVhk-2UWCBTrpyO0uHq-Q3MdEzLFKmFIHVXZgpipefd6wzN1xB" alt="Alloy Wheels" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 px-6 md:px-20 max-w-[1440px] mx-auto w-full">
          <div className="max-w-2xl">
            <span className="text-[12px] font-semibold tracking-[0.3em] uppercase text-[#ffb59e] mb-4 block">Premium Catalog</span>
            <h1 className="font-[family-name:var(--font-oswald)] text-[40px] md:text-[72px] font-bold leading-[1.1] tracking-[-0.02em] uppercase mb-6">Bespoke Alloy<br /><span className="text-[#ffb59e]">Series</span></h1>
            <p className="text-[18px] leading-[1.6] text-[#e6beb2] mb-8 max-w-lg">Curated collection of lightweight, high-strength premium alloys. Direct fitment for Jimny, Thar, Alto K10 & more.</p>
          </div>
        </div>
      </section>

      {/* Bento Grid Catalog */}
      <section className="py-20 md:py-28 px-6 md:px-20 max-w-[1440px] mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e]">Premium Catalog</span>
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold text-[#fcdcd3] uppercase">Bespoke Alloy Series</h2>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-6">
          {/* Large featured */}
          <div className="col-span-12 md:col-span-8 group relative overflow-hidden h-[600px] glass-card rounded-lg">
            <img src={alloyImages[0].image} alt={alloyImages[0].title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-10">
              <span className="bg-[#ffb59e] text-[#5e1700] text-[12px] font-semibold tracking-[0.1em] px-2 py-0.5 mb-2 inline-block uppercase">{alloyImages[0].tag}</span>
              <h3 className="font-[family-name:var(--font-oswald)] text-[36px] md:text-[42px] font-medium uppercase mb-2">{alloyImages[0].title}</h3>
              <p className="text-[#e6beb2] max-w-md text-[16px]">{alloyImages[0].desc}</p>
              <div className="mt-6 flex gap-8">
                {alloyImages[0].specs.map((s) => (
                  <div key={s.label}><span className="block text-[10px] text-[#ad897e] uppercase">{s.label}</span><span className="text-[12px] font-semibold tracking-[0.1em] text-[#ffb59e]">{s.value}</span></div>
                ))}
              </div>
            </div>
          </div>
          {/* Side */}
          <div className="col-span-12 md:col-span-4 group relative overflow-hidden h-[600px] glass-card flex flex-col rounded-lg">
            <div className="h-1/2 overflow-hidden">
              <img src={alloyImages[1].image} alt={alloyImages[1].title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em] uppercase">{alloyImages[1].tag}</span>
                <h3 className="font-[family-name:var(--font-oswald)] text-[28px] md:text-[32px] font-medium uppercase mt-1">{alloyImages[1].title}</h3>
                <p className="text-[#e6beb2] text-[16px] leading-[1.6] mt-4">{alloyImages[1].desc}</p>
              </div>
              <ul className="space-y-2 mt-6">
                {alloyImages[1].specs.map((s) => (
                  <li key={s.label} className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-[#ad897e] text-[12px] font-semibold tracking-[0.1em] uppercase">{s.label}</span>
                    <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em]">{s.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* Row 2 */}
          {gridItems.map((item) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="col-span-12 md:col-span-4 group relative overflow-hidden h-[400px] glass-card rounded-lg">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-black/40 p-8 flex flex-col justify-end">
                <h4 className="font-[family-name:var(--font-oswald)] text-[28px] md:text-[32px] font-medium uppercase">{item.title}</h4>
                <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em] uppercase">{item.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Technical Section */}
      <section className="bg-[#281712] py-20 md:py-28">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold uppercase mb-8 leading-[1.2]">Japanese Precision.<br /><span className="text-[#ffb59e]">Mandi&apos;s Finest Hub.</span></h2>
            <p className="text-[18px] leading-[1.6] text-[#e6beb2] mb-10">We don&apos;t just sell wheels; we engineer stance. Our shop features the latest laser-alignment technology and touch-less mounting for zero-damage installation.</p>
            <div className="space-y-6">
              {[
                { icon: "verified", title: "Authorized Yokohama Dealer", desc: "Genuine warranty and direct-from-factory rubber stocks." },
                { icon: "precision_manufacturing", title: "High-Tech Balancing", desc: "Vibration-free cruises with precision balancing technology." },
                { icon: "construction", title: "Custom SUV Lift-Kits", desc: "Total suspension overhaul for aggressive off-road performance." },
              ].map((item) => (
                <div key={item.title} className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-[#ffb59e]/20 flex items-center justify-center border border-[#ffb59e]/30 flex-shrink-0">
                    <span className="material-symbols-outlined text-[#ffb59e]" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-[family-name:var(--font-oswald)] text-[20px] uppercase">{item.title}</h4>
                    <p className="text-[#e6beb2] text-[16px] leading-[1.6]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-card p-4 relative rounded-lg">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#ffb59e]/20 blur-[80px]" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuABE2QY3BGXfDdvGqZ_froDa9yvm00-827ZRxshAo_AP5IwYJ2yElHpH_h3RdhuC041bBZXOoOL732sY_qYys7zixbQdz_DW8_sVBqkwte-XZFBNHcBsW2xU8PB6_SwV2ddLiMuF-fNJmuuWaFdy_sCG8I2lz6se-HLt09c883NWaTPXGb_fdQMNwnUvblnTCvSBksHm6xTCRi0f5S6M13JwFg1rNUEie8QvLUmjqlUN2Y33u7Xk7Dpf8rME6tR--8j4FgXh_GeW5eM" alt="Wheel alignment" className="w-full h-auto" />
          </div>
        </div>
      </section>
    </>
  );
}
