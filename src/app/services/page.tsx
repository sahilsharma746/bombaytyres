"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    tag: "Technical",
    title: "3D Wheel Alignment",
    description:
      "Precision computerized 3D alignment using state-of-the-art equipment. Recommended every 5,000 km for city driving to maximize tyre life and fuel efficiency.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDcAMdWVlUG0RvD2qX8hB5nuDV0bSC1ZUAx8qPdQsVHoZwW_Q6CKJWUP290w-VpdmnpOF4Dok5uhMZ34PFDmyJ2e3mbew2N7eDMw9rzGnj0caJ039GbdwhtWZlPoTvtF7d-xdItY4MVYMHdvPZkTQICeJ8jc9EFsfa-ZkQBjd3iHFBIOEKfZ3IgxM-g7K0NAgXOfry8bNIv-QOWvcf-Ksekg06s4tGVLM1NISRo-P068yRBH6iUDQX3DaRaV34vuN7uuc8nujowSJjn",
  },
  {
    tag: "Performance",
    title: "Hi-Tech Balancing",
    description:
      "Advanced dynamic balancing to eliminate vibrations and ensure smooth, safe driving. Essential after every tyre change or rotation for optimal performance.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCNoyAZblLOjjWWcuIyEq0lAi5VCoyjyDzMW56DGp3msPw1eFTLuttbsiPsRWybQQvGbwNIn4DGjLPC9IXU5pM07RUIQsv7b3HtL8FV0Z1x1xMn96vaNc6A25feuPHJLEdM-J6sBQjiC5UlVD1Yhjwn7iwPsSwJ1hEXxPHi-Bh2RDjQy-dOBT5fxnf2jL1C0uaRszCnXFDNj4LzUIL2Fa724vqONnb5aV5iY81kkht4N6E7Kd8WaBS9yEgY52-Kx7tp6sxvu227Fdgw",
  },
  {
    tag: "Longevity",
    title: "Nitrogen Inflation",
    description:
      "Nitrogen-filled tyres maintain pressure longer, reduce oxidation, and improve fuel economy. A simple upgrade that extends tyre life significantly.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDnQZU35ykvgIMQjLLgEokDZHHPKJxgL-8KnOLFxPlj804so6KcGQQx7jkXzsxJYsl_buI62ORPF5ot9_14L9_5kSUeqWm2zIh6E3cnR9SQzVFIl-zrxpiYYXZ0bkk44iC9GvaiIaRbS_Y9fPxJdcCUPtDq1zyIllpm11yWzaTdDnCUR43jD1NbWu6ffcTp2uJr6YWinczOAOIWleNlgt6CvIpiRCkTimK8JTUaYrdN_fbixiLc-iA8KYAywisD7wOKDoPzrCjLNnA9",
  },
  {
    tag: "Off-Road Specialist",
    title: "Suspension Lift Kits",
    description:
      "Complete lift kit installations for Thar, Jimny, and Bolero. Engineered for maximum ground clearance without compromising ride quality or safety.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDtVKgDGvIjZlZEIv_dsodxqsg5dCWKzbEcUKlTjmYfv9WHnRh8ixz_syNj934xs4UpTykXeNA-v7pmwAGT-vJxzTynvl2KlZdiuEjsKFbCa5VIf65LwgV24H56ImOGs_zT7fnk4KaQW3pBGDXpramCfSpMpNtzLtHv1lHCfeagLEUTFXVYdLPO-qEP9i5zsyGyXpuZFOzGaG5Xspf_FxBpS03XdqIzq6OMLQ_wD6LdxPosQyt2RGe5V4sypjMOrDFjaBhSXbjEAtqO",
    badge: "THAR / JIMNY",
  },
  {
    tag: "Acoustic Engineering",
    title: "Bespoke Audio Tuning",
    description:
      "Premium car audio installation featuring bass setups, clean fittings, and immersive sound engineering. Transform your cabin into a concert hall on wheels.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDIDmow9uWJYBAIayFaMKMOEUy5DA0Xk4ax_WqKywiH6XHsKLRlO4jgfIq8LTt8XDVLTVL9Py_jisJFEm_kmcfgGjNK0qCkgVSdlztEzktPmQ1MEDSpsO6EJF036g12IHmBunKWZtykz8NBNZYCkypIn5xFZ4nkc6BxhnxVM7aDCqoxuzhK4Y8iF3BYzGXYJnN_3SAgp8M66vI1rdYbtitIcIGgZZardAB2m1kmvPMNzprLVWSjhR7uu8DYNf6sv32CB_6jlVxk3cn3",
  },
  {
    tag: "Customization",
    title: "Premium Interior Styling",
    description:
      "Custom seat covers, dashboard kits, floor mats, and upholstery for a cabin that matches your personality. Jimny interior kits are our specialty.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBoAidabtIYKEwBi10jBm-5saxMmsrUouLsXarsK_nsHwYr3noBxyO-nVmoHhETNnTby9elZAdDpqVfqizyMF9wz6aETp1Pa8VD_iAYzuK7ny614sTNwt2r-4CMC5tSo3Aetpjv3ckJy1PRyt0eJMjiuQxQSAU5y4cd4Ye59phJTMDVHYYec-8sqdpaLo5V5QaThszkzCqlDi7adO5C4z84dObi05KmKPIUB-sd3dD7PvanXc_A-Co4AtGQxzvyuEPyFB2LbxCYpl90",
  },
  {
    tag: "Premium Lighting",
    title: "Aozoom Lighting",
    description:
      "Official partner with Aozoom India for projector headlamps, LED upgrades, and HID kits. Enhanced visibility and aggressive styling in one package.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDcAMdWVlUG0RvD2qX8hB5nuDV0bSC1ZUAx8qPdQsVHoZwW_Q6CKJWUP290w-VpdmnpOF4Dok5uhMZ34PFDmyJ2e3mbew2N7eDMw9rzGnj0caJ039GbdwhtWZlPoTvtF7d-xdItY4MVYMHdvPZkTQICeJ8jc9EFsfa-ZkQBjd3iHFBIOEKfZ3IgxM-g7K0NAgXOfry8bNIv-QOWvcf-Ksekg06s4tGVLM1NISRo-P068yRBH6iUDQX3DaRaV34vuN7uuc8nujowSJjn",
    badge: "AOZOOM INDIA",
  },
  {
    tag: "Off-Road Accessories",
    title: "Off-Road Accessories",
    description:
      "Partnered with Prad 4x4, Bimbra 4x4, and GPNE India for bull bars, skid plates, roof racks, snorkels, and everything you need for adventure-ready vehicles.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCNoyAZblLOjjWWcuIyEq0lAi5VCoyjyDzMW56DGp3msPw1eFTLuttbsiPsRWybQQvGbwNIn4DGjLPC9IXU5pM07RUIQsv7b3HtL8FV0Z1x1xMn96vaNc6A25feuPHJLEdM-J6sBQjiC5UlVD1Yhjwn7iwPsSwJ1hEXxPHi-Bh2RDjQy-dOBT5fxnf2jL1C0uaRszCnXFDNj4LzUIL2Fa724vqONnb5aV5iY81kkht4N6E7Kd8WaBS9yEgY52-Kx7tp6sxvu227Fdgw",
    badge: "PRAD / BIMBRA / GPNE",
  },
  {
    tag: "Two-Wheeler",
    title: "Bike Tyres",
    description:
      "Quality tyres for all two-wheeler models from trusted brands. Expert fitting and advice for the best tyre choice for your riding style and terrain.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDnQZU35ykvgIMQjLLgEokDZHHPKJxgL-8KnOLFxPlj804so6KcGQQx7jkXzsxJYsl_buI62ORPF5ot9_14L9_5kSUeqWm2zIh6E3cnR9SQzVFIl-zrxpiYYXZ0bkk44iC9GvaiIaRbS_Y9fPxJdcCUPtDq1zyIllpm11yWzaTdDnCUR43jD1NbWu6ffcTp2uJr6YWinczOAOIWleNlgt6CvIpiRCkTimK8JTUaYrdN_fbixiLc-iA8KYAywisD7wOKDoPzrCjLNnA9",
  },
];

