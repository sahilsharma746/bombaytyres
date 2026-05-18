"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedCounter from "@/components/AnimatedCounter";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";

const services = [
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRulG1Z-L2cJghVGz1N-GxdGYohtiWqYgh8G_EGlMpiM2ItYfCErszJmgq2C_6Kdh_jBMBnXq7Hov8myrGj2o1EoidmEv2hmhfYf0aSSGFqwb99eBe0uC7FtLLsLDe8El8eOrF3Algp8gNdDcZUhRfnL9385brrJOULAbYW18Le2CLeaHhYbIN-qaOBCAkUvcVdCsn4FCjI70U9WeuAGPstSiGS6pVr2wTnyDYwpSZZAGD0WfjXoyrzc56pX8Qw26OsfXbml0p2MAP", title: "Performance Tyres", description: "World-class grip for Himalayan highways and off-road trails. Yokohama, Michelin, Bridgestone & more.", href: "/tyres", tag: "Authorized Dealer" },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuzzMgaaMAjlrzAWqd5dmozOEQ8HO-e0U-FDQMxy_xWxbmDJXtC1zIXdh0CXqG4HVbM8_o__BWdqhFIV8__9gZrLpnKfHLxToVUV5sZuH8TuWeRNIvGtkBBsiDNQmJdWZTrrQJijaOgQ0A3UEQSHQQre2YFbQ7YD9mJnAPqC-Hxb8fkbEkxNXRGLbOEsWZb1Y6P8pgaN3umeSQRdjAFPgIw08boZhTeCsxQ4zTiEZN7GPoPbilsi7-mVm0FrJPlu6hHbdUGy4cTn8e", title: "Alloy Wheels", description: "Exquisite collection of lightweight, high-strength premium alloys for every vehicle platform.", href: "/alloy-wheels", tag: "Premium Catalog" },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtVKgDGvIjZlZEIv_dsodxqsg5dCWKzbEcUKlTjmYfv9WHnRh8ixz_syNj934xs4UpTykXeNA-v7pmwAGT-vJxzTynvl2KlZdiuEjsKFbCa5VIf65LwgV24H56ImOGs_zT7fnk4KaQW3pBGDXpramCfSpMpNtzLtHv1lHCfeagLEUTFXVYdLPO-qEP9i5zsyGyXpuZFOzGaG5Xspf_FxBpS03XdqIzq6OMLQ_wD6LdxPosQyt2RGe5V4sypjMOrDFjaBhSXbjEAtqO", title: "Custom SUV Builds", description: "Full-scale modifications including lift kits, snorkels, bumpers, and armor for Thar, Jimny & Bolero.", href: "/suv-builds", tag: "Off-Road Specialist" },
  { image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIDmow9uWJYBAIayFaMKMOEUy5DA0Xk4ax_WqKywiH6XHsKLRlO4jgfIq8LTt8XDVLTVL9Py_jisJFEm_kmcfgGjNK0qCkgVSdlztEzktPmQ1MEDSpsO6EJF036g12IHmBunKWZtykz8NBNZYCkypIn5xFZ4nkc6BxhnxVM7aDCqoxuzhK4Y8iF3BYzGXYJnN_3SAgp8M66vI1rdYbtitIcIGgZZardAB2m1kmvPMNzprLVWSjhR7uu8DYNf6sv32CB_6jlVxk3cn3", title: "High-End Audio", description: "Immersive sound systems with bass setups and clean fittings for the ultimate driving experience.", href: "/services", tag: "Acoustic Engineering" },
];

