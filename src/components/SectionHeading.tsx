"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export default function SectionHeading({ subtitle, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : ""}`}
    >
      <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em] uppercase mb-2 block">{subtitle}</span>
      <h2 className="font-[family-name:var(--font-oswald)] text-[32px] md:text-[48px] leading-[1.2] font-semibold text-[#fcdcd3] uppercase">{title}</h2>
      {!description && <div className="w-24 h-1 bg-[#ff571a] mt-4" />}
      {description && (
        <p className="text-[#e6beb2] text-[18px] leading-[1.6] tracking-[0.01em] max-w-2xl mt-4 ${align === 'center' ? 'mx-auto' : ''}">{description}</p>
      )}
    </motion.div>
  );
}
