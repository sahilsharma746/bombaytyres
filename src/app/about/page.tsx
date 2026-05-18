"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const teamMembers = [
  {
    name: "Founder",
    role: "Visionary & Lead",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBPC_p3wVhsTbAiGU2LjQdISZ1jbBg3zfrYJASxqWFkxYpTnxvwf9MN0kTvdHdKZY31HO7MDGn9Vf9zN6u_Pbs43sSUqNrNrW3TjSRmEHxEr0OOHR5djFMl_wcUmWJLyTIa_rLR5vQHLKibgZPbVcBunG8JJZ0Svu0OPqIkUQ8H93lDi2HYxaQVjp_O9zZy5pUQ8Xgf1yxegRf743HtYB3nd_CEaE4hIiWTXmF2h9k7Hj78x_mK2SA-zeUi_4JA6d0sZTETYpfzMDnD",
    description:
      "Founded Bombay Tyres Service in 1989. Decades of expertise in automotive tyres, alloys, and vehicle customization.",
  },
  {
    name: "Sajan Singh",
    role: "Modification Specialist",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAOhBl5YKvM1Jgpz2LyiO5CboitN7yxxbsmVSwDFY8h1_CeTkWvw4ljGCvP0gEBn-ndV5Lt3HVbUanVKU8XxybzWctuNb4WEv1lxb32W5iCzpqFu15m67AeIXhtO_wIb7HeQVmLvaHCo7Gh1IBxXCbCIrsXs-F46Yl4n-L-UvRSBdLnpfIKkPVO0meA0ioi2JvdsLIdfFFhc56N4WpDXESoUj7lbrnb8_yWOzVOXlVB8IX3Gcm96mj8hGntYkWEArOKjbVXDtFbzkxi",
    description:
      "Expert in SUV builds, Jimny specialist, off-road setups, and custom vehicle projects under BTS Customs.",
  },
  {
    name: "Alignment Expert",
    role: "Wheel & Tyre Specialist",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBBUv61_2E-z30A7RNGKMO1P-TfpFfoMSAB1rFyGG2wydWqeyuLazxALUfNnEeiwKz7HtHHVhxM4VLBjVilqwAnrdIjHOnMDGV_eOAIL430HO3AU1FYhfErC7UNOzZZjqM89UQjvs4IQHyoWELFtNw61i8IKU8qGO4qZddUFQMt6rexW-PmK_0G0ILpt1jXLVCYyINVYDRvZD4x2dud-fIrit7zmoZFN2XfsZEj6sgj0ayY2pFeV0-WQLKRaF5TkupmZ5ckPhQOYoti",
    description:
      "Precision alignment and balancing with modern computerized equipment. Authorized Yokohama fitment expert.",
  },
  {
    name: "Service Advisor",
    role: "Customer Relations",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDXSFfFJ38KAVXxeb55hj53iS0Y0Oaq1R9yrjOsCRGibXWwc-tjAgH2b1YwOckR0t7ZgFsLcnUFSYWwZ4S4OPc3ze8dPOLLbr5QT8dVrd8QjeAeKaDK6Kyb_mSR0SvqekgxCMDOYHBf5eMDvZTOn3EBJDKv5WEtdo9v4pOHIYf_H0F936VIgQwhHuOVpGzPQJCb2bsW09AhhEVrv1ap-Iy69NaplH8kUqNmtonNVl-cG8ivylqrPCRN0p7xSuE7sN5bGwUCeUjE_RLl",
    description:
      "Ensuring every customer gets a premium experience. From consultation to delivery, your single point of contact.",
  },
];