const featuredBuilds = [
  {
    title: "The Himalayan Conqueror",
    tag: "Off-Road Ready",
    description: "Custom lift kit, Yokohama M/T tyres, and expedition rack setup on Mahindra Thar.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPC_p3wVhsTbAiGU2LjQdISZ1jbBg3zfrYJASxqWFkxYpTnxvwf9MN0kTvdHdKZY31HO7MDGn9Vf9zN6u_Pbs43sSUqNrNrW3TjSRmEHxEr0OOHR5djFMl_wcUmWJLyTIa_rLR5vQHLKibgZPbVcBunG8JJZ0Svu0OPqIkUQ8H93lDi2HYxaQVjp_O9zZy5pUQ8Xgf1yxegRf743HtYB3nd_CEaE4hIiWTXmF2h9k7Hj78x_mK2SA-zeUi_4JA6d0sZTETYpfzMDnD",
  },
  {
    title: "Blackout Edition Thar",
    tag: "Urban Beast",
    description: "Precision tuned suspension with custom alloy configuration and LED light bars.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOhBl5YKvM1Jgpz2LyiO5CboitN7yxxbsmVSwDFY8h1_CeTkWvw4ljGCvP0gEBn-ndV5Lt3HVbUanVKU8XxybzWctuNb4WEv1lxb32W5iCzpqFu15m67AeIXhtO_wIb7HeQVmLvaHCo7Gh1IBxXCbCIrsXs-F46Yl4n-L-UvRSBdLnpfIKkPVO0meA0ioi2JvdsLIdfFFhc56N4WpDXESoUj7lbrnb8_yWOzVOXlVB8IX3Gcm96mj8hGntYkWEArOKjbVXDtFbzkxi",
  },
];

const tyreBrands = ["Yokohama", "Michelin", "Bridgestone", "Apollo", "CEAT", "MRF"];

const testimonials = [
  { name: "Rajesh Kumar", vehicle: "Mahindra Thar", review: "Absolutely brilliant work on my Thar! The off-road build is outstanding. Sajan Singh and the team were very helpful throughout the entire process.", rating: 5, tag: "Off-Road Build" },
  { name: "Vikram Singh", vehicle: "Maruti Jimny", review: "Got my Jimny fully kitted — front bumper, roof rack, ladder, snow chains. These guys are Jimny specialists for sure. Highly recommended!", rating: 5, tag: "Jimny Mod" },
  { name: "Priya Sharma", vehicle: "Premium Sedan", review: "Best tyre service in Mandi. They helped me choose the perfect Yokohama tyres. Great prices, clear explanations, excellent service quality.", rating: 5, tag: "Tyre Deal" },
  { name: "Amit Thakur", vehicle: "SUV Owner", review: "The wheel alignment is top-notch. My car drives so much smoother now. Will definitely come back for alloy upgrades!", rating: 5, tag: "Alignment" },
  { name: "Deepak Chauhan", vehicle: "Bike Owner", review: "Got bike tyres fitted here. Good quality at reasonable prices. Quick service and knowledgeable staff. Didn't expect this level of professionalism!", rating: 5, tag: "Bike Tyres" },
  { name: "Rohit Verma", vehicle: "Audio Enthusiast", review: "Amazing bass setup! Clean fittings and insane sound quality. The team really knows their audio systems. Best car audio in the region.", rating: 5, tag: "Car Audio" },
];