const precisionFeatures = [
  {
    title: "Automated Calibration",
    description:
      "State-of-the-art 3D alignment machines with automated calibration ensure sub-millimeter accuracy on every adjustment.",
  },
  {
    title: "Digital Diagnostics",
    description:
      "Real-time digital readouts and before/after reports so you can see exactly what was corrected and why.",
  },
  {
    title: "Master Craftsmen",
    description:
      "Our technicians have decades of combined experience with every vehicle platform from compact hatchbacks to heavy-duty SUVs.",
  },
];

const partners = [
  { name: "Yokohama", desc: "Official Dealer" },
  { name: "Prad 4x4", desc: "Off-Road Gear" },
  { name: "Bimbra 4x4", desc: "4x4 Equipment" },
  { name: "Aozoom India", desc: "Premium Lighting" },
  { name: "GPNE India", desc: "Auto Accessories" },
];

export default function ServicesPage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTnn9xzJCxYvvoXKCVi3n3Pg_v3dcRS8UzEElX4fYcWea79xqeGBLsmhyJHJJSYtsijnQX17vfpknTP0D4Bdwho_p056ojTFf5q3ehM8J53V1BQ9Abbzeo8pawBY7NroIoXWQYuLFojR4V9OqRk8PmqF6-qOVaoPcRxIiqss5N1XdeNbzJiITeCAI6IspxDSxakMOa5qHt0g_QWXjfc2oVGRgQ3QXVhk-2UWCBTrpyO0uHq-Q3MdEzLFKmFIHVXZgpipefd6wzN1xB"
            alt="BTS Customs Workshop - Expert Automotive Services"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 px-6 md:px-20 max-w-4xl pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block bg-[#ff571a] text-white text-[12px] font-semibold tracking-[0.1em] px-4 py-1 mb-6 uppercase"
          >
            BTS Customs -- Since 1989
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-[family-name:var(--font-oswald)] text-[40px] sm:text-[56px] md:text-[72px] font-bold leading-[1.1] tracking-[-0.02em] text-white mb-4 uppercase"
          >
            EXPERT<br />
            <span className="text-[#ff571a]">SERVICES</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[#e6beb2] text-[18px] leading-[1.6] tracking-[0.01em] max-w-2xl mb-8"
          >
            From precision alignment to bespoke audio tuning, our full spectrum of
            automotive services is engineered to elevate every aspect of your vehicle.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <a
              href="#services"
              className="bg-[#ff571a] text-white px-10 py-4 font-[family-name:var(--font-oswald)] text-xl uppercase btn-glow tracking-widest inline-block text-center"
            >
              View All Services
            </a>
          </motion.div>
        </div>
      </section>

      {/* ===== SERVICES GRID ===== */}
      <section id="services" className="py-20 md:py-32 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] block mb-4">
              What We Offer
            </span>
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] sm:text-[44px] md:text-[56px] font-bold text-white uppercase leading-[1.1]">
              OUR SERVICES
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="glass-card rounded-2xl overflow-hidden group flex flex-col"
              >
                {/* Image area */}
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {service.badge && (
                    <span className="absolute top-3 right-3 bg-[#ff571a] text-white text-[10px] font-bold tracking-[0.1em] px-3 py-1 uppercase">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-2">
                    {service.tag}
                  </span>
                  <h3 className="font-[family-name:var(--font-oswald)] text-[22px] font-bold text-white uppercase mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[#ad897e] text-sm leading-relaxed mb-6 flex-1">
                    {service.description}
                  </p>
                  <a
                    href="https://wa.me/918657711418"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#ff571a] text-white px-6 py-3 font-[family-name:var(--font-oswald)] text-sm uppercase btn-glow tracking-widest text-center w-full block"
                  >
                    Book Now
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TECHNICAL PRECISION ===== */}
      <section className="py-20 md:py-32 bg-[#190a06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] block mb-4">
                Why BTS Customs
              </span>
              <h2 className="font-[family-name:var(--font-oswald)] text-[32px] sm:text-[44px] font-bold text-white uppercase leading-[1.1] mb-6">
                TECHNICAL<br />PRECISION
              </h2>
              <p className="text-[#e6beb2] text-lg leading-relaxed mb-10">
                Every service at BTS Customs is backed by cutting-edge technology and
                decades of hands-on expertise. We don&apos;t just fix vehicles -- we
                engineer confidence.
              </p>

              <div className="space-y-8">
                {precisionFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="border-l-2 border-[#ff571a] pl-6"
                  >
                    <h3 className="font-[family-name:var(--font-oswald)] text-lg font-bold text-white uppercase mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-[#ad897e] text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Image Right */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvxOywmh-YHEqTpkFAa7sZ21_7xYmO_SNf1mrDL1KLdCiTiCt9mYLZXu12t0tiNd9auqKel-KAu17QjZxNtYjrQD-9zqIWfULL6wH6J59sIKMg-nmgr0m17Rtsx_BEzpr0RkayRxrMZs0TN2z76PcMTBDvEJDNLXZtconJEDAbJPGuBde7CSK1xlUzrexSWH5mL3O6jm0nTOqM8INBpPTR9zrx3xcDkX0YcZcBkMxLi2t1ssLF4qm9Rwn4-Q2pzov66tJ4omV8zeDi"
                  alt="Technical Precision at BTS Customs"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== PARTNER BRANDS ===== */}
      <section className="py-20 md:py-32 bg-[#281712]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] block mb-4">
              Trusted Affiliations
            </span>
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] sm:text-[44px] font-bold text-white uppercase leading-[1.1]">
              PARTNER BRANDS
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6">
            {partners.map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="glass-card rounded-2xl flex flex-col items-center justify-center p-6 sm:p-8 text-center hover:border-[#ff571a]/40 transition-all duration-300"
              >
                <span className="font-[family-name:var(--font-oswald)] text-lg font-bold text-white uppercase">
                  {brand.name}
                </span>
                <span className="text-xs text-[#ad897e] mt-1">{brand.desc}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 md:py-32 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-2xl p-10 md:p-16 text-center primary-glow"
          >
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] block mb-4">
              Let&apos;s Build Something
            </span>
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] sm:text-[44px] md:text-[56px] font-bold text-white uppercase leading-[1.1] mb-6">
              READY FOR A<br />TRANSFORMATION?
            </h2>
            <p className="text-[#e6beb2] text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              Free consultation for all services. Whether it&apos;s a precision
              alignment or a full custom build, our team is ready to deliver
              excellence.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+918657711418"
                className="w-full sm:w-auto bg-[#ff571a] text-white px-10 py-4 font-[family-name:var(--font-oswald)] text-xl uppercase btn-glow tracking-widest text-center"
              >
                Call: 086577 11418
              </a>
              <a
                href="https://wa.me/918657711418"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto border border-white/30 text-white px-10 py-4 font-[family-name:var(--font-oswald)] text-xl uppercase hover:bg-white/10 transition-colors backdrop-blur-sm text-center"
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
