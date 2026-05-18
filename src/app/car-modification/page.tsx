"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const modServices = [
  { icon: "🔧", tag: "Exterior", title: "Body Kits & Bumpers", desc: "Custom front bumpers, grills, spoilers, and complete exterior makeovers. Jimny & Thar specialist.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtVKgDGvIjZlZEIv_dsodxqsg5dCWKzbEcUKlTjmYfv9WHnRh8ixz_syNj934xs4UpTykXeNA-v7pmwAGT-vJxzTynvl2KlZdiuEjsKFbCa5VIf65LwgV24H56ImOGs_zT7fnk4KaQW3pBGDXpramCfSpMpNtzLtHv1lHCfeagLEUTFXVYdLPO-qEP9i5zsyGyXpuZFOzGaG5Xspf_FxBpS03XdqIzq6OMLQ_wD6LdxPosQyt2RGe5V4sypjMOrDFjaBhSXbjEAtqO" },
  { icon: "🔊", tag: "Audio", title: "Bespoke Audio Tuning", desc: "Custom soundstage calibration with high-fidelity components. Bass setups and clean fittings.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIDmow9uWJYBAIayFaMKMOEUy5DA0Xk4ax_WqKywiH6XHsKLRlO4jgfIq8LTt8XDVLTVL9Py_jisJFEm_kmcfgGjNK0qCkgVSdlztEzktPmQ1MEDSpsO6EJF036g12IHmBunKWZtykz8NBNZYCkypIn5xFZ4nkc6BxhnxVM7aDCqoxuzhK4Y8iF3BYzGXYJnN_3SAgp8M66vI1rdYbtitIcIGgZZardAB2m1kmvPMNzprLVWSjhR7uu8DYNf6sv32CB_6jlVxk3cn3" },
  { icon: "💡", tag: "Lighting", title: "Aozoom Premium Lighting", desc: "Projector headlamps, LED upgrades, HID kits, DRLs. Official Aozoom India partner.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnQZU35ykvgIMQjLLgEokDZHHPKJxgL-8KnOLFxPlj804so6KcGQQx7jkXzsxJYsl_buI62ORPF5ot9_14L9_5kSUeqWm2zIh6E3cnR9SQzVFIl-zrxpiYYXZ0bkk44iC9GvaiIaRbS_Y9fPxJdcCUPtDq1zyIllpm11yWzaTdDnCUR43jD1NbWu6ffcTp2uJr6YWinczOAOIWleNlgt6CvIpiRCkTimK8JTUaYrdN_fbixiLc-iA8KYAywisD7wOKDoPzrCjLNnA9" },
  { icon: "🪑", tag: "Interior", title: "Premium Interior Styling", desc: "Hand-stitched leather, seat covers, carbon fiber elements. Jimny seat cover specialist.", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoAidabtIYKEwBi10jBm-5saxMmsrUouLsXarsK_nsHwYr3noBxyO-nVmoHhETNnTby9elZAdDpqVfqizyMF9wz6aETp1Pa8VD_iAYzuK7ny614sTNwt2r-4CMC5tSo3Aetpjv3ckJy1PRyt0eJMjiuQxQSAU5y4cd4Ye59phJTMDVHYYec-8sqdpaLo5V5QaThszkzCqlDi7adO5C4z84dObi05KmKPIUB-sd3dD7PvanXc_A-Co4AtGQxzvyuEPyFB2LbxCYpl90" },
];

export default function CarModificationPage() {
  return (
    <>
      <section className="relative h-[614px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTnn9xzJCxYvvoXKCVi3n3Pg_v3dcRS8UzEElX4fYcWea79xqeGBLsmhyJHJJSYtsijnQX17vfpknTP0D4Bdwho_p056ojTFf5q3ehM8J53V1BQ9Abbzeo8pawBY7NroIoXWQYuLFojR4V9OqRk8PmqF6-qOVaoPcRxIiqss5N1XdeNbzJiITeCAI6IspxDSxakMOa5qHt0g_QWXjfc2oVGRgQ3QXVhk-2UWCBTrpyO0uHq-Q3MdEzLFKmFIHVXZgpipefd6wzN1xB" alt="Car Modification" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.3em] uppercase mb-4 block">BTS Customs</span>
          <h1 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[72px] font-bold leading-[1.1] tracking-[-0.02em] text-[#fcdcd3] uppercase mb-6">Car Modification<br />&amp; Customization</h1>
          <p className="max-w-2xl mx-auto text-[18px] leading-[1.6] text-[#e6beb2]">Transform your ride with BTS Customs. From subtle styling to complete overhauls — your one-stop shop for all car modifications since 1989.</p>
        </div>
      </section>

      <section className="px-6 md:px-20 py-20 md:py-28 max-w-[1440px] mx-auto">
        <div className="mb-12">
          <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-2 block">Modification Services</span>
          <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold text-[#fcdcd3] uppercase">What We Offer</h2>
          <div className="w-24 h-1 bg-[#ff571a] mt-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modServices.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} className="glass-card rounded-lg overflow-hidden group">
              <div className="aspect-video overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-8">
                <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-2 block">{s.tag}</span>
                <h3 className="font-[family-name:var(--font-oswald)] text-[24px] md:text-[28px] font-medium text-[#fcdcd3] uppercase mb-3">{s.title}</h3>
                <p className="text-[#e6beb2] text-[16px] leading-[1.6] mb-6">{s.desc}</p>
                <a href={`https://wa.me/918657711418?text=Hi%2C%20I%20want%20${encodeURIComponent(s.title)}`} target="_blank" rel="noopener noreferrer" className="bg-[#ff571a] text-white px-8 py-3 uppercase font-[family-name:var(--font-oswald)] text-sm tracking-widest btn-glow transition-all inline-block">Inquire</a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#281712]">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
          <div className="text-center mb-12">
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-[#ffb59e] mb-2 block">Brand Partners</span>
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold text-[#fcdcd3] uppercase">Our Affiliations</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {["Aozoom India", "Prad 4x4", "Bimbra 4x4", "GPNE India"].map((b) => (
              <div key={b} className="glass-card p-6 rounded-lg text-center">
                <span className="text-[#ffb59e] font-[family-name:var(--font-oswald)] text-lg font-semibold uppercase">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-20 py-20 md:py-28 max-w-[1440px] mx-auto text-center">
        <div className="glass-card p-12 md:p-24 relative overflow-hidden rounded-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffb59e]/10 rounded-full blur-[120px]" />
          <div className="relative z-10">
            <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] font-semibold text-[#fcdcd3] uppercase mb-6">Ready to Modify Your Ride?</h2>
            <p className="text-[18px] text-[#e6beb2] mb-12 max-w-xl mx-auto">Free consultation on all modification projects. Share your vision with us.</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <a href="https://wa.me/918657711418?text=Hi%2C%20I%20want%20to%20modify%20my%20car" target="_blank" rel="noopener noreferrer" className="bg-[#ff571a] text-white px-12 py-5 uppercase font-[family-name:var(--font-oswald)] tracking-widest btn-glow">Get a Quote</a>
              <Link href="/contact" className="border border-white/20 text-[#fcdcd3] px-12 py-5 uppercase text-[12px] font-semibold tracking-[0.1em] hover:bg-white/5 transition-all">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