const reels = [
  { title: "Thar Build Reel", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc2lqA04ZV9HaFlWmCH9csaIKhlBQr6yMakwzf0tHjCmG8MOmQZkHfOi8-Rj2RPlXqufppq4SFNkLBzJZ6BqLMcbsPCBX9D5U-SMyOyNOqYsawjDLy1KUpB4mmC12H1HeABUDiKUKzLqavzhDtsc-8mvOuXpcLe0ss5TgPetXgHgzicq8zyWd_wgV9P3Ar5zkgrX8Zr-awDzik2l7vCguZpx2D1Qj7AAZFfC4IfU5T_FyXpsXCtQfI1jqhlat3QXZxeAsGoXMdQTyf", link: "https://www.instagram.com/bombay_tyres_mandi_hp/reels/" },
  { title: "Jimny Front Bumper", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC12qx4c61boL2ahnP0t-5cY7kArjvGTJ7FnVorl_ZMczFJZun40vxnctR1LSFb2QcpGc0TmbfGv1C5wPCqvJNKr-tFfPgFA6YlnRW-cPxeNT-SRggGYFriZHs3YD4J1XrQXY2ymO1SpdQYav-74ncovv6cHQxsaGFCA7GyzzAS2Rg2ICbBDEorXxwRHGlrxvQcRXG4roaPkRIRfWWbYQKHOKJ1W1mu4oaQ3kmpYuZwi0NT1rJGB14VMsh8DxHm5mANX5G5PkcGZfq6", link: "https://www.instagram.com/bombay_tyres_mandi_hp/reels/" },
  { title: "Alloy Upgrade", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfrmee1wf9HG7QYQol1GhRO5FB_cWZ8tTs3ccq3F3DLFgXtilxa_hkrSc63BV72lnVVnWFol9QLA0G4Ftt0XYBixOeiEF24imqV8xOBu0ZV3I79lLBX5TU1Ce42r_El1c91oygId4QMSS0kxY5FOzWjbKvggHUfTi28Lrl3U4GRYx_8MEk5wZsCUbY3fB98-Vor6yQrdnxsSk5Q28oC7_Wm9n6WrLf5VVCa8_hkYTBaiPkGhomvI0KYtBOjMAcfW9v5P2Hxl4_s8_W", link: "https://www.instagram.com/bombay_tyres_mandi_hp/reels/" },
  { title: "Customer Delivery", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPC_p3wVhsTbAiGU2LjQdISZ1jbBg3zfrYJASxqWFkxYpTnxvwf9MN0kTvdHdKZY31HO7MDGn9Vf9zN6u_Pbs43sSUqNrNrW3TjSRmEHxEr0OOHR5djFMl_wcUmWJLyTIa_rLR5vQHLKibgZPbVcBunG8JJZ0Svu0OPqIkUQ8H93lDi2HYxaQVjp_O9zZy5pUQ8Xgf1yxegRf743HtYB3nd_CEaE4hIiWTXmF2h9k7Hj78x_mK2SA-zeUi_4JA6d0sZTETYpfzMDnD", link: "https://www.instagram.com/bombay_tyres_mandi_hp/reels/" },
  { title: "Bass Setup", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIDmow9uWJYBAIayFaMKMOEUy5DA0Xk4ax_WqKywiH6XHsKLRlO4jgfIq8LTt8XDVLTVL9Py_jisJFEm_kmcfgGjNK0qCkgVSdlztEzktPmQ1MEDSpsO6EJF036g12IHmBunKWZtykz8NBNZYCkypIn5xFZ4nkc6BxhnxVM7aDCqoxuzhK4Y8iF3BYzGXYJnN_3SAgp8M66vI1rdYbtitIcIGgZZardAB2m1kmvPMNzprLVWSjhR7uu8DYNf6sv32CB_6jlVxk3cn3", link: "https://www.instagram.com/bombay_tyres_mandi_hp/reels/" },
  { title: "Snow Chains", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnQZU35ykvgIMQjLLgEokDZHHPKJxgL-8KnOLFxPlj804so6KcGQQx7jkXzsxJYsl_buI62ORPF5ot9_14L9_5kSUeqWm2zIh6E3cnR9SQzVFIl-zrxpiYYXZ0bkk44iC9GvaiIaRbS_Y9fPxJdcCUPtDq1zyIllpm11yWzaTdDnCUR43jD1NbWu6ffcTp2uJr6YWinczOAOIWleNlgt6CvIpiRCkTimK8JTUaYrdN_fbixiLc-iA8KYAywisD7wOKDoPzrCjLNnA9", link: "https://www.instagram.com/bombay_tyres_mandi_hp/reels/" },
  { title: "Clean Fittings", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoAidabtIYKEwBi10jBm-5saxMmsrUouLsXarsK_nsHwYr3noBxyO-nVmoHhETNnTby9elZAdDpqVfqizyMF9wz6aETp1Pa8VD_iAYzuK7ny614sTNwt2r-4CMC5tSo3Aetpjv3ckJy1PRyt0eJMjiuQxQSAU5y4cd4Ye59phJTMDVHYYec-8sqdpaLo5V5QaThszkzCqlDi7adO5C4z84dObi05KmKPIUB-sd3dD7PvanXc_A-Co4AtGQxzvyuEPyFB2LbxCYpl90", link: "https://www.instagram.com/bombay_tyres_mandi_hp/reels/" },
  { title: "Before & After", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvxOywmh-YHEqTpkFAa7sZ21_7xYmO_SNf1mrDL1KLdCiTiCt9mYLZXu12t0tiNd9auqKel-KAu17QjZxNtYjrQD-9zqIWfULL6wH6J59sIKMg-nmgr0m17Rtsx_BEzpr0RkayRxrMZs0TN2z76PcMTBDvEJDNLXZtconJEDAbJPGuBde7CSK1xlUzrexSWH5mL3O6jm0nTOqM8INBpPTR9zrx3xcDkX0YcZcBkMxLi2t1ssLF4qm9Rwn4-Q2pzov66tJ4omV8zeDi", link: "https://www.instagram.com/bombay_tyres_mandi_hp/reels/" },
];

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative h-screen flex items-center justify-start overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOhBl5YKvM1Jgpz2LyiO5CboitN7yxxbsmVSwDFY8h1_CeTkWvw4ljGCvP0gEBn-ndV5Lt3HVbUanVKU8XxybzWctuNb4WEv1lxb32W5iCzpqFu15m67AeIXhtO_wIb7HeQVmLvaHCo7Gh1IBxXCbCIrsXs-F46Yl4n-L-UvRSBdLnpfIKkPVO0meA0ioi2JvdsLIdfFFhc56N4WpDXESoUj7lbrnb8_yWOzVOXlVB8IX3Gcm96mj8hGntYkWEArOKjbVXDtFbzkxi"
            alt="Bombay Tyres Hero - Custom SUV Build"
            className="w-full h-full object-cover brightness-50 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        </div>
        <div className="relative z-10 px-6 md:px-20 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block bg-[#ff571a] text-white text-[12px] font-semibold tracking-[0.1em] px-4 py-1 mb-6 uppercase"
          >
            Since 1989 — Yokohama Club Network
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-[family-name:var(--font-oswald)] text-[40px] sm:text-[56px] md:text-[72px] font-bold leading-[1.1] tracking-[-0.02em] text-white mb-4 uppercase"
          >
            PRECISION ENGINEERED.<br />
            <span className="text-[#ff571a]">RUGGEDLY BUILT.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[#e6beb2] text-[18px] leading-[1.6] tracking-[0.01em] max-w-2xl mb-8"
          >
            Himachal&apos;s Premier Alloy Wheel Studio & SUV Customization Garage. We specialize in transforming stock vehicles into off-road legends with precision engineering and aggressive styling.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/services"
              className="bg-[#ff571a] text-white px-10 py-4 font-[family-name:var(--font-oswald)] text-xl uppercase btn-glow tracking-widest text-center"
            >
              Explore Services
            </Link>
            <Link
              href="/suv-builds"
              className="border border-white/30 text-white px-10 py-4 font-[family-name:var(--font-oswald)] text-xl uppercase hover:bg-white/10 transition-colors backdrop-blur-sm text-center"
            >
              View Builds
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== TRUST COUNTERS ===== */}
      <section className="py-20 md:py-28 bg-[#0a0a0a]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <AnimatedCounter end={35} suffix="+" label="Years of Excellence" highlight />
            <AnimatedCounter end={5000} suffix="+" label="Custom Builds Completed" />
            <AnimatedCounter end={381} suffix="" label="Google Reviews (4.6★)" highlight />
            <AnimatedCounter end={8830} suffix="+" label="Instagram Followers" />
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="py-20 md:py-28 bg-[#1f0f0b]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <SectionHeading subtitle="Professional Expertise" title="Our Premium Services" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED BUILDS ===== */}
      <section className="py-20 md:py-28 bg-[#190a06]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <div className="flex justify-between items-end mb-12 md:mb-16">
            <div>
              <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em] uppercase mb-2 block">Build Gallery</span>
              <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] leading-[1.2] font-semibold text-white uppercase">Featured Projects</h2>
            </div>
            <Link href="/gallery" className="hidden md:flex items-center gap-2 text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em] uppercase hover:gap-3 transition-all">
              VIEW ALL <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredBuilds.map((build, index) => (
              <motion.div
                key={build.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative h-[400px] md:h-[600px] overflow-hidden rounded-lg group"
              >
                <img src={build.image} alt={build.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 p-8 md:p-10">
                  <span className="bg-[#ff571a] text-white px-3 py-1 text-[12px] font-semibold tracking-[0.1em] uppercase mb-4 inline-block">{build.tag}</span>
                  <h3 className="font-[family-name:var(--font-oswald)] text-white text-3xl md:text-4xl uppercase mb-2">{build.title}</h3>
                  <p className="text-[#c6c6c6] text-[16px] max-w-md">{build.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ALLOY WHEEL SHOWCASE ===== */}
      <section className="py-20 md:py-28 bg-[#080808]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#ff571a]/20 blur-[80px] rounded-full" />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBUv61_2E-z30A7RNGKMO1P-TfpFfoMSAB1rFyGG2wydWqeyuLazxALUfNnEeiwKz7HtHHVhxM4VLBjVilqwAnrdIjHOnMDGV_eOAIL430HO3AU1FYhfErC7UNOzZZjqM89UQjvs4IQHyoWELFtNw61i8IKU8qGO4qZddUFQMt6rexW-PmK_0G0ILpt1jXLVCYyINVYDRvZD4x2dud-fIrit7zmoZFN2XfsZEj6sgj0ayY2pFeV0-WQLKRaF5TkupmZ5ckPhQOYoti"
                alt="Premium Alloy Wheel"
                className="w-full rounded-xl relative z-10 border border-white/5 shadow-[0px_20px_60px_rgba(0,0,0,0.6)]"
              />
            </div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em] uppercase mb-2 block">Masterpiece In Metal</span>
              <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] lg:text-[56px] leading-[1.1] font-bold text-white uppercase mb-8">
                Performance Engineering meets Aesthetic Mastery
              </h2>
              <ul className="space-y-6">
                {[
                  { icon: "verified", title: "Authorized Yokohama Dealer", desc: "Genuine warranty and direct-from-factory tyre stocks." },
                  { icon: "precision_manufacturing", title: "High-Tech Balancing", desc: "Vibration-free cruises with precision laser-guided balancing." },
                  { icon: "construction", title: "Custom SUV Lift-Kits", desc: "Total suspension overhaul for aggressive off-road performance." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#ff571a] mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                    <div>
                      <h4 className="font-[family-name:var(--font-oswald)] text-white uppercase text-xl">{item.title}</h4>
                      <p className="text-[#e6beb2] text-[16px] leading-[1.6]">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/alloy-wheels" className="inline-block mt-10 bg-white text-black px-12 py-4 font-[family-name:var(--font-oswald)] text-xl uppercase hover:bg-[#ff571a] hover:text-white transition-all">
                View All Alloys
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== TYRE BRANDS ===== */}
      <section className="py-16 md:py-20 bg-[#1f0f0b]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <SectionHeading subtitle="Our Tyre Partners" title="Premium Tyre Brands" align="center" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 md:gap-6">
            {tyreBrands.map((brand, index) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-card flex items-center justify-center p-6 md:p-8 rounded-lg hover:border-[#ffb59e]/30 transition-all duration-300"
              >
                <span className="text-[#ffb59e] text-lg md:text-xl font-[family-name:var(--font-oswald)] font-semibold uppercase">{brand}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS / REVIEWS ===== */}
      <section className="py-20 md:py-28 bg-[#281712]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <SectionHeading subtitle="Customer Reviews" title="What Our Customers Say" description="4.6★ Google rating with 381+ reviews. Real reviews from car enthusiasts who trust Bombay Tyres." align="center" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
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
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-[#ad897e] text-xs">{t.vehicle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/testimonials" className="inline-flex items-center gap-2 border border-white/20 text-[#e6beb2] px-8 py-3 uppercase text-[12px] font-semibold tracking-[0.1em] hover:border-[#ffb59e]/50 hover:text-[#ffb59e] transition-all">
              Read All Reviews <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== INSTAGRAM REELS & YOUTUBE ===== */}
      <section className="py-20 md:py-28 bg-[#0a0a0a]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <SectionHeading subtitle="Follow the Build Journey" title="Instagram Reels & YouTube" align="center" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {reels.map((reel, index) => (
              <motion.a
                key={reel.title}
                href={reel.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative aspect-[9/16] sm:aspect-square rounded-lg overflow-hidden glass-card hover:border-[#ffb59e]/30 transition-all duration-300 cursor-pointer"
              >
                <img src={reel.image} alt={reel.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-3 z-10">
                  <div className="w-12 h-12 rounded-full bg-[#ff571a]/30 border border-[#ff571a]/50 flex items-center justify-center mb-3 group-hover:bg-[#ff571a]/60 group-hover:scale-110 transition-all backdrop-blur-sm">
                    <span className="material-symbols-outlined text-white text-[22px] ml-0.5">play_arrow</span>
                  </div>
                  <p className="text-white text-xs text-center font-semibold tracking-[0.1em] uppercase drop-shadow-lg">{reel.title}</p>
                </div>
              </motion.a>
            ))}
          </div>
          {/* Social CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
            <a
              href="https://www.instagram.com/bombay_tyres_mandi_hp/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-transparent border-2 border-[#ffb59e] text-[#ffb59e] px-8 py-4 font-[family-name:var(--font-oswald)] uppercase tracking-widest hover:bg-[#ffb59e] hover:text-[#5e1700] transition-all duration-300 group"
            >
              <span className="material-symbols-outlined">photo_camera</span>
              @BOMBAY_TYRES_MANDI_HP
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </a>
            <a
              href="https://www.youtube.com/@Bombay.Tyres.Customs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-transparent border-2 border-[#ff0000]/60 text-[#ff4444] px-8 py-4 font-[family-name:var(--font-oswald)] uppercase tracking-widest hover:bg-[#ff0000] hover:text-white transition-all duration-300 group"
            >
              <span className="material-symbols-outlined">play_circle</span>
              YouTube Channel
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl6jvg5TxjUnnUjmhfbQL0JJkPJ1kcwZvez2F9_5VeQn1gcCkOSUTfC25FBK_cbAGXfsZgMjTtsN2jfgECBbwUDd5yXDMNH9CbMtXt2KNVjaPS99AgCNU4IZb1UGbpva66hhNvICVcwES19CsuQgIb1wFSU6OkZxM5wARVBzQk8G_GVlebAsAGUZJuqiAQzZh5srJ4yoZvPBCvfGfZORQzT91V3IMaELepyxCV38VX4F9N_pIi2d_MXMo9YyX91YoK9yMf3UFblP5D"
            alt="Bombay Tyres Workshop"
            className="w-full h-full object-cover brightness-[0.15]"
          />
          <div className="absolute inset-0 bg-[#ff571a]/10" />
        </div>
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="font-[family-name:var(--font-oswald)] text-[40px] md:text-[56px] lg:text-[72px] font-bold leading-[1.1] text-white uppercase mb-4">
              Ready to Build Your Legend?
            </h2>
            <p className="text-[#c6c6c6] text-[18px] leading-[1.6] mb-10 max-w-2xl mx-auto">
              Get a personalized consultation for your SUV. From tyre selection to full-scale body modifications, we bring your vision to life.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a
                href="https://wa.me/918657711418?text=Hi%2C%20I%20want%20to%20start%20my%20build%20project"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#ff571a] text-white px-12 py-5 font-[family-name:var(--font-oswald)] text-xl uppercase btn-glow tracking-widest flex items-center justify-center gap-3"
              >
                <span className="material-symbols-outlined">chat</span> START YOUR BUILD
              </a>
              <Link
                href="/contact"
                className="border border-white/30 text-white px-12 py-5 font-[family-name:var(--font-oswald)] text-xl uppercase hover:bg-white/10 transition-colors backdrop-blur-md text-center"
              >
                VISIT OUR STUDIO
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