const philosophy = [
  {
    icon: "speed",
    title: "Performance",
    description:
      "Every tyre we fit, every mod we build is engineered for peak performance. From highway cruising to mountain trail-blazing, we optimize for the road ahead.",
  },
  {
    icon: "precision_manufacturing",
    title: "Precision",
    description:
      "Laser-guided alignment, computer-assisted balancing, and exacting fitment standards. We measure twice, install once. Zero room for compromise.",
  },
  {
    icon: "local_fire_department",
    title: "Passion",
    description:
      "We are car enthusiasts first, business owners second. Every build is a labor of love, every customer is part of our automotive family.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl6jvg5TxjUnnUjmhfbQL0JJkPJ1kcwZvez2F9_5VeQn1gcCkOSUTfC25FBK_cbAGXfsZgMjTtsN2jfgECBbwUDd5yXDMNH9CbMtXt2KNVjaPS99AgCNU4IZb1UGbpva66hhNvICVcwES19CsuQgIb1wFSU6OkZxM5wARVBzQk8G_GVlebAsAGUZJuqiAQzZh5srJ4yoZvPBCvfGfZORQzT91V3IMaELepyxCV38VX4F9N_pIi2d_MXMo9YyX91YoK9yMf3UFblP5D"
            alt="Bombay Tyres Service Workshop"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 via-transparent to-transparent" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 w-full px-6 md:px-20 pb-20 md:pb-28 max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-4 block">
              Since 1989 &mdash; NH-21, Mandi, Himachal Pradesh
            </span>
            <h1 className="font-[family-name:var(--font-oswald)] text-[40px] sm:text-[56px] md:text-[72px] lg:text-[88px] leading-[1.05] font-bold text-white uppercase max-w-4xl">
              Engineered For<br />The Extreme
            </h1>
            <p className="text-[#c6c6c6] text-[16px] md:text-[18px] max-w-xl mt-6 leading-[1.7]">
              Yokohama Club Network &mdash; Bombay Tyres Service. 35+ years of premium tyre expertise, car modification mastery, and relentless pursuit of automotive perfection.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="tel:+918657711418"
                className="bg-[#ff571a] text-white px-8 py-4 font-[family-name:var(--font-oswald)] text-lg uppercase btn-glow transition-all hover:scale-105"
              >
                Contact Us
              </a>
              <a
                href="https://www.instagram.com/bombay_tyres_mandi_hp/"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 text-white px-8 py-4 font-[family-name:var(--font-oswald)] text-lg uppercase hover:border-[#ffb59e]/50 hover:text-[#ffb59e] transition-all"
              >
                @bombay_tyres_mandi_hp
              </a>
            </div>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-8 md:gap-16 mt-12 pt-8 border-t border-white/10"
          >
            {[
              { value: "35+", label: "Years Legacy" },
              { value: "381+", label: "Google Reviews" },
              { value: "4.6\u2605", label: "Rating" },
              { value: "8,830+", label: "Instagram Followers" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-[family-name:var(--font-oswald)] text-[28px] md:text-[36px] text-white font-bold">
                  {stat.value}
                </div>
                <div className="text-[#ad897e] text-[13px] uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== OUR LEGACY SECTION ===== */}
      <section className="py-20 md:py-32 bg-[#0a0a0a]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Text - left 5 cols */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-4 block">
                Our Legacy
              </span>
              <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] leading-[1.1] font-bold text-white uppercase mb-8">
                More Than Just A Tyre Shop
              </h2>
              <div className="space-y-5 text-[#e6beb2] text-[16px] leading-[1.8]">
                <p>
                  Founded in <strong className="text-white">1989</strong>, Bombay Tyres Service &mdash; also known as
                  Yokohama Club Network &ndash; Bombay Tyres Service (योकोहमा क्लब नेटवर्क - बॉम्बे टायर्स सर्विस) &mdash; is one of the most recognized automotive tyre and car modification businesses in Himachal Pradesh.
                </p>
                <p>
                  Located on <strong className="text-white">NH-21, Mandi, HP</strong>, we have built a 35+ year reputation for excellence that extends across Himachal Pradesh and into Punjab. What started as a trusted tyre dealership has evolved into a full-service automotive customization studio under our <strong className="text-white">BTS Customs</strong> brand.
                </p>
                <p>
                  As an authorized <strong className="text-white">Yokohama Club Network</strong> store, we stock and install tyres from Yokohama, Michelin, Bridgestone, Apollo, CEAT, and MRF. We partner with <strong className="text-white">Prad 4x4, Bimbra 4x4, Aozoom India, and GPNE India</strong> for off-road gear, premium lighting, and accessories.
                </p>
              </div>
            </motion.div>

            {/* Images - right 7 cols */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card rounded-lg overflow-hidden row-span-2">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPkhnuprQ_tU7XnRZYjCZ6_85wVVRMATH_AlR3sJta9vJxNf_1SJ-rh5zBdMDnBIT0masMTtiRcasuZfN6vQSaW_GnuzZMu47dENg3BAqXpjEiE7hMeSp2VdcRqjLt67XIz_0mBSsXaQK10-c21tTPMxO4iBz2TcgZcj-JkOVx3luQJSSSOWTgCHsTP4yV93othUmVBexGJva77NY7SlKPITyB-3GYgzEwdPs3CUS1MV5yOvl-Opv1KBn5lfHOO_otL-4uH5--in4K"
                    alt="Bombay Tyres Legacy - Workshop"
                    width={600}
                    height={800}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="glass-card rounded-lg overflow-hidden">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXSFfFJ38KAVXxeb55hj53iS0Y0Oaq1R9yrjOsCRGibXWwc-tjAgH2b1YwOckR0t7ZgFsLcnUFSYWwZ4S4OPc3ze8dPOLLbr5QT8dVrd8QjeAeKaDK6Kyb_mSR0SvqekgxCMDOYHBf5eMDvZTOn3EBJDKv5WEtdo9v4pOHIYf_H0F936VIgQwhHuOVpGzPQJCb2bsW09AhhEVrv1ap-Iy69NaplH8kUqNmtonNVl-cG8ivylqrPCRN0p7xSuE7sN5bGwUCeUjE_RLl"
                    alt="Bombay Tyres Legacy - Custom Build"
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="glass-card rounded-lg p-6 flex flex-col justify-center">
                  <div className="font-[family-name:var(--font-oswald)] text-[48px] text-[#ff571a] font-bold leading-none">
                    35+
                  </div>
                  <div className="text-[#ffb59e] text-[14px] uppercase tracking-wider mt-2 font-semibold">
                    Years of Excellence
                  </div>
                  <p className="text-[#ad897e] text-[13px] mt-3 leading-relaxed">
                    From 1989 to today, trusted by thousands of car enthusiasts across Himachal Pradesh & Punjab.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== MEET THE MASTERMINDS ===== */}
      <section className="py-20 md:py-28 bg-[#1f0f0b]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-4 block">
              The Team
            </span>
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] lg:text-[56px] leading-[1.1] font-bold text-white uppercase">
              Meet The Masterminds
            </h2>
            <p className="text-[#e6beb2] text-[16px] max-w-2xl mx-auto mt-4 leading-relaxed">
              The passionate automotive professionals behind Bombay Tyres Service. Each one brings decades of specialized expertise.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-lg"
              >
                {/* Image with grayscale -> color hover */}
                <div className="relative h-[420px] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
                  {/* Hover accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#ff571a] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>
                {/* Info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e]">
                    {member.role}
                  </span>
                  <h3 className="font-[family-name:var(--font-oswald)] text-white text-xl uppercase mt-1">
                    {member.name}
                  </h3>
                  <p className="text-[#ad897e] text-[13px] mt-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OUR PHILOSOPHY ===== */}
      <section className="py-20 md:py-28 bg-[#281712]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-4 block">
              What Drives Us
            </span>
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] lg:text-[56px] leading-[1.1] font-bold text-white uppercase">
              Our Philosophy
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {philosophy.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="glass-card rounded-lg p-8 md:p-10 text-center group hover:border-[#ffb59e]/30 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-[#ff571a]/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#ff571a]/20 transition-colors duration-300">
                  <span
                    className="material-symbols-outlined text-[#ff571a] text-[32px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-oswald)] text-white text-2xl uppercase mb-4">
                  {item.title}
                </h3>
                <p className="text-[#e6beb2] text-[15px] leading-[1.7]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 md:py-28 bg-[#190a06] relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff571a]/10 blur-[150px] rounded-full" />

        <div className="relative z-10 px-6 md:px-20 max-w-[1440px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-4 block">
              Visit Us Today
            </span>
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] lg:text-[64px] leading-[1.1] font-bold text-white uppercase max-w-3xl mx-auto">
              Ready To Transform Your Ride?
            </h2>
            <p className="text-[#e6beb2] text-[16px] md:text-[18px] max-w-xl mx-auto mt-6 leading-relaxed">
              Drop by our workshop on NH-21, Mandi, Himachal Pradesh or reach out to us. Let&apos;s build something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <a
                href="tel:+918657711418"
                className="bg-[#ff571a] text-white px-10 py-4 font-[family-name:var(--font-oswald)] text-xl uppercase btn-glow transition-all hover:scale-105"
              >
                Call: +91 86577 11418
              </a>
              <a
                href="https://wa.me/918657711418"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 text-white px-10 py-4 font-[family-name:var(--font-oswald)] text-xl uppercase hover:border-green-500 hover:text-green-400 transition-all"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
