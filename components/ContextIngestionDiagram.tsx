"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SOURCES = [
  {
    id: "company",
    label: "Company Data",
    sub: "Positioning, ICP, competitive intel",
    icon: "🏢",
    bg: "bg-orange-50",
    border: "border-orange-100",
  },
  {
    id: "gtm",
    label: "GTM Priorities",
    sub: "Campaigns, launches, pipeline goals",
    icon: "🎯",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    id: "meetings",
    label: "Meetings Data",
    sub: "Call notes, objections, buyer signals",
    icon: "📞",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
];

const OUTPUTS = [
  {
    id: "exec",
    label: "Exec content",
    sub: "Category POV, thought leadership",
    icon: "✍️",
  },
  {
    id: "employee",
    label: "Employee posts",
    sub: "Voice-matched amplification",
    icon: "👥",
  },
  {
    id: "reddit",
    label: "Reddit replies",
    sub: "Intent-matched, community-safe",
    icon: "💬",
  },
];

export default function ContextIngestionDiagram() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [outputsLit, setOutputsLit] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setOutputsLit(false);
      setActiveIdx((prev) => (prev + 1) % SOURCES.length);
      setTimeout(() => setOutputsLit(true), 500);
    }, 2400);
    // Initial light
    setTimeout(() => setOutputsLit(true), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_180px_1fr] items-center gap-6 lg:gap-0">

      {/* ── LEFT: Source cards ── */}
      <div className="flex flex-col gap-4">
        {SOURCES.map((src, i) => (
          <motion.div
            key={src.id}
            animate={
              activeIdx === i
                ? { borderColor: "#f4671e", boxShadow: "0 4px 24px rgba(244,103,30,0.13)" }
                : { borderColor: "#e7e5e4", boxShadow: "0 0px 0px rgba(0,0,0,0)" }
            }
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl border p-4 flex items-center gap-3 cursor-default"
          >
            <div className={`w-10 h-10 rounded-xl ${src.bg} border ${src.border} flex items-center justify-center text-lg shrink-0`}>
              {src.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#1a1a1a] leading-snug">{src.label}</p>
              <p className="text-xs text-stone-400 mt-0.5 truncate">{src.sub}</p>
            </div>
            <motion.div
              animate={{ backgroundColor: activeIdx === i ? "#f4671e" : "#d4d0ca" }}
              transition={{ duration: 0.3 }}
              className="w-2 h-2 rounded-full shrink-0"
            />
          </motion.div>
        ))}
      </div>

      {/* ── CENTER: SVG paths + brain ── */}
      <div className="relative flex items-center justify-center h-[280px] lg:h-[320px]">
        <svg
          viewBox="0 0 180 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full"
        >
          {/* Left → brain paths */}
          <path id="lp1" d="M0 53  C70 53,  90 160, 90 160" stroke="#f4671e" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.25"/>
          <path id="lp2" d="M0 160 C45 160, 90 160, 90 160" stroke="#f4671e" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.25"/>
          <path id="lp3" d="M0 267 C70 267, 90 160, 90 160" stroke="#f4671e" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.25"/>

          {/* Brain → right paths */}
          <path id="rp1" d="M90 160 C90 160, 110 53,  180 53"  stroke="#f4671e" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.25"/>
          <path id="rp2" d="M90 160 C90 160, 135 160, 180 160" stroke="#f4671e" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.25"/>
          <path id="rp3" d="M90 160 C90 160, 110 267, 180 267" stroke="#f4671e" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.25"/>

          {/* Particles — left side */}
          {["lp1","lp2","lp3"].map((id, i) => (
            <circle key={id} r="3.5" fill="#f4671e" opacity="0.9">
              <animateMotion dur="2s" repeatCount="indefinite" begin={`${i * 0.7}s`}>
                <mpath href={`#${id}`}/>
              </animateMotion>
            </circle>
          ))}

          {/* Particles — right side */}
          {["rp1","rp2","rp3"].map((id, i) => (
            <circle key={id} r="3.5" fill="#f4671e" opacity="0.6">
              <animateMotion dur="2s" repeatCount="indefinite" begin={`${0.4 + i * 0.7}s`}>
                <mpath href={`#${id}`}/>
              </animateMotion>
            </circle>
          ))}
        </svg>

        {/* Brain node */}
        <motion.div
          animate={{
            boxShadow: [
              "0 0 0 10px rgba(244,103,30,0.07), 0 0 0 22px rgba(244,103,30,0.03)",
              "0 0 0 16px rgba(244,103,30,0.10), 0 0 0 32px rgba(244,103,30,0.05)",
              "0 0 0 10px rgba(244,103,30,0.07), 0 0 0 22px rgba(244,103,30,0.03)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 w-[88px] h-[88px] rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex flex-col items-center justify-center"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
            <ellipse cx="12" cy="11" rx="7" ry="6"/>
            <path d="M5 11C3.9 11 3 11.9 3 13s.9 2 2 2"/>
            <path d="M19 11c1.1 0 2 .9 2 2s-.9 2-2 2"/>
            <path d="M9 17v1a3 3 0 0 0 6 0v-1"/>
            <path d="M9 8c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2"/>
          </svg>
          <span className="text-[9px] font-bold text-white/80 uppercase tracking-widest mt-1">
            Brain
          </span>
        </motion.div>
      </div>

      {/* ── RIGHT: Output cards ── */}
      <div className="flex flex-col gap-4">
        {OUTPUTS.map((out, i) => (
          <motion.div
            key={out.id}
            animate={
              outputsLit
                ? { opacity: 1, borderColor: "rgba(244,103,30,0.25)", boxShadow: "0 4px 20px rgba(244,103,30,0.08)" }
                : { opacity: 0.35, borderColor: "#e7e5e4", boxShadow: "0 0 0 rgba(0,0,0,0)" }
            }
            transition={{ duration: 0.5, delay: outputsLit ? i * 0.18 : 0 }}
            className="bg-white rounded-2xl border p-4 flex items-center gap-3 cursor-default"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-base shrink-0">
              {out.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#1a1a1a] leading-snug">{out.label}</p>
              <p className="text-xs text-stone-400 mt-0.5 truncate">{out.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}
