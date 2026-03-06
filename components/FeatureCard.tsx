"use client";

import { motion } from "framer-motion";

interface FeatureCardProps {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function FeatureCard({ number, title, description, icon }: FeatureCardProps) {
  return (
    <motion.div
      className="group relative bg-white rounded-2xl p-7 border border-stone-200/70 cursor-default"
      whileHover={{
        y: -4,
        boxShadow: "0 20px 60px -10px rgba(0,0,0,0.12)",
        borderColor: "rgba(244,103,30,0.3)",
      }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {/* Number */}
      <span className="block text-[11px] font-mono text-orange-400 tracking-widest mb-5">
        {number}
      </span>

      {/* Icon */}
      <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center mb-5 group-hover:bg-orange-100 transition-colors">
        {icon}
      </div>

      {/* Text */}
      <h3 className="font-serif text-lg font-semibold text-[#1a1a1a] mb-2 leading-snug">
        {title}
      </h3>
      <p className="text-sm text-stone-500 leading-relaxed">{description}</p>

      {/* Hover accent */}
      <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}
