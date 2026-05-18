"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const tyreBrands = [
  { name: "Yokohama", tagline: "Official Yokohama Club Network — Authorized Dealer", features: ["Fuel Efficient", "Built for India", "Premium Grip", "Long Lasting"], image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRulG1Z-L2cJghVGz1N-GxdGYohtiWqYgh8G_EGlMpiM2ItYfCErszJmgq2C_6Kdh_jBMBnXq7Hov8myrGj2o1EoidmEv2hmhfYf0aSSGFqwb99eBe0uC7FtLLsLDe8El8eOrF3Algp8gNdDcZUhRfnL9385brrJOULAbYW18Le2CLeaHhYbIN-qaOBCAkUvcVdCsn4FCjI70U9WeuAGPstSiGS6pVr2wTnyDYwpSZZAGD0WfjXoyrzc56pX8Qw26OsfXbml0p2MAP" },
  { name: "Michelin", tagline: "World-class performance tyres for premium vehicles", features: ["Superior Grip", "Long Mileage", "All-Weather", "Premium"], image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNoyAZblLOjjWWcuIyEq0lAi5VCoyjyDzMW56DGp3msPw1eFTLuttbsiPsRWybQQvGbwNIn4DGjLPC9IXU5pM07RUIQsv7b3HtL8FV0Z1x1xMn96vaNc6A25feuPHJLEdM-J6sBQjiC5UlVD1Yhjwn7iwPsSwJ1hEXxPHi-Bh2RDjQy-dOBT5fxnf2jL1C0uaRszCnXFDNj4LzUIL2Fa724vqONnb5aV5iY81kkht4N6E7Kd8WaBS9yEgY52-Kx7tp6sxvu227Fdgw" },
  { name: "Bridgestone", tagline: "Reliable performance for everyday driving", features: ["Durable", "Quiet Ride", "Fuel Efficient", "Safe"], image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnQZU35ykvgIMQjLLgEokDZHHPKJxgL-8KnOLFxPlj804so6KcGQQx7jkXzsxJYsl_buI62ORPF5ot9_14L9_5kSUeqWm2zIh6E3cnR9SQzVFIl-zrxpiYYXZ0bkk44iC9GvaiIaRbS_Y9fPxJdcCUPtDq1zyIllpm11yWzaTdDnCUR43jD1NbWu6ffcTp2uJr6YWinczOAOIWleNlgt6CvIpiRCkTimK8JTUaYrdN_fbixiLc-iA8KYAywisD7wOKDoPzrCjLNnA9" },
  { name: "Apollo", tagline: "Made for Indian roads and conditions", features: ["Value", "Indian Roads", "Sturdy", "Wide Range"], image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0_-G0d_A0aq0if2mIcNQcFhdeWCikcAcwF5Wg8FKcCIyEVKVf6S-13K8ycekGZatsYqsAeFops8xqMFqWb2loxvhh3L-tv5xUjcZg2-onanp3fXW2qmtLxpfbEtGpu20ElNBxT01A-KKKyJdIjNNNPvjYNVC1AgYycBHnMPv6A4pp7ta1J0SdFLrV9cOD7PmRWJr93N7BEvD0gGuBWtgWBOC8yrXm0DpLF1eLS6wKqcK7TiGVj_K8qAZINDUZU5WQ4NNn3_SqFac_" },
  { name: "CEAT", tagline: "Trusted performance and reliability", features: ["All-Terrain", "Reliable", "Affordable", "Good Grip"], image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8kf1I9_O4LtconHvIuWASEVGJHsi_kZV0Z0X0Mbb4BLWN5t1oMeR1rpM4HymHYt0dElTqAxuT3dfcojDhC56qFqe86daJ0ObWdFt7zDxzm1oAee_OCy8GOxQkxXo0F5EN23E5J58h2-PZGFVbyV7f-LXVv_8pACP2xVxrRDlfdPoWFoSxeWaRuaF6LrB7X2dvucRnWHjm5z1KVhWOGpr8CL3Ofn12cG2Cys0s-UdXbTY87FszrunD33xkq7GnUhecB4xmALFkb4jI" },
  { name: "MRF", tagline: "India's most trusted tyre brand", features: ["India's No.1", "Durable", "All Conditions", "Wide Range"], image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgD4z_o5CM_r-1UZX1p2FqddEKORc7gl20qet-oqm0hoAGon4pUNEyxI2gzxrCC4848sNwi4n0NFAqOMqL276hKBpqYH-7gN41zDMc5plgxXi5TwrmDBlqRmTJOSHMyCuk7Pkk1V0xaI86cm-aHeB-fDBCnBJh8CrLo8meuSoBj5M-Pypa94OrRI2QcJ32BbotK4MiIPkj758sp4qhy99oQDAUTG7oikI8q1CwrAnGkaeT0JSc3XZ6ep4huyWYDuhCd7nCqzdimoHP" },
];

const categories = [
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRulG1Z-L2cJghVGz1N-GxdGYohtiWqYgh8G_EGlMpiM2ItYfCErszJmgq2C_6Kdh_jBMBnXq7Hov8myrGj2o1EoidmEv2hmhfYf0aSSGFqwb99eBe0uC7FtLLsLDe8El8eOrF3Algp8gNdDcZUhRfnL9385brrJOULAbYW18Le2CLeaHhYbIN-qaOBCAkUvcVdCsn4FCjI70U9WeuAGPstSiGS6pVr2wTnyDYwpSZZAGD0WfjXoyrzc56pX8Qw26OsfXbml0p2MAP", name: "Car Tyres", desc: "Premium tyres for sedans, hatchbacks, and compact cars from all major brands." },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtVKgDGvIjZlZEIv_dsodxqsg5dCWKzbEcUKlTjmYfv9WHnRh8ixz_syNj934xs4UpTykXeNA-v7pmwAGT-vJxzTynvl2KlZdiuEjsKFbCa5VIf65LwgV24H56ImOGs_zT7fnk4KaQW3pBGDXpramCfSpMpNtzLtHv1lHCfeagLEUTFXVYdLPO-qEP9i5zsyGyXpuZFOzGaG5Xspf_FxBpS03XdqIzq6OMLQ_wD6LdxPosQyt2RGe5V4sypjMOrDFjaBhSXbjEAtqO", name: "SUV Tyres", desc: "Rugged and durable tyres designed for SUVs, crossovers, and off-road driving." },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc2lqA04ZV9HaFlWmCH9csaIKhlBQr6yMakwzf0tHjCmG8MOmQZkHfOi8-Rj2RPlXqufppq4SFNkLBzJZ6BqLMcbsPCBX9D5U-SMyOyNOqYsawjDLy1KUpB4mmC12H1HeABUDiKUKzLqavzhDtsc-8mvOuXpcLe0ss5TgPetXgHgzicq8zyWd_wgV9P3Ar5zkgrX8Zr-awDzik2l7vCguZpx2D1Qj7AAZFfC4IfU5T_FyXpsXCtQfI1jqhlat3QXZxeAsGoXMdQTyf", name: "Off-Road Tyres", desc: "Aggressive all-terrain and mud-terrain for Himalayan adventures." },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNoyAZblLOjjWWcuIyEq0lAi5VCoyjyDzMW56DGp3msPw1eFTLuttbsiPsRWybQQvGbwNIn4DGjLPC9IXU5pM07RUIQsv7b3HtL8FV0Z1x1xMn96vaNc6A25feuPHJLEdM-J6sBQjiC5UlVD1Yhjwn7iwPsSwJ1hEXxPHi-Bh2RDjQy-dOBT5fxnf2jL1C0uaRszCnXFDNj4LzUIL2Fa724vqONnb5aV5iY81kkht4N6E7Kd8WaBS9yEgY52-Kx7tp6sxvu227Fdgw", name: "Bike Tyres", desc: "Quality tyres for all two-wheeler models from trusted brands." },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgD4z_o5CM_r-1UZX1p2FqddEKORc7gl20qet-oqm0hoAGon4pUNEyxI2gzxrCC4848sNwi4n0NFAqOMqL276hKBpqYH-7gN41zDMc5plgxXi5TwrmDBlqRmTJOSHMyCuk7Pkk1V0xaI86cm-aHeB-fDBCnBJh8CrLo8meuSoBj5M-Pypa94OrRI2QcJ32BbotK4MiIPkj758sp4qhy99oQDAUTG7oikI8q1CwrAnGkaeT0JSc3XZ6ep4huyWYDuhCd7nCqzdimoHP", name: "Performance Tyres", desc: "High-performance tyres for superior grip and handling at speed." },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnQZU35ykvgIMQjLLgEokDZHHPKJxgL-8KnOLFxPlj804so6KcGQQx7jkXzsxJYsl_buI62ORPF5ot9_14L9_5kSUeqWm2zIh6E3cnR9SQzVFIl-zrxpiYYXZ0bkk44iC9GvaiIaRbS_Y9fPxJdcCUPtDq1zyIllpm11yWzaTdDnCUR43jD1NbWu6ffcTp2uJr6YWinczOAOIWleNlgt6CvIpiRCkTimK8JTUaYrdN_fbixiLc-iA8KYAywisD7wOKDoPzrCjLNnA9", name: "Snow Chains", desc: "Essential for safe winter driving on Himachal's mountain roads." },
];

export default function TyresPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBUv61_2E-z30A7RNGKMO1P-TfpFfoMSAB1rFyGG2wydWqeyuLazxALUfNnEeiwKz7HtHHVhxM4VLBjVilqwAnrdIjHOnMDGV_eOAIL430HO3AU1FYhfErC7UNOzZZjqM89UQjvs4IQHyoWELFtNw61i8IKU8qGO4qZddUFQMt6rexW-PmK_0G0ILpt1jXLVCYyINVYDRvZD4x2dud-fIrit7zmoZFN2XfsZEj6sgj0ayY2pFeV0-WQLKRaF5TkupmZ5ckPhQOYoti" alt="Premium Tyres" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 px-6 md:px-20 max-w-[1440px] mx-auto w-full">
          <div className="max-w-2xl">
            <span className="inline-block bg-[#ffb59e] text-[#5e1700] text-[12px] font-semibold tracking-[0.1em] px-3 py-1 mb-4 uppercase">Official Yokohama Dealer</span>
            <h1 className="font-[family-name:var(--font-oswald)] text-[40px] md:text-[72px] font-bold leading-[1.1] tracking-[-0.02em] uppercase mb-6">Precision Engineered<br /><span className="text-[#ffb59e]">Performance</span></h1>
            <p className="text-[18px] leading-[1.6] tracking-[0.01em] text-[#e6beb2] mb-8 max-w-lg">Experience the pinnacle of Japanese engineering. Full range of Yokohama high-performance tyres paired with curated bespoke alloy wheels.</p>
            <div className="flex gap-4">
              <a href="https://wa.me/918657711418?text=Hi%2C%20I%20need%20tyres" target="_blank" rel="noopener noreferrer" className="bg-[#ffb59e] text-[#5e1700] px-8 py-4 uppercase font-[family-name:var(--font-oswald)] tracking-widest primary-glow hover:scale-105 transition-all">Inquire Now</a>
              <Link href="/alloy-wheels" className="border border-[#ad897e] px-8 py-4 uppercase font-[family-name:var(--font-oswald)] tracking-widest text-[#fcdcd3] hover:bg-[#44302a] transition-all">View Alloys</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 md:py-28 bg-[#1f0f0b]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <div className="mb-12">
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-2 block">Categories</span>
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold text-[#fcdcd3] uppercase">Tyres for Every Need</h2>
            <div className="w-24 h-1 bg-[#ff571a] mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <motion.div key={cat.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} className="glass-card rounded-lg group hover:border-[#ffb59e]/30 transition-all overflow-hidden">
                <div className="h-44 overflow-hidden">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <h3 className="font-[family-name:var(--font-oswald)] text-xl text-[#fcdcd3] mb-2 uppercase">{cat.name}</h3>
                  <p className="text-[#e6beb2] text-[16px] leading-[1.6]">{cat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tyre Brands */}
      <section className="py-20 md:py-28 bg-[#0a0a0a]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <div className="text-center mb-12">
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-2 block">Our Brands</span>
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold text-[#fcdcd3] uppercase">World-Class Tyre Brands</h2>
          </div>
          <div className="space-y-4">
            {tyreBrands.map((brand, i) => (
              <motion.div key={brand.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="glass-card rounded-lg hover:border-[#ffb59e]/30 transition-all overflow-hidden group">
                <div className="flex flex-col md:flex-row">
                  <div className="w-full md:w-48 h-40 md:h-auto overflow-hidden flex-shrink-0">
                    <img src={brand.image} alt={brand.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="p-6 md:p-8 flex-1">
                    <h3 className="font-[family-name:var(--font-oswald)] text-2xl md:text-3xl text-[#fcdcd3] uppercase">{brand.name}</h3>
                    <p className="text-[#e6beb2] text-[16px] mb-4">{brand.tagline}</p>
                    <div className="flex flex-wrap gap-2">
                      {brand.features.map((f) => (
                        <span key={f} className="px-3 py-1 border border-white/10 text-[12px] font-semibold tracking-[0.1em] uppercase text-[#e6beb2]">{f}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Tip */}
      <section className="py-16 md:py-20 bg-[#281712]">
        <div className="max-w-4xl mx-auto px-6 md:px-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-8 md:p-12 rounded-lg border-l-4 border-[#ff571a]">
            <h3 className="font-[family-name:var(--font-oswald)] text-2xl md:text-3xl text-[#fcdcd3] uppercase mb-4">Expert Tip from Our Team</h3>
            <p className="text-[#e6beb2] text-[18px] leading-[1.6]">
              &ldquo;We recommend a professional alignment check every 5,000 km, especially for city driving. Combining proper alignment with Yokohama&apos;s compound technology gives you the best fuel efficiency and grip — built for Indian roads.&rdquo;
            </p>
            <p className="text-[#ffb59e] mt-4 font-[family-name:var(--font-oswald)] uppercase">— Bombay Tyres Service Team</p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden bg-[#0a0a0a]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff571a]/10 rounded-full blur-[150px]" />
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto text-center relative z-10">
          <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold text-[#fcdcd3] uppercase mb-6">Find the Perfect Tyres</h2>
          <p className="text-[#e6beb2] text-[18px] mb-10 max-w-xl mx-auto">Free installation & expert advice. Call or WhatsApp us today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:+918657711418" className="bg-[#ff571a] text-white px-12 py-5 uppercase font-[family-name:var(--font-oswald)] tracking-widest btn-glow">Call: 086577 11418</a>
            <a href="https://wa.me/918657711418?text=Hi%2C%20I%20need%20tyres" target="_blank" rel="noopener noreferrer" className="border border-white/20 text-[#fcdcd3] px-12 py-5 uppercase font-[family-name:var(--font-oswald)] tracking-widest hover:bg-white/5 transition-all">WhatsApp Inquiry</a>
          </div>
        </div>
      </section>
    </>
  );
}
