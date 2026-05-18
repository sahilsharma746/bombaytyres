"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ServiceCardProps {
  image?: string;
  icon?: string;
  title: string;
  description: string;
  href: string;
  index: number;
  tag?: string;
}

export default function ServiceCard({ image, icon, title, description, href, index, tag }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link href={href} className="block group">
        <div className="glass-card group cursor-pointer overflow-hidden rounded-lg h-full">
          <div className="h-56 relative overflow-hidden">
            {image ? (
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#2d1b16] to-[#1f0f0b] flex items-center justify-center">
                <span className="text-6xl opacity-40">{icon}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
          </div>
          <div className="p-8">
            {tag && <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em] uppercase mb-2 block">{tag}</span>}
            <h3 className="font-[family-name:var(--font-oswald)] text-[24px] md:text-[28px] font-medium text-white mb-2 uppercase">{title}</h3>
            <p className="text-[#e6beb2] text-[16px] leading-[1.6] mb-6">{description}</p>
            <span className="text-[#ffb59e] text-[12px] font-semibold tracking-[0.1em] uppercase flex items-center gap-2 group-hover:gap-3 transition-all">
              EXPLORE <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
